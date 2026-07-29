<script lang="ts">
	import { inview } from '$lib/actions/inview';

	const signals = [
		{ label: 'Concept mastery', value: 'Tracked live' },
		{ label: 'Voice latency', value: 'Sub-second' },
		{ label: 'Curriculum grounding', value: 'Standards-aligned' }
	];
</script>

<section class="relative overflow-hidden">
	<div class="grid-bg absolute inset-0" aria-hidden="true"></div>
	<div class="glow-orb top-[-10rem] left-[-6rem] h-[30rem] w-[30rem] bg-[#2dd4bf]/14" aria-hidden="true"></div>
	<div class="glow-orb top-[2rem] right-[-8rem] h-[32rem] w-[32rem] bg-[#8b5cf6]/14" aria-hidden="true"></div>

	<div class="section relative z-10 !pt-20 !pb-16 text-center md:!pt-28">
		<p class="pill animate-fade-in mx-auto">
			<span class="inline-block h-1.5 w-1.5 rounded-full bg-[#2dd4bf]"></span>
			AI-native learning infrastructure
		</p>

		<h1
			class="animate-fade-up mx-auto mt-7 max-w-4xl text-[clamp(2.25rem,6vw,4rem)] leading-[1.06] font-extrabold tracking-tight"
		>
			Teaching that adapts to
			<span class="gradient-text">every learner</span>
		</h1>

		<p
			class="animate-fade-up mx-auto mt-6 max-w-2xl text-[clamp(1rem,2vw,1.1875rem)] leading-relaxed text-[#a4acc4]"
			style="animation-delay:90ms"
		>
			ClassRoots Edu builds the AI systems behind modern classrooms — a tutor that talks and
			listens, speech models that hear how a learner actually speaks, and a curriculum graph that
			keeps every answer on syllabus.
		</p>

		<div
			class="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
			style="animation-delay:170ms"
		>
			<a href="/platform" class="btn-glow w-full max-w-[17rem] sm:w-auto">Explore the platform</a>
			<a href="/technology" class="btn-outline w-full max-w-[17rem] sm:w-auto">How the AI works</a>
		</div>

		<div
			use:inview
			class="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
		>
			{#each signals as signal (signal.label)}
				<div class="rounded-2xl border border-[#1b1f2e] bg-[rgba(13,16,26,0.6)] px-5 py-4">
					<p class="text-lg font-bold tracking-tight text-white">{signal.value}</p>
					<p class="mt-1 text-[0.8125rem] text-[#8b93ab]">{signal.label}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
