import { describe, expect, it } from 'vitest';
import { searchCatalogue } from './homeSearch';

const peaks = [
	{ slug: 'rysy', peak_name: 'Rysy', elevation_m: 2499, range_slug: 'tatry', range_name: 'Tatry', country_name: 'Polska' },
	{ slug: 'sniezka', peak_name: 'Śnieżka', elevation_m: 1603, range_slug: 'karkonosze', range_name: 'Karkonosze', country_name: 'Polska' },
	{ slug: 'kasprowy-wierch', peak_name: 'Kasprowy Wierch', elevation_m: 1987, range_slug: 'tatry', range_name: 'Tatry', country_name: 'Polska' },
	{ slug: 'yr-wyddfa', peak_name: 'Yr Wyddfa', elevation_m: 1085, range_slug: 'snowdonia', range_name: 'Eryri', country_name: 'Wales' },
];
const trails = [{ slug: 'rysy-palenica-czerwony-wejscie', peak_slug: 'rysy', peak_name: 'Rysy', name: 'Rysy z Palenicy Białczańskiej' }];

describe('searchCatalogue', () => {
	it('ignores queries shorter than two characters', () => {
		expect(searchCatalogue({ peaks, trails }, 'r')).toEqual([]);
	});

	it('matches without Polish diacritics and links to the peak', () => {
		expect(searchCatalogue({ peaks }, 'snie')[0]).toMatchObject({ type: 'peak', label: 'Śnieżka', to: '/peaks/sniezka', detail: 'Karkonosze · 1603 m' });
	});

	it('groups peaks, ranges and trails with catalogue links', () => {
		const results = searchCatalogue({ peaks, trails }, 'rys');
		expect(results.map((item) => item.type)).toEqual(['peak', 'trail']);
		expect(results[1].to).toBe('/peaks/rysy?tab=trails&trail=rysy-palenica-czerwony-wejscie');
		expect(searchCatalogue({ peaks }, 'tatr')).toEqual([{ type: 'range', id: 'range-tatry', label: 'Tatry', detail: 'Polska', to: '/ranges/tatry' }]);
	});

	it('ranks prefix matches before word and substring matches', () => {
		const more = [...peaks, { slug: 'wierchomla', peak_name: 'Wierchomla' }];
		expect(searchCatalogue({ peaks: more }, 'wierch').map((item) => item.label)).toEqual(['Wierchomla', 'Kasprowy Wierch']);
	});

	it('uses peak aliases', () => {
		expect(searchCatalogue({ peaks }, 'snowdon')[0]).toMatchObject({ to: '/peaks/yr-wyddfa' });
	});
});
