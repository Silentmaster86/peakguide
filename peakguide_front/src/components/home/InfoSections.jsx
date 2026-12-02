import SectionHeading from './SectionHeading';

export function WhyPeakGuide({ t }) {
	return (
		<section id='why' className='home-section home-why'>
			<SectionHeading
				eyebrow={t.whyEyebrow}
				title={t.whyTitle}
				subtitle={t.whySubtitle}
			/>

			<div className='home-why-grid'>
				{t.whyCards.map((card, index) => (
					<article key={card.title} className='home-why-card'>
						<span className='home-why-number'>0{index + 1}</span>

						<h3>{card.title}</h3>

						<p>{card.body}</p>
					</article>
				))}
			</div>
		</section>
	);
}


export function HowItWorks({ t }) {
	return (
		<section id='how' className='home-section home-how'>
			<SectionHeading
				eyebrow={t.howEyebrow}
				title={t.howTitle}
				subtitle={t.howSubtitle}
			/>

			<div className='home-how-grid'>
				{t.steps.map((step) => (
					<article key={step.n} className='home-how-step'>
						<span>{step.n}</span>

						<div>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}


export function Faq({ t }) {
	return (
		<section id='faq' className='home-section home-faq'>
			<SectionHeading
				eyebrow={t.faqEyebrow}
				title={t.faqTitle}
				subtitle={t.faqSubtitle}
			/>

			<div className='home-faq-list'>
				{t.faq.map((item) => (
					<details key={item.q} className='home-faq-item'>
						<summary>
							<span>{item.q}</span>
							<span aria-hidden='true'>+</span>
						</summary>

						<p>{item.a}</p>
					</details>
				))}
			</div>
		</section>
	);
}
