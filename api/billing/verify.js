// POST /api/billing/verify: Confirm a completed checkout and issue an entitlement token.
import { verifyCheckoutSession } from "../_lib/billing.js";
import { billingHandler } from "../_lib/handler.js";

export default billingHandler(verifyCheckoutSession);
