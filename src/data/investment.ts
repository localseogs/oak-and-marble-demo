import kitchenPhoto from '../assets/images/work/kitchen-oak-island-seen-from-range.webp';
import bathroomPhoto from '../assets/images/work/primary-bath-oak-vanity-stone-and-tub.webp';
import { company } from './home';

export const planningSummary = {
	kitchen: '$130,000–$600,000+',
	primaryBath: '$75,000–$250,000+',
	guestBath: '$35,000–$70,000+',
	appliances: '$25,000–$75,000',
};

const serviceLine = company.serviceArea;

export const investmentIntro = {
	paragraphs: [
		`This guide is for homeowners in ${serviceLine} who want a clear picture of the investment before we walk the house.`,
		'These ranges show what our clients typically invest. Your design sets the final number. Most of our kitchens and baths are Signature.',
	],
};

type BandKey = 'refined' | 'signature' | 'bespoke';

type Band = {
	size: string;
	refined: string;
	signature: string;
	bespoke: string;
};

type Depth = {
	key: BandKey;
	name: string;
	usual?: boolean;
	bestFor: string;
	utilities: string;
};

type CompareRow = {
	title: string;
	refined: string;
	signature: string;
	bespoke: string;
};

export type GuideId = 'kitchen' | 'bath';

export type GuidePreview = {
	label: string;
	amount: string;
};

export type RoomGuide = {
	id: GuideId;
	kicker: string;
	title: string;
	promise: string;
	preview: GuidePreview[];
	previewNote: string;
	paragraphs: string[];
	image: typeof kitchenPhoto;
	alt: string;
	focus: string;
	sizeNote: string;
	bands: Band[];
	depths: Depth[];
	compareLead: string;
	rows: CompareRow[];
};

const kitchenBands: Band[] = [
	{
		size: 'Compact',
		refined: '$130,000–$185,000',
		signature: '$175,000–$250,000',
		bespoke: '$240,000–$360,000+',
	},
	{
		size: 'Family',
		refined: '$150,000–$220,000',
		signature: '$210,000–$320,000',
		bespoke: '$310,000–$450,000+',
	},
	{
		size: 'Gathering',
		refined: '$155,000–$250,000',
		signature: '$220,000–$360,000',
		bespoke: '$350,000–$600,000+',
	},
];

const bathBands: Band[] = [
	{
		size: 'Primary bath',
		refined: '$75,000–$110,000',
		signature: '$110,000–$140,000',
		bespoke: '$140,000–$250,000+',
	},
	{
		size: 'Guest bath',
		refined: '$35,000–$50,000',
		signature: '$50,000–$70,000',
		bespoke: '$70,000+',
	},
];

export const rooms: RoomGuide[] = [
	{
		id: 'kitchen',
		kicker: 'Kitchen Design & Remodel',
		title: 'The room you will live in.',
		promise: 'Planned before. Chosen together. Cared for after.',
		preview: [{ label: 'Planning range', amount: planningSummary.kitchen }],
		previewNote:
			'Most kitchens are Signature. Appliance purchase is separate, typically about $25,000–$75,000.',
		paragraphs: [
			'A kitchen in a North Texas home is a long decision. We plan the room carefully before it is opened, choose every surface with you, and stay with the work after you cook the first meal in it.',
			'Most of our kitchens are Signature. The figures below are for design and build. Appliance purchase is separate, typically about $25,000–$75,000. We specify the package at every depth of work.',
		],
		image: kitchenPhoto,
		alt: 'A light oak kitchen island with stools, seen from the range.',
		focus: 'center 46%',
		sizeNote:
			'Compact is a galley or a tighter primary kitchen. Family is a typical primary kitchen. Gathering is a large, open kitchen with a big island.',
		bands: kitchenBands,
		depths: [
			{
				key: 'refined',
				name: 'Refined',
				bestFor: 'A kitchen whose layout already works and just needs new finishes.',
				utilities: 'None',
			},
			{
				key: 'signature',
				name: 'Signature',
				usual: true,
				bestFor: 'A kitchen that needs to work better and feel like one design.',
				utilities: 'Limited',
			},
			{
				key: 'bespoke',
				name: 'Bespoke',
				bestFor: 'A kitchen redesigned from the ground up, where stone and wood are the centerpiece.',
				utilities: 'Yes',
			},
		],
		compareLead:
			'Read across a row to see the difference. Design and build work only. Appliance purchase is listed separately.',
		rows: [
			{
				title: 'Plan & structure',
				refined: 'None. Walls, openings, and the working arrangement of the room stay where they are.',
				signature:
					'Limited. We can enlarge an island, improve the flow, or remove a non-load-bearing wall, without a full structural redesign.',
				bespoke:
					'Yes. Walls can be opened, a pantry added, or the room expanded when the house calls for a new plan.',
			},
			{
				title: 'Plumbing & electrical',
				refined: 'None. The sink, the range, and the wiring stay where they are.',
				signature:
					'Limited. Small shifts that stay close to the current lines, plus added circuits when the light or the appliances need them.',
				bespoke: 'Yes. The sink, range, and gas lines can move, with new circuits as the design needs.',
			},
			{
				title: 'Cabinetry & millwork',
				refined:
					'Premade or semi-custom cabinets in standard sizes, from a curated finish palette, without custom box sizes or inset construction.',
				signature:
					'Semi-custom to custom cabinets, sized to this room, with tailored storage and finished ends.',
				bespoke:
					'Fully custom white oak or walnut inset cabinetry, drawn for this house. A statement hood or a millwork wall can be the centerpiece.',
			},
			{
				title: 'Stone & surfaces',
				refined: 'Quartz with a simple edge, from a set of colors and patterns.',
				signature:
					'Premium quartz or quartzite, chosen with the cabinets and the backsplash so the tones and edges belong to one composition.',
				bespoke:
					'A statement marble slab you pick in person. Veining can be book-matched, and the stone can turn a corner as a waterfall or rise full height.',
			},
			{
				title: 'Tile & finish',
				refined: 'Porcelain or ceramic in a clean, simple layout, installed with care.',
				signature:
					'Handmade-look, large-format, or mosaic tile, with careful transitions where the backsplash meets the stone and the cabinets.',
				bespoke: 'A full-height marble slab or artisan tile as the focal point of the wall.',
			},
			{
				title: 'Light',
				refined: 'New recessed and pendant lights, installed on the wiring already in the room.',
				signature: 'A layered plan, with light under the cabinets and dimmers, so work light and a quieter evening each have a job.',
				bespoke: 'A complete lighting design with accent and in-cabinet lighting, plus controls.',
			},
			{
				title: 'Fittings',
				refined:
					'A quality faucet, sink, and hardware from a curated selection, specified so the metals and forms read as one.',
				signature: 'Designer fittings with matching finishes throughout the kitchen.',
				bespoke: 'A collection that may include a workstation sink, a pot filler, and premium hardware.',
			},
			{
				title: 'Appliances',
				refined:
					'The appliances stay in the same locations. We specify a quality package to fit the existing spaces. Purchase is separate.',
				signature:
					'An upgraded package is planned into the cabinets, with modest utility changes where the plan needs them. Purchase is separate.',
				bespoke:
					'A professional or fully paneled package, with custom ventilation designed into the cabinetry. Purchase is separate.',
			},
			{
				title: 'Your team',
				refined:
					'One designer and one project manager stay with you, and you receive a locked price, on a scope of new finishes and fittings.',
				signature:
					'The same people, with 3D views and selections made as a set, and the price locked before site work starts.',
				bespoke:
					'The same people, with deeper planning and custom fabrication drawings before the room is opened.',
			},
		],
	},
	{
		id: 'bath',
		kicker: 'Bathroom Design & Remodel',
		title: 'The room you use every morning.',
		promise: 'Planned before. Chosen together. Cared for after.',
		preview: [
			{ label: 'Primary bath', amount: planningSummary.primaryBath },
			{ label: 'Guest bath', amount: planningSummary.guestBath },
		],
		previewNote: 'Most baths are Signature. Powder rooms are quoted after a visit.',
		paragraphs: [
			'A bath is judged every morning. We plan the room carefully before it is opened, choose every surface with you, and stay with the work after you use it for the first time.',
			'Most of our baths are Signature. Primary and guest baths are priced separately, because they are different rooms. Powder rooms are quoted after we see the space.',
		],
		image: bathroomPhoto,
		alt: 'A primary bath with an oak vanity, a stone top, a freestanding tub, and a glass shower.',
		focus: 'center',
		sizeNote:
			'The same descriptions apply to a primary bath and a guest bath. The investment changes with the size of the room. Powder rooms are quoted after we see the space.',
		bands: bathBands,
		depths: [
			{
				key: 'refined',
				name: 'Refined',
				bestFor: 'A bath whose layout already works and just needs new finishes.',
				utilities: 'None',
			},
			{
				key: 'signature',
				name: 'Signature',
				usual: true,
				bestFor: 'A complete remodel with a custom shower and a vanity sized to the room.',
				utilities: 'Limited',
			},
			{
				key: 'bespoke',
				name: 'Bespoke',
				bestFor: 'A bath redesigned from the ground up, where stone and wood are the centerpiece.',
				utilities: 'Yes',
			},
		],
		compareLead:
			'Read across a row to see the difference. The same descriptions apply to a primary bath and a guest bath. The investment changes with the size of the room.',
		rows: [
			{
				title: 'Plumbing & electrical',
				refined: 'None. The shower, tub, toilet, and vanity stay where they are.',
				signature: 'Limited. Small shifts that stay close to the current lines, which avoids most new drain work.',
				bespoke:
					'Yes. Fixtures can move, with new drains and circuits as the design needs, including work in the floor when a slab house requires it. That work is planned and priced before construction.',
			},
			{
				title: 'Shower & tub',
				refined: 'The shower and the tub are renewed where they stand, tiled in a simple pattern.',
				signature: 'A fully tiled custom shower with a niche and frameless glass. The tub is renewed in place.',
				bespoke: 'A curbless or steam shower, and a freestanding tub, with a new layout if you want one.',
			},
			{
				title: 'Cabinetry & millwork',
				refined: 'A premade or semi-custom vanity in standard sizes, from a curated finish palette.',
				signature: 'A semi-custom to custom vanity, sized to this room, with tailored storage.',
				bespoke:
					'A fully custom white oak or walnut vanity and millwork, built for the room, including split vanities where the space allows.',
			},
			{
				title: 'Stone & surfaces',
				refined: 'Quartz with a simple edge, from a set of colors and patterns.',
				signature:
					'Premium quartz or quartzite, chosen with the vanity and the tile so the tones and edges belong to one composition.',
				bespoke:
					'A statement marble slab you pick in person. Veining can be book-matched, and edges can be mitered so the stone reads as a solid form.',
			},
			{
				title: 'Tile & finish',
				refined: 'Porcelain or ceramic in a clean, simple layout, on the shower and the floor.',
				signature:
					'Large-format, handmade-look, or mosaic tile, with careful transitions where the floor, the shower, and the walls meet.',
				bespoke: 'Natural stone or artisan tile, including marble feature walls, drawn as part of the room.',
			},
			{
				title: 'Light',
				refined: 'New vanity and recessed lights, on the wiring already in the room.',
				signature: 'A layered plan, with focused light at the vanity and dimmers.',
				bespoke: 'A complete lighting design with accent lighting and controls, drawn with the rest of the plan.',
			},
			{
				title: 'Fittings',
				refined: 'Quality faucets, shower trim, and hardware from a curated selection.',
				signature: 'Designer fittings with matching finishes throughout the bath.',
				bespoke:
					'A thermostatic shower, a rain head, and a hand shower, with fittings of the same standard at the vanity and the tub.',
			},
			{
				title: 'Your team',
				refined:
					'One designer and one project manager stay with you, and you receive a locked price, on a scope of new finishes and fittings.',
				signature: 'The same people, with selections made as a set, and the price locked before site work starts.',
				bespoke:
					'The same people, with deeper planning before the room is opened, so waterproofing, stone, glass, and a new layout are coordinated.',
			},
		],
	},
];

export const investmentClose = {
	wholeHome:
		'Whole-home remodeling is quoted from the approved design. The kitchen and bath guides are for those rooms. A larger remodeling is priced from the rooms in the scope, once the design is agreed.',
	budget: [
		'In a kitchen, the largest share of the construction investment usually sits in the cabinetry and the stone. The next share is the plan itself — any structural work, plumbing, and electrical — then tile, light, and fittings. Appliance purchase is listed separately.',
		'In a bath, tile, stone, and the shower usually carry more of the construction investment than they do in a kitchen, with the vanity and the fittings close behind. Plumbing work, when fixtures move, is a real share of a Bespoke project and a small one at Refined.',
		'Once the room is designed, we will show you a line-by-line allocation for your house. A wall that opens and a wall that stays put are different jobs.',
	],
	price: [
		`The figures in this guide are for planning, for design and build work in ${serviceLine}. They help you see the band a kitchen or a bath of this scale and finish usually occupies.`,
		'The consultation is complimentary. Design is its own engagement, so you own a complete, buildable plan before construction is priced. After the design and the materials are agreed, you receive a locked price for that exact scope, and site work waits until you have approved it.',
		'If the scope later changes, the price is revised in writing before the new work proceeds. We review the bands from time to time as material and labor costs move.',
	],
	promises: [
		'One designer and one project manager, from the first conversation through the last walkthrough.',
		'Drawings, selections, and a clearly defined scope ahead of construction.',
		'A locked price after design, before the room is opened.',
		'Long-lead materials ordered once the price is locked, ahead of the first day on site.',
		'A two-year warranty on labor and materials, subject to the project warranty terms.',
		'Care after you use the room.',
	],
};

export const openingMonth = {
	lead: 'The opening month is for listening, drawing, and setting a date to choose materials. Construction does not start in this window.',
	steps: [
		{
			index: '01',
			name: 'A conversation, then a walk through the house',
			text: 'We listen to how you cook, gather, or use the room, look at it as it is, and tell you whether Refined, Signature, or Bespoke is the right depth of work. No drawings are sold at the door.',
		},
		{
			index: '02',
			name: 'The first drawings',
			text: 'We begin the plan on paper. For a kitchen at Signature or Bespoke, you will also see views of the room. For a bath, the drawings include the shower, the vanity, and any change to the plumbing. The layout is clear before anything is purchased.',
		},
		{
			index: '03',
			name: 'A date for Material Selection Day',
			text: 'We set a sitting — in our studio or at a slab yard — to choose the stone, the wood, the tile, and the fittings together. Every surface is decided in one conversation.',
		},
		{
			index: '04',
			name: 'The locked price, and what happens next',
			text: 'Once the design and the materials are agreed, you receive a locked price for that scope. Long-lead pieces are then ordered, and the construction calendar is set. Site work waits until those pieces are on the way.',
		},
	],
};

export const investmentFaqs: { question: string; answer: string; guide?: GuideId }[] = [
	{
		guide: 'kitchen',
		question: 'What should I set aside for a kitchen?',
		answer:
			'For design and build work, plan on $130,000 to $600,000 or more. A Compact kitchen starts at $130,000. A Family kitchen, the usual primary room, starts at $150,000. A Gathering kitchen — large, open, with a big island — starts at $155,000. Most of our work is Signature. Appliance purchase is listed separately, typically about $25,000–$75,000.',
	},
	{
		guide: 'kitchen',
		question: 'What is the difference between Refined, Signature, and Bespoke in a kitchen?',
		answer:
			'Refined renews a kitchen whose layout already works, with new finishes and no relocation of the sink, range, or walls. Signature is a complete design, with cabinets sized to the room and limited layout or utility changes, so the kitchen works better and feels like one composition. Bespoke redesigns the room from the ground up, with custom white oak or walnut inset cabinetry and a statement marble slab as the centerpiece. It can open walls, add a pantry, or move utilities.',
	},
	{
		guide: 'kitchen',
		question: 'Are appliances included in the kitchen figures?',
		answer:
			'The published bands are for design and build work. We specify the appliance package at every depth of work, and you purchase it separately. A typical package in this market is about $25,000–$75,000. At Refined, we specify a quality package for the existing spaces. At Signature and Bespoke, the package is planned into the cabinets, including ventilation and any utility work the design needs.',
	},
	{
		guide: 'bath',
		question: 'What should I set aside for a primary bath?',
		answer:
			'For a primary bath, plan on $75,000 to $250,000 or more. Refined primary baths are $75,000–$110,000. Signature, where most of our work lands, is $110,000–$140,000. Bespoke primary baths are $140,000–$250,000 or more.',
	},
	{
		guide: 'bath',
		question: 'How is a guest bath different in price?',
		answer:
			'A guest bath is a smaller room, so the total is lower, though the level of finish can be the same. Refined guest baths are $35,000–$50,000. Signature is $50,000–$70,000. Bespoke starts at $70,000. The comparison in this guide applies to both. The investment changes with the size of the room.',
	},
	{
		guide: 'bath',
		question: 'How do you price a powder room?',
		answer:
			'Powder rooms are quoted after we see the space. They vary too widely in size, existing plumbing, and the degree of finish to publish a useful grid here. After a visit, we will tell you what a Refined, Signature, or Bespoke powder room would mean in that house.',
	},
	{
		guide: 'bath',
		question: 'What is the difference between Refined, Signature, and Bespoke in a bath?',
		answer:
			'Refined renews a bath whose layout already works, with new finishes and no relocation of the shower, tub, toilet, or vanity. Signature is a complete remodel, with a vanity sized to the room and a fully tiled custom shower with a niche and frameless glass, and only small shifts close to the current plumbing lines. Bespoke redesigns the room from the ground up, with custom white oak or walnut millwork and a statement marble slab as the centerpiece. It can include a curbless or steam shower, a freestanding tub, and a new layout.',
	},
	{
		guide: 'bath',
		question: 'Do you move the plumbing in a bath?',
		answer:
			'At Refined, the shower, tub, toilet, and vanity stay where they are. At Signature, only small shifts that stay close to the current lines. At Bespoke, fixtures can move, with new drains and circuits as the design needs. That work is planned and included in the locked price before site work starts.',
	},
	{
		question: 'How do you lock the price before site work starts?',
		answer:
			'Design comes first. We draw the room, choose the materials with you — including Material Selection Day — and write a defined scope. You then receive a locked price for that scope, and construction does not start until you have approved it. If the scope later changes, the price is revised in writing before the new work proceeds.',
	},
	{
		question: 'Will you work with my interior designer?',
		answer:
			'Yes. If you already have a designer, we build from that design and coordinate selections, drawings, and construction with them. If you do not, our designer leads the work with you, from the first conversation through the final walkthrough.',
	},
	{
		question: 'How long does a project take?',
		answer:
			'The schedule is set with your locked price, because lead times, permits, and the scope of any structural or plumbing work all affect the calendar. A room that keeps its footprint is a shorter construction period than one that opens walls, adds a pantry, or takes a new layout. We will give you a clear timeline once the design is complete. Site work starts once materials are on the way.',
	},
	{
		question: 'Which cities do you serve?',
		answer: `We design and build in ${serviceLine}. If your home is nearby and the project is a fit, we will tell you so after we hear from you.`,
	},
	{
		question: 'What happens after I inquire?',
		answer:
			'Use the inquiry form, or write to us. We will listen to what you want from the room, walk the house when it is the right next step, and tell you which depth of work is the right fit before any design is priced.',
	},
];
