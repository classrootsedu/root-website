<script lang="ts">
	import { inview } from '$lib/actions/inview';
	import ProductIcon from '$lib/components/ProductIcon.svelte';
	import { PRODUCTS } from '$lib/content/products';
</script>

<section class="lazy-section relative border-t border-[#1b1f2e]">
	<div class="section">
		<div use:inview class="max-w-2xl">
			<p class="pill mb-5">The platform</p>
			<h2 class="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-bold tracking-tight">
				Six systems, one learning record
			</h2>
			<p class="mt-4 text-[1.0625rem] leading-relaxed text-[#a4acc4]">
				Each product solves a distinct problem, and every one of them reads and writes to the same
				model of what a learner knows. That shared record is what makes the adaptation real rather
				than cosmetic.
			</p>
		</div>

		<div class="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#each PRODUCTS as product, i (product.id)}
				<a
					use:inview={{ delay: (i % 3) * 80 }}
					href="/platform#{product.id}"
					class="glass-card group flex flex-col"
				>
					<div
						class="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1b1f2e] bg-[rgba(45,212,191,0.08)] text-[#2dd4bf] transition-colors group-hover:border-[#2dd4bf]/40"
					>
						<ProductIcon name={product.icon} class="h-5 w-5" />
					</div>
					<p class="text-[0.75rem] font-semibold tracking-[0.1em] text-[#8b93ab] uppercase">
						{product.category}
					</p>
					<h3 class="mt-1.5 text-xl font-bold tracking-tight text-white">{product.name}</h3>
					<p class="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[#a4acc4]">
						{product.summary}
					</p>
					<span
						class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2dd4bf] transition-transform group-hover:translate-x-0.5"
					>
						Learn more
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M5 12h13M13 6l6 6-6 6" />
						</svg>
					</span>
				</a>
			{/each}
		</div>
	</div>
</section>
