import { describe, expect, it } from 'vitest';
import { profilePath } from './helpers';

describe('profilePath', () => {
	const data = { distance_m: 1000, min_m: 1000, max_m: 1100, segments: [[[0, 0, 1000, 0], [0, 0, null, 500], [0, 0, 1100, 1000]]] };

	it('maps reviewed samples to the sparkline and skips missing elevation', () => {
		expect(profilePath(data)).toBe('M0.0 56.0L300.0 4.0');
	});

	it('returns null without enough samples or distance', () => {
		expect(profilePath({ ...data, segments: [[[0, 0, 1000, 0]]] })).toBeNull();
		expect(profilePath({ ...data, distance_m: 0 })).toBeNull();
	});
});
