<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import CtaPanel from '$lib/components/CtaPanel.svelte';
	import { inview } from '$lib/actions/inview';

	const beliefs = [
		{
			title: 'Attention is the scarce resource',
			body: 'A teacher with forty learners cannot give each of them an hour. Software can carry the repetitive part of instruction so the human hours go where they actually change an outcome.'
		},
		{
			title: 'Personalised means responsive',
			body: 'Personalisation is not a name field in a template. It is the system noticing that a learner missed the same prerequisite twice and doing something different about it.'
		},
		{
			title: 'Infrastructure decides whether AI lands',
			body: 'Most classroom AI fails on enrolment records, content pipelines and access control — not on the model. We build both halves because only the pair works.'
		}
	];

	const focus = [
		{ label: 'Adaptive tutoring', detail: 'Conversational instruction that adjusts to demonstrated understanding' },
		{ label: 'Language acquisition', detail: 'Speech assessment and guided practice for spoken English' },
		{ label: 'Curriculum intelligence', detail: 'Standards-aligned knowledge graphs that ground every AI response' },
		{ label: 'School infrastructure', detail: 'Multi-tenant platforms for enrolment, content and reporting' }
	];
</script>

<Seo
	title="About"
	description="ClassRoots Edu is an education technology company building AI-native learning systems — adaptive tutoring, speech assessment, curriculum intelligence and the school infrastructure underneath them."
/>

<PageHeader
	eyebrow="About us"
	title="We build the systems that let teaching scale without flattening it"
	lede="ClassRoots Edu is an education technology company. We work on adaptive tutoring, language acquisition, curriculum intelligence and the institutional software that carries them."
/>

<section class="lazy-section">
	<div class="section">
		<div class="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
			<div use:inview class="rich-text">
				<h2 class="!mt-0">Why we exist</h2>
				<p>
					Every learner who falls behind falls behind for a specific reason — a prerequisite they
					never solidified, a sound they cannot hear the difference in, a concept that was
					explained once in a way that did not land for them. Those reasons are knowable. What has
					been missing is a system with enough attention to find them at scale.
				</p>
				<p>
					That is the problem we work on. Not content delivery, which is largely solved, but
					<strong>diagnosis and response</strong> — building software that can tell the difference between
					a learner who is guessing and one who understands, and that changes what happens next accordingly.
				</p>

				<h2>What we work on</h2>
				<p>
					Our products span the full path from a spoken sentence to an institutional report: a
					conversational tutor that teaches live, speech models that score pronunciation to the
					phoneme, a curriculum graph that keeps AI output on syllabus, interactive simulations for
					concepts that resist words, and the multi-tenant platform schools run their operations on.
				</p>

				<h2>How we work</h2>
				<p>
					Small teams, real deployments, and a strong preference for measurable claims over
					impressive demos. Where we cannot yet evaluate something rigorously, we say so rather
					than shipping it into a classroom and hoping.
				</p>
			</div>

			<div class="space-y-5">
				<div use:inview={{ delay: 80 }} class="glass-card">
					<h2 class="mb-5 text-xs font-semibold tracking-[0.12em] text-white uppercase">
						Areas of focus
					</h2>
					<ul class="space-y-5">
						{#each focus as item (item.label)}
							<li>
								<p class="text-[0.9375rem] font-semibold text-white">{item.label}</p>
								<p class="mt-1 text-sm leading-relaxed text-[#8b93ab]">{item.detail}</p>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="lazy-section border-t border-[#1b1f2e] bg-[#08090f]">
	<div class="section">
		<div use:inview class="mb-11 max-w-2xl">
			<p class="pill mb-5">What we believe</p>
			<h2 class="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold tracking-tight">
				Three convictions that shape the product
			</h2>
		</div>

		<div class="grid grid-cols-1 gap-5 md:grid-cols-3">
			{#each beliefs as belief, i (belief.title)}
				<div use:inview={{ delay: i * 90 }} class="glass-card">
					<h3 class="text-lg font-semibold tracking-tight text-white">{belief.title}</h3>
					<p class="mt-3 text-[0.9375rem] leading-relaxed text-[#a4acc4]">{belief.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<CtaPanel
	title="Working on something adjacent?"
	body="We are open to research collaborations, school pilots and partnerships with organisations working on learning outcomes."
/>
