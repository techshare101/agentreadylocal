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

/**
 * Implementation prices. These must stay meaningfully above the audit, or the
 * ladder collapses: an audit priced within a few dollars of the install makes
 * the install look absurd and the audit look fake.
 */
const rawInstall = Number(process.env.NEXT_PUBLIC_INSTALL_PRICE_USD ?? 2997);
const rawProfessional = Number(process.env.NEXT_PUBLIC_PROFESSIONAL_INSTALL_PRICE_USD ?? 5997);

export const INSTALL_PRICE_USD =
  Number.isFinite(rawInstall) && rawInstall > 0 ? Math.round(rawInstall) : 2997;

export const INSTALL_PRICE_LABEL = `$${INSTALL_PRICE_USD.toLocaleString("en-US")}`;

export const PROFESSIONAL_INSTALL_PRICE_USD =
  Number.isFinite(rawProfessional) && rawProfessional > 0 ? Math.round(rawProfessional) : 5997;

export const PROFESSIONAL_INSTALL_PRICE_LABEL = `$${PROFESSIONAL_INSTALL_PRICE_USD.toLocaleString("en-US")}`;

/** What the client actually owes after the audit is credited 1:1. */
export const INSTALL_BALANCE_USD = Math.max(INSTALL_PRICE_USD - AUDIT_PRICE_USD, 0);
export const INSTALL_BALANCE_LABEL = `$${INSTALL_BALANCE_USD.toLocaleString("en-US")}`;
