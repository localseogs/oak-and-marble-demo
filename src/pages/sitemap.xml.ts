import type { APIRoute } from 'astro';
import { serviceAreas } from '../data/areas';
import { sitePath } from '../lib/site-path';

const paths = [
	'/',
	'/what-we-do',
	'/services/kitchen',
	'/services/bathroom',
	'/services/whole-home',
	'/areas',
	'/our-story',
	'/our-process',
	'/our-work',
	'/investment-guide',
	'/investment-guide/kitchen',
	'/investment-guide/bath',
	'/inquire',
	'/privacy',
	'/terms',
	...serviceAreas.map((area) => `/areas/${area.slug}`),
];

export const GET: APIRoute = ({ site }) => {
	const origin = site ?? new URL('https://localseogs.github.io');
	const urls = paths
		.map((path) => {
			const loc = new URL(sitePath(path), origin).href;
			return `  <url><loc>${loc}</loc></url>`;
		})
		.join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
