export function formatCurrency(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) value = 0;
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatCurrencyWhole(value: number): string {
  return formatCurrency(value, 0);
}

export function parseCurrencyInput(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const parsed = parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function isValidZip(zip: string): boolean {
  return /^\d{5}$/.test(zip);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Plain-language sentence describing how the reserve offset (starting cash only; the dedicated
// credit line is a backstop figure and offsets nothing) was applied to the soonest-due systems.
// Returns null when there's nothing to report (no cash entered, or it wasn't applied to any system).
export function formatReserveOffsetSentence(
  cash: number,
  appliedSystems: string[],
): string | null {
  if (cash <= 0 || appliedSystems.length === 0) return null;

  const systemsPhrase =
    appliedSystems.length === 1
      ? `the ${appliedSystems[0]}`
      : `the ${appliedSystems[0]} first, then the ${appliedSystems.slice(1).join(', then the ')}`;

  return `Your ${formatCurrencyWhole(cash)} reserve offset (${formatCurrencyWhole(cash)} cash) was applied to ${systemsPhrase}.`;
}
