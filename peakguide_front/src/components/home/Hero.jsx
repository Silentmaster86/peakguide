import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Hero({ t, peaksCount, trailsCount, countriesCount, search }) {
	const ref = useRef(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
		let frame = 0;
		const update = () => {
			frame = 0;
			el.style.setProperty('--hero-shift', `${Math.min(window.scrollY, el.offsetHeight) * 0.3}px`);
		};
		const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(frame);
		};
	}, []);

	const words = String(t.title).split(' ');

	return (
		<section ref={ref} className='home-hero' aria-label='Welcome'>
			<div className='home-hero-bg' aria-hidden='true'>
				<div className='home-hero-media'><div className='home-hero-image' /></div>
				<div className='home-hero-overlay' />
				<div className='home-hero-clouds'><span /><span /><span /></div>
			</div>

			<div className='home-hero-content'>
				<div className='home-hero-kicker'>{t.kicker}</div>

				<h1 className='home-hero-title'>
					{words.map((word, index) => (
						<span key={index}>{index > 0 && ' '}<span className='home-hero-word' style={{ '--i': index }}>{word}</span></span>
					))}
				</h1>

				<p className='home-hero-lead'>{t.subtitle}</p>

				{search}

				<div className='home-hero-actions'>
					<Link to='/peaks' className='home-hero-cta home-hero-cta--primary'>
						{t.explorePeaks}
						<span aria-hidden='true'>→</span>
					</Link>

					<Link to='/trails' className='home-hero-cta home-hero-cta--secondary'>
						{t.exploreTrails}
						<span aria-hidden='true'>→</span>
					</Link>
				</div>

				<div className='home-hero-stats'>
					<HeroStat value={peaksCount} label={t.countNoun(peaksCount, 'peaks')} />
					<HeroStat value={trailsCount} label={t.countNoun(trailsCount, 'trails')} />
					<HeroStat value={countriesCount} label={t.countNoun(countriesCount, 'countries')} />
				</div>
			</div>

			<span className='home-hero-scroll' aria-hidden='true' />
		</section>
	);
}

function HeroStat({ value, label }) {
	return (
		<div className='home-hero-stat'>
			<strong>{value}</strong>
			<span>{label}</span>
		</div>
	);
}
