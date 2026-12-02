function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function isWithinArrivalThreshold(distanceMeters: number): boolean {
  return distanceMeters <= 2.0;
}

function isValidCemeteryPackSize(sizeBytes: number): boolean {
  const MAX_PACK_BYTES = 5 * 1024 * 1024; // 5MB
  return sizeBytes > 0 && sizeBytes <= MAX_PACK_BYTES;
}

describe('AVBOB Thokoza Way — Core Business Rules', () => {
  test('T-US-07: calculates accurate distance in meters between coordinates', () => {
    const distance = calculateDistanceMeters(-26.351, 28.131, -26.351135, 28.131);
    expect(distance).toBeGreaterThan(14.5);
    expect(distance).toBeLessThan(15.5);
  });

  test('T-US-08: triggers arrival when user is within 2.0m of target grave', () => {
    expect(isWithinArrivalThreshold(1.8)).toBe(true);
    expect(isWithinArrivalThreshold(2.0)).toBe(true);
    expect(isWithinArrivalThreshold(2.1)).toBe(false);
  });

  test('T-EDGE-03: enforces 5MB maximum size limit on offline cemetery packs', () => {
    expect(isValidCemeteryPackSize(1843200)).toBe(true); // 1.8MB valid
    expect(isValidCemeteryPackSize(5242881)).toBe(false); // > 5MB rejected
    expect(isValidCemeteryPackSize(0)).toBe(false);
  });
});
