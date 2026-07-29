<script lang="ts">
	import { page } from '$app/state';
	import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '$lib/content/site';

	let {
		title,
		description = SITE_DESCRIPTION,
		noindex = false
	}: { title: string; description?: string; noindex?: boolean } = $props();

	const fullTitle = $derived(
		title === SITE_NAME ? `${SITE_NAME} | AI-Native Learning Infrastructure` : `${title} | ${SITE_NAME}`
	);

	const canonical = $derived(
		`${SITE_URL}${page.url.pathname === '/' ? '' : page.url.pathname.replace(/\/$/, '')}`
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="{SITE_URL}/og-cover.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@ClassRootsEdu" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="{SITE_URL}/og-cover.png" />

	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
	{/if}
</svelte:head>
