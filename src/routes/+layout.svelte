<script lang="ts">
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { SITE_NAME, SITE_URL, CONTACT_EMAIL, SITE_DESCRIPTION } from '$lib/content/site';

	let { children } = $props();

	const organizationSchema = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'EducationalOrganization',
		'@id': `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: SITE_URL,
		description: SITE_DESCRIPTION,
		logo: `${SITE_URL}/favicon.svg`,
		image: `${SITE_URL}/og-cover.png`,
		knowsAbout: [
			'AI tutoring systems',
			'Adaptive learning',
			'Speech and pronunciation assessment',
			'Curriculum knowledge graphs',
			'Retrieval-augmented generation',
			'School management platforms'
		],
		contactPoint: [
			{
				'@type': 'ContactPoint',
				contactType: 'technical support',
				email: CONTACT_EMAIL,
				areaServed: 'Worldwide',
				availableLanguage: ['English']
			}
		]
	});
</script>

<svelte:head>
	<meta name="theme-color" content="#06070d" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${organizationSchema}</script>`}
</svelte:head>

<a href="#main" class="skip-link">Skip to content</a>

<Nav />

<main id="main" class="min-w-0 pt-[var(--nav-h)]">
	{@render children()}
</main>

<Footer />
