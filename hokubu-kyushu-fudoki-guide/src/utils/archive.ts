export const REGION_CODES = [
  'chikuzen',
  'chikugo',
  'buzen',
  'bungo',
  'hizen',
  'cross-regional',
  'kyushu-wide',
  'outside-5-provinces',
  'unknown',
] as const;

export type RegionCode = (typeof REGION_CODES)[number];

export type RegionValue = RegionCode | RegionCode[] | undefined;

export function getRegions(region: RegionValue): RegionCode[] {
  if (!region) return [];
  return Array.isArray(region) ? region : [region];
}

export function hasRegion(region: RegionValue, target: RegionCode): boolean {
  if (!region) return false;
  return Array.isArray(region) ? region.includes(target) : region === target;
}

export function normalizeDocSlug(id: string): string {
  const cleaned = id.replace(/^\/+|\/+$/g, '');
  if (!cleaned || cleaned === 'index') return '';
  return cleaned.replace(/\/index$/, '');
}
