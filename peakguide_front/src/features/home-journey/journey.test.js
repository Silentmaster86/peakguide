import { describe, expect, it } from 'vitest';
import { CHECKPOINTS, elevationAt, findJourneyTrail, progressFor, profileElevationAt } from './journey';

describe('journey helpers', () => {
  it('finds the Rysy trail anywhere in the list', () => {
    const rysy = { slug: 'rysy-palenica-czerwony-wejscie' };
    expect(findJourneyTrail([{ slug: 'a' }, { slug: 'b' }, { slug: 'c' }, rysy])).toBe(rysy);
    expect(findJourneyTrail([{ slug: 'a' }])).toBeNull();
    expect(findJourneyTrail(null)).toBeNull();
  });

  it('computes progress from the section position', () => {
    expect(progressFor({ top: 100, height: 3000 }, 1000)).toBe(0);
    expect(progressFor({ top: -1000, height: 3000 }, 1000)).toBe(0.5);
    expect(progressFor({ top: -5000, height: 3000 }, 1000)).toBe(1);
    expect(progressFor(null, 1000)).toBe(0);
    expect(progressFor({ top: 850, height: 500 }, 1000, true)).toBe(0);
    expect(progressFor({ top: 500, height: 500 }, 1000, true)).toBeCloseTo(0.5);
    expect(progressFor({ top: 100, height: 500 }, 1000, true)).toBe(1);
  });

  it('uses the last reached checkpoint without interpolation', () => {
    expect(elevationAt(0, null)).toBeNull();
    expect(elevationAt(0.59, null)).toBeNull();
    expect(elevationAt(0.6, null)).toBe(1395);
    expect(elevationAt(0.7, null)).toBe(1395);
    expect(elevationAt(0.8, null)).toBe(1583);
    expect(elevationAt(1, null)).toBe(2499);
    expect(CHECKPOINTS.map((c) => c.elevation)).toEqual([null, 1395, 1583, 2499]);
  });

  it('reads elevation from profile samples', () => {
    const profile = { distance_m: 200, segments: [[[0, 0, 1000, 0], [0, 0, null, 50], [0, 0, 1100, 100]], [[0, 0, 1200.4, 200]]] };
    expect(profileElevationAt(profile, 0.4)).toBe(1000);
    expect(profileElevationAt(profile, 0.5)).toBe(1100);
    expect(elevationAt(1, profile)).toBe(1200);
    expect(profileElevationAt({ segments: [] }, 1)).toBeNull();
  });
});
