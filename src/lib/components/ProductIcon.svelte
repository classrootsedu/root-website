<script lang="ts">
	import type { Product } from '$lib/content/products';

	let {
		name,
		class: className = 'w-6 h-6'
	}: { name: Product['icon']; class?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.6"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'tutor'}
		<path d="M12 3 2 8l10 5 10-5-10-5Z" />
		<path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
		<path d="M22 8v6" />
	{:else if name === 'speech'}
		<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
		<path d="M5 11a7 7 0 0 0 14 0" />
		<path d="M12 18v3" />
	{:else if name === 'curriculum'}
		<circle cx="6" cy="6" r="2.5" />
		<circle cx="18" cy="6" r="2.5" />
		<circle cx="12" cy="18" r="2.5" />
		<path d="M7.6 8 11 15.7" />
		<path d="M16.4 8 13 15.7" />
		<path d="M8.5 6h7" />
	{:else if name === 'simulation'}
		<circle cx="12" cy="12" r="2.2" />
		<ellipse cx="12" cy="12" rx="10" ry="4.4" />
		<ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(60 12 12)" />
	{:else if name === 'operations'}
		<path d="M3 21h18" />
		<path d="M5 21V7l7-4 7 4v14" />
		<path d="M9.5 21v-5h5v5" />
		<path d="M9.5 11h5" />
	{:else}
		<path d="M4 5h16" />
		<path d="M4 12h10" />
		<path d="M4 19h7" />
		<path d="m17 12 4 3.5-4 3.5" />
	{/if}
</svg>
