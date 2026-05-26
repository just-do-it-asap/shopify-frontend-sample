import type { Money } from "./types";

export function formatMoney(amount: number, currencyCode: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatMoneyRange(minPrice: Money, maxPrice: Money) {
  const min = Number(minPrice.amount);
  const max = Number(maxPrice.amount);

  if (min === max) {
    return formatMoney(min, minPrice.currencyCode);
  }

  return `${formatMoney(min, minPrice.currencyCode)} - ${formatMoney(
    max,
    maxPrice.currencyCode
  )}`;
}
