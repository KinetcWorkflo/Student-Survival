// POST /api/billing/portal: Open Stripe's billing portal (cancel, change plan, update card).
import { createPortalSession } from "../_lib/billing.js";
import { billingHandler } from "../_lib/handler.js";

export default billingHandler(createPortalSession);
