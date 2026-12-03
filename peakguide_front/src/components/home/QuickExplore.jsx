import { Link } from 'react-router-dom';

export default function QuickExplore({ t }) {
	const items = [
		{
			icon: '△',
			title: t.quickPeaks,
			body: t.quickPeaksBody,
			to: '/peaks',
		},
		{
			icon: '↗',
			title: t.quickTrails,
			body: t.quickTrailsBody,
			to: '/trails',
		},
		{
			icon: '◎',
			title: t.quickRanges,
			body: t.quickRangesBody,
			to: '/ranges',
		},
		{
			icon: '⌖',
			title: t.quickMap,
			body: t.quickMapBody,
			to: '/map',
		},
		{
			icon: '☀',
			title: t.quickWeather,
			body: t.quickWeatherBody,
			to: '/weather',
		},
		{
			icon: '⚑',
			title: t.quickTrailheads,
			body: t.quickTrailheadsBody,
			to: '/trailheads',
		},
	];

	return (
		<section className='home-quick-explore'>
			{items.map((item) =>
				item.to.startsWith('#') ? (
					<a key={item.title} href={item.to} className='home-quick-card'>
						<QuickExploreContent item={item} />
					</a>
				) : (
					<Link key={item.title} to={item.to} className='home-quick-card'>
						<QuickExploreContent item={item} />
					</Link>
				),
			)}
		</section>
	);
}

function QuickExploreContent({ item }) {
	return (
		<>
			<span className='home-quick-icon'>{item.icon}</span>

			<div>
				<strong>{item.title}</strong>
				<span>{item.body}</span>
			</div>

			<span className='home-quick-arrow'>→</span>
		</>
	);
}
