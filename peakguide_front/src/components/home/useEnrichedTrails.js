import { useEffect, useMemo, useState } from 'react';
import { fetchPeakTrailsBySlug } from '../../api/peakguide';
import profileIndex from '../../features/elevation/data/index.json';

const detailKey = (trail) => `${trail.peak_id}:${trail.slug}`;

// List records from fetchTrails lack the geometry needed by profileMatches.
// Fetch peak details only for the given trails that have a reviewed profile and merge the geometry into copies.
export function useEnrichedTrails(lang, trails, slugs) {
	const wanted = useMemo(
		() => trails.filter((trail) => slugs.includes(trail.slug) && trail.peak_slug && Object.hasOwn(profileIndex, trail.slug)),
		[trails, slugs],
	);
	const key = `${lang}:${wanted.map(detailKey).join(',')}`;
	const [details, setDetails] = useState({ key: '', byTrail: {} });

	useEffect(() => {
		if (!wanted.length) return undefined;
		let active = true;
		const peakSlugs = [...new Set(wanted.map((trail) => trail.peak_slug))];
		Promise.allSettled(peakSlugs.map((slug) => fetchPeakTrailsBySlug(lang, slug))).then((results) => {
			if (!active) return;
			const byTrail = {};
			results.forEach((result) => {
				if (result.status === 'fulfilled' && Array.isArray(result.value)) result.value.forEach((detail) => { byTrail[detailKey(detail)] = detail; });
			});
			setDetails({ key, byTrail });
		});
		return () => { active = false; };
	}, [key, lang, wanted]);

	return useMemo(() => {
		if (details.key !== key) return trails;
		return trails.map((trail) => {
			const detail = details.byTrail[detailKey(trail)];
			return detail ? { ...trail, route_geometry: detail.route_geometry, geometry_source_url: detail.geometry_source_url } : trail;
		});
	}, [trails, details, key]);
}
