import { Link } from 'react-router-dom';
import SectionHeading, { HomeNotice } from './SectionHeading';

export default function FeaturedPeaks({ t, peaksState, peaks }) {
	const isLoading = peaksState?.status === 'loading';

	const isError = peaksState?.status === 'error';

	return (
		<section id='featured' className='home-section'>
			<SectionHeading
				eyebrow={t.featuredEyebrow}
				title={t.featuredTitle}
				subtitle={t.featuredSubtitle}
				action={
					<Link to='/peaks' className='home-section-link'>
						{t.seeAll} →
					</Link>
				}
			/>

			{isLoading ? (
				<FeaturedSkeleton />
			) : isError ? (
				<HomeNotice>
					<strong>{t.featuredErrorTitle}</strong>

					<span>{String(peaksState?.error || t.featuredErrorBody)}</span>
				</HomeNotice>
			) : peaks.length ? (
				<div className='featured-carousel'>
					{peaks.map((peak, index) => (
						<Link
							key={peak.slug}
							to={`/peaks/${peak.slug}`}
							className='featured-peak-card'
							onPointerMove={tilt}
							onPointerLeave={resetTilt}
						>
							<span className='featured-peak-glare' aria-hidden='true' />
							<div className='featured-peak-image' />

							<div className='featured-peak-overlay' />

							<span className='featured-peak-number'>
								{String(index + 1).padStart(2, '0')}
							</span>

							<div className='featured-peak-content'>
								<span className='featured-peak-location'>
									{peak.country_name || '—'}
									{peak.range_name ? ` · ${peak.range_name}` : ''}
								</span>

								<h3>{peak.peak_name || peak.name}</h3>

								<div className='featured-peak-footer'>
									<strong>
										{peak.elevation_m ? `${peak.elevation_m} m` : '—'}
									</strong>

									<span>{t.openDetails} →</span>
								</div>
							</div>
						</Link>
					))}
				</div>
			) : (
				<HomeNotice>{t.featuredEmpty}</HomeNotice>
			)}
		</section>
	);
}

function FeaturedSkeleton() {
	return (
		<div className='featured-carousel'>
			{Array.from({ length: 4 }).map((_, index) => (
				<div
					key={index}
					className='featured-peak-card featured-peak-skeleton'
				/>
			))}
		</div>
	);
}

function tilt(event) {
	if (event.pointerType !== 'mouse') return;
	const card = event.currentTarget;
	const rect = card.getBoundingClientRect();
	const x = (event.clientX - rect.left) / rect.width;
	const y = (event.clientY - rect.top) / rect.height;
	card.style.setProperty('--tilt-x', `${((0.5 - y) * 8).toFixed(2)}deg`);
	card.style.setProperty('--tilt-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
	card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
	card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
}

function resetTilt(event) {
	['--tilt-x', '--tilt-y'].forEach((name) => event.currentTarget.style.removeProperty(name));
}
