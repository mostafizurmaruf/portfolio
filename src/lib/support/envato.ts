/**
 * Envato purchase-code lookup via the author sale endpoint.
 * Needs ENVATO_TOKEN: a personal token from build.envato.com with the
 * "View your items' sales history" permission.
 */

export const PURCHASE_CODE_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export const normalizePurchaseCode = (raw: string) => raw.trim().toLowerCase();

export type EnvatoSale = {
  buyer: string;
  itemId: number;
  itemName: string;
  license: string;
  soldAt: Date;
  supportedUntil: Date | null;
};

/** Envato could not be asked (no token, network error, rate limit, bad token). */
export class EnvatoUnavailableError extends Error {}

export const envatoConfigured = () => Boolean(process.env.ENVATO_TOKEN);

type SaleResponse = {
  buyer?: string;
  license?: string;
  sold_at?: string;
  supported_until?: string | null;
  item?: { id?: number; name?: string };
};

/** Returns the sale for a purchase code, or null when Envato says the code is not one of ours. */
export async function lookupSale(code: string): Promise<EnvatoSale | null> {
  const token = process.env.ENVATO_TOKEN;
  if (!token) throw new EnvatoUnavailableError('ENVATO_TOKEN is not set');

  let res: Response;
  try {
    res = await fetch(`https://api.envato.com/v3/market/author/sale?code=${encodeURIComponent(code)}`, {
      headers: { Authorization: `Bearer ${token}`, 'User-Agent': 'Support inbox purchase verification' },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    throw new EnvatoUnavailableError(`Envato request failed: ${(err as Error).message}`);
  }

  if (res.status === 404) return null;
  if (!res.ok) {
    // 401/403 = bad token or missing permission, 429 = rate limited
    throw new EnvatoUnavailableError(`Envato responded ${res.status}`);
  }

  const sale = (await res.json()) as SaleResponse;
  if (!sale.buyer || !sale.item?.id || !sale.sold_at) {
    throw new EnvatoUnavailableError('Unexpected Envato response');
  }
  return {
    buyer: sale.buyer,
    itemId: sale.item.id,
    itemName: sale.item.name ?? `Item #${sale.item.id}`,
    license: sale.license ?? 'Regular License',
    soldAt: new Date(sale.sold_at),
    supportedUntil: sale.supported_until ? new Date(sale.supported_until) : null,
  };
}
