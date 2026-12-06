import PersonalSummits from '../features/summits/PersonalSummits';
import { useMemo, useRef, useState } from 'react';
import { countLabel, countNoun, formatDuration } from '../utils/format';
import PageSEO from '../seo/PageSEO';
import { fetchPeaks, fetchTrails } from '../api/peakguide';
import { useAsync } from '../hooks/useAsync';
import WeatherTeaser from '../components/WeatherTeaser';
import HikeJourney from '../features/home-journey/HikeJourney';
import { chooseJourney } from '../features/home-journey/journey';
import Hero from '../components/home/Hero';
import HomeSearch from '../components/home/HomeSearch';
import QuickExplore from '../components/home/QuickExplore';
import ExploreCountries from '../components/home/ExploreCountries';
import FeaturedPeaks from '../components/home/FeaturedPeaks';
import Collections from '../components/home/Collections';
import FeaturedTrails from '../components/home/FeaturedTrails';
import MapTeaser from '../components/home/MapTeaser';
import { Faq, HowItWorks, WhyPeakGuide } from '../components/home/InfoSections';
import { getLabels } from '../components/home/labels';
import { getFeaturedPeaks } from '../components/home/helpers';
import { useEnrichedTrails } from '../components/home/useEnrichedTrails';
import { useReveal } from '../components/home/useReveal';
import { chipFilters, matchesTrailFilters, trailFilterChips, trailFilterLabels } from '../features/trails/filters';
import '../components/home/home.css';

const FEATURED_TRAILS = 3;

export default function HomePage({ lang = 'pl' }) {
	const t = useMemo(() => ({ ...getLabels(lang), count: (number, noun) => countLabel(number, noun, lang), countNoun: (number, noun) => countNoun(number, noun, lang), duration: (minutes) => formatDuration(minutes, lang), difficulty: (value) => ({ pl: { easy: 'łatwa', moderate: 'średnia', hard: 'trudna' }, en: { easy: 'easy', moderate: 'moderate', hard: 'hard' }, ua: { easy: 'легкий', moderate: 'середній', hard: 'складний' }, zh: { easy: '简单', moderate: '中等', hard: '困难' } })[lang]?.[value] || value }), [lang]);
	const [retryKey, setRetryKey] = useState(0);
	const rootRef = useRef(null);
	useReveal(rootRef);

	const peaksState = useAsync(() => fetchPeaks({ lang }), [lang, retryKey]);
	const trailsState = useAsync(() => fetchTrails({ lang }), [lang, retryKey]);

	const peaks = useMemo(() => (Array.isArray(peaksState?.data) ? peaksState.data : []), [peaksState]);
	const trails = useMemo(() => (Array.isArray(trailsState?.data) ? trailsState.data : []), [trailsState]);

	const [trailFilter, setTrailFilter] = useState('');
	const trailChips = useMemo(() => trailFilterChips(trails), [trails]);
	const activeTrailFilter = trailChips.some((chip) => chip.key === trailFilter) ? trailFilter : '';
	const featuredIndexes = useMemo(
		() => trails.flatMap((trail, index) => (matchesTrailFilters(trail, chipFilters(activeTrailFilter)) ? [index] : [])).slice(0, FEATURED_TRAILS),
		[trails, activeTrailFilter],
	);
	const featuredSlugs = useMemo(() => featuredIndexes.map((index) => trails[index].slug), [featuredIndexes, trails]);
	const [journeyDraw] = useState(Math.random);
	const journeyTrail = chooseJourney(trails, journeyDraw);
	const profileSlugs = useMemo(() => [...featuredSlugs, journeyTrail?.slug], [featuredSlugs, journeyTrail?.slug]);
	const enrichedTrails = useEnrichedTrails(lang, trails, profileSlugs);
	// useEnrichedTrails keeps the order of `trails`; slugs repeat across peaks, so pick by index.
	const featuredTrails = useMemo(() => featuredIndexes.map((index) => enrichedTrails[index]).filter(Boolean), [featuredIndexes, enrichedTrails]);

	const countries = useMemo(() => {
		const grouped = new Map();
		peaks.forEach((peak) => {
			if (!peak.country_slug) return;
			if (!grouped.has(peak.country_slug)) {
				grouped.set(peak.country_slug, { slug: peak.country_slug, name: peak.country_name, peaksCount: 0, ranges: new Set() });
			}
			const country = grouped.get(peak.country_slug);
			country.peaksCount += 1;
			if (peak.range_slug) country.ranges.add(peak.range_slug);
		});
		return Array.from(grouped.values()).map((country) => ({ ...country, rangesCount: country.ranges.size }));
	}, [peaks]);

	const featuredPeaks = useMemo(() => getFeaturedPeaks(peaks, 8), [peaks]);

	return (
		<div className='home-page' ref={rootRef}>
			<PageSEO page='home' lang={lang} />
			{(peaksState.status === 'error' || trailsState.status === 'error') && <p role='alert'>{({ pl: 'Nie udało się pobrać części katalogu.', en: 'Some catalogue data could not be loaded.', ua: 'Не вдалося завантажити частину каталогу.', zh: '部分目录数据加载失败。' })[lang]} <button type='button' onClick={() => setRetryKey((v) => v + 1)}>{({ pl: 'Spróbuj ponownie', en: 'Retry', ua: 'Спробувати ще раз', zh: '重试' })[lang]}</button></p>}
			<Hero
				t={t}
				peaksCount={peaksState.status === 'success' ? peaks.length : '—'}
				trailsCount={trailsState.status === 'success' ? trails.length : '—'}
				countriesCount={peaksState.status === 'success' ? countries.length : '—'}
				search={<HomeSearch lang={lang} peaks={peaks} trails={trails} />}
			/>

			<div className='home-reveal'><QuickExplore t={t} /></div>
			<div className='home-reveal'><ExploreCountries countries={countries} t={t} /></div>
			<div className='home-reveal'><FeaturedPeaks t={t} peaksState={peaksState} peaks={featuredPeaks} /></div>
			<div className='home-reveal'><Collections t={t} peaks={peaks} /></div>
			<div className='home-reveal'><FeaturedTrails t={t} trails={featuredTrails} chips={trailChips} activeChip={activeTrailFilter} onChip={setTrailFilter} filterLabels={trailFilterLabels(lang)} /></div>
			<PersonalSummits lang={lang} peaks={peaks} catalogueReady={peaksState.status === 'success'} />
			<HikeJourney key={journeyTrail?.slug} lang={lang} trail={enrichedTrails.find(trail => journeyTrail && trail.peak_id === journeyTrail.peak_id && trail.slug === journeyTrail.slug)} />
			<div className='home-reveal'><MapTeaser t={t} lang={lang} peaks={peaks} /></div>
			<div className='home-reveal'><WeatherTeaser peaks={peaks} cataloguePending={['idle', 'loading'].includes(peaksState.status)} lang={lang} /></div>
			<div className='home-reveal'><WhyPeakGuide t={t} /></div>
			<div className='home-reveal'><HowItWorks t={t} /></div>
			<div className='home-reveal'><Faq t={t} /></div>
		</div>
	);
}
