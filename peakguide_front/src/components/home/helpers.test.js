import { describe, expect, it } from 'vitest';
import { profilePath } from './helpers';

describe('profilePath', () => {
	const data = { distance_m: 1000, min_m: 1000, max_m: 1100, segments: [[[0, 0, 1000, 0], [0, 0, null, 500], [0, 0, 1100, 1000]]] };

	it('maps reviewed samples to the sparkline and skips missing elevation', () => {
		expect(profilePath(data)).toBeNull();
		const continuous = { ...data, segments: [[[0, 0, 1000, 0], [0, 0, 1100, 1000]]] };
		expect(profilePath(continuous)).toBe('M0.00,56.00 L300.00,4.00');
	});

	it('returns null without enough samples or distance', () => {
		expect(profilePath({ ...data, segments: [[[0, 0, 1000, 0]]] })).toBeNull();
		expect(profilePath({ ...data, distance_m: 0 })).toBeNull();
	});
});
