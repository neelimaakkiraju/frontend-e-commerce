// Single place to change how money is shown.
const CURRENCY = { locale: "en-IN", code: "INR" };

const formatter = new Intl.NumberFormat(CURRENCY.locale, {
  style: "currency",
  currency: CURRENCY.code,
});

export function formatPrice(amount) {
  return formatter.format(Number(amount) || 0);
}

export function capitalize(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
