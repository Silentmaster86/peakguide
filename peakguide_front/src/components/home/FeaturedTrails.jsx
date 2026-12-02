import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadProfile, profileMatches, reviewedProfile } from '../../features/elevation/profile';
import SectionHeading from './SectionHeading';
import { getTrailName, profilePath } from './helpers';

export default function FeaturedTrails({ t, trails }) {
	const featuredTrails = trails.slice(0, 3);

	if (!featuredTrails.length) return null;

	return (
		<section className='home-section'>
			<SectionHeading
				eyebrow={t.trailsEyebrow}
				title={t.trailsTitle}
				subtitle={t.trailsSubtitle}
				action={
					<Link to='/trails' className='home-section-link'>
						{t.seeAllTrails} →
					</Link>
				}
			/>

			<div className='home-trails-grid'>
				{featuredTrails.map((trail) => (
					<Link
						key={trail.id}
						to={`/peaks/${trail.peak_slug}?tab=trails&trail=${encodeURIComponent(trail.slug)}`}
						className='home-trail-card catalogue-card'
					>
						<div className='home-trail-top'>
							<div>
								<span className='home-trail-location'>
									{trail.country_name || t.trailFallbackCountry}
									{trail.range_name ? ` · ${trail.range_name}` : ''}
								</span>

								<h3>{getTrailName(trail)}</h3>

								{trail.peak_name ? <p>{trail.peak_name}</p> : null}
							</div>

							{trail.difficulty ? (
								<strong className='home-trail-difficulty'>
									{t.difficulty(trail.difficulty)}
								</strong>
							) : null}
						</div>

						<ProfileSpark trail={trail} />

						<div className='home-trail-stats'>
							<span>
								<b>{trail.distance_km || '—'}</b> km
							</span>

							<span>
								<b>{trail.elevation_gain_m || '—'}</b> m ↑
							</span>

							<span>
								<b>{t.duration(trail.time_min)}</b>
							</span>
						</div>

						<div className='home-trail-link'>{t.viewTrail} →</div>
					</Link>
				))}
			</div>
		</section>
	);
}

function ProfileSpark({ trail }) {
	const [loaded, setLoaded] = useState({ trail: null, path: null });

	useEffect(() => {
		if (!reviewedProfile(trail)) return undefined;
		let active = true;
		loadProfile(trail.slug)
			.then((data) => { if (active && profileMatches(data, trail)) setLoaded({ trail, path: profilePath(data) }); })
			.catch(() => {});
		return () => { active = false; };
	}, [trail]);

	if (loaded.trail !== trail || !loaded.path) return null;

	return (
		<svg className='home-trail-profile' viewBox='0 0 300 60' preserveAspectRatio='none' aria-hidden='true' focusable='false'>
			<path pathLength='1' d={loaded.path} />
		</svg>
	);
}
