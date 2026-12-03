import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadProfile, profileMatches, reviewedProfile } from '../elevation/profile';
import { formatDuration, localeFor } from '../../utils/format';
import { CHECKPOINTS, JOURNEY_PEAK_SLUG, JOURNEY_TRAIL_SLUG, SUMMIT_AT, elevationAt, isReached, progressFor } from './journey';
import { journeyText } from './text';
import './HikeJourney.css';

const TRAIL_PATH = 'M90 480 C170 470 220 452 280 430 S380 392 430 372 S500 330 540 300 S600 250 640 226 S700 170 730 140 S770 92 800 70';
const LAKES = { morskieOko: 44, czarnyStaw: 28 };
const reducedMotion = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

function useReviewedProfile(trail) {
  const [loaded, setLoaded] = useState({ trail: null, data: null });
  useEffect(() => {
    if (!trail || !reviewedProfile(trail)) return undefined;
    let active = true;
    loadProfile(trail.slug)
      .then((data) => { if (active && profileMatches(data, trail)) setLoaded({ trail, data }); })
      .catch(() => {});
    return () => { active = false; };
  }, [trail]);
  return loaded.trail === trail ? loaded.data : null;
}

export default function HikeJourney({ lang = 'pl', trail }) {
  const t = journeyText[lang] || journeyText.pl;
  const locale = localeFor(lang);
  const headingId = useId();
  const isRysy = !trail || trail.slug === JOURNEY_TRAIL_SLUG;
  const profile = useReviewedProfile(trail);
  const [reduced] = useState(reducedMotion);
  const [view, setView] = useState(() => ({ progress: reduced ? 1 : 0, length: 0, hiker: null, marks: null }));
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  const routePoints = useMemo(() => isRysy ? CHECKPOINTS : [
    { id: 'start', at: 0, elevation: null },
    { id: 'summit', at: 1, elevation: trail?.peak_elevation_m ?? null },
  ], [isRysy, trail?.peak_elevation_m]);

  useEffect(() => {
    const path = pathRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const length = path?.getTotalLength ? path.getTotalLength() : 0;
      const progress = reduced ? 1 : progressFor(sectionRef.current?.getBoundingClientRect(), window.innerHeight, window.matchMedia?.('(min-width: 861px)')?.matches);
      const point = (at) => { const p = path.getPointAtLength(length * at); return { x: p.x, y: p.y }; };
      setView((prev) => ({
        progress,
        length,
        hiker: length ? point(progress) : null,
        marks: prev.marks || (length ? routePoints.map((c) => point(c.at)) : null),
      }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    if (reduced) return () => cancelAnimationFrame(frame);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [reduced, routePoints]);

  const { progress, length, hiker, marks } = view;
  const elevation = profile || isRysy ? elevationAt(progress, profile) : progress === 1 ? trail?.peak_elevation_m ?? null : null;
  const checkpoints = routePoints.filter((c) => c.id !== 'start' || trail?.start_point_name);
  const label = (c) => (c.id === 'start' ? trail.start_point_name : c.id === 'summit' ? trail.end_point_name || trail.peak_name : t.points[c.id]);
  const title = trail && trail.name && trail.name !== trail.slug ? trail.name : isRysy ? t.fallbackTitle : trail?.peak_name;
  const hasDistance = trail?.distance_km != null && Number.isFinite(Number(trail.distance_km));
  const duration = trail ? formatDuration(trail.time_min, lang) : '—';
  const href = trail ? `/peaks/${trail.peak_slug || JOURNEY_PEAK_SLUG}?tab=trails&trail=${trail.slug}` : `/peaks/${JOURNEY_PEAK_SLUG}`;
  const atSummit = progress >= SUMMIT_AT;

  return (
    <section id='journey' className={`home-journey${reduced ? ' home-journey--static' : ''}`} ref={sectionRef} aria-labelledby={headingId}>
      <div className='hj-stick'>
        <div className='hj-sky' aria-hidden='true'><div className='hj-sky-dawn' style={{ opacity: progress }} /></div>
        <div className='hj-panel'>
          <p className='hj-eyebrow'>{t.eyebrow}</p>
          <h2 id={headingId}>{title}</h2>
          {!reduced && <p className='hj-hint'>{t.hint}</p>}
          <p className='hj-alt' style={{ visibility: elevation === null ? 'hidden' : 'visible' }} aria-hidden={elevation === null}>
            <span>{elevation === null ? '0' : elevation.toLocaleString(locale)}</span><small>{t.asl}</small>
          </p>
          {(hasDistance || duration !== '—') && (
            <dl className='hj-meta'>
              {hasDistance && <div><dt>{t.distance}</dt><dd>{Number(trail.distance_km).toLocaleString(locale, { maximumFractionDigits: 1 })} km</dd></div>}
              {duration !== '—' && <div><dt>{t.time}</dt><dd>{duration}</dd></div>}
            </dl>
          )}
          <ol className='hj-steps' aria-label={t.stepsLabel}>
            {checkpoints.map((c) => (
              <li key={c.id} className={isReached(c, progress) ? 'is-on' : undefined}>
                <i aria-hidden='true' />{label(c)}{c.elevation !== null && ` · ${c.elevation.toLocaleString(locale)} ${t.unit}`}
              </li>
            ))}
          </ol>
          <Link className='hj-cta' to={href}>{trail ? t.cta : t.ctaPeak} <span aria-hidden='true'>→</span></Link>
        </div>
        <div className='hj-map' aria-hidden='true'>
          <svg viewBox='0 0 1000 560' focusable='false'>
            <path className='hj-ridge' d='M0 560 L0 490 L120 455 L240 420 L360 380 L460 340 L560 270 L640 220 L720 150 L790 70 L812 64 L860 110 L930 170 L1000 210 L1000 560Z' />
            <path className='hj-snow' d='M770 92 L790 70 L812 64 L840 92 L818 88 L800 102 L782 94 Z' />
            <path className='hj-trail-bg' d={TRAIL_PATH} />
            <path className='hj-trail' d={TRAIL_PATH} ref={pathRef} style={length ? { strokeDasharray: length, strokeDashoffset: length * (1 - progress) } : undefined} />
            {marks && checkpoints.map((c) => {
              const m = marks[routePoints.indexOf(c)];
              return (
                <g key={c.id} className={`hj-mark${isReached(c, progress) ? ' is-on' : ''}`} transform={`translate(${m.x} ${m.y})`}>
                  {LAKES[c.id] && <ellipse className='hj-lake' cy='4' rx={LAKES[c.id]} ry={LAKES[c.id] / 5} />}
                  <circle className='hj-mark-off' r='9' /><circle className='hj-mark-on' r='9' />
                </g>
              );
            })}
            {marks && (
              <g transform={`translate(${marks[marks.length - 1].x} ${marks[marks.length - 1].y})`}>
                <g className={`hj-flag${atSummit ? ' is-up' : ''}`}>
                  <line x1='0' y1='0' x2='0' y2='-54' /><path d='M0 -52 L42 -42 L0 -30 Z' />
                </g>
              </g>
            )}
            {hiker && <g className='hj-hiker' style={{ transform: `translate(${hiker.x}px, ${hiker.y}px)` }}><circle r='11' /><circle r='5' /></g>}
          </svg>
        </div>
      </div>
    </section>
  );
}
