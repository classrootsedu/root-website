<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import CtaPanel from '$lib/components/CtaPanel.svelte';
	import Hero from '$lib/sections/Hero.svelte';
	import ProductGrid from '$lib/sections/ProductGrid.svelte';
	import HowItWorks from '$lib/sections/HowItWorks.svelte';
	import Principles from '$lib/sections/Principles.svelte';
	import { SITE_NAME } from '$lib/content/site';
</script>

<Seo title={SITE_NAME} />

<Hero />
<ProductGrid />
<HowItWorks />
<Principles />
<CtaPanel />
