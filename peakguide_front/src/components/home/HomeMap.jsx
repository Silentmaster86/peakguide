import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import PeakPoints from '../../features/map/PeakPoints';
import { mapLabels } from '../../features/map/presentation';

const HOME_POPUP_PADDING = [[12, 12], [12, 32]];

function FitPeaks({ peaks }) {
	const map = useMap();
	useEffect(() => {
		if (peaks.length) map.fitBounds(peaks.map((peak) => peak.point), { padding: [36, 36], maxZoom: 9, animate: false });
	}, [map, peaks]);
	return null;
}

// Loaded lazily by MapTeaser so Leaflet stays out of the homepage bundle.
export default function HomeMap({ peaks, lang }) {
	// One-finger drag would trap page scrolling on any touch screen (also hybrid laptops); +/− and pinch still work.
	const touch = window.matchMedia?.('(any-pointer: coarse)').matches;
	return (
		<MapContainer center={[49.5, 19]} zoom={5} scrollWheelZoom={false} dragging={!touch} zoomAnimation={false} markerZoomAnimation={false} fadeAnimation={false}>
			<TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
			<FitPeaks peaks={peaks} />
			<PeakPoints peaks={peaks} ui={mapLabels(lang)} popupPadding={HOME_POPUP_PADDING} />
		</MapContainer>
	);
}
