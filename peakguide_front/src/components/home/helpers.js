import { profilePaths } from '../../features/elevation/profile';

export function getFeaturedPeaks(peaks, count = 8) {
	const byCountry = new Map();

	peaks.forEach((peak) => {
		if (!peak.country_slug) return;

		if (!byCountry.has(peak.country_slug)) {
			byCountry.set(peak.country_slug, []);
		}

		byCountry.get(peak.country_slug).push(peak);
	});

	const groups = Array.from(byCountry.values()).map((group) =>
		[...group].sort((a, b) => (b.elevation_m || 0) - (a.elevation_m || 0)),
	);

	const featured = [];
	let index = 0;

	while (featured.length < count) {
		let added = false;

		for (const group of groups) {
			if (!group[index]) continue;

			featured.push(group[index]);
			added = true;

			if (featured.length === count) break;
		}

		if (!added) break;

		index += 1;
	}

	return featured;
}

export function getTrailName(trail) {
	return (
		trail.trail_name ||
		trail.name ||
		trail.slug
			?.split('-')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ') ||
		'Trail'
	);
}

export function profilePath(data) {
	if (!(data.distance_m > 0)) return null;
	const span = data.max_m - data.min_m || 1;
	const paths = profilePaths(data.segments, distance => distance / data.distance_m * 300, height => 56 - (height - data.min_m) / span * 52);
	const drawable = paths.filter(path => path.includes('L'));
	return drawable.length ? drawable.join(' ') : null;
}
