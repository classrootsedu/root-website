<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import CtaPanel from '$lib/components/CtaPanel.svelte';
	import ProductIcon from '$lib/components/ProductIcon.svelte';
	import { inview } from '$lib/actions/inview';
	import { PRODUCTS } from '$lib/content/products';
</script>

<Seo
	title="Platform"
	description="The ClassRoots Edu platform: AI Tutor, speech and language assessment, curriculum intelligence, interactive simulations, school operations and teacher tooling."
/>

<PageHeader
	eyebrow="Platform"
	title="Everything a classroom needs, wired to one learning record"
	lede="Six products that share a single model of what each learner knows. Adaptive tutoring on the front, institutional infrastructure underneath."
/>

<div class="section">
	<nav aria-label="Platform sections" class="flex flex-wrap gap-2">
		{#each PRODUCTS as product (product.id)}
			<a
				href="#{product.id}"
				class="rounded-full border border-[#1b1f2e] px-4 py-2 text-sm text-[#a4acc4] transition-colors hover:border-[#2dd4bf]/40 hover:text-[#2dd4bf]"
			>
				{product.name}
			</a>
		{/each}
	</nav>
</div>

{#each PRODUCTS as product, i (product.id)}
	<section
		id={product.id}
		class="lazy-section border-t border-[#1b1f2e]"
		class:bg-[#08090f]={i % 2 === 1}
	>
		<div class="section">
			<div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
				<div use:inview>
					<div class="mb-5 flex items-center gap-3">
						<span
							class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1b1f2e] bg-[rgba(45,212,191,0.08)] text-[#2dd4bf]"
						>
							<ProductIcon name={product.icon} class="h-5 w-5" />
						</span>
						<span class="text-[0.75rem] font-semibold tracking-[0.1em] text-[#8b93ab] uppercase">
							{product.category}
						</span>
					</div>

					<h2 class="text-[clamp(1.625rem,3.5vw,2.375rem)] leading-tight font-bold tracking-tight">
						{product.name}
					</h2>
					<p class="mt-4 text-[1.0625rem] leading-relaxed text-[#a4acc4]">{product.summary}</p>
					<p class="mt-4 leading-relaxed text-[#8b93ab]">{product.detail}</p>

					<div class="mt-7 flex flex-wrap gap-2">
						{#each product.modules as mod (mod)}
							<span
								class="rounded-md border border-[#1b1f2e] bg-[rgba(255,255,255,0.02)] px-2.5 py-1 font-mono text-xs text-[#8b93ab]"
							>
								{mod}
							</span>
						{/each}
					</div>
				</div>

				<div use:inview={{ delay: 100 }} class="glass-card">
					<h3 class="mb-5 text-xs font-semibold tracking-[0.12em] text-white uppercase">
						Capabilities
					</h3>
					<ul class="space-y-4">
						{#each product.capabilities as capability (capability)}
							<li class="flex gap-3">
								<svg
									class="mt-1 h-4 w-4 shrink-0 text-[#2dd4bf]"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.6"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
								>
									<path d="m4 12.5 5 5L20 6.5" />
								</svg>
								<span class="text-[0.9375rem] leading-relaxed text-[#a4acc4]">{capability}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>
{/each}

<CtaPanel
	title="Want a closer look?"
	body="We can walk you through any part of the platform, from the tutoring loop to the data model underneath it."
/>
