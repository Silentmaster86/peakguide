export default function SectionHeading({ eyebrow, title, subtitle, action }) {
	return (
		<header className='home-section-heading'>
			<div>
				{eyebrow ? <div className='home-section-eyebrow'>{eyebrow}</div> : null}

				<h2>{title}</h2>

				{subtitle ? <p>{subtitle}</p> : null}
			</div>

			{action ? <div className='home-section-action'>{action}</div> : null}
		</header>
	);
}

export function HomeNotice({ children }) {
	return <div className='home-notice'>{children}</div>;
}
