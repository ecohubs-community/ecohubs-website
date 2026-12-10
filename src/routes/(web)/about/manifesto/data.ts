// The EcoHubs Manifesto. The text lives here, once, and the PDF is printed
// from /about/manifesto (A4, print media, backgrounds on), like the guide
// downloads. When the text changes, print it again so the two cannot differ.
//
// Version 1 is the one-page PDF that was online until December 2026.
// When the text changes, bump `version` and `date`.

export const manifesto = {
	version: 2,
	date: 'December 2026',
	pdf: '/EcoHubs_Manifesto.pdf',
	signature: 'The EcoHubs Stewards',
	/** Two movements, drawn with a small divider between them: what we
	 *  believe, then the invitation. */
	parts: [
		[
			'We believe the future of humanity will not be built by centralized systems, abstract ideologies, or technological shortcuts alone. It will be built by people who choose to live together with intention, responsibility, and care for the land and for each other.',
			'For most of human history, communities knew how to live in balance with the place they lived in. That knowledge was local. People carried it in their hands and passed it on by doing. Over the last few centuries much of it was lost, as systems built for growth, efficiency and extraction took its place.',
			'EcoHubs exist to recover this knowledge and develop it for a world that is now connected and complex. We do not seek to return to the past. We seek to learn from it, use modern tools with care, and build communities that can adapt, learn and regenerate.',
			'We believe small communities rooted in their place, and connected to each other through shared values and knowledge, are more resilient than large, centralized solutions. Their differences make the whole network stronger. Each failure teaches us something, and the learning goes on.',
			'We stand for regeneration. Where sustainability tries to keep things as they are, regeneration leaves the land, the people and the culture of a place healthier than it found them.',
			'We choose cooperation, and we share responsibility instead of handing it upward. We keep our decisions open to the people they affect. We stay curious, and we test what research says against what we live, and the other way around.',
			'Our economics give back more than they take. Our structures can change when the people in them need it. Every solution starts from its place, and each community adapts to its own climate, culture and people.',
			'What we learn, we share. Our knowledge is a collective memory and a guide that keeps changing: open, modular and shaped by real practice. It is there to spare communities from repeating the same failures, to help them learn faster, and to give them a shared foundation to work from.'
		],
		[
			'This vision is still being written, and we invite you to write it with us. We invite those who take responsibility without waiting for permission. Those who would rather contribute than consume. Those who know that building a different future takes patience, humility and care.',
			'EcoHubs are learning communities. We make mistakes and learn from them together, and through that learning we believe a regenerative future becomes possible.'
		]
	]
};

export const practice = [
	{
		kicker: 'The vision',
		body: 'Why we want regenerative living to become an ordinary choice, and what it takes to get there.',
		cta: 'Read the vision',
		href: '/vision'
	},
	{
		kicker: 'The RCOS Standard',
		body: 'How a community writes these beliefs into its agreements: membership, decisions, conflict and money.',
		cta: 'Explore the RCOS Standard',
		href: '/rcos'
	},
	{
		kicker: 'The people',
		body: 'The EcoHubs Online Community, where members work on all of this together.',
		cta: 'How membership works',
		href: '/membership'
	}
];
