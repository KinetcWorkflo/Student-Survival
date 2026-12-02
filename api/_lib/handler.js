// Wraps a billing operation as a Vercel serverless function (POST + JSON).
import Stripe from "stripe";
import { BillingError, readConfig } from "./billing.js";

let stripeClient;

export function billingHandler(operation) {
  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ error: "Use POST." });
    }
    try {
      const config = readConfig(process.env);
      stripeClient ??= new Stripe(process.env.STRIPE_SECRET_KEY);
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      return res.status(200).json(await operation(stripeClient, config, body));
    } catch (err) {
      if (err instanceof BillingError) return res.status(err.status).json({ error: err.message });
      // Stripe and unexpected errors: log the detail, return something generic.
      console.error(err);
      const status = err?.type === "StripeInvalidRequestError" ? 400 : 500;
      return res.status(status).json({ error: "Payment service error. Please try again." });
    }
  };
}
