// Premium subscription state for the app.
//
// Two modes:
// - "free" (default): the app is free. Every tool is unlocked for everyone and
//   there is no Premium screen, price or upgrade prompt anywhere.
// - "stripe" (VITE_BILLING_MODE=stripe): the paid tools sit behind a Premium
//   subscription taken through Stripe Checkout, via the serverless functions in
//   /api/billing. Status is re-read from Stripe on launch, so renewals,
//   cancellations and failed payments are picked up.
import { useCallback, useEffect, useRef, useState } from "react";
import { usePersistentState } from "./usePersistentState.js";

export const BILLING_MODE = import.meta.env.VITE_BILLING_MODE === "stripe" ? "stripe" : "free";

/** True when there is a paid plan to show (Stripe mode). False: the app is entirely free. */
export const PAID_PLANS = BILLING_MODE === "stripe";

/**
 * True when this page load is a redirect back from Stripe Checkout or the billing
 * portal. The app's sign-in lives in memory only, so the app uses this to reopen
 * signed in on the subscription screen instead of showing the sign-in form.
 */
export function returningFromStripe() {
  if (BILLING_MODE !== "stripe" || typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.has("checkout") || params.get("billing") === "returned";
}

const REFRESH_AFTER_MS = 6 * 60 * 60 * 1000; // re-check with Stripe at most every 6 hours

async function post(path, body) {
  const res = await fetch(`/api/billing/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw Object.assign(new Error(data.error || `Request failed (${res.status})`), {
      status: res.status,
    });
  return data;
}

const isPremium = (b) => Boolean(b?.premium) && (!b.periodEnd || b.periodEnd > Date.now());

/**
 * Returns { mode, plan, details, busy, startCheckout(plan), manage(), setDemoPlan() }.
 * `plan` is "Premium" or "Free". `details` holds the Stripe status, billing period and renewal date.
 * `notify(message, { tone })` is the app's toast function.
 */
export function useBilling(notify) {
  const [billing, setBilling] = usePersistentState("billing", null);
  const [busy, setBusy] = useState(false);
  const notifyRef = useRef(notify);
  notifyRef.current = notify;

  const refresh = useCallback(
    async (token) => {
      try {
        const status = await post("status", { token });
        setBilling((b) => ({ ...b, ...status, token, checkedAt: Date.now() }));
      } catch (err) {
        // An invalid token means the subscription can't be confirmed: drop it.
        if (err.status === 401) setBilling(null);
        // Network or service errors: keep what we had and try again next launch.
      }
    },
    [setBilling],
  );

  // On launch: finish a checkout that just returned, or refresh a stale status.
  useEffect(() => {
    if (BILLING_MODE !== "stripe") return;
    const params = new URLSearchParams(window.location.search);
    const checkout = params.get("checkout");
    const sessionId = params.get("session_id");
    const returnedFromPortal = params.get("billing") === "returned";
    if (checkout || returnedFromPortal) {
      ["checkout", "session_id", "billing"].forEach((k) => params.delete(k));
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash,
      );
    }
    if (checkout === "success" && sessionId) {
      setBusy(true);
      post("verify", { sessionId })
        .then((result) => {
          setBilling({ ...result, checkedAt: Date.now() });
          notifyRef.current?.(`Welcome to Premium — your subscription is active.`, {
            tone: "celebrate",
          });
        })
        .catch(() =>
          notifyRef.current?.(
            `We couldn't confirm your payment yet. If you were charged, reopen the app in a minute.`,
            {
              tone: "warning",
            },
          ),
        )
        .finally(() => setBusy(false));
      return;
    }
    if (checkout === "cancelled") {
      notifyRef.current?.(`Checkout cancelled — you haven't been charged.`, { tone: "default" });
    }
    if (
      billing?.token &&
      (returnedFromPortal ||
        !billing.checkedAt ||
        Date.now() - billing.checkedAt > REFRESH_AFTER_MS)
    ) {
      refresh(billing.token);
    }
    // Runs once on launch by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startCheckout = useCallback(async (plan) => {
    setBusy(true);
    try {
      const { url } = await post("checkout", { plan });
      window.location.assign(url);
    } catch (err) {
      setBusy(false);
      notifyRef.current?.(
        err.status === 503
          ? `Payments aren't set up on this version of the app yet.`
          : `Couldn't open checkout. Please try again.`,
        { tone: "warning" },
      );
    }
  }, []);

  const manage = useCallback(async () => {
    if (!billing?.token) return;
    setBusy(true);
    try {
      const { url } = await post("portal", { token: billing.token });
      window.location.assign(url);
    } catch {
      setBusy(false);
      notifyRef.current?.(`Couldn't open subscription settings. Please try again.`, {
        tone: "warning",
      });
    }
  }, [billing]);

  if (!PAID_PLANS) {
    // Free app: everything that used to be Premium is unlocked.
    return { mode: "free", plan: "Premium", details: null, busy: false, setDemoPlan: () => {} };
  }
  return {
    mode: "stripe",
    plan: isPremium(billing) ? "Premium" : "Free",
    details: billing,
    busy,
    startCheckout,
    manage,
    setDemoPlan: () => {}, // plan changes go through Stripe in this mode
  };
}
