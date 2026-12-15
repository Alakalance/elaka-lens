// Dynamic sitemap: homepage + category pages + every published article.
// Served by this Pages Function at /sitemap.xml (no static sitemap file,
// so there is no conflict). If Supabase is unreachable the static part is
// still returned — the sitemap never breaks.
import { PagesEnv, escapeXml, supabaseSelect, articlePath } from './_shared';

const CATEGORIES: Array<{ name: string; freq: string; priority: string }> = [
  { name: 'জাতীয়', freq: 'hourly', priority: '0.9' },
  { name: 'রাজনীতি', freq: 'daily', priority: '0.8' },
  { name: 'স্থানীয় সংবাদ', freq: 'hourly', priority: '0.9' },
  { name: 'আন্তর্জাতিক', freq: 'daily', priority: '0.8' },
  { name: 'অর্থনীতি', freq: 'daily', priority: '0.8' },
  { name: 'প্রযুক্তি', freq: 'daily', priority: '0.8' },
  { name: 'বিনোদন', freq: 'daily', priority: '0.7' },
  { name: 'খেলাধুলা', freq: 'daily', priority: '0.8' },
  { name: 'সরকারি নোটিশ', freq: 'daily', priority: '0.8' },
  { name: 'চাকরি', freq: 'daily', priority: '0.8' },
  { name: 'শিক্ষা', freq: 'daily', priority: '0.8' }
];

interface SitemapRow {
  slug: string;
  published_at?: string | null;
  updated_at?: string | null;
}

function urlEntry(loc: string, lastmod: string | null, freq: string, priority: string): string {
  const lines = ['  <url>', `    <loc>${escapeXml(loc)}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
  lines.push(`    <changefreq>${freq}</changefreq>`);
  lines.push(`    <priority>${priority}</priority>`);
  lines.push('  </url>');
  return lines.join('\n');
}

export async function onRequest(context: {
  request: Request;
  env: PagesEnv;
}): Promise<Response> {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  const origin = new URL(request.url).origin;

  // Page through published articles (PostgREST caps a response at 1000 rows).
  const articles: SitemapRow[] = [];
  const pageSize = 1000;
  for (let offset = 0; offset < 10000; offset += pageSize) {
    const rows = await supabaseSelect<SitemapRow[]>(
      env,
      `news_posts?select=slug,published_at,updated_at&status=eq.published&order=published_at.desc&limit=${pageSize}&offset=${offset}`
    );
    if (!rows || rows.length === 0) break;
    articles.push(...rows.filter((r) => r && r.slug));
    if (rows.length < pageSize) break;
  }

  const newest = articles[0]?.updated_at || articles[0]?.published_at || null;
  const entries: string[] = [
    urlEntry(`${origin}/`, newest, 'hourly', '1.0'),
    ...CATEGORIES.map((c) =>
      urlEntry(`${origin}/?category=${encodeURIComponent(c.name)}`, newest, c.freq, c.priority)
    ),
    ...articles.map((a) =>
      urlEntry(
        `${origin}${articlePath(a.slug)}`,
        a.updated_at || a.published_at || null,
        'daily',
        '0.8'
      )
    )
  ];

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') +
    '\n</urlset>\n';

  return new Response(request.method === 'HEAD' ? null : xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300'
    }
  });
}
