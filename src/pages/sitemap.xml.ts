import type { APIRoute } from 'astro';
import { getSettings } from '../lib/content';
import { getNews } from '../lib/news';

/**
 * The list of pages for search engines (https://ayanaurbanhealth.com/sitemap.xml), built from the
 * menu (content/settings.yml) and the news stories, so a new menu page or a new story appears here by itself.
 * robots.txt points crawlers to it. No package needed.
 */
export const GET: APIRoute = async ({ site }) => {
  const stories = await getNews();
  const { menu, menu_button } = await getSettings();
  const pages = ['/', ...menu.map((item) => item.link), menu_button.link];
  const urls = [
    ...[...new Set(pages)].map((path) => ({ loc: new URL(path, site).href, lastmod: undefined })),
    ...stories.map((story) => ({
      loc: new URL(`/news/${story.id}/`, site).href,
      // Only exact dates (YYYY-MM-DD) are valid here; month-only dates are left out.
      lastmod: /^\d{4}-\d{2}-\d{2}$/.test(story.data.date ?? '') ? story.data.date : undefined,
    })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url.loc}</loc>${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
