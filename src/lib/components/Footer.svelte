<script lang="ts">
	import Logo from './Logo.svelte';
	import { CONTACT_EMAIL, FOOTER_LINKS, SITE_TAGLINE } from '$lib/content/site';

	const year = new Date().getFullYear();
	const groups = Object.entries(FOOTER_LINKS);
</script>

<footer class="border-t border-[#1b1f2e] bg-[#08090f]">
	<div class="section !py-14">
		<div class="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
			<div class="col-span-2 md:col-span-1">
				<a href="/" class="mb-4 flex items-center gap-2.5" aria-label="ClassRoots Edu home">
					<Logo class="h-8 w-8 shrink-0" variant="footer" />
					<span class="text-base font-bold tracking-tight">
						ClassRoots&nbsp;<span class="gradient-text">Edu</span>
					</span>
				</a>
				<p class="max-w-xs text-sm leading-relaxed text-[#8b93ab]">
					{SITE_TAGLINE}. Building the adaptive tutoring, curriculum intelligence and school
					systems that classrooms depend on.
				</p>
				<a
					href="mailto:{CONTACT_EMAIL}"
					class="mt-5 inline-block text-sm font-medium text-[#2dd4bf] transition-colors hover:text-white"
				>
					{CONTACT_EMAIL}
				</a>
			</div>

			{#each groups as [heading, links] (heading)}
				<div>
					<h2 class="mb-4 text-xs font-semibold tracking-[0.12em] text-white uppercase">
						{heading}
					</h2>
					<ul class="space-y-2.5">
						{#each links as link (link.href)}
							<li>
								<a
									href={link.href}
									class="text-sm text-[#8b93ab] transition-colors hover:text-[#2dd4bf]"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div
			class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#1b1f2e] pt-7 md:flex-row"
		>
			<p class="text-sm text-[#8b93ab]">
				&copy; {year} ClassRoots Edu. All rights reserved.
			</p>
			<p class="text-sm text-[#8b93ab]">Built for learners, teachers and the schools behind them.</p>
		</div>
	</div>
</footer>
