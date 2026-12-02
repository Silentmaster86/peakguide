import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

export default function ExploreCountries({ countries, t }) {
	const allCountries = countries.map((country) => ({
		...country,
		available: true,
	}));

	return (
		<section className='home-section'>
			<SectionHeading
				eyebrow={t.discoverEyebrow}
				title={t.countriesTitle}
				subtitle={t.countriesSubtitle}
			/>

			<div className='country-showcase'>
				{allCountries.map((country) => (
					<CountryCard
						key={country.slug}
						country={country}
						t={t}
					/>
				))}
			</div>
		</section>
	);
}

function CountryCard({ country, t }) {
	const content = (
		<>
			<div className='country-card-overlay' />

			{!country.available ? (
				<span className='home-glass-badge'>{t.comingSoon}</span>
			) : null}

			<div className='country-card-content'>
				<span className='country-card-kicker'>
					{country.available
						? t.count(country.peaksCount, 'peaks')
						: t.futureDestination}
				</span>

				<h3>{country.name}</h3>

				{country.available ? (
					<span className='country-card-meta'>
						{t.count(country.rangesCount, 'ranges')}
					</span>
				) : null}

				<strong>
					{country.available ? `${t.exploreCountry} →` : t.comingSoon}
				</strong>
			</div>
		</>
	);

	const className = [
		'country-showcase-card',
		`country-card-${country.slug}`,
		!country.available ? 'is-disabled' : '',
	]
		.filter(Boolean)
		.join(' ');

	if (!country.available) {
		return <article className={className}>{content}</article>;
	}

	return (
		<Link to={`/peaks?country=${country.slug}`} className={className}>
			{content}
		</Link>
	);
}
