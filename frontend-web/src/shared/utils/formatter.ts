const DEFAULT_LOCALE = "en-PK";
const DEFAULT_CURRENCY = "PKR";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat(DEFAULT_LOCALE, {
    style: "currency",
    currency: DEFAULT_CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(DEFAULT_LOCALE).format(value);
}

export function formatQuantity(value: number): string {
  return Number.isInteger(value)
    ? value.toString()
    : value.toFixed(3).replace(/\.?0+$/, "");
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(DEFAULT_LOCALE).format(date);
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
