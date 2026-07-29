<script lang="ts">
	/**
	 * ClassRoots mark: a branching node graph — roots below, growth above.
	 * Reads as both a learning tree and a knowledge graph at favicon size.
	 * `variant` scopes the gradient id so multiple marks can share a page.
	 */
	let {
		class: className = 'w-9 h-9 shrink-0',
		title = 'ClassRoots Edu',
		variant = 'nav'
	}: { class?: string; title?: string; variant?: string } = $props();

	const gradId = $derived(`cr-mark-${variant}`);
	const inkId = $derived(`cr-ink-${variant}`);
</script>

<svg
	class={className}
	viewBox="0 0 32 32"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	role="img"
	aria-label={title}
>
	<title>{title}</title>
	<defs>
		<linearGradient id={gradId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
			<stop stop-color="#2dd4bf" />
			<stop offset="0.52" stop-color="#6366f1" />
			<stop offset="1" stop-color="#c084fc" />
		</linearGradient>
		<linearGradient id={inkId} x1="8" y1="6" x2="24" y2="26" gradientUnits="userSpaceOnUse">
			<stop stop-color="#ffffff" />
			<stop offset="1" stop-color="#e6ecff" />
		</linearGradient>
	</defs>

	<rect x="1" y="1" width="30" height="30" rx="9" fill={`url(#${gradId})`} />
	<rect
		x="1"
		y="1"
		width="30"
		height="30"
		rx="9"
		fill="none"
		stroke="rgba(255,255,255,0.16)"
		stroke-width="1"
	/>

	<g
		stroke={`url(#${inkId})`}
		stroke-width="1.9"
		stroke-linecap="round"
		stroke-linejoin="round"
		fill="none"
		opacity="0.95"
	>
		<path d="M16 22.5V13.1" />
		<path d="M16 15.6 10.6 11.6" />
		<path d="M16 15.6 21.4 11.6" />
	</g>

	<g fill={`url(#${inkId})`}>
		<circle cx="16" cy="10.4" r="2.7" />
		<circle cx="9.7" cy="16.2" r="2.1" />
		<circle cx="22.3" cy="16.2" r="2.1" />
		<rect x="11.4" y="22.2" width="9.2" height="2.2" rx="1.1" opacity="0.9" />
	</g>
</svg>
