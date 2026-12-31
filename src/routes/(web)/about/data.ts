// Content for /about. The stories, partners and roadmap moved here from the
// old homepage in Release 2; the frame around them is the About copy tab.
//
// The stories are quoted speech: they keep their authors' own voice (em
// dashes included) and are not run through the voice check.

import StefanImage from '$lib/assets/stefan.webp';
import stefanFree from '$lib/assets/stefan-free.webp';
import LuisaImage from '$lib/assets/luisa.webp';
import luisaGarden from '$lib/assets/luisa-garden.webp';
import BorisImage from '$lib/assets/boris.webp';
import borisFruit from '$lib/assets/boris-fruit.webp';
import DanImage from '$lib/assets/dan.webp';
import danImagination from '$lib/assets/dan-imagination.webp';

// ─── AT A GLANCE ──────────────────────────────────────────────────────────────

export const atAGlance = [
	{ label: 'Started', value: 'January 2026' },
	{ label: 'Run by', value: 'A small group of Stewards' },
	{ label: 'Pilot', value: 'FruitHaven, since March 2026' },
	{ label: 'Tools', value: 'Six, free to use today' }
];

// ─── STORIES ──────────────────────────────────────────────────────────────────

export interface Beat {
	number: string;
	title: string;
	content?: string[];
	pullQuote?: string;
	image?: string;
}

export interface Story {
	id: string;
	name: string;
	/** The story's one word, shown first on its tab. */
	keyword: string;
	role: 'Initiator' | 'Steward' | 'Member';
	location: string;
	img: string;
	beats: Beat[];
}

export const stories: Story[] = [
	{
		id: 'stefan',
		name: 'Stefan',
		keyword: 'Loneliness',
		role: 'Initiator',
		location: 'Ecuador',
		img: StefanImage,
		beats: [
			{
				number: '01',
				title: 'Feeling alien',
				content: [
					"Growing up in Germany, I felt alien. Lonely. I didn't understand why then—but the feeling was strong, and I listened to it instead of suppressing it.",
					`For a long time I thought something was wrong with me. Eventually another thought arrived: <em class="font-story italic">maybe it isn't me. Maybe it's the way we live.</em>`
				]
			},
			{
				number: '02',
				title: 'Leaving, and listening',
				image: stefanFree,
				content: [
					'So I left. I traveled for many years, and for the first time I had space to actually hear myself. I connected to nature. I connected to other people who also felt alien in their previous lives.',
					`And for the first time — <em class="font-story italic text-ecohubs-deep">I didn't feel lonely.</em> I felt connected to myself. I felt alive.`
				]
			},
			{
				number: '03',
				title: 'Finding others who felt it too',
				pullQuote: `I learned so much about different ways of living — permaculture, alternative education, meaningful work, new ways of making decisions. Alternatives that <span class="underline decoration-ecohubs-primary/40 decoration-2 underline-offset-4">actually work</span>, that are a lot better. And I kept asking: <em class="italic">why don't we use them?</em>`
			},
			{
				number: '04',
				title: 'Why I stopped trying to change the system',
				content: [
					"I had endless ideas for applying these alternatives inside the big system we live in. Over time I learned it's almost impossible. The system is too rigid. Too big to bend.",
					"This is where I think <b>most institutions</b> fail when they try to make an impact. They put band-aids on wounds. They don't heal the wound — because the system doesn't allow the wound to be healed.",
					`So I changed my question. Not <em class="font-story italic">how do I fix this system?</em>, but <em class="font-story italic text-ecohubs-deep">how do I build a new way of life inside it?</em> That's when I found my answer in intentional communities — small, place-based groups already living many of the alternatives I'd spent years studying.`
				]
			},
			{
				number: '05',
				title: 'The guidebook I wished had existed',
				content: [
					"That's how EcoHubs began. Not as a product. As a direction.",
					`Intentional communities held <em class="font-story italic">everything</em> I was looking for — and yet some sources claim that <strong class="text-ecohubs-deep">80–90% of them fail.</strong> Not because the vision is wrong. Because we were never taught how to live this close together — how to make decisions, resolve conflict, make the invisible things explicit.`,
					`So I wrote the guidebook I wished someone had handed me. It is not an ideology. It is a handful of patterns that say: <em class="font-story italic">make this explicit. Talk about this before it breaks. This is what's usually left unsaid.</em> We call it the RCOS Standard.`
				]
			}
		]
	},
	{
		id: 'luisa',
		name: 'Luisa',
		keyword: 'Economy',
		role: 'Steward',
		location: 'Italy',
		img: LuisaImage,
		beats: [
			{
				number: '01',
				title: 'Born inside a circular life',
				content: [
					`For the first eighteen years of my life, I lived inside what people now call a <em class="font-story italic">regenerative community.</em> We didn't have the word. We just had the way.`,
					`My grandfather's hens. My grandmother's canned vegetables. A drawer of saved string and paper bags. A &ldquo;library of tools&rdquo; passed between neighbors before that was a thing anyone named.`
				]
			},
			{
				number: '02',
				title: "The day the seeds wouldn't grow",
				pullQuote: `My grandfather had tears in his eyes and an open paper bag of peas in his hand. They couldn't grow. The store owner — a farmer himself — had been scammed too: the seeds were <span class="underline decoration-ecohubs-primary/40 decoration-2 underline-offset-4">engineered to be infertile.</span>`,
				content: [
					`More than the lost harvest, what I saw breaking that day was something else — <em class="font-story italic">the trust between the people who grow food and the people who sell it.</em>`
				]
			},
			{
				number: '03',
				title: 'The food on the shelves was fake',
				content: [
					`My first supermarket run, in another city for university. Fruit too shiny. Eggs date-stamped like factory parts. Plastic on everything. Almost nothing with a smell.`,
					`I walked out with an empty bag and a cold thought: <em class="font-story italic text-ecohubs-deep">if the food here is fake, how am I supposed to feed myself?</em>`
				]
			},
			{
				number: '04',
				title: 'We already have what we need',
				image: luisaGarden,
				content: [
					`We've drifted from nature far enough that we now believe we're separate from it. That belief is the thing hurting us.`,
					`What I grew up inside wasn't backwards, and it isn't a return to the past. It's a way of living that quietly worked — for the people <em class="font-story italic">and</em> for the land. We don't need to invent it. We just need to choose it.`
				]
			},
			{
				number: '05',
				title: "Why I'm helping grow this",
				content: [
					`What I want is an economy at a human size.`,
					`One where every person can contribute something the group actually feels. Where difference is treated as richness, not friction. Where nature isn't a backdrop to our work — it's both the source of it and the thing that benefits from it.`,
					`We keep pretending human life is separate from the living world. That's the biggest delusion of the world I grew into. <em class="font-story italic text-ecohubs-deep">It's the one I'm here to help unmake.</em>`
				]
			}
		]
	},
	{
		id: 'boris',
		name: 'Boris',
		keyword: 'We are Nature',
		role: 'Member',
		location: 'Ecuador',
		img: BorisImage,
		beats: [
			{
				number: '01',
				title: 'Something was missing',
				content: [
					`Growing up, I felt like something was missing. Not in the obvious sense — I had food, shelter, education, the things people spend a life pursuing. The feeling underneath was quieter: <em class="font-story italic">the world around me wasn't the world humans were meant for.</em>`,
					`I was born in the Soviet Union and moved through Israel to Canada. Each new country taught me how to adapt. It also showed me that modern life feels disconnected almost everywhere you land.`
				]
			},
			{
				number: '02',
				title: 'A rhythm that never fit',
				pullQuote: `Most people around me accepted a rhythm I couldn't: wake up, commute, work, consume, repeat. Nature became something you <span class="underline decoration-ecohubs-primary/40 decoration-2 underline-offset-4">visited on weekends.</span> Food came wrapped in plastic. Neighbors didn't know each other. Success was measured by income, not by wellbeing.`,
				content: [
					`I couldn't name it back then, but I felt increasingly separated from something fundamental.`
				]
			},
			{
				number: '03',
				title: 'One root, many wounds',
				content: [
					`Like many people, I first tried to solve the feeling inside the system. Better jobs. Different places. Different philosophies. I traveled. I learned. I questioned.`,
					`Over time I noticed that the problems we usually treat as separate — loneliness, anxiety, environmental damage, lost community, poor health — seemed to share a single root. We had forgotten something simple: <em class="font-story italic text-ecohubs-deep">we are not separate from nature. We are nature.</em>`
				]
			},
			{
				number: '04',
				title: 'The illusion of separation',
				image: borisFruit,
				content: [
					`Modern life teaches us that nature is "out there." A park. A forest. A weekend destination. Something to manage, protect, or exploit.`,
					`For most of human history, people lived the opposite truth — food, water, shelter, and daily life ran through the living world around them. Today we spend our days indoors, eating food produced by systems we never see. That separation doesn't only harm the environment. <em class="font-story italic">It harms us.</em>`
				]
			},
			{
				number: '05',
				title: 'Coming home to nature',
				content: [
					`Eventually that search brought me to Ecuador. Not with a perfect plan — I came to try a different way of living, where food could grow around me, where community mattered, where rain, soil, and seasons could shape daily life again.`,
					`Together with others I helped start <strong class="text-ecohubs-deep">FruitHaven</strong>, a food forest and ecovillage in the Ecuadorian Amazon. Life here isn't easy. There are disagreements, hard work, setbacks. But there is also a sense of belonging I rarely found elsewhere — not because everything works, but because life feels real.`,
					`The deeper lesson isn't that everyone should move to an ecovillage. It's simpler than that. <em class="font-story italic text-ecohubs-deep">We don't need to create a connection to nature. We need to remember it.</em>`
				]
			}
		]
	},
	{
		id: 'dan',
		name: 'Dan',
		keyword: 'Imagination',
		role: 'Member',
		location: 'Germany',
		img: DanImage,
		beats: [
			{
				number: '01',
				title: 'I used to know this',
				content: [
					`As a child, the world felt like a playground. Life seemed rich and precious, and I drew, dreamed, and built things with my hands without needing a reason.`,
					`Then the promises of modern culture — a job, security, a career — took hold, and I got caught in the hustle. Somewhere along the way, I lost touch with the parts of myself that made me feel most alive. I drew less. The dreaming grew quieter.`
				]
			},
			{
				number: '02',
				title: 'When something returned',
				content: [
					`A ringing in my ear suddenly appeared, and over time I came to understand it as a reminder to listen more deeply — to my own needs and the balance between activity and rest. Around the same time, I found myself grieving an old tree I had climbed as a child after it was cut down.`,
					`That loss stayed with me. What unsettled me most wasn't simply the tree being gone, but the depth of feeling it revealed within me — and how little it seemed to affect those around me. It led me to wonder about the relationship between our inner worlds and the living systems we are part of — what shapes our perception, and why we so often seem to lose connection with both.`
				]
			},
			{
				number: '03',
				title: 'Following the questions',
				image: danImagination,
				content: [
					`That curiosity led me into years of exploration. Why do so many of us struggle to see the effects of how we live? What moves whole cultures? I followed the questions wherever they led — into Indigenous cultures, shamanism, the work of Jung, permaculture, food forests, systems thinking, the I Ching, and many other fields and ways of seeing the world.`,
					`What I found kept returning to certain patterns: the importance of <em class="font-story italic">listening deeply</em> — to the self, to each other, and to the land — and the courage to dream and trust in the possibility of change. The more I explored, the more it seemed that existence isn't purely chaos, but an unfolding process of becoming.`,
					`Slowly, the drawing came back. The dreaming too. And with them, I realized something important: imagination doesn't just help us envision different futures — it expands our capacity to act upon those visions with more confidence, aliveness, and trust. To me, imagination and change are deeply connected.`
				]
			},
			{
				number: '04',
				title: 'What I came to see',
				pullQuote: `Modern culture often drains human potential instead of nurturing it — keeping us so deep in stress and competition that imagining another way becomes hard. And without imagination, <span class="underline decoration-ecohubs-primary/40 decoration-2 underline-offset-4">how do we build better futures?</span>`,
				content: [
					`Better ways already exist. When those who can imagine different, more connected ways of living also embody them, they make these futures visible — giving those who cannot yet imagine them something they can see and feel. In a sense, they create fertile ground for imagination to awaken and take root.`
				]
			},
			{
				number: '05',
				title: "Why I'm here",
				content: [
					`When I first encountered EcoHubs, I felt an immediate sense of recognition. So much of what the community was putting into words matched how I already saw the world.`,
					`I'm here to bring ideas, energy, and whatever practical help is needed — to gather the people, stories, and tools that let nature-connected ways of living take root. <em class="font-story italic text-ecohubs-deep">Supporting and amplifying projects that nourish better futures feels deeply meaningful to me.</em>`
				]
			}
		]
	}
];

// ─── WORK UNDERWAY ────────────────────────────────────────────────────────────

export const workUnderway = [
	{
		tag: 'Practice',
		body: 'We run our own community by the RCOS Standard. Our membership, decisions and conflict pathways are written down, and we change them as the community grows.',
		cta: 'Read our RCOS specs',
		href: 'https://specs.ecohubs.community',
		external: true
	},
	{
		tag: 'A pilot',
		body: 'FruitHaven, a food forest and ecovillage in the Ecuadorian Amazon, has applied RCOS since March 2026. What its members learn goes back into the Standard.',
		cta: 'See the pilot',
		href: '/rcos#pilot'
	},
	{
		tag: 'A workshop',
		body: 'An online workshop in eight sessions goes through the Standard one layer at a time. It is free, and past sessions are recorded.',
		cta: 'See the sessions',
		href: '/events/rcos-step-by-step'
	},
	{
		tag: 'Tools',
		body: 'Seeking.Community, the Community Suitability Index, the Community Resilience Assessment, VoteCast, RCOS Compass and the Learning Hub. They are free to use today, like the RCOS Standard. Some are still in a pilot or beta phase. If any of them move to paid plans later, we will price them so the people and communities they are for can still afford them.',
		cta: 'See them all',
		href: '/ecosystem'
	},
	{
		tag: 'EcoHub One',
		body: 'A founding group is preparing to start the first EcoHub, beginning with governance, building, business and purpose. We write down each step as we go, so the next group can follow the process and improve it.',
		cta: 'Join the waitlist',
		href: '/ecohub-one'
	},
	{
		tag: 'The Online Community',
		body: 'People from around the world, with different skills and the same dream of regenerative communities. Members meet every Sunday, share what they learn and what they have, and vote on proposals and on who joins next.',
		cta: 'How membership works',
		href: '/membership'
	}
];

// ─── WHO WE WORK WITH ─────────────────────────────────────────────────────────

/** `square` logos are drawn larger, so they weigh the same as the wide one. */
export { partners, partnersHeading } from '$lib/config/partners';

// ─── ON TECHNOLOGY ────────────────────────────────────────────────────────────

export const techCards = [
	{
		title: 'Shape the tools while we can',
		body: 'AI is being shaped right now, mostly by companies that use it to collect attention and money. If people who care about land and community stay away, the tools get built without them. We use them on purpose, and point them somewhere better.'
	},
	{
		title: 'Spend now to save later',
		body: "AI uses energy and water, and we count that cost. We use it where it saves more than it spends: plans a hundred communities can reuse, mistakes they don't have to repeat, trips nobody has to take."
	},
	{
		title: 'Point the tools at life',
		body: 'A tool does what it is measured on. Most AI today is tuned for clicks and profit. We use the same tools to help people grow food, make decisions together and look after land.'
	},
	{
		title: 'Keep up with the crisis',
		body: 'The damage we want to repair happens fast and is well funded. Regenerative work often moves slowly. Good tools let a small group do more, sooner.'
	}
];

// ─── ROADMAP ──────────────────────────────────────────────────────────────────

export const roadmap = [
	{
		phase: 'Now',
		state: 'done' as const,
		body: 'RCOS v0.1 is published and taught in the workshop. FruitHaven tests it on the ground.'
	},
	{
		phase: 'Next',
		state: 'next' as const,
		body: 'The EcoHub One founding group prepares, and we write down each step so other groups can follow the same process. RCOS gets its next version from what the pilots teach us. We improve the tools, test them with more communities, and grow our circle of partners and members.'
	},
	{
		phase: 'Later',
		state: 'later' as const,
		body: 'More communities use RCOS and the tools, learn from each other and build a strong EcoHubs Network.'
	}
];
