import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { parseCoordinates } from '../../utils/coordinates';

const HomeMap = lazy(() => import('./HomeMap'));

// Mount the map (and request tiles) only when the section approaches the viewport.
function useNearViewport(ref) {
	const [near, setNear] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setNear(true);
			observer.disconnect();
		}, { rootMargin: '400px 0px' });
		observer.observe(el);
		return () => observer.disconnect();
	}, [ref]);
	return near;
}

export default function MapTeaser({ t, lang, peaks = [] }) {
	const canvasRef = useRef(null);
	const near = useNearViewport(canvasRef);
	const located = useMemo(() => peaks.flatMap((peak) => {
		const c = parseCoordinates(peak.latitude, peak.longitude);
		return c ? [{ ...peak, point: [c.lat, c.lon] }] : [];
	}), [peaks]);

	return (
		<section id='map' className='map-teaser'>
			<div className='map-teaser-content'>
				<span>{t.mapEyebrow}</span>
				<h2>{t.mapTitle}</h2>
				<p>{t.mapSubtitle}</p>
				{located.length > 0 && <p className='map-teaser-count'>{t.mapPeaksOnMap}: <strong>{located.length}</strong></p>}
				<Link to='/map' className='map-teaser-button'>{t.mapComingSoon} <span aria-hidden='true'>→</span></Link>
			</div>
			<div ref={canvasRef} className='map-teaser-canvas' role='region' aria-label={t.mapTitle}>
				{near && located.length > 0 && <Suspense fallback={null}><HomeMap peaks={located} lang={lang} /></Suspense>}
			</div>
		</section>
	);
}
