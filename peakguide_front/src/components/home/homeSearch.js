import { normalizeSearchText, PEAK_SEARCH_ALIASES } from '../../utils/search';

export const MIN_QUERY = 2;
const LIMITS = { peak: 5, range: 3, trail: 3 };

// 3 exact, 2 prefix, 1 word prefix, 0 substring, -1 no match.
function score(values, query) {
	let best = -1;
	for (const value of values) {
		const text = normalizeSearchText(value);
		if (!text) continue;
		if (text === query) return 3;
		if (text.startsWith(query)) best = Math.max(best, 2);
		else if (text.split(/[\s\-–—/,.()]+/).some((word) => word.startsWith(query))) best = Math.max(best, 1);
		else if (text.includes(query)) best = Math.max(best, 0);
	}
	return best;
}

function rank(items, query, limit, locale) {
	return items
		.map((item) => ({ item, score: score(item.values, query) }))
		.filter((entry) => entry.score >= 0)
		.sort((a, b) => b.score - a.score || String(a.item.label).localeCompare(String(b.item.label), locale))
		.slice(0, limit)
		.map(({ item }) => {
			const { values: _values, ...rest } = item;
			return rest;
		});
}

// Suggestions come only from catalogue records already loaded on the homepage.
export function searchCatalogue({ peaks = [], trails = [] }, rawQuery, locale) {
	const query = normalizeSearchText(rawQuery);
	if (query.length < MIN_QUERY) return [];

	const peakItems = peaks.filter((peak) => peak.slug).map((peak) => ({
		type: 'peak',
		id: `peak-${peak.slug}`,
		label: peak.peak_name || peak.slug,
		detail: [peak.range_name, Number.isFinite(peak.elevation_m) ? `${peak.elevation_m} m` : ''].filter(Boolean).join(' · '),
		to: `/peaks/${peak.slug}`,
		values: [peak.peak_name, peak.slug, ...(PEAK_SEARCH_ALIASES[peak.slug] || [])],
	}));

	const ranges = new Map();
	peaks.forEach((peak) => {
		if (!peak.range_slug || ranges.has(peak.range_slug)) return;
		ranges.set(peak.range_slug, {
			type: 'range',
			id: `range-${peak.range_slug}`,
			label: peak.range_name || peak.range_slug,
			detail: peak.country_name || '',
			to: `/ranges/${peak.range_slug}`,
			values: [peak.range_name, peak.range_slug],
		});
	});

	const trailItems = trails.filter((trail) => trail.slug && trail.peak_slug).map((trail) => ({
		type: 'trail',
		id: `trail-${trail.slug}`,
		label: trail.name || trail.slug,
		detail: trail.peak_name || '',
		to: `/peaks/${trail.peak_slug}?tab=trails&trail=${encodeURIComponent(trail.slug)}`,
		values: [trail.name, trail.slug, trail.start_point_name],
	}));

	return [
		...rank(peakItems, query, LIMITS.peak, locale),
		...rank([...ranges.values()], query, LIMITS.range, locale),
		...rank(trailItems, query, LIMITS.trail, locale),
	];
}
