/**
 * Reveal an element the first time it scrolls into view.
 *
 * Content must never be able to get stuck hidden, so the hidden state is only
 * applied when we can guarantee a way back out of it: the observer, or a
 * timeout backstop if the observer never fires.
 */
const REVEAL_BACKSTOP_MS = 2500;

export function inview(
	node: HTMLElement,
	params: { class?: string; threshold?: number; delay?: number } = {}
) {
	const animClass = params.class ?? 'animate-fade-up';
	const threshold = params.threshold ?? 0.08;

	if (typeof IntersectionObserver === 'undefined') return;

	if (params.delay) node.style.animationDelay = `${params.delay}ms`;

	let revealed = false;

	// Class rather than inline style, so hydration does not flash the content.
	node.classList.add('inview-hidden');

	function reveal(animate: boolean) {
		if (revealed) return;
		revealed = true;
		node.classList.remove('inview-hidden');
		if (animate) node.classList.add(animClass);
		window.clearTimeout(backstop);
		observer.disconnect();
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) reveal(true);
			}
		},
		{ threshold, rootMargin: '0px 0px -40px 0px' }
	);

	// If the observer never reports (deferred layout, background tab, an
	// element that never quite hits the threshold), show the content anyway.
	const backstop = window.setTimeout(() => reveal(false), REVEAL_BACKSTOP_MS);

	observer.observe(node);

	return {
		destroy() {
			window.clearTimeout(backstop);
			observer.disconnect();
		}
	};
}
