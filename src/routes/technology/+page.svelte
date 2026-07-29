<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import CtaPanel from '$lib/components/CtaPanel.svelte';
	import { inview } from '$lib/actions/inview';

	const layers = [
		{
			name: 'Knowledge layer',
			body: 'A curriculum graph of concepts, prerequisites, objectives and assessment items, aligned to board and grade. Retrieval is scoped to this graph, which is what keeps generated explanations on syllabus.',
			tags: ['Concept graph', 'Standards alignment', 'Grounded retrieval', 'Content versioning']
		},
		{
			name: 'Reasoning layer',
			body: 'Language models with tool access, running against the knowledge layer. Tools let the tutor drive simulations, pull assessment items, and check the learner record before deciding what to say next.',
			tags: ['Tool calling', 'RAG pipelines', 'Session planning', 'Guardrails']
		},
		{
			name: 'Learner model',
			body: 'Bayesian knowledge tracing maintains a probability of mastery per concept, updated from answers, speech attempts, hesitation and applet interactions. Prerequisite gaps surface before they compound.',
			tags: ['Mastery estimates', 'Prerequisite detection', 'Interaction telemetry']
		},
		{
			name: 'Realtime layer',
			body: 'Streaming voice in both directions with sub-second turnaround, so a lesson feels like a conversation rather than a request-response cycle. Session state survives reconnects and device switches.',
			tags: ['Streaming speech', 'Duplex audio', 'Event sync', 'Resumable sessions']
		},
		{
			name: 'Speech layer',
			body: 'Pronunciation assessment scoring accuracy, fluency and completeness down to the phoneme, plus generated reference audio so a learner can hear the target immediately after their attempt.',
			tags: ['Phoneme scoring', 'Prosody metrics', 'Speech synthesis']
		},
		{
			name: 'Platform layer',
			body: 'Multi-tenant institution and enrolment management, content publishing, role-based access, bulk import and scheduled export. The unglamorous infrastructure that makes the rest deployable in a real school.',
			tags: ['Multi-tenant', 'RBAC', 'Content pipelines', 'Reporting exports']
		}
	];

	const practices = [
		'Infrastructure defined as code and deployed through reviewed pipelines',
		'Encryption in transit and at rest across every learner-facing service',
		'Tenant isolation enforced at the data layer, not just the API surface',
		'Role-scoped access for administrators, instructors and learners',
		'Structured evaluation of model output before it reaches a classroom',
		'Observability on latency, error rates and generation quality in production'
	];
</script>

<Seo
	title="Technology"
	description="How ClassRoots Edu builds AI for classrooms: a curriculum knowledge graph, tool-calling language models, Bayesian learner modelling, realtime voice and a multi-tenant school platform."
/>

<PageHeader
	eyebrow="Technology"
	title="How we build AI that is safe to put in front of a child"
	lede="Six layers, each with a narrow job. The interesting engineering is in the constraints — keeping a generative system grounded, measurable and interruptible."
/>

<section class="lazy-section">
	<div class="section">
		<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
			{#each layers as layer, i (layer.name)}
				<article use:inview={{ delay: (i % 2) * 90 }} class="glass-card">
					<div class="flex items-baseline gap-3">
						<span class="gradient-text text-sm font-bold">0{i + 1}</span>
						<h2 class="text-xl font-bold tracking-tight text-white">{layer.name}</h2>
					</div>
					<p class="mt-3 text-[0.9375rem] leading-relaxed text-[#a4acc4]">{layer.body}</p>
					<div class="mt-5 flex flex-wrap gap-2">
						{#each layer.tags as tag (tag)}
							<span
								class="rounded-md border border-[#1b1f2e] bg-[rgba(255,255,255,0.02)] px-2.5 py-1 text-xs text-[#8b93ab]"
							>
								{tag}
							</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="lazy-section border-t border-[#1b1f2e] bg-[#08090f]">
	<div class="section">
		<div class="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
			<div use:inview>
				<p class="pill mb-5">Engineering practice</p>
				<h2 class="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold tracking-tight">
					Built to be operated, audited and handed over
				</h2>
				<p class="mt-4 leading-relaxed text-[#a4acc4]">
					Schools cannot run on a prototype. Everything we ship is designed for the day it is
					someone else's responsibility to keep running.
				</p>
			</div>

			<ul use:inview={{ delay: 100 }} class="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{#each practices as practice (practice)}
					<li class="flex gap-3 rounded-xl border border-[#1b1f2e] bg-[rgba(13,16,26,0.5)] p-4">
						<svg
							class="mt-0.5 h-4 w-4 shrink-0 text-[#818cf8]"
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
						<span class="text-[0.9375rem] leading-relaxed text-[#a4acc4]">{practice}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<CtaPanel
	title="Reviewing our technical approach?"
	body="Happy to go deeper on architecture, evaluation methodology or data handling for grant, partnership or procurement review."
/>
