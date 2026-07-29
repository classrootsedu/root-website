<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | ClassRoots Edu</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="relative overflow-hidden">
	<div class="grid-bg absolute inset-0" aria-hidden="true"></div>
	<div class="glow-orb top-[-8rem] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 bg-[#6366f1]/14" aria-hidden="true"></div>

	<div class="section relative z-10 !py-28 text-center">
		<p class="gradient-text text-[clamp(3.5rem,12vw,7rem)] leading-none font-extrabold tracking-tight">
			{page.status}
		</p>
		<h1 class="mt-4 text-[clamp(1.5rem,4vw,2.25rem)] font-bold tracking-tight">
			{page.status === 404 ? 'We could not find that page' : 'Something went wrong'}
		</h1>
		<p class="mx-auto mt-4 max-w-md text-[#a4acc4]">
			{page.status === 404
				? 'The page may have moved, or the link that brought you here may be out of date.'
				: page.error?.message || 'Please try again in a moment.'}
		</p>
		<div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
			<a href="/" class="btn-glow w-full max-w-[15rem] sm:w-auto">Back to home</a>
			<a href="/platform" class="btn-outline w-full max-w-[15rem] sm:w-auto">Explore the platform</a>
		</div>
	</div>
</section>
