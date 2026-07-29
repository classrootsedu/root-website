<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import { inview } from '$lib/actions/inview';
	import { CONTACT_EMAIL } from '$lib/content/site';

	const reasons = [
		{
			title: 'Schools and institutions',
			body: 'Evaluating the platform for your learners, or exploring a pilot programme.'
		},
		{
			title: 'Grants and funding',
			body: 'Reviewing us for a grant, accelerator or funding programme and need documentation.'
		},
		{
			title: 'Partnerships and research',
			body: 'Working on learning outcomes and looking for a technical collaborator.'
		},
		{
			title: 'Platform and API access',
			body: 'Integrating with our curriculum, tutoring or speech assessment services.'
		}
	];
</script>

<Seo
	title="Contact"
	description="Get in touch with ClassRoots Edu at devs@classrootsedu.com — for school pilots, grant and funding review, research partnerships or platform access."
/>

<PageHeader
	eyebrow="Contact"
	title="Talk to the team building it"
	lede="One inbox, read by the people who work on the platform. No routing forms, no ticket queue."
/>

<section class="lazy-section">
	<div class="section">
		<div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
			<div use:inview>
				<div class="glass-card !p-[clamp(1.75rem,4vw,2.75rem)]">
					<p class="text-xs font-semibold tracking-[0.12em] text-[#8b93ab] uppercase">
						Email us directly
					</p>
					<a
						href="mailto:{CONTACT_EMAIL}"
						class="mt-3 block text-[clamp(1.25rem,3.2vw,1.875rem)] font-bold tracking-tight break-all text-white transition-colors hover:text-[#2dd4bf]"
					>
						{CONTACT_EMAIL}
					</a>
					<p class="mt-5 leading-relaxed text-[#a4acc4]">
						We read everything that arrives here and aim to reply within two business days. If your
						message is time-sensitive, say so in the subject line.
					</p>

					<a href="mailto:{CONTACT_EMAIL}" class="btn-glow mt-8 w-full sm:w-auto">
						Compose an email
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M5 12h13M13 6l6 6-6 6" />
						</svg>
					</a>
				</div>

				<div
					use:inview={{ delay: 80 }}
					class="mt-5 rounded-2xl border border-[#1b1f2e] bg-[rgba(13,16,26,0.5)] p-6"
				>
					<h2 class="text-sm font-semibold text-white">Verification and compliance requests</h2>
					<p class="mt-2 text-[0.9375rem] leading-relaxed text-[#8b93ab]">
						For domain verification, security questionnaires, data-processing terms or programme
						eligibility documents, email the address above with the requirement and we will return
						the paperwork directly.
					</p>
				</div>
			</div>

			<div>
				<h2 class="mb-5 text-xs font-semibold tracking-[0.12em] text-white uppercase">
					What people usually write about
				</h2>
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{#each reasons as reason, i (reason.title)}
						<div use:inview={{ delay: (i % 2) * 90 }} class="glass-card !p-6">
							<h3 class="text-base font-semibold tracking-tight text-white">{reason.title}</h3>
							<p class="mt-2 text-[0.9375rem] leading-relaxed text-[#a4acc4]">{reason.body}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
