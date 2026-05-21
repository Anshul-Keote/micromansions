/* ============================================================
   PRICING — single source of truth. USD only.
   USD figures are an INDICATIVE export price built on the
   Make-in-India thesis: a prefab home sells for ~$120/sq ft
   in the US / Canada / Australia.

   >>> Saket: confirm USD_PER_SQFT before launch.
   ============================================================ */

/** Indicative landed export price per sq ft, in USD. */
export const USD_PER_SQFT = 120;

/** Indicative export price for a given total area (USD), rounded. */
export function exportUSD(totalSqft: number): number {
  return Math.round((totalSqft * USD_PER_SQFT) / 500) * 500;
}

/** Format a USD amount as e.g. "$49,500". */
export function formatUSD(usd: number): string {
  return `$${usd.toLocaleString("en-US")}`;
}
