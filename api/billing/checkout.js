// POST /api/billing/checkout: Start a Stripe Checkout session for the chosen plan.
import { createCheckoutSession } from "../_lib/billing.js";
import { billingHandler } from "../_lib/handler.js";

export default billingHandler(createCheckoutSession);
