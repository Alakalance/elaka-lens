import { Language, NewsPost } from '../types';

// Client-side SEO for article deep links (/news/<slug>). The Pages
// Function injects the same tags server-side for crawlers and link
// previews; this keeps title/meta/canonical correct while readers
// navigate inside the app without a page reload.

export const SITE_TITLE = 'এলাকালেন্স | ElakaLens - আপনার এলাকার খবর, তথ্য ও দৃষ্টি';
export const SITE_DESCRIPTION =
  'এলাকালেন্স - দ্বিভাষিক স্থানীয় সংবাদ ও তথ্য পোর্টাল। জেলা, উপজেলা, ইউনিয়ন ভিত্তিক নির্ভরযোগ্য খবর, সরকারি নোটিশ, জরুরি সেবা ও ব্যবসা তথ্য।';

export function articlePath(post: Pick<NewsPost, 'slug' | 'id'>): string {
  return `/news/${encodeURIComponent(post.slug || post.id)}`;
}

export function articleUrl(post: Pick<NewsPost, 'slug' | 'id'>): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://elaka-lens.pages.dev';
  return `${origin}${articlePath(post)}`;
}

/** Slug from a /news/<slug> (or legacy /news/<slug>.html) pathname. */
export function slugFromPathname(pathname: string): string | null {
  const match = pathname.match(/^\/news\/([^/]+?)(?:\.html)?\/?$/i);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function absoluteImage(image: string | undefined): string {
  const origin = window.location.origin;
  const raw = (image || '').trim();
  if (!raw) return `${origin}/assets/og-default.svg`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${origin}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

export function applyArticleSeo(post: NewsPost, lang: Language) {
  if (typeof document === 'undefined') return;
  const url = articleUrl(post);
  const title = lang === 'bn' ? post.title_bn : post.title_en || post.title_bn;
  const excerpt =
    (lang === 'bn' ? post.excerpt_bn : post.excerpt_en || post.excerpt_bn) || title;
  const image = absoluteImage(post.image);

  document.title = `${title} | এলাকালেন্স Elaka Lens`;
  setMeta('name', 'description', excerpt);
  if (post.tags && post.tags.length) setMeta('name', 'keywords', post.tags.join(', '));
  setMeta('property', 'og:type', 'article');
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', excerpt);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:alt', post.image_alt_bn || title);
  setMeta('property', 'article:published_time', post.published_at || '');
  setMeta('property', 'article:modified_time', post.updated_at || post.published_at || '');
  setMeta('property', 'article:section', post.category || '');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', excerpt);
  setMeta('name', 'twitter:image', image);
  setCanonical(url);

  let script = document.getElementById('news-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'news-jsonld';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: title.slice(0, 110),
    description: excerpt,
    image: [image],
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    articleSection: post.category,
    keywords: post.tags && post.tags.length ? post.tags.join(', ') : undefined,
    inLanguage: lang === 'bn' ? 'bn' : 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Organization',
      name: post.author?.name_bn || 'এলাকালেন্স',
      url: `${window.location.origin}/`
    },
    publisher: {
      '@type': 'Organization',
      name: 'এলাকালেন্স Elaka Lens',
      url: `${window.location.origin}/`,
      logo: { '@type': 'ImageObject', url: `${window.location.origin}/assets/logo-main.png` }
    }
  });
}

export function resetSeo() {
  if (typeof document === 'undefined') return;
  const origin = window.location.origin;
  document.title = SITE_TITLE;
  setMeta('name', 'description', SITE_DESCRIPTION);
  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:url', `${origin}/`);
  setMeta('property', 'og:title', SITE_TITLE);
  setMeta('property', 'og:description', SITE_DESCRIPTION);
  setMeta('property', 'og:image', `${origin}/assets/og-default.svg`);
  setMeta('name', 'twitter:title', 'এলাকালেন্স | ElakaLens');
  setMeta('name', 'twitter:description', 'আপনার এলাকার খবর, তথ্য ও দৃষ্টি');
  setMeta('name', 'twitter:image', `${origin}/assets/og-default.svg`);
  setCanonical(`${origin}/`);
  document.getElementById('news-jsonld')?.remove();
}
