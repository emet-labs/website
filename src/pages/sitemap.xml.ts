import type { APIRoute } from 'astro';
import { site } from '../config/site';

/** Public pages, in the order a reader meets them. Add new pages here. */
const paths = ['/', '/sentinel/', '/research/', '/trace-grab/', '/about/', '/careers/', '/legal/', '/privacy/'];

export const GET: APIRoute = () => {
	const urls = paths.map((p) => `\t<url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
