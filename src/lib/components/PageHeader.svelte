<script lang="ts">
	let {
		eyebrow,
		title,
		lede
	}: { eyebrow: string; title: string; lede?: string } = $props();
</script>

<section class="relative overflow-hidden border-b border-[#1b1f2e]">
	<div class="grid-bg absolute inset-0 opacity-70"></div>
	<div
		class="glow-orb -top-24 left-1/4 h-72 w-72 bg-[#2dd4bf]/12"
		aria-hidden="true"
	></div>
	<div class="section relative z-10 !pt-16 !pb-14">
		<p class="pill mb-5">{eyebrow}</p>
		<h1 class="max-w-3xl text-[clamp(2rem,5vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight">
			{title}
		</h1>
		{#if lede}
			<p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#a4acc4]">{lede}</p>
		{/if}
	</div>
</section>
