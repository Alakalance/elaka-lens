// Shared helpers for Elaka Lens Cloudflare Pages Functions (SEO layer).
// Supabase credentials come from Pages environment variables only —
// the publishable/anon key, never the secret/service-role key.

export interface PagesEnv {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  ASSETS?: { fetch: (input: string | Request) => Promise<Response> };
  [key: string]: unknown;
}

export interface NewsRow {
  slug: string;
  title_bn: string;
  title_en?: string | null;
  excerpt_bn?: string | null;
  excerpt_en?: string | null;
  body_bn?: string | null;
  body_en?: string | null;
  image?: string | null;
  image_alt_bn?: string | null;
  image_alt_en?: string | null;
  category?: string | null;
  tags?: string[] | null;
  author?: { name_bn?: string; name_en?: string; role?: string } | null;
  published_at?: string | null;
  updated_at?: string | null;
  source_name?: string | null;
  status?: string | null;
}

export const SITE_NAME_BN = 'এলাকালেন্স';
export const SITE_NAME_EN = 'Elaka Lens';

export function supabaseConfig(env: PagesEnv): { url: string; key: string } | null {
  const url = (env.VITE_SUPABASE_URL || env.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY || '';
  if (!url || !key) return null;
  return { url, key };
}

export async function supabaseSelect<T>(
  env: PagesEnv,
  path: string,
  extraHeaders: Record<string, string> = {}
): Promise<T | null> {
  const cfg = supabaseConfig(env);
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        Accept: 'application/json',
        ...extraHeaders
      }
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const escapeXml = escapeHtml;

export function absoluteUrl(origin: string, maybeRelative: string | null | undefined, fallbackPath: string): string {
  const raw = (maybeRelative || '').trim();
  if (!raw) return `${origin}${fallbackPath}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${origin}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

export function articlePath(slug: string): string {
  return `/news/${encodeURIComponent(slug)}`;
}

export function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

export function jsonLdScript(data: unknown): string {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json" id="news-jsonld">${json}</script>`;
}
