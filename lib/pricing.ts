/**
 * Single source of truth for what an AgentReady Verified Audit costs.
 *
 * Every surface — page copy, JSON-LD, Meta pixel, Stripe line item — reads from
 * here. Never hardcode a price anywhere else: the last version of this code
 * carried "$297" in nine files and a Stripe Payment Link that could charge a
 * different amount entirely.
 *
 * To change the price: set NEXT_PUBLIC_AUDIT_PRICE_USD in Vercel and redeploy,
 * or change the fallback below. Keep STRIPE_PRICE_ID in sync if it is set — the
 * checkout route logs a CRITICAL warning when the two disagree.
 */

const rawPrice = Number(process.env.NEXT_PUBLIC_AUDIT_PRICE_USD ?? 297);
const rawMulti = Number(process.env.NEXT_PUBLIC_MULTI_LOCATION_PRICE_USD ?? 750);

export const AUDIT_PRICE_USD =
  Number.isFinite(rawPrice) && rawPrice > 0 ? Math.round(rawPrice) : 297;

export const AUDIT_PRICE_CENTS = AUDIT_PRICE_USD * 100;

export const AUDIT_PRICE_LABEL = `$${AUDIT_PRICE_USD.toLocaleString("en-US")}`;

export const MULTI_LOCATION_PRICE_USD =
  Number.isFinite(rawMulti) && rawMulti > 0 ? Math.round(rawMulti) : 750;

export const MULTI_LOCATION_PRICE_LABEL = `$${MULTI_LOCATION_PRICE_USD.toLocaleString("en-US")}`;
