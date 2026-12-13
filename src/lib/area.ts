export function tileArea(size?: string | null): number | null {
  const match = size?.match(/^(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)$/i);
  if (!match) return null;
  const area = Number(match[1].replace(',', '.')) * Number(match[2].replace(',', '.')) / 10000;
  return Number.isFinite(area) && area > 0 ? area : null;
}

export function requiredUnits(area: number | null, wastePercent: number, coverage: number | null): number | null {
  if (area === null || !Number.isFinite(area) || area <= 0 || !Number.isFinite(wastePercent) || wastePercent < 0 || coverage === null || !Number.isFinite(coverage) || coverage <= 0) return null;
  return Math.ceil((area * (1 + wastePercent / 100)) / coverage - 1e-9);
}
