export interface ServiceArea {
	name: string;
	slug: string;
}

/** Communities we serve, in the published order. */
export const serviceAreas: ServiceArea[] = [
	{ name: 'Dallas', slug: 'dallas' },
	{ name: 'North Dallas', slug: 'north-dallas' },
	{ name: 'Plano', slug: 'plano' },
	{ name: 'Plano Parkway', slug: 'plano-parkway' },
	{ name: 'Frisco', slug: 'frisco' },
	{ name: 'McKinney', slug: 'mckinney' },
	{ name: 'Colleyville', slug: 'colleyville' },
	{ name: 'Coppell', slug: 'coppell' },
	{ name: 'Grapevine', slug: 'grapevine' },
	{ name: 'Southlake', slug: 'southlake' },
];
