import type { CourseRow } from "@/types";
import { offerPriceValidUntil } from "@/lib/seo";

/** Offers for the Course schema, one per currency. */
export function courseOfferPrices(course: CourseRow, onSale: boolean) {
  /**
   * Offers for the Course schema: the effective price per currency (sale price
   * when discounted), so the markup always agrees with what the page charges.
   * A discounted offer carries `priceValidUntil` — a promotional price with no
   * end date reads as the permanent price.
   */
  // Single source of truth in lib/seo (OFFER_PRICE_VALID_UNTIL); returns
  // undefined once the promotion date has passed, so a stale constant omits the
  // property instead of shipping an expired one that disqualifies the offer.
  const priceValidUntil = onSale ? offerPriceValidUntil() : undefined;
  const offerPrices = (
    [
      { list: course.priceEGP, sale: course.salePriceEGP, currency: "EGP" },
      { list: course.priceSAR ?? 0, sale: course.salePriceSAR ?? 0, currency: "SAR" },
      { list: course.priceUSD ?? 0, sale: course.salePriceUSD ?? 0, currency: "USD" },
    ] as const
  )
    .map(({ list, sale, currency }) => {
      const discounted = sale > 0 && sale < list;
      return {
        price: discounted ? sale : list,
        currency,
        ...(discounted && priceValidUntil ? { priceValidUntil } : {}),
      };
    })
    .filter((o) => o.price > 0);
  return offerPrices;
}
