// Site-wide links and labels. The header, mobile menu, footer and CTA blocks read from here.

export const calendlyUrl = 'https://calendly.com/chris-ssgrowthadvisors/'

// Chris Smith's LinkedIn profile. Linked from the About founder section, the footer and the structured data.
export const linkedinUrl = 'https://www.linkedin.com/in/chrisksmith/'

export interface NavLink {
	href: string
	label: string
	// Opens in a new tab and is announced as such.
	external?: boolean
}

// Display labels changed in the December 2026 update. The URLs did not:
// "Our Work" still lives at /case-studies and "Insights" at /blog.
export const navLinks: NavLink[] = [
	{ href: '/about', label: 'About' },
	{ href: '/services', label: 'Services' },
	{ href: '/ai', label: 'AI & Technology' },
	{ href: '/nonprofits', label: 'Nonprofits' },
	{ href: '/case-studies', label: 'Our Work' },
	{ href: '/blog', label: 'Insights' },
	{ href: '/contact', label: 'Contact' },
]

export const footerLinks: { navigate: NavLink[]; connect: NavLink[] } = {
	navigate: [
		{ href: '/about', label: 'About' },
		{ href: '/services', label: 'Services' },
		{ href: '/ai', label: 'AI & Technology' },
		{ href: '/nonprofits', label: 'Nonprofits' },
		{ href: '/case-studies', label: 'Our Work' },
	],
	connect: [
		{ href: '/blog', label: 'Insights' },
		{ href: '/resources', label: 'Resources' },
		{ href: '/contact', label: 'Contact' },
		{ href: linkedinUrl, label: 'LinkedIn', external: true },
	],
}

// The one CTA vocabulary used across the site.
export const cta = {
	talk: "Let's talk",
	discovery: 'Schedule a discovery conversation',
	work: 'See our work',
	services: 'Explore our services',
	insights: 'Read our insights',
}

// How each example on the site relates to Start & Scale. Every piece of work
// shown on Home, Our Work, /ai and /nonprofits carries one of these labels.
export const workTypes = {
	client: 'Start & Scale client engagement',
	venture: 'Founder-led venture',
	prior: 'Prior operating experience',
	current: 'Executive operating experience',
}
