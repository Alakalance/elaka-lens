// Article deep link: /news/<slug> (the legacy /news/<slug>.html also works).
// Returns the SPA shell with this article's own title, meta description,
// Open Graph tags and NewsArticle JSON-LD injected server-side, plus a
// pre-rendered copy of the article inside #root so crawlers and link
// previews see the real story. React replaces #root on mount and the app
// opens the same article from the URL, so readers land on the story.
import {
  PagesEnv,
  NewsRow,
  SITE_NAME_BN,
  SITE_NAME_EN,
  absoluteUrl,
  articlePath,
  escapeHtml,
  jsonLdScript,
  supabaseSelect,
  truncate
} from '../_shared';

const SELECT =
  'slug,title_bn,title_en,excerpt_bn,excerpt_en,body_bn,body_en,image,' +
  'image_alt_bn,image_alt_en,category,tags,author,published_at,updated_at,source_name,status';

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
  const pattern = new RegExp(`<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`, 'i');
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function injectArticle(html: string, origin: string, post: NewsRow): string {
  const url = `${origin}${articlePath(post.slug)}`;
  const title = (post.title_bn || '').trim();
  const pageTitle = `${title} | ${SITE_NAME_BN} ${SITE_NAME_EN}`;
  const description = truncate(
    post.excerpt_bn || post.body_bn || title,
    300
  );
  const image = absoluteUrl(origin, post.image, '/assets/og-default.svg');
  const imageAlt = post.image_alt_bn || title;
  const published = post.published_at || post.updated_at || '';
  const modified = post.updated_at || post.published_at || '';
  const authorName = post.author?.name_bn || SITE_NAME_BN;
  const tags = Array.isArray(post.tags) ? post.tags.filter(Boolean) : [];

  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`);
  out = setMeta(out, 'name', 'description', description);
  if (tags.length) out = setMeta(out, 'name', 'keywords', tags.join(', '));
  out = setMeta(out, 'property', 'og:type', 'article');
  out = setMeta(out, 'property', 'og:url', url);
  out = setMeta(out, 'property', 'og:title', title);
  out = setMeta(out, 'property', 'og:description', description);
  out = setMeta(out, 'property', 'og:image', image);
  out = setMeta(out, 'property', 'og:image:alt', imageAlt);
  out = setMeta(out, 'property', 'og:site_name', `${SITE_NAME_BN} ${SITE_NAME_EN}`);
  out = setMeta(out, 'property', 'og:locale', 'bn_BD');
  if (published) out = setMeta(out, 'property', 'article:published_time', published);
  if (modified) out = setMeta(out, 'property', 'article:modified_time', modified);
  if (post.category) out = setMeta(out, 'property', 'article:section', post.category);
  out = setMeta(out, 'name', 'twitter:card', 'summary_large_image');
  out = setMeta(out, 'name', 'twitter:title', title);
  out = setMeta(out, 'name', 'twitter:description', description);
  out = setMeta(out, 'name', 'twitter:image', image);

  // Canonical + hreflang point at this article, not the homepage.
  out = out.replace(/<link\s+rel="canonical"[^>]*>/i, '');
  out = out.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\s*/gi, '');
  const headExtra = [
    `    <link rel="canonical" href="${escapeHtml(url)}" />`,
    `    <link rel="alternate" hreflang="bn" href="${escapeHtml(url)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(url)}" />`,
    `    ${jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: truncate(title, 110),
      description,
      image: [image],
      datePublished: published || undefined,
      dateModified: modified || undefined,
      articleSection: post.category || undefined,
      keywords: tags.length ? tags.join(', ') : undefined,
      inLanguage: 'bn',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: authorName, url: `${origin}/` },
      publisher: {
        '@type': 'Organization',
        name: `${SITE_NAME_BN} ${SITE_NAME_EN}`,
        url: `${origin}/`,
        logo: { '@type': 'ImageObject', url: `${origin}/assets/logo-main.png` }
      }
    })}`
  ].join('\n');
  out = out.replace('</head>', `${headExtra}\n  </head>`);

  // Pre-rendered article for crawlers / no-JS readers. Same content the
  // app shows; React replaces it as soon as it mounts.
  const paragraphs = String(post.body_bn || '')
    .split(/\n{2,}|\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n');
  const prerender = [
    '<article style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:serif;line-height:1.8">',
    `<p><a href="${origin}/">${escapeHtml(SITE_NAME_BN)} ${escapeHtml(SITE_NAME_EN)}</a>${post.category ? ` · ${escapeHtml(post.category)}` : ''}</p>`,
    `<h1>${escapeHtml(title)}</h1>`,
    post.excerpt_bn ? `<p><strong>${escapeHtml(post.excerpt_bn)}</strong></p>` : '',
    post.image
      ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}" style="max-width:100%;height:auto" />`
      : '',
    paragraphs,
    post.source_name ? `<p>মূল উৎস: ${escapeHtml(post.source_name)}</p>` : '',
    '</article>'
  ]
    .filter(Boolean)
    .join('\n');
  out = out.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${prerender}</div>`);
  return out;
}

function notFound(origin: string): Response {
  const body = `<!doctype html>
<html lang="bn"><head><meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex" />
<title>খবরটি পাওয়া যায়নি | ${SITE_NAME_BN}</title></head>
<body style="font-family:serif;text-align:center;padding:48px 16px">
<h1>খবরটি পাওয়া যায়নি</h1>
<p>এই ঠিকানায় কোনো প্রকাশিত খবর নেই।</p>
<p><a href="${origin}/">এলাকালেন্সের হোমপেজে যান</a></p>
</body></html>`;
  return new Response(body, {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' }
  });
}

export async function onRequest(context: {
  request: Request;
  env: PagesEnv;
  params: { slug?: string | string[] };
}): Promise<Response> {
  const { request, env, params } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  const origin = new URL(request.url).origin;
  const rawSlug = Array.isArray(params.slug) ? params.slug.join('/') : params.slug || '';
  let slug = rawSlug;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch {
    /* keep raw */
  }
  slug = slug.replace(/\.html$/i, '').replace(/\/+$/, '');
  if (!slug || !/^[A-Za-z0-9][A-Za-z0-9\-_]*$/.test(slug)) {
    return notFound(origin);
  }

  const shell = async (): Promise<string | null> => {
    try {
      const res = env.ASSETS
        ? await env.ASSETS.fetch(`${origin}/index.html`)
        : await fetch(`${origin}/index.html`);
      if (!res.ok) return null;
      return await res.text();
    } catch {
      return null;
    }
  };

  const rows = await supabaseSelect<NewsRow[]>(
    env,
    `news_posts?select=${SELECT}&slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`
  );

  // Supabase unreachable / env missing: serve the plain SPA shell so the
  // app can still open the article client-side instead of erroring.
  if (rows === null) {
    const html = await shell();
    if (!html) return notFound(origin);
    return new Response(request.method === 'HEAD' ? null : html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' }
    });
  }

  const post = rows[0];
  if (!post) return notFound(origin);

  const html = await shell();
  if (!html) return notFound(origin);
  const body = injectArticle(html, origin, post);
  return new Response(request.method === 'HEAD' ? null : body, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=300'
    }
  });
}
