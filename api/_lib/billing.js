// Billing logic shared by the /api functions. Kept free of any hosting-platform
// code so it can be tested with a fake Stripe client (see tests/billing.test.mjs).
//
// There is no database: Stripe is the source of truth. After a successful
// checkout the browser receives an entitlement token, signed with
// ENTITLEMENT_SECRET, naming the Stripe customer and subscription. The token
// proves which subscription the browser paid for, so a caller cannot open
// someone else's billing portal by guessing a customer id. The subscription's
// live status is always read from Stripe, never from the token.

import { createHmac, timingSafeEqual } from "node:crypto";

/** Subscription statuses that keep Premium switched on. */
export const PREMIUM_STATUSES = new Set(["active", "trialing", "past_due"]);

export class BillingError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function readConfig(env) {
  const missing = [
    "STRIPE_SECRET_KEY",
    "STRIPE_PRICE_MONTHLY",
    "STRIPE_PRICE_ANNUAL",
    "ENTITLEMENT_SECRET",
  ].filter((k) => !env[k]);
  if (missing.length)
    throw new BillingError(503, `Payments are not configured (missing ${missing.join(", ")}).`);
  if (env.ENTITLEMENT_SECRET.length < 32)
    throw new BillingError(503, "ENTITLEMENT_SECRET must be at least 32 characters.");
  const appUrl = (env.APP_URL || (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : "")).replace(
    /\/$/,
    "",
  );
  if (!appUrl) throw new BillingError(503, "APP_URL is not set.");
  return {
    prices: { monthly: env.STRIPE_PRICE_MONTHLY, annual: env.STRIPE_PRICE_ANNUAL },
    secret: env.ENTITLEMENT_SECRET,
    appUrl,
  };
}

// ---- entitlement tokens: base64url(JSON payload) + "." + base64url(HMAC-SHA256) ----

const b64url = (buf) => Buffer.from(buf).toString("base64url");

export function signEntitlement(payload, secret) {
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(createHmac("sha256", secret).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyEntitlement(token, secret) {
  if (typeof token !== "string" || !token.includes("."))
    throw new BillingError(401, "Missing or malformed token.");
  const [body, sig] = token.split(".");
  const expected = createHmac("sha256", secret).update(body).digest();
  const given = Buffer.from(sig || "", "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    throw new BillingError(401, "Invalid token.");
  }
  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  if (!payload.cus || !payload.sub) throw new BillingError(401, "Invalid token.");
  return payload;
}

// ---- helpers ----

const idOf = (x) => (typeof x === "string" ? x : x?.id);

/** The parts of a Stripe subscription the app needs, in a stable shape. */
export function summarise(subscription, prices) {
  const item = subscription.items?.data?.[0];
  const priceId = idOf(item?.price);
  // Newer Stripe API versions keep the period on the subscription item.
  const periodEnd = item?.current_period_end ?? subscription.current_period_end ?? null;
  return {
    status: subscription.status,
    premium: PREMIUM_STATUSES.has(subscription.status),
    plan: priceId === prices.annual ? "annual" : priceId === prices.monthly ? "monthly" : null,
    periodEnd: periodEnd ? periodEnd * 1000 : null,
    cancelAtPeriodEnd: Boolean(subscription.cancel_at_period_end),
  };
}

function assertOurPrice(subscription, prices) {
  const priceId = idOf(subscription.items?.data?.[0]?.price);
  if (priceId !== prices.monthly && priceId !== prices.annual) {
    throw new BillingError(403, "That subscription is not for Student Survival Premium.");
  }
}

// ---- operations ----

/** Start a Stripe Checkout session for the chosen plan. */
export async function createCheckoutSession(stripe, config, body) {
  const plan = body?.plan;
  if (plan !== "monthly" && plan !== "annual")
    throw new BillingError(400, "plan must be 'monthly' or 'annual'.");
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: config.prices[plan], quantity: 1 }],
    success_url: `${config.appUrl}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${config.appUrl}/?checkout=cancelled`,
    allow_promotion_codes: true,
    subscription_data: { metadata: { app: "student-survival", plan } },
  });
  return { url: session.url };
}

/** After Stripe redirects back: confirm the session was paid and issue a token. */
export async function verifyCheckoutSession(stripe, config, body) {
  const sessionId = body?.sessionId;
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_"))
    throw new BillingError(400, "Invalid session id.");
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["subscription"] });
  if (session.mode !== "subscription" || session.status !== "complete" || !session.subscription) {
    throw new BillingError(402, "Checkout has not been completed.");
  }
  const subscription = session.subscription;
  assertOurPrice(subscription, config.prices);
  const token = signEntitlement(
    { cus: idOf(session.customer), sub: subscription.id, iat: Date.now() },
    config.secret,
  );
  return { token, ...summarise(subscription, config.prices) };
}

/** Re-read the subscription from Stripe (renewals, cancellations, failed payments). */
export async function getSubscriptionStatus(stripe, config, body) {
  const { cus, sub } = verifyEntitlement(body?.token, config.secret);
  const subscription = await stripe.subscriptions.retrieve(sub);
  if (idOf(subscription.customer) !== cus) throw new BillingError(401, "Invalid token.");
  return summarise(subscription, config.prices);
}

/** Stripe's hosted billing portal: cancel, switch plan, update card, invoices. */
export async function createPortalSession(stripe, config, body) {
  const { cus } = verifyEntitlement(body?.token, config.secret);
  const session = await stripe.billingPortal.sessions.create({
    customer: cus,
    return_url: `${config.appUrl}/?billing=returned`,
  });
  return { url: session.url };
}
