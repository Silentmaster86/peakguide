import { formatDuration } from '../utils/format';
import CatalogueEntry from './CatalogueEntry';

const translations = {
  pl: {
    peak: 'Szczyt',
    difficulty: 'Trudność',
    route: 'Trasa',
    gain: 'suma podejść',
    hard: 'trudna',
    moderate: 'średnia',
    easy: 'łatwa',
    'out-and-back': 'tam i z powrotem',
    loop: 'pętla',
    'point-to-point': 'z punktu A do B',
  },
  en: {
    peak: 'Peak',
    difficulty: 'Difficulty',
    route: 'Route',
    gain: 'elevation gain',
    hard: 'hard',
    moderate: 'moderate',
    easy: 'easy',
    'out-and-back': 'out and back',
    loop: 'loop',
    'point-to-point': 'point to point',
  },
  ua: {
    peak: 'Вершина',
    difficulty: 'Складність',
    route: 'Маршрут',
    gain: 'набір висоти',
    hard: 'складний',
    moderate: 'середній',
    easy: 'легкий',
    'out-and-back': 'туди й назад',
    loop: 'кільцевий',
    'point-to-point': 'з точки A до точки B',
  },
  zh: {
    peak: '山峰',
    difficulty: '难度',
    route: '路线',
    gain: '累计爬升',
    hard: '困难',
    moderate: '中等',
    easy: '简单',
    'out-and-back': '往返',
    loop: '环线',
    'point-to-point': '点到点',
  },
};

export default function TrailCard({ trail, lang }) {
	const t = translations[lang] || translations.en;
  const trailLocation = [trail.country_name, trail.range_name, trail.region_name]
    .filter(value => value?.trim())
    .join(' · ');

  return (
    <CatalogueEntry to={`/peaks/${trail.peak_slug}?tab=trails&trail=${encodeURIComponent(trail.slug)}`}
      title={trail.name} location={trailLocation} contentLang={trail.content_lang} lang={lang}>
      {trail.peak_name && <p className="catalogue-entry-peak">{t.peak}: {trail.peak_name}</p>}
      {(trail.difficulty || trail.route_type) && <div className="catalogue-entry-meta">
        {trail.difficulty && <span className="catalogue-entry-badge">{t[trail.difficulty] || trail.difficulty}</span>}
        {trail.route_type && <span>{t.route}: {t[trail.route_type] || trail.route_type}</span>}
      </div>}
      {(trail.distance_km != null || trail.elevation_gain_m != null || trail.time_min != null) &&
        <div className="catalogue-entry-stats">
          {trail.distance_km != null && <span>{trail.distance_km} km</span>}
          {trail.elevation_gain_m != null && <span>{trail.elevation_gain_m} m {t.gain}</span>}
          {trail.time_min != null && <span>{formatDuration(trail.time_min, lang)}</span>}
        </div>}
    </CatalogueEntry>
  );
}
