import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { mapIcon } from './presentation';

function FitPoints({ points }) {
	const map = useMap();
	useEffect(() => {
		if (points.length) map.fitBounds(points.map((point) => point.coords), { padding: [36, 36], maxZoom: 12, animate: false });
	}, [map, points]);
	return null;
}

// Loaded lazily by TrailheadsPage so Leaflet stays out of the page bundle.
export default function TrailheadsMap({ points, labels }) {
	const touch = window.matchMedia?.('(any-pointer: coarse)').matches;
	return (
		<MapContainer center={[50, 15]} zoom={5} scrollWheelZoom={false} dragging={!touch} zoomAnimation={false} markerZoomAnimation={false} fadeAnimation={false}>
			<TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
			<FitPoints points={points} />
			{points.map((point) => (
				<Marker key={point.id} position={point.coords} icon={mapIcon(point.kind === 'transport' ? 'poi' : point.kind)} title={point.name} keyboard>
					<Popup>
						<div className='pg-map-popup'>
							<span className='pg-map-result-kind'>{labels.kinds[point.kind]}</span>
							<strong>{point.name}</strong>
							{point.peakName && <Link to={`/peaks/${point.peakSlug}?tab=pois`}>{point.peakName}</Link>}
							<a href={point.mapsUrl} target='_blank' rel='noopener noreferrer'>{labels.openMap}</a>
						</div>
					</Popup>
				</Marker>
			))}
		</MapContainer>
	);
}
