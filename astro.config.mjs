// @ts-check
import { defineConfig, envField } from 'astro/config';

const base = '/oak-and-marble-demo';

// Destinations include `base`. Astro does not prefix redirect targets,
// and this site is published under that path on GitHub Pages.
const investmentGuide = `${base}/investment-guide`;
const servicePage = (slug) => `${base}/services/${slug}`;

// Astro serves and builds this site with Vite.
// https://astro.build/config
export default defineConfig({
	site: 'https://localseogs.github.io',
	base,
	env: {
		schema: {
			PUBLIC_MAPTILER_API_KEY: envField.string({ context: 'client', access: 'public' }),
		},
	},
	redirects: {
		'/costs-guide': {
			status: 301,
			destination: investmentGuide,
		},
		'/investment': {
			status: 301,
			destination: investmentGuide,
		},
		'/kitchen': {
			status: 301,
			destination: servicePage('kitchen'),
		},
		'/bathroom': {
			status: 301,
			destination: servicePage('bathroom'),
		},
		'/whole-home': {
			status: 301,
			destination: servicePage('whole-home'),
		},
	},
});
