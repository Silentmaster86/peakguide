import { describe, expect, it } from 'vitest';
import { CHECKPOINTS, elevationAt, chooseJourney, progressFor, profileElevationAt } from './journey';

describe('journey helpers', () => {
  it('selects only available reviewed summit ascents, independently of catalogue order', () => {
    const rysy = { peak_slug: 'rysy', slug: 'rysy-palenica-czerwony-wejscie' };
    const leskowiec = { peak_slug: 'leskowiec', slug: 'leskowiec-rzyki-mydlarze-wejscie' };
    expect(chooseJourney([leskowiec, rysy], 0)).toBe(rysy);
    expect(chooseJourney([rysy, leskowiec], 0.9)).toBe(leskowiec);
    expect(chooseJourney([{ ...rysy, peak_slug: 'other' }, leskowiec], 0)).toBe(leskowiec);
    expect(chooseJourney([], 0.5)).toBeNull();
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
