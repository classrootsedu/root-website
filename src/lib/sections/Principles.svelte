<script lang="ts">
	import { inview } from '$lib/actions/inview';

	const principles = [
		{
			title: 'Grounded, not improvised',
			body: 'Generated explanations are constrained to approved curriculum. If the graph does not cover it, the tutor says so instead of inventing an answer.'
		},
		{
			title: 'Student data stays scoped',
			body: 'Learner records are tenant-isolated and role-scoped. Access is granted per institution, per role, and is auditable end to end.'
		},
		{
			title: 'Teachers stay in the loop',
			body: 'The system is built to escalate. Where a learner needs a person, it hands over with full context rather than looping them through another prompt.'
		},
		{
			title: 'Measurable, not anecdotal',
			body: 'Mastery estimates, speech scores and interaction telemetry are recorded so outcomes can be evaluated rather than asserted.'
		}
	];
</script>

<section class="lazy-section border-t border-[#1b1f2e]">
	<div class="section">
		<div class="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
			<div use:inview>
				<p class="pill mb-5">Responsible by design</p>
				<h2 class="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-bold tracking-tight">
					AI in a classroom has a higher bar
				</h2>
				<p class="mt-4 text-[1.0625rem] leading-relaxed text-[#a4acc4]">
					A confidently wrong answer costs a learner more than it costs an adult with a search
					engine. These constraints are architectural, not policy documents bolted on afterwards.
				</p>
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{#each principles as principle, i (principle.title)}
					<div use:inview={{ delay: (i % 2) * 90 }} class="glass-card !p-6">
						<div class="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(45,212,191,0.1)] text-[#2dd4bf]">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<path d="m4 12.5 5 5L20 6.5" />
							</svg>
						</div>
						<h3 class="text-base font-semibold tracking-tight text-white">{principle.title}</h3>
						<p class="mt-2 text-[0.9375rem] leading-relaxed text-[#a4acc4]">{principle.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
