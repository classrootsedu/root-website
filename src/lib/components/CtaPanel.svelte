<script lang="ts">
	import { CONTACT_EMAIL } from '$lib/content/site';
	import { inview } from '$lib/actions/inview';

	let {
		title = 'Building something for learners?',
		body = 'Whether you are evaluating our platform, exploring a research partnership, or reviewing us for a grant programme, we will get you what you need.'
	}: { title?: string; body?: string } = $props();
</script>

<section class="lazy-section">
	<div class="section">
		<div
			use:inview
			class="glass-card relative overflow-hidden !p-[clamp(2rem,5vw,3.5rem)] text-center"
		>
			<div class="glow-orb -top-20 left-1/2 h-64 w-64 -translate-x-1/2 bg-[#6366f1]/20" aria-hidden="true"></div>
			<div class="relative z-10">
				<h2 class="text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold tracking-tight">{title}</h2>
				<p class="mx-auto mt-4 max-w-xl text-[#a4acc4]">{body}</p>
				<div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<a href="/contact" class="btn-glow w-full max-w-[16rem] sm:w-auto">Get in touch</a>
					<a href="mailto:{CONTACT_EMAIL}" class="btn-outline w-full max-w-[16rem] sm:w-auto">
						{CONTACT_EMAIL}
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
