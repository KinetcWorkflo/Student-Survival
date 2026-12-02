// Creates (or finds) the "Student Survival Premium" product and its two prices in
// Stripe, then prints the price ids for STRIPE_PRICE_MONTHLY / STRIPE_PRICE_ANNUAL.
// Safe to re-run: prices are found by lookup key.
//
//   STRIPE_SECRET_KEY=sk_test_… node scripts/create-stripe-products.mjs
import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("Set STRIPE_SECRET_KEY first (use a test key: sk_test_…).");
  process.exit(1);
}
const stripe = new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });

const PRICES = [
  { lookup_key: "student_survival_premium_monthly", unit_amount: 399, interval: "month" },
  { lookup_key: "student_survival_premium_annual", unit_amount: 2999, interval: "year" },
];

const existing = await stripe.prices.list({
  lookup_keys: PRICES.map((p) => p.lookup_key),
  expand: ["data.product"],
});
let product = existing.data[0]?.product;
if (!product) {
  product = await stripe.products.create({
    name: "Student Survival Premium",
    description: "Assistant, Lifestyle Progress, Insights, Mentors and the calculators.",
    // Checkout fails without a tax code when Stripe Managed Payments is on.
    tax_code: "txcd_10103000", // Software as a service (SaaS) - personal use
    metadata: { app: "student-survival" },
  });
} else if (!product.tax_code) {
  product = await stripe.products.update(product.id, { tax_code: "txcd_10103000" });
}

const ids = {};
for (const p of PRICES) {
  let price = existing.data.find((x) => x.lookup_key === p.lookup_key);
  if (!price) {
    price = await stripe.prices.create({
      product: product.id,
      currency: "gbp",
      unit_amount: p.unit_amount,
      recurring: { interval: p.interval },
      lookup_key: p.lookup_key,
    });
  }
  ids[p.interval] = price.id;
}

console.log(`Mode: ${key.startsWith("sk_live_") ? "LIVE" : "test"}`);
console.log(`STRIPE_PRICE_MONTHLY=${ids.month}`);
console.log(`STRIPE_PRICE_ANNUAL=${ids.year}`);
