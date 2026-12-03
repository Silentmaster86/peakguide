import PageSEO from '../seo/PageSEO';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchTrails } from '../api/peakguide';
import { fetchMapFeatures } from '../api/mapFeatures';
import { parseCoordinates } from '../utils/coordinates';
import { formatDuration, localeFor } from '../utils/format';
import { normalizeSearchText, PEAK_SEARCH_ALIASES } from '../utils/search';
import './trailheads.css';

const TrailheadsMap = lazy(() => import('../features/map/TrailheadsMap'));

const ACCESS_KINDS = ['trailhead', 'parking', 'transport'];

const translations = {
	pl: {
		title: 'Punkty startowe',
		intro: 'Skąd zacząć wędrówkę: miejsca startu tras, a przy nich parkingi i dojazd komunikacją, jeśli są w danych.',
		loading: 'Ładowanie punktów startowych…',
		error: 'Nie udało się załadować punktów startowych.',
		retry: 'Spróbuj ponownie',
		empty: 'Brak punktów startowych.',
		search: 'Szukaj miejsca, trasy lub szczytu…',
		allCountries: 'Wszystkie kraje',
		results: 'Punkty startowe',
		noResults: 'Nie znaleziono punktów startowych.',
		clear: 'Wyczyść filtry',
		mapTitle: 'Początki szlaków, parkingi i dojazd',
		mapNote: 'Na mapie są tylko miejsca z potwierdzoną lokalizacją.',
		routes: 'Trasy stąd',
		access: 'Dojazd',
		openMap: 'Otwórz w Mapach Google',
		gain: 'suma podejść',
		kinds: { trailhead: 'Początek szlaku', parking: 'Parking', transport: 'Transport publiczny' },
	},
	en: {
		title: 'Trailheads',
		intro: 'Where to start your hike: route starting points, with parking and public transport where our data has them.',
		loading: 'Loading trailheads…',
		error: 'Could not load trailheads.',
		retry: 'Retry',
		empty: 'No trailheads available.',
		search: 'Search places, trails or peaks…',
		allCountries: 'All countries',
		results: 'Trailheads',
		noResults: 'No trailheads found.',
		clear: 'Clear filters',
		mapTitle: 'Trailheads, parking and access',
		mapNote: 'Only places with a confirmed location appear on the map.',
		routes: 'Trails from here',
		access: 'Access',
		openMap: 'Open in Google Maps',
		gain: 'elevation gain',
		kinds: { trailhead: 'Trailhead', parking: 'Parking', transport: 'Public transport' },
	},
	ua: {
		title: 'Стартові точки',
		intro: 'Звідки почати похід: точки старту маршрутів, а поруч паркінги й громадський транспорт, якщо вони є в даних.',
		loading: 'Завантаження стартових точок…',
		error: 'Не вдалося завантажити стартові точки.',
		retry: 'Спробувати ще раз',
		empty: 'Немає стартових точок.',
		search: 'Пошук місця, маршруту або вершини…',
		allCountries: 'Усі країни',
		results: 'Стартові точки',
		noResults: 'Стартових точок не знайдено.',
		clear: 'Очистити фільтри',
		mapTitle: 'Початки стежок, паркінги й доїзд',
		mapNote: 'На мапі показано лише місця з підтвердженим розташуванням.',
		routes: 'Маршрути звідси',
		access: 'Доїзд',
		openMap: 'Відкрити в Google Maps',
		gain: 'набір висоти',
		kinds: { trailhead: 'Початок стежки', parking: 'Паркінг', transport: 'Громадський транспорт' },
	},
	zh: {
		title: '起点',
		intro: '从哪里出发：各路线的起点，以及数据中已有的停车场和公共交通。',
		loading: '正在加载起点…',
		error: '无法加载起点。',
		retry: '重试',
		empty: '暂无起点。',
		search: '搜索地点、路线或山峰…',
		allCountries: '所有国家',
		results: '起点',
		noResults: '未找到起点。',
		clear: '清除筛选',
		mapTitle: '步道起点、停车场和交通',
		mapNote: '地图上仅显示位置已确认的地点。',
		routes: '从这里出发的路线',
		access: '交通',
		openMap: '在 Google 地图中打开',
		gain: '累计爬升',
		kinds: { trailhead: '步道起点', parking: '停车场', transport: '公共交通' },
	},
};

const accessKind = (poi) => (ACCESS_KINDS.includes(poi.poi_types?.slug) ? poi.poi_types.slug : null);

function mapsUrl(poi, coords) {
	return poi.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lon}`;
}

export default function TrailheadsPage({ lang }) {
	const t = translations[lang] || translations.en;
	const [searchParams, setSearchParams] = useSearchParams();
	const query = searchParams.get('q') || '';
	const country = searchParams.get('country') || '';
	const [retryKey, setRetryKey] = useState(0);
	const [state, setState] = useState({ status: 'loading', trails: [], pois: [] });

	useEffect(() => {
		let cancelled = false;
		Promise.allSettled([fetchTrails({ lang }), fetchMapFeatures('poi', lang)]).then(([trails, pois]) => {
			if (cancelled) return;
			if (trails.status === 'rejected') {
				console.error('Failed to load trailheads:', trails.reason);
				setState({ status: 'error', trails: [], pois: [] });
				return;
			}
			setState({ status: 'ready', trails: trails.value, pois: pois.status === 'fulfilled' ? pois.value : [] });
		});
		return () => {
			cancelled = true;
		};
	}, [lang, retryKey]);

	const { groups, points } = useMemo(() => {
		const access = state.pois.flatMap((poi) => {
			const kind = accessKind(poi);
			const coords = kind && parseCoordinates(poi.latitude, poi.longitude);
			return coords ? [{ ...poi, kind, coords, mapsUrl: mapsUrl(poi, coords) }] : [];
		});
		const trailsPerPeak = new Map();
		for (const trail of state.trails) trailsPerPeak.set(trail.peak_id, (trailsPerPeak.get(trail.peak_id) || 0) + 1);
		// A peak-level access point is only attributed to a start point when the peak has a single trail.
		const accessFor = (trail) => access.filter((poi) => poi.trail_id === trail.id || (!poi.trail_id && poi.peak_id === trail.peak_id && trailsPerPeak.get(trail.peak_id) === 1));

		const byStart = new Map();
		for (const trail of state.trails) {
			const name = trail.start_point_name?.trim();
			if (!name) continue;
			const key = normalizeSearchText(name);
			const group = byStart.get(key) || { key, name, trails: [], access: new Map() };
			group.trails.push(trail);
			for (const poi of accessFor(trail)) group.access.set(poi.id, poi);
			byStart.set(key, group);
		}
		const peakNames = new Map(state.trails.map((trail) => [trail.peak_id, trail.peak_name]));
		return {
			groups: [...byStart.values()]
				.map((group) => ({ ...group, access: [...group.access.values()] }))
				.sort((a, b) => a.name.localeCompare(b.name, localeFor(lang))),
			points: access.map((poi) => ({ id: poi.id, name: poi.name, kind: poi.kind, coords: [poi.coords.lat, poi.coords.lon], mapsUrl: poi.mapsUrl, peakSlug: poi.peak_slug, peakName: peakNames.get(poi.peak_id) || '' })),
		};
	}, [state, lang]);

	if (state.status === 'loading') {
		return <div className='page'><PageSEO page='trailheads' lang={lang} /><p role='status'>{t.loading}</p></div>;
	}
	if (state.status === 'error') {
		return (
			<div className='page'><PageSEO page='trailheads' lang={lang} />
				<p role='alert'>{t.error}</p><button type='button' onClick={() => { setState((prev) => ({ ...prev, status: 'loading' })); setRetryKey((v) => v + 1); }}>{t.retry}</button>
			</div>
		);
	}

	const countries = [...new Map(state.trails.filter((trail) => trail.country_slug).map((trail) => [trail.country_slug, trail.country_name])).entries()];
	const search = normalizeSearchText(query);
	const visible = groups.filter((group) => {
		const matchesCountry = !country || group.trails.some((trail) => trail.country_slug === country);
		const values = [group.name, ...group.access.map((poi) => poi.name), ...group.trails.flatMap((trail) => [trail.name, trail.peak_name, trail.range_name, trail.country_name, ...(PEAK_SEARCH_ALIASES[trail.peak_slug] || [])])];
		return matchesCountry && (!search || values.some((value) => normalizeSearchText(value).includes(search)));
	});
	const number = (value) => Number(value).toLocaleString(localeFor(lang));
	const present = (value) => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) && Number(value) > 0;
	const setParam = (name, value) => setSearchParams((params) => {
		if (value) params.set(name, value);
		else params.delete(name);
		return params;
	}, { replace: true });

	return (
		<div className='page trailheads-page'><PageSEO page='trailheads' lang={lang} />
			<h1>{t.title}</h1>
			<p className='trailheads-intro'>{t.intro}</p>

			{points.length > 0 && (
				<section className='trailheads-map' aria-labelledby='trailheads-map-title'>
					<h2 id='trailheads-map-title'>{t.mapTitle}</h2>
					<div className='trailheads-map-canvas'>
						<Suspense fallback={<p role='status'>{t.loading}</p>}><TrailheadsMap points={points} labels={t} /></Suspense>
					</div>
					<p className='trailheads-note'>{t.mapNote}</p>
				</section>
			)}

			{groups.length === 0 ? <p>{t.empty}</p> : <>
				<div className='trailheads-toolbar'>
					<input type='search' aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setParam('q', e.target.value)} />
					<select aria-label={t.allCountries} value={country} onChange={(e) => setParam('country', e.target.value)}>
						<option value=''>{t.allCountries}</option>
						{countries.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
					</select>
				</div>
				<div className='trails-results-bar'>
					<span>{t.results}: <strong>{visible.length}</strong></span>
					{(query || country) && <button type='button' className='trails-clear-btn' onClick={() => setSearchParams({})}>{t.clear}</button>}
				</div>
				{visible.length === 0 ? <p>{t.noResults}</p> : (
					<ul className='trailheads-list'>
						{visible.map((group) => (
							<li key={group.key}>
								<article className='catalogue-card trailhead-card'>
									<h2>{group.name}</h2>
									<p className='trailhead-location'>{[...new Set(group.trails.map((trail) => [trail.country_flag, trail.range_name].filter(Boolean).join(' ')))].join(' · ')}</p>
									<h3>{t.routes}</h3>
									<ul className='trailhead-routes'>
										{group.trails.map((trail) => (
											<li key={trail.id}>
												<Link to={`/peaks/${trail.peak_slug}?tab=trails&trail=${encodeURIComponent(trail.slug)}`}>{trail.name}</Link>
												<span className='trailhead-peak'>{trail.peak_name}</span>
												<span className='trailhead-stats'>
													{present(trail.distance_km) && <span>{number(trail.distance_km)} km</span>}
													{present(trail.time_min) && <span>{formatDuration(trail.time_min, lang)}</span>}
													{present(trail.elevation_gain_m) && <span>↗ {number(trail.elevation_gain_m)} m {t.gain}</span>}
												</span>
											</li>
										))}
									</ul>
									{group.access.length > 0 && <>
										<h3>{t.access}</h3>
										<ul className='trailhead-access'>
											{group.access.map((poi) => (
												<li key={poi.id}>
													<span className='trailhead-kind'>{t.kinds[poi.kind]}</span> {poi.name}{' '}
													<a href={poi.mapsUrl} target='_blank' rel='noopener noreferrer'>{t.openMap}</a>
												</li>
											))}
										</ul>
									</>}
								</article>
							</li>
						))}
					</ul>
				)}
			</>}
		</div>
	);
}
