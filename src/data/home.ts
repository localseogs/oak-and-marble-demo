import processDrawing from '../assets/images/kitchen-design-line-drawing.webp';
import marblePhoto from '../assets/images/materials/marble-shower-wall.webp';
import quartzitePhoto from '../assets/images/materials/quartzite-slab.webp';
import naturalStonePhoto from '../assets/images/materials/travertine-stone-niche.webp';
import walnutPhoto from '../assets/images/materials/walnut-cabinet-doors.webp';
import whiteOakPhoto from '../assets/images/materials/white-oak-drawer.webp';
import cabinetryPhoto from '../assets/images/materials/european-flat-panel-cabinetry.webp';
import photoP3Island from '../assets/images/work/kitchen-white-stone-island-wood-floors.webp';
import photoP3IslandWide from '../assets/images/work/kitchen-stone-island-stainless-appliances.webp';
import photoP4LivingTall from '../assets/images/work/living-room-tall-ceiling-cream-sectional.webp';
import photoP4LivingFire from '../assets/images/work/living-room-fireplace-arched-niches.webp';
import photoP4LivingLoft from '../assets/images/work/living-room-loft-sectional-and-stair.webp';
import photoP4KitchenRun from '../assets/images/work/kitchen-pale-island-wood-cabinets.webp';
import photoP4KitchenIsland from '../assets/images/work/kitchen-oak-island-stools-and-pendants.webp';
import photoP4KitchenRange from '../assets/images/work/kitchen-oak-island-seen-from-range.webp';
import photoP4BathTub from '../assets/images/work/bathroom-oak-vanity-and-freestanding-tub.webp';
import photoP4BathVanity from '../assets/images/work/primary-bath-oak-vanity-stone-and-tub.webp';
import photoP4BathStone from '../assets/images/work/bathroom-warm-stone-vanity-glass-shower.webp';

export const company = {
	name: 'Oak & Marble',
	mark: 'Design · Build · Remodel',
	email: 'hello@oakandmarble.com',
	place: 'Colleyville and North Texas',
	serviceArea: 'Colleyville, Southlake, Westlake, the Park Cities, and Dallas–Fort Worth',
	heroLocale:
		'Luxury design-build remodeling in Colleyville, Southlake, Westlake, and the Park Cities.',
};

export { serviceAreas } from './areas';

export const heroPhoto = {
	src: photoP4KitchenRange.src,
	width: photoP4KitchenRange.width,
	height: photoP4KitchenRange.height,
	alt: 'A kitchen with a light oak island, a stone top, three stools, white pendants, and a range hood.',
	title: 'Oak island seen from the range',
};

export const aboutPhoto = {
	image: photoP4KitchenIsland,
	alt: 'A kitchen island in light oak, with a stone top, three stools, and brass pendants.',
	title: 'Oak island, stools, and pendants',
	focus: 'center 62%',
};

export const processPhoto = {
	image: processDrawing,
	alt: 'A line drawing of a kitchen with an island, three stools, globe pendants, and glass-front cabinets.',
	title: 'Kitchen line drawing',
	focus: 'center',
};

export const processIntro = {
	title: 'From Vision to Reality.',
	text: 'Five steps, one team. Every decision is designed, drawn and priced before construction begins.',
};

export const processPoints = [
	{
		index: '01',
		name: 'Initial consultation',
		text: 'A complimentary consultation. We walk the house and learn how you cook, gather, and use the rooms.',
	},
	{
		index: '02',
		name: 'Design',
		text: 'A dedicated design engagement: layout, drawings and 3D visuals, so you see the finished room before we build it.',
	},
	{
		index: '03',
		name: 'Material selection',
		text: 'Cabinetry, stone, fixtures, and finishes chosen in one sitting and recorded in the drawings.',
	},
	{
		index: '04',
		name: 'Construction pricing',
		text: 'Construction is priced from your approved design, with one fixed scope and a dedicated project manager.',
	},
];

export const processClose = {
	index: '05',
	name: 'The final reveal',
	text: 'A walkthrough, then the home is ready. A two-year warranty covers labor and materials, subject to the project warranty terms.',
	link: 'Get in touch',
};

export const editorial = [
	{
		title: 'Kitchen Design & Remodel',
		href: '/services/kitchen',
		image: photoP4KitchenRange,
		alt: 'A light oak kitchen island with stools, seen from the range.',
		focus: 'center 62%',
	},
	{
		title: 'Bathroom Design & Remodel',
		href: '/services/bathroom',
		image: photoP4BathVanity,
		alt: 'A primary bath with an oak vanity, a stone top, a freestanding tub, and a glass shower.',
		focus: 'center',
	},
	{
		title: 'Whole-Home Design & Remodel',
		href: '/services/whole-home',
		image: photoP4LivingFire,
		alt: 'A living room with a fireplace, arched niches, and a cream sectional.',
		focus: 'center 42%',
	},
];

export const portfolio = [
	{
		room: 'Kitchen Design & Remodel',
		title: 'The kitchen',
		text: 'Light oak, a stone island, and pendants over the stools. Cooking and gathering share the room.',
		photos: [
			{
				image: photoP4KitchenIsland,
				alt: 'A kitchen island in light oak, with a stone top, three stools, and brass pendants.',
				caption: 'Oak island, stone top, and three stools.',
			},
			{
				image: photoP4KitchenRange,
				alt: 'A light oak kitchen island with stools, seen from the range.',
				caption: 'The island, seen from the range.',
			},
			{
				image: photoP4KitchenRun,
				alt: 'A kitchen with wood lower cabinets, a pale stone counter, and a wood floor.',
				caption: 'Wood cabinets and a pale stone counter.',
			},
		],
	},
	{
		room: 'Kitchen Design & Remodel',
		title: 'A stone island',
		text: 'A long stone island, wood floors, and cabinets in a clear run.',
		photos: [
			{
				image: photoP3Island,
				alt: 'A kitchen with a white stone island, wood floors, and a long run of cabinets.',
				caption: 'Stone island and wood floors.',
			},
			{
				image: photoP3IslandWide,
				alt: 'A white stone kitchen island with stools, and stainless appliances along the wall.',
				caption: 'The island and the run of appliances.',
			},
		],
	},
	{
		room: 'Bathroom Design & Remodel',
		title: 'The bathroom',
		text: 'Oak, stone, and a freestanding tub. A quiet room at the end of the day.',
		photos: [
			{
				image: photoP4BathVanity,
				alt: 'A primary bath with an oak vanity, a stone top, a freestanding tub, and a glass shower.',
				caption: 'Oak vanity, stone top, and a freestanding tub.',
			},
			{
				image: photoP4BathTub,
				alt: 'An oak vanity with a stone top, brass fittings, and a freestanding tub.',
				caption: 'The vanity, the tub, and brass fittings.',
			},
			{
				image: photoP4BathStone,
				alt: 'A bathroom vanity in warm stone, with brass fittings and a glass shower.',
				caption: 'Warm stone, brass, and a glass shower.',
			},
		],
	},
	{
		room: 'Whole-Home Design & Remodel',
		title: 'The living room',
		text: 'A tall room, a fireplace, and seating in warm light.',
		photos: [
			{
				image: photoP4LivingFire,
				alt: 'A living room with a fireplace, arched niches, and a cream sectional.',
				caption: 'Fireplace, arched niches, and a cream sectional.',
			},
			{
				image: photoP4LivingLoft,
				alt: 'A living room with a loft, a cream sectional, and a stair.',
				caption: 'A loft, a sectional, and the stair.',
			},
			{
				image: photoP4LivingTall,
				alt: 'A tall living room with a cream sectional, wood floors, and high windows.',
				caption: 'The room under a tall ceiling.',
			},
		],
	},
];

export const services = [
	{
		slug: 'kitchen',
		href: '/services/kitchen',
		title: 'Kitchen Design & Remodel',
		kicker: 'Primary focus',
		text: 'Layout, custom cabinetry, stone, and lighting, designed and built as one kitchen.',
		primary: true,
		image: photoP4KitchenRange,
		alt: 'A light oak kitchen island with stools, seen from the range.',
		focus: 'center 62%',
		points: [
			'Layout planned around how the household cooks and gathers.',
			'Cabinetry, surfaces, fixtures, and finishes chosen as one design.',
			'Construction follows the approved design and the agreed scope.',
		],
		investment: '/investment-guide/kitchen',
	},
	{
		slug: 'bathroom',
		href: '/services/bathroom',
		title: 'Bathroom Design & Remodel',
		kicker: 'Design & Remodel',
		text: 'A fitted vanity, stone, and fixtures drawn for the room, then built from that plan.',
		image: photoP4BathVanity,
		alt: 'A primary bath with an oak vanity, a stone top, a freestanding tub, and a glass shower.',
		focus: 'center',
		points: [
			'A room planned for the start and the end of the day.',
			'Vanity, stone, and fixtures drawn together.',
			'Built from that plan, including the shower, the tub, and the light.',
		],
		investment: '/investment-guide/bath',
	},
	{
		slug: 'whole-home',
		href: '/services/whole-home',
		title: 'Whole-Home Design & Remodel',
		kicker: 'Design & Remodel',
		text: 'Rooms planned together, with cabinetry, stone, and lighting carried from one space to the next.',
		image: photoP4LivingFire,
		alt: 'A living room with a fireplace, arched niches, and a cream sectional.',
		focus: 'center 42%',
		points: [
			'Rooms that share a life, planned so the house still feels like one home.',
			'Cabinetry, stone, and lighting carried across the rooms in the scope.',
			'The same sequence applies: consultation, design, materials, then construction.',
		],
		investment: '/investment-guide#whole-home-title',
	},
];

export const principles = [
	{
		title: 'Space planning',
		text: 'We start with how you cook, gather, and move through the house, then draw that plan.',
	},
	{
		title: 'One team',
		text: 'A Sales Director and Lead Designer stay from the first meeting through the walkthrough.',
	},
	{
		title: 'Complete delivery',
		text: 'From the approved drawings and the permit to construction and the final walkthrough.',
	},
];

export const statement = {
	missionLabel: 'How we work',
	mission:
		'Oak & Marble draws the kitchen, bath, or whole home, selects the cabinetry and stone with you, and builds from that plan with the same team.',
};

export const assurance = [
	{
		title: '10+ years',
		text: 'Residential design and remodeling experience on the team.',
	},
	{
		title: 'Personal guidance',
		text: 'A Sales Director and Lead Designer are the primary contacts.',
	},
	{
		title: '2-year warranty',
		text: 'Labor and materials, subject to the project warranty terms.',
	},
];

export const materials = [
	{
		title: 'Marble',
		text: 'Natural veining',
		image: marblePhoto,
		alt: 'A marble shower wall with soft gray veining and a bronze rain shower.',
		focus: 'center',
	},
	{
		title: 'Quartzite',
		text: 'Distinctive stone',
		image: quartzitePhoto,
		alt: 'The corner of a polished quartzite slab with gray and cream movement.',
		focus: 'center',
	},
	{
		title: 'Natural stone',
		text: 'Organic variation',
		image: naturalStonePhoto,
		alt: 'A warm travertine niche with a recessed shelf and soft light across the stone.',
		focus: '62% center',
	},
	{
		title: 'White oak',
		text: 'Light warmth',
		image: whiteOakPhoto,
		alt: 'A light oak drawer front with a recessed pull and a stone countertop.',
		focus: 'center',
	},
	{
		title: 'Walnut',
		text: 'Rich texture',
		image: walnutPhoto,
		alt: 'Walnut cabinet doors with a warm vertical grain.',
		focus: 'center top',
	},
	{
		title: 'European cabinetry',
		text: 'Modern form',
		image: cabinetryPhoto,
		alt: 'A flat-panel cabinet in a warm taupe finish with a recessed pull and a lit niche.',
		focus: 'center 42%',
	},
];

export const investmentPhoto = {
	image: photoP4KitchenRange,
	alt: 'A light oak kitchen island with stools, seen from the range.',
	title: 'Oak island seen from the range',
};

export const investmentGuide = {
	title: 'Clarity before construction.',
	text: 'These ranges show what our clients typically invest. Your design sets the final number.',
};

export const investments = [
	{
		title: 'Kitchen Design & Remodel',
		amount: '$175,000–$360,000',
		note: 'Most kitchen clients invest in this Signature range.',
	},
	{
		title: 'Bathroom Design & Remodel',
		amount: '$110,000–$140,000',
		note: 'Most primary-bath clients invest in this Signature range.',
	},
	{
		title: 'Whole-Home Design & Remodel',
		amount: 'From the design',
		note: 'Priced once the drawings and the scope are approved.',
	},
];

export const projectTypes = [
	'Kitchen Design & Remodel',
	'Bathroom Design & Remodel',
	'Whole-Home Design & Remodel',
	'Not sure yet',
];
