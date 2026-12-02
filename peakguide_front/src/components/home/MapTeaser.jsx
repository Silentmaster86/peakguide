import { Link } from 'react-router-dom';

export default function MapTeaser({ t }) {
	return (
		<section id='map' className='map-teaser'>
			<div className='map-teaser-overlay' />

			<div className='map-teaser-content'>
				<span>{t.mapEyebrow}</span>

				<h2>{t.mapTitle}</h2>

				<p>{t.mapSubtitle}</p>

				<Link to='/map' className='map-teaser-button'>{t.mapComingSoon}</Link>
			</div>
		</section>
	);
}
