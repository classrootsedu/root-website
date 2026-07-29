<script lang="ts">
	import { inview } from '$lib/actions/inview';

	const steps = [
		{
			n: '01',
			title: 'Ground the model in real curriculum',
			body: 'Every explanation is retrieved from an approved concept graph aligned to the board and grade the learner is actually studying — not from open web text that happens to sound right.'
		},
		{
			n: '02',
			title: 'Teach, then listen',
			body: 'The tutor narrates a step and then yields. Questions interrupt the lesson, get answered in context, and the session resumes at the exact point it paused.'
		},
		{
			n: '03',
			title: 'Score understanding continuously',
			body: 'Answers, hesitation, speech attempts and applet interactions all update a per-concept mastery estimate. Confidence goes up or down on evidence.'
		},
		{
			n: '04',
			title: 'Choose the next step from evidence',
			body: 'A weak prerequisite reroutes the lesson backwards before it moves on. Demonstrated mastery skips the drill. Nobody sits through content they already own.'
		},
		{
			n: '05',
			title: 'Escalate to a human',
			body: 'When a learner stalls in a way the system cannot resolve, the teacher gets a specific flag — which concept, which attempts, what was tried — not a generic alert.'
		}
	];
</script>

<section class="lazy-section relative border-t border-[#1b1f2e] bg-[#08090f]">
	<div class="glow-orb top-1/3 left-[-10rem] h-[26rem] w-[26rem] bg-[#6366f1]/10" aria-hidden="true"></div>
	<div class="section relative z-10">
		<div use:inview class="max-w-2xl">
			<p class="pill mb-5">How the AI teaches</p>
			<h2 class="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-bold tracking-tight">
				A loop, not a chatbot
			</h2>
			<p class="mt-4 text-[1.0625rem] leading-relaxed text-[#a4acc4]">
				Answering questions is the easy part. Teaching means knowing what to say next — and that
				requires a model of the learner that updates every few seconds.
			</p>
		</div>

		<ol class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each steps as step, i (step.n)}
				<li use:inview={{ delay: (i % 3) * 80 }} class="glass-card">
					<span class="gradient-text text-[1.75rem] font-extrabold tracking-tight">{step.n}</span>
					<h3 class="mt-2 text-lg font-semibold tracking-tight text-white">{step.title}</h3>
					<p class="mt-2.5 text-[0.9375rem] leading-relaxed text-[#a4acc4]">{step.body}</p>
				</li>
			{/each}

			<li use:inview={{ delay: 160 }} class="glass-card flex flex-col justify-center">
				<h3 class="text-lg font-semibold tracking-tight text-white">Then it repeats</h3>
				<p class="mt-2.5 text-[0.9375rem] leading-relaxed text-[#a4acc4]">
					The loop runs for the length of the session, the chapter and the school year — which is
					why the learning record compounds instead of resetting every login.
				</p>
				<a
					href="/technology"
					class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2dd4bf] hover:text-white"
				>
					See the architecture
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M5 12h13M13 6l6 6-6 6" />
					</svg>
				</a>
			</li>
		</ol>
	</div>
</section>
