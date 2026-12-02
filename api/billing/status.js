// POST /api/billing/status: Re-read the subscription's current status from Stripe.
import { getSubscriptionStatus } from "../_lib/billing.js";
import { billingHandler } from "../_lib/handler.js";

export default billingHandler(getSubscriptionStatus);
