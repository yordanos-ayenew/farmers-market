const etbNumberFormatter = new Intl.NumberFormat("en-ET", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

function assertFiniteAmount(amount: number): void {
  if (!Number.isFinite(amount)) {
    throw new RangeError("ETB amounts must be finite numbers.");
  }
}

export function formatEtb(amount: number): string {
  assertFiniteAmount(amount);
  return `${etbNumberFormatter.format(amount)} ETB`;
}

export function formatEtbPerUnit(amount: number, unit: string): string {
  return `${formatEtb(amount)} / ${unit}`;
}
