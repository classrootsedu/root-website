<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { CONTACT_EMAIL } from '$lib/content/site';
</script>

<Seo
	title="Accessibility"
	description="ClassRoots Edu's commitment to accessible learning software, the standards we build against, and how to report a barrier."
/>

<LegalPage title="Accessibility" updated="29 July 2026">
	<p>
		Learning software that only works for some learners is not doing its job. We build against the
		Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and treat accessibility defects as
		functional defects.
	</p>

	<h2>What we build against</h2>
	<ul>
		<li>Keyboard operability for all interactive elements, with a visible focus indicator;</li>
		<li>Colour contrast meeting AA thresholds for body and interface text;</li>
		<li>Semantic structure and ARIA labelling so screen readers can navigate meaningfully;</li>
		<li>Respect for reduced-motion preferences across animation and transitions;</li>
		<li>Text alternatives for meaningful images, icons and media;</li>
		<li>Layouts that reflow without loss of content at increased zoom levels.</li>
	</ul>

	<h2>Learning-specific considerations</h2>
	<p>
		Our tutoring and speech features are voice-forward, which creates barriers for some learners. We
		therefore maintain text equivalents for spoken instruction, allow lessons to be advanced without
		speaking, and support adjustable playback and narration speed.
	</p>

	<h2>Ongoing work</h2>
	<p>
		Accessibility is not a finished state. We audit periodically, prioritise reported barriers
		alongside other defects, and are continuing to improve coverage across our interactive
		simulation and assessment surfaces.
	</p>

	<h2>Reporting a barrier</h2>
	<p>
		If you encounter something on our website or platform that you cannot use, please tell us at
		<a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>. Include the page, the assistive technology
		you were using and what you expected to happen. We will acknowledge the report and let you know
		how we plan to address it.
	</p>
</LegalPage>
