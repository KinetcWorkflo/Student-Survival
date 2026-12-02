// Tests for the server billing logic, using a fake Stripe client (no network).
import test from "node:test";
import assert from "node:assert/strict";
import {
  BillingError,
  createCheckoutSession,
  createPortalSession,
  getSubscriptionStatus,
  readConfig,
  signEntitlement,
  summarise,
  verifyCheckoutSession,
  verifyEntitlement,
} from "../api/_lib/billing.js";

const env = {
  STRIPE_SECRET_KEY: "sk_test_x",
  STRIPE_PRICE_MONTHLY: "price_m",
  STRIPE_PRICE_ANNUAL: "price_a",
  ENTITLEMENT_SECRET: "s".repeat(32),
  APP_URL: "https://app.example/",
};
const config = readConfig(env);

const sub = (over = {}) => ({
  id: "sub_1",
  customer: "cus_1",
  status: "active",
  cancel_at_period_end: false,
  items: { data: [{ price: { id: "price_m" }, current_period_end: 1_900_000_000 }] },
  ...over,
});

function fakeStripe(state = {}) {
  const calls = [];
  return {
    calls,
    checkout: {
      sessions: {
        create: async (args) => (calls.push(["checkout", args]), { url: "https://checkout/x" }),
        retrieve: async (id) => (calls.push(["retrieve", id]), state.session),
      },
    },
    subscriptions: { retrieve: async () => state.subscription },
    billingPortal: {
      sessions: {
        create: async (args) => (calls.push(["portal", args]), { url: "https://portal/x" }),
      },
    },
  };
}

const rejectsWith = (p, status) =>
  assert.rejects(p, (e) => e instanceof BillingError && e.status === status);

test("readConfig requires every key and trims the app URL", () => {
  assert.equal(config.appUrl, "https://app.example");
  assert.throws(() => readConfig({ ...env, STRIPE_PRICE_ANNUAL: "" }), /STRIPE_PRICE_ANNUAL/);
  assert.throws(() => readConfig({ ...env, ENTITLEMENT_SECRET: "short" }), /32/);
  assert.equal(
    readConfig({ ...env, APP_URL: "", VERCEL_URL: "x.vercel.app" }).appUrl,
    "https://x.vercel.app",
  );
});

test("entitlement tokens round-trip and reject tampering", () => {
  const token = signEntitlement({ cus: "cus_1", sub: "sub_1" }, config.secret);
  assert.deepEqual(verifyEntitlement(token, config.secret), { cus: "cus_1", sub: "sub_1" });
  const [body, sig] = token.split(".");
  const forged = Buffer.from(JSON.stringify({ cus: "cus_2", sub: "sub_1" })).toString("base64url");
  assert.throws(() => verifyEntitlement(`${forged}.${sig}`, config.secret), /Invalid/);
  assert.throws(() => verifyEntitlement(token, "t".repeat(32)), /Invalid/);
  assert.throws(() => verifyEntitlement(body, config.secret), /malformed/);
});

test("summarise reads plan, status and period end", () => {
  assert.deepEqual(summarise(sub(), config.prices), {
    status: "active",
    premium: true,
    plan: "monthly",
    periodEnd: 1_900_000_000_000,
    cancelAtPeriodEnd: false,
  });
  const old = sub({
    status: "canceled",
    current_period_end: 5,
    items: { data: [{ price: "price_a" }] },
  });
  assert.deepEqual(summarise(old, config.prices).premium, false);
  assert.equal(summarise(old, config.prices).plan, "annual");
  assert.equal(summarise(old, config.prices).periodEnd, 5000);
});

test("checkout uses the server's price for the chosen plan", async () => {
  const stripe = fakeStripe();
  assert.deepEqual(await createCheckoutSession(stripe, config, { plan: "annual" }), {
    url: "https://checkout/x",
  });
  const args = stripe.calls[0][1];
  assert.equal(args.mode, "subscription");
  assert.deepEqual(args.line_items, [{ price: "price_a", quantity: 1 }]);
  assert.match(args.success_url, /^https:\/\/app\.example\/\?checkout=success&session_id=/);
  await rejectsWith(createCheckoutSession(stripe, config, { plan: "price_free" }), 400);
});

test("verify issues a token only for a completed checkout of our price", async () => {
  const done = { mode: "subscription", status: "complete", customer: "cus_1", subscription: sub() };
  const result = await verifyCheckoutSession(fakeStripe({ session: done }), config, {
    sessionId: "cs_test_1",
  });
  assert.equal(result.premium, true);
  assert.deepEqual(
    { ...verifyEntitlement(result.token, config.secret), iat: 0 },
    { cus: "cus_1", sub: "sub_1", iat: 0 },
  );

  await rejectsWith(verifyCheckoutSession(fakeStripe(), config, { sessionId: "nope" }), 400);
  await rejectsWith(
    verifyCheckoutSession(fakeStripe({ session: { ...done, status: "open" } }), config, {
      sessionId: "cs_1",
    }),
    402,
  );
  const otherProduct = {
    ...done,
    subscription: sub({ items: { data: [{ price: "price_other" }] } }),
  };
  await rejectsWith(
    verifyCheckoutSession(fakeStripe({ session: otherProduct }), config, { sessionId: "cs_1" }),
    403,
  );
});

test("status re-reads Stripe and checks the customer matches the token", async () => {
  const token = signEntitlement({ cus: "cus_1", sub: "sub_1" }, config.secret);
  const cancelled = sub({ status: "canceled" });
  assert.equal(
    (await getSubscriptionStatus(fakeStripe({ subscription: cancelled }), config, { token }))
      .premium,
    false,
  );
  await rejectsWith(
    getSubscriptionStatus(fakeStripe({ subscription: sub({ customer: "cus_9" }) }), config, {
      token,
    }),
    401,
  );
  await rejectsWith(getSubscriptionStatus(fakeStripe(), config, {}), 401);
});

test("portal opens for the token's customer only", async () => {
  const stripe = fakeStripe();
  const token = signEntitlement({ cus: "cus_1", sub: "sub_1" }, config.secret);
  assert.deepEqual(await createPortalSession(stripe, config, { token }), {
    url: "https://portal/x",
  });
  assert.deepEqual(stripe.calls[0][1], {
    customer: "cus_1",
    return_url: "https://app.example/?billing=returned",
  });
  await rejectsWith(createPortalSession(stripe, config, { token: "x.y" }), 401);
});
