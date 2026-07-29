export const SITE_NAME = 'ClassRoots Edu';
export const SITE_URL = 'https://classrootsedu.com';
export const CONTACT_EMAIL = 'devs@classrootsedu.com';

export const SITE_TAGLINE = 'AI-native learning infrastructure for schools';

export const SITE_DESCRIPTION =
	'ClassRoots Edu builds AI-native learning infrastructure — adaptive tutoring, speech assessment, curriculum intelligence and school operations platforms used by educators and learners every day.';

export const NAV_LINKS = [
	{ href: '/', label: 'Home' },
	{ href: '/platform', label: 'Platform' },
	{ href: '/technology', label: 'Technology' },
	{ href: '/about', label: 'About' },
	{ href: '/contact', label: 'Contact' }
] as const;

export const FOOTER_LINKS = {
	Platform: [
		{ href: '/platform#ai-tutor', label: 'AI Tutor' },
		{ href: '/platform#speech', label: 'Speech & Language' },
		{ href: '/platform#curriculum', label: 'Curriculum Intelligence' },
		{ href: '/platform#operations', label: 'School Operations' }
	],
	Company: [
		{ href: '/about', label: 'About Us' },
		{ href: '/technology', label: 'Technology' },
		{ href: '/contact', label: 'Contact' }
	],
	Legal: [
		{ href: '/legal/privacy', label: 'Privacy Policy' },
		{ href: '/legal/terms', label: 'Terms of Service' },
		{ href: '/legal/accessibility', label: 'Accessibility' }
	]
} as const;
