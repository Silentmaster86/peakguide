import { describe, expect, it } from 'vitest';
import { chipFilters, matchesTrailFilters, trailFilterChips } from './filters';

describe('trail filters', () => {
	it('uses inclusive upper bounds for time and lower bounds for gain', () => {
		const time = (time_min, key) => matchesTrailFilters({ time_min }, { time: key });
		expect([time(180, 'short'), time(181, 'medium'), time(360, 'medium'), time(361, 'long')]).toEqual([true, true, true, true]);
		expect([time(180, 'medium'), time(360, 'long')]).toEqual([false, false]);
		const gain = (elevation_gain_m, key) => matchesTrailFilters({ elevation_gain_m }, { gain: key });
		expect([gain(499, 'low'), gain(500, 'medium'), gain(999, 'medium'), gain(1000, 'high'), gain('450', 'low')]).toEqual([true, true, true, true, true]);
	});

	it('never matches a range filter when the value is missing or unknown', () => {
		for (const value of [null, undefined, '', 0, 'abc']) expect(matchesTrailFilters({ time_min: value, elevation_gain_m: value }, { time: 'short' })).toBe(false);
		for (const value of [null, undefined, '', -5, 'abc']) expect(matchesTrailFilters({ elevation_gain_m: value }, { gain: 'low' })).toBe(false);
		expect(matchesTrailFilters({ elevation_gain_m: 0 }, { gain: 'low' })).toBe(true);
		expect(matchesTrailFilters({ time_min: 100 }, { time: 'unknown' })).toBe(false);
		expect(matchesTrailFilters({ difficulty: null }, {})).toBe(true);
		expect(matchesTrailFilters({ difficulty: 'hard', time_min: 400 }, { difficulty: 'hard', time: 'long' })).toBe(true);
		expect(matchesTrailFilters({ difficulty: 'moderate', time_min: 400 }, { difficulty: 'hard', time: 'long' })).toBe(false);
	});

	it('offers only chips that match at least one trail', () => {
		const chips = trailFilterChips([{ difficulty: 'hard', time_min: 400, elevation_gain_m: 1200 }, { difficulty: null, time_min: 90, elevation_gain_m: null }]);
		expect(chips.map((chip) => chip.key)).toEqual(['difficulty:hard', 'time:short', 'time:long', 'gain:high']);
		expect(chipFilters('time:long')).toEqual({ time: 'long' });
		expect(chipFilters('')).toEqual({});
	});
});
