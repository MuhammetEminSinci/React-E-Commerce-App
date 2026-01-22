const CURRENCY_FORMATTER = new Intl.NumberFormat(undefined, {
  currency: "USD", // Veya "TRY" yapabilirsin
  style: "currency",
});

export function formatCurrency(number) {
  return CURRENCY_FORMATTER.format(number);
}