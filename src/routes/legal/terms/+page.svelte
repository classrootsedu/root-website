<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { CONTACT_EMAIL } from '$lib/content/site';
</script>

<Seo
	title="Terms of Service"
	description="The terms governing use of the ClassRoots Edu website, platform and APIs."
/>

<LegalPage title="Terms of Service" updated="29 July 2026">
	<p>
		These terms govern your use of the ClassRoots Edu website, platform and APIs (the "Services").
		By using the Services you agree to them. If you are accepting on behalf of an institution, you
		confirm you are authorised to do so.
	</p>

	<h2>1. Use of the Services</h2>
	<p>
		You may use the Services for lawful educational purposes in accordance with these terms and any
		agreement between us and your institution. You agree not to:
	</p>
	<ul>
		<li>Attempt to gain unauthorised access to any system, account or data;</li>
		<li>Interfere with, overload or disrupt the Services or their infrastructure;</li>
		<li>Reverse engineer or extract our models, curriculum data or source code;</li>
		<li>Use the Services to generate unlawful, harmful or deliberately misleading content.</li>
	</ul>

	<h2>2. Accounts</h2>
	<p>
		Accounts are issued through an institution or directly by us. You are responsible for keeping
		your credentials confidential and for activity carried out under your account. Notify us
		promptly if you believe an account has been compromised.
	</p>

	<h2>3. AI-generated content</h2>
	<p>
		Parts of the Services produce explanations, feedback and assessments using AI systems grounded
		in curriculum data. These outputs are an aid to teaching, not a replacement for professional
		judgement. Educators should review AI-generated material before relying on it for formal
		assessment or reporting.
	</p>

	<h2>4. Intellectual property</h2>
	<p>
		We retain all rights in the Services, including software, models, curriculum structures and
		branding. Content that you or your institution supply remains yours; you grant us a limited
		licence to process it in order to provide the Services.
	</p>

	<h2>5. Availability</h2>
	<p>
		We work to keep the Services available and performant, but we do not guarantee uninterrupted
		operation. Planned maintenance will be communicated to institutions in advance where practical.
	</p>

	<h2>6. Privacy</h2>
	<p>
		Our handling of personal data is described in the <a href="/legal/privacy">Privacy Policy</a>,
		which forms part of these terms.
	</p>

	<h2>7. Disclaimers and liability</h2>
	<p>
		Except where an institutional agreement states otherwise, the Services are provided "as is"
		without warranties of any kind. To the extent permitted by law, we are not liable for indirect
		or consequential losses arising from use of the Services.
	</p>

	<h2>8. Suspension and termination</h2>
	<p>
		We may suspend or terminate access where these terms are breached or where continued access
		poses a security risk. Institutions may terminate in line with their agreement with us.
	</p>

	<h2>9. Changes to these terms</h2>
	<p>
		We may update these terms from time to time. Material changes will be reflected in the date
		above and communicated to institutions using the platform.
	</p>

	<h2>10. Contact</h2>
	<p>
		Questions about these terms can be sent to
		<a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>.
	</p>
</LegalPage>
