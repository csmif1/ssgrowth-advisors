// The three practice areas. Home, Services and the structured data all read from this list,
// so the names, order and capabilities stay the same everywhere.

export interface Practice {
	name: string
	slug: string
	// Where the card on Home sends people.
	href: string
	linkLabel: string
	summary: string
	lead: string
	capabilities: string[]
}

export const practices: Practice[] = [
	{
		name: 'Revenue & Growth',
		slug: 'revenue-gtm',
		href: '/services#revenue-gtm',
		linkLabel: 'See Revenue & Growth',
		summary: 'Build and execute your commercial strategy.',
		lead: 'We find where growth is coming from, where it is being missed and what the next stage of the business needs.',
		capabilities: [
			'Go-to-market strategy',
			'Enterprise sales and business development',
			'Revenue operations',
			'Sales processes and infrastructure',
			'Brand, positioning and communications',
			'Strategic partnerships',
			'Fractional commercial leadership',
			'New market and business unit development',
			'Investor readiness',
		],
	},
	{
		name: 'Operations & Systems',
		slug: 'operations-systems',
		href: '/services#operations-systems',
		linkLabel: 'See Operations & Systems',
		summary: 'Build the processes and systems to operate better.',
		lead: 'Growth exposes gaps in how a business runs. We find them, fix the processes and build the systems.',
		capabilities: [
			'Business process assessment',
			'Operational strategy',
			'Organizational design',
			'CRM architecture and implementation',
			'Workflow automation',
			'Data and reporting infrastructure',
			'Systems integration',
			'Fractional operating leadership',
		],
	},
	{
		name: 'AI & Technology',
		slug: 'ai-technology',
		href: '/ai',
		linkLabel: 'See AI & Technology',
		summary: 'Find where AI helps, then put it to work.',
		lead: 'We find where AI is useful, pick the right problems and implement the solutions with your team.',
		capabilities: [
			'AI discovery and opportunity assessment',
			'Workflow automation',
			'Document processing and data extraction',
			'Custom applications and internal tools',
			'AI-assisted software development',
			'Systems integration',
			'Business intelligence and research',
			'Hands-on education and adoption',
		],
	},
]

// The nonprofit offering is an industry practice that draws on all three areas above.
// It is not a fourth practice area.
export const nonprofitOffering = {
	name: 'Nonprofit Growth & Operations',
	href: '/nonprofits',
	summary:
		'Commercial leadership, fundraising experience, technology and hands-on operations, brought together for nonprofit organizations.',
}
