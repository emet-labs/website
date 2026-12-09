// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://emetlabs.ai',
	redirects: {
		// Retired placeholder; trace-grab replaced it.
		'/trace-bounty': '/trace-grab',
		'/blog': '/writing/',
	},
	integrations: [mdx()],
	vite: {
		plugins: [tailwindcss()],
	},
});
