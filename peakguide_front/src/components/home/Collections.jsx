import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const UK_THREE_PEAKS_SLUGS = new Set([
	'ben-nevis',
	'scafell-pike',
	'yr-wyddfa',
]);

export default function Collections({ t, peaks }) {
	const kgpCount = peaks.filter((peak) => peak.is_korona === true).length;

	const threePeaksCount = peaks.filter((peak) =>
		UK_THREE_PEAKS_SLUGS.has(peak.slug)
	).length;

	const collections = [
		{
			id: 'kgp',
			title: t.collectionKgp,
			subtitle: t.collectionKgpSubtitle,
			soon: false,
			to: '/peaks?collection=kgp',
			count: kgpCount,
		},
		{
			id: 'three-peaks',
			title: t.collectionThreePeaks,
			subtitle: t.collectionThreePeaksSubtitle,
			soon: false,
			to: '/peaks?collection=three-peaks',
			count: threePeaksCount,
		},
		{
			id: 'carpathians',
			title: t.collectionCarpathians,
			subtitle: t.comingSoon,
			soon: true,
			to: null,
			count: null,
		},
		{
			id: 'china',
			title: t.collectionChina,
			subtitle: t.comingSoon,
			soon: true,
			to: null,
			count: null,
		},
	];

	return (
		<section className='home-section'>
			<SectionHeading
				eyebrow={t.collectionsEyebrow}
				title={t.collectionsTitle}
				subtitle={t.collectionsSubtitle}
			/>

			<div className='collections-grid'>
				{collections.map((collection, index) => {
					const className = [
						'collection-card',
						`collection-card-${index + 1}`,
						collection.soon ? 'is-disabled' : '',
					]
						.filter(Boolean)
						.join(' ');

					const content = (
						<>
							<div className='collection-card-overlay' />

							{collection.soon ? (
								<span className='home-glass-badge'>
									{t.comingSoon}
								</span>
							) : null}

							<div className='collection-card-content'>
								<h3>{collection.title}</h3>

								<p>{collection.subtitle}</p>

								{!collection.soon ? (
									<strong>{t.exploreCollection} →</strong>
								) : null}
							</div>
						</>
					);

					if (collection.soon || !collection.to) {
						return (
							<article
								key={collection.id}
								className={className}
							>
								{content}
							</article>
						);
					}

					return (
						<Link
							key={collection.id}
							to={collection.to}
							className={className}
						>
							{content}
						</Link>
					);
				})}
			</div>
		</section>
	);
}
