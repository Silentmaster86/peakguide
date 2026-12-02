import { useEffect } from 'react';

// Adds `is-visible` to `.home-reveal` blocks as they enter the viewport.
// Hidden styles apply only after `home-reveal-ready` is set, so content stays visible without JS or with reduced motion.
export function useReveal(rootRef) {
	useEffect(() => {
		const root = rootRef.current;
		if (!root || typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			});
		}, { rootMargin: '0px 0px -10% 0px' });
		root.querySelectorAll('.home-reveal').forEach((el) => observer.observe(el));
		root.classList.add('home-reveal-ready');
		return () => {
			observer.disconnect();
			root.classList.remove('home-reveal-ready');
		};
	}, [rootRef]);
}
