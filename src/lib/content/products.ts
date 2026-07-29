export interface Product {
	id: string;
	name: string;
	category: string;
	summary: string;
	detail: string;
	capabilities: string[];
	modules: string[];
	icon: 'tutor' | 'speech' | 'curriculum' | 'operations' | 'simulation' | 'tooling';
}

/**
 * Product portfolio. `modules` names the internal services behind each product
 * so the capability claims stay traceable to real systems.
 */
export const PRODUCTS: Product[] = [
	{
		id: 'ai-tutor',
		name: 'AI Tutor',
		category: 'Adaptive Learning',
		icon: 'tutor',
		summary:
			'A real-time conversational tutor that teaches a lesson step by step, listens to the learner, and adapts the path as understanding changes.',
		detail:
			'AI Tutor runs a live teaching session rather than a chat window. It plans a delivery route through a chapter, narrates each step, watches for confusion, and pauses the lesson to answer questions before resuming exactly where it left off. Mastery is tracked continuously so the next step is chosen from evidence, not a fixed sequence.',
		capabilities: [
			'Low-latency voice tutoring with streaming speech synthesis',
			'Bayesian knowledge tracing for per-concept mastery estimates',
			'Prerequisite detection that surfaces gaps before they compound',
			'Mixed-media delivery: narration, diagrams, applets and practice',
			'Session state that survives interruptions and device switches'
		],
		modules: ['ai-tutor', 'ai-tutor-python', 'ai-tutor-mobile']
	},
	{
		id: 'speech',
		name: 'Speech & Language',
		category: 'Language Acquisition',
		icon: 'speech',
		summary:
			'Pronunciation assessment and guided speaking practice that score a learner on accuracy, fluency and completeness — phoneme by phoneme.',
		detail:
			'Reading and speaking are where language learners stall, because feedback is scarce and subjective. Our speech stack scores every attempt against a reference, highlights the exact syllables that slipped, and generates natural target audio so the learner can hear the difference immediately.',
		capabilities: [
			'Phoneme-level pronunciation scoring with per-word breakdown',
			'Accuracy, fluency, completeness and prosody metrics',
			'Generated reference audio across voices and speaking rates',
			'Structured word and sentence banks graded by difficulty',
			'Instructor dashboards tracking cohort progress over time'
		],
		modules: ['english-learning-app', 'english-web', 'english-learning-admin']
	},
	{
		id: 'curriculum',
		name: 'Curriculum Intelligence',
		category: 'Knowledge Graph',
		icon: 'curriculum',
		summary:
			'A machine-readable model of what is taught, in what order, and why — the substrate every AI feature reasons over.',
		detail:
			'An AI tutor is only as good as its map of the subject. We maintain curriculum as a structured graph of concepts, prerequisites, learning objectives and assessment items, aligned to board and state standards. Every retrieval and every recommendation is grounded in that graph, which is what keeps generated explanations on-syllabus instead of plausible-sounding drift.',
		capabilities: [
			'Concept graph with explicit prerequisite relationships',
			'Standards alignment across boards, grades and subjects',
			'Retrieval grounded in approved curriculum, not open web text',
			'Learning-journey composition from objectives to activities',
			'Versioned content so changes are auditable term over term'
		],
		modules: ['curriculum-knowledge-base', 'journey-composer']
	},
	{
		id: 'simulation',
		name: 'Interactive Simulations',
		category: 'Conceptual Practice',
		icon: 'simulation',
		summary:
			'Manipulable maths and science applets the tutor can drive directly, so abstract ideas become something a learner can move.',
		detail:
			'Some concepts do not survive being explained in words. Our simulation layer exposes interactive applets as tools the tutor can control mid-lesson — setting up a scenario, changing a variable, and asking the learner to predict what happens next. The learner explores; the system observes what they tried.',
		capabilities: [
			'Tool-callable applets the tutor operates during a lesson',
			'Guided exploration with predict-then-verify prompts',
			'Interaction telemetry feeding back into mastery estimates',
			'Composable scenario definitions reused across chapters',
			'Runs in the browser with no install for the learner'
		],
		modules: ['mcp-simulation', 'math-applet-simulation', 'simulation-server']
	},
	{
		id: 'operations',
		name: 'School Operations',
		category: 'Institution Platform',
		icon: 'operations',
		summary:
			'The administrative backbone — enrolment, content management, scheduling, reporting and exports — that schools actually run on.',
		detail:
			'AI in the classroom fails without boring infrastructure underneath it. Our school platform handles the institutional record: who is enrolled, what content is published, which teacher takes which section, and what gets reported to whom. It is multi-tenant, role-scoped, and built to survive audit.',
		capabilities: [
			'Multi-tenant institution, cohort and enrolment management',
			'Content management for chapters, lessons and media at scale',
			'Role-based access across admin, instructor and learner',
			'Scheduled and on-demand data exports for reporting',
			'Bulk import pipelines with validation and rollback'
		],
		modules: ['school-app-platform', 'school-app-cms', 'school-app-export-service']
	},
	{
		id: 'teaching',
		name: 'Teacher Tooling',
		category: 'Educator Workflow',
		icon: 'tooling',
		summary:
			'Companion apps that give teachers the operational picture: their day, their classes, and where each learner is stuck.',
		detail:
			'Teachers are the ones who act on what the AI notices. Our educator tools surface mastery gaps, flag learners who have stalled, and keep the teaching schedule and its paperwork in one place — on desktop and on the phone they actually carry.',
		capabilities: [
			'Class rosters with per-learner mastery and activity signals',
			'Operations management for sessions, attendance and follow-ups',
			'Mobile-first workflows for teachers away from a desk',
			'Escalation surfaces for learners who need human attention',
			'Internal tooling and admin consoles for delivery teams'
		],
		modules: ['teach-buddy-oms', 'teach-buddy-teacher', 'etp-tools']
	}
];

export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<
	string,
	Product
>;
