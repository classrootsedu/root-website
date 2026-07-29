<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { CONTACT_EMAIL } from '$lib/content/site';
</script>

<Seo
	title="Privacy Policy"
	description="How ClassRoots Edu collects, uses, protects and retains data across its learning platform, including learner and student data."
/>

<LegalPage title="Privacy Policy" updated="29 July 2026">
	<p>
		ClassRoots Edu builds software used by schools, teachers and learners. Because that includes
		young people, we treat data minimisation as a design constraint rather than a compliance
		exercise. This policy explains what we collect, why, and what we do not do with it.
	</p>

	<h2>Information we collect</h2>
	<p>We collect only what a feature requires in order to function:</p>
	<ul>
		<li>
			<strong>Account information</strong> — name, email address, role and the institution a user
			belongs to, used for authentication and access control.
		</li>
		<li>
			<strong>Learning activity</strong> — lesson progress, responses to questions, mastery
			estimates and interaction events, used to adapt instruction to the individual learner.
		</li>
		<li>
			<strong>Speech recordings</strong> — audio submitted for pronunciation assessment, processed
			to produce a score and feedback for that learner.
		</li>
		<li>
			<strong>Technical data</strong> — device, browser and diagnostic logs used to keep the service
			reliable and secure.
		</li>
	</ul>

	<h2>How we use it</h2>
	<p>
		Learner data is used to deliver and improve instruction for that learner and to give their
		teachers and institution an accurate picture of progress. Aggregated, de-identified data may be
		used to evaluate and improve the effectiveness of our systems.
	</p>
	<p>
		<strong>We do not sell personal data.</strong> We do not use learner data for advertising, and we
		do not build advertising profiles.
	</p>

	<h2>Student data</h2>
	<p>
		Where we process data on behalf of a school, the school remains the data controller and we act
		as a processor under their instruction. Learner records are isolated per institution and are
		accessible only to authorised users within that institution.
	</p>

	<h2>Service providers</h2>
	<p>
		We rely on a limited set of infrastructure and AI service providers for hosting, storage,
		speech processing and language model inference. These providers are bound by contract to process
		data only as instructed and are not permitted to use it for their own purposes.
	</p>

	<h2>Security</h2>
	<p>
		Data is encrypted in transit and at rest. Access is role-scoped and logged, environments are
		separated, and infrastructure changes are reviewed before deployment. No system is perfectly
		secure, but these controls are maintained as a baseline rather than an aspiration.
	</p>

	<h2>Retention</h2>
	<p>
		We retain learner records for as long as the institution's agreement with us is active, and
		delete or de-identify them within a reasonable period after termination, unless a longer period
		is required by law.
	</p>

	<h2>Your rights</h2>
	<p>
		Depending on your jurisdiction, you may have the right to access, correct, export or delete
		personal data we hold about you. Where a school controls the record, we will direct the request
		to them and support them in fulfilling it.
	</p>

	<h2>Changes</h2>
	<p>
		If we make a material change to this policy, we will update the date above and notify
		institutions using the platform.
	</p>

	<h2>Contact</h2>
	<p>
		For any privacy question or data request, email
		<a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>.
	</p>
</LegalPage>
