# Elaka Lens — Supabase backend setup

The site works without Supabase (all data lives in the browser's
localStorage), but then an admin's news is only visible in that admin's own
browser. Connecting Supabase makes published news visible to every visitor
and is what the 24-hour news automation needs.

## What was already done in the code

- `@supabase/supabase-js` (2.120.0) is installed.
- `supabase/schema.sql` creates all tables + Row Level Security.
- `src/lib/supabase.ts` creates the client only when both env vars are set.
- `src/data/store.ts` has `loadSiteDataFromSupabase()` /
  `saveSiteDataToSupabase()`; `src/App.tsx` tries Supabase first and falls
  back to localStorage when it is not configured or unreachable.
- Every admin change is written to localStorage first, then synced to
  Supabase in the background, so the UI never waits on the network.

## Steps (about 10 minutes)

### 1. Create a Supabase project

1. Go to https://supabase.com/dashboard and sign in (the Gmail account).
2. **New project** → pick a name (e.g. `elaka-lens`), a database password
   (save it somewhere safe — it is the Postgres password, not used by the
   site), and a region close to Bangladesh (e.g. Singapore / Mumbai).
3. Wait for the project to finish provisioning.

### 2. Run the schema

1. In the Supabase dashboard, open **SQL Editor** → **New query**.
2. Open `supabase/schema.sql` from this repo, copy the whole file, paste it
   into the SQL Editor, and press **Run**.
3. Open **Table Editor** and check the tables exist: `news_posts`,
   `local_info`, `businesses`, `comments`, `staff_users`,
   `site_settings`, `n8n_inbox`, `ad_proposals`, `community_requests`.

### 3. Copy the Project URL and anon key

1. **Project Settings → API**.
2. Copy **Project URL** (looks like `https://YOUR_PROJECT_REF.supabase.co`).
3. Copy the **anon public** key (NOT the `service_role` key — that key
   bypasses Row Level Security and must never go in the browser).

### 4. Use them locally

```bash
cp .env.example .env
# edit .env and set:
#   VITE_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
#   VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
npm run dev
```

Open the site, open the admin panel, publish or edit one news post, then
check **Table Editor → news_posts** in Supabase: the row should appear.
Open the site in a different browser — the same news should be visible
there. That proves the backend is live.

### 5. Use them on Netlify (deployed site)

1. Netlify dashboard → your site → **Site settings → Environment
   variables** → **Add a variable**.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with the same
   values as in `.env`.
3. **Deploys → Trigger deploy → Deploy site** to rebuild with the new
   variables. (Vite bakes env vars in at build time, so a rebuild is
   required after adding them.)
4. Verify the same way as in step 4.

## First run / seeding

On a fresh database the tables are empty, so the site shows the built-in
sample news (the same as a fresh localStorage install). The first time an
admin saves anything, the current content is synced up to Supabase. To
replace the samples, delete or edit them in the admin panel (or edit
`src/data/defaultSiteData.ts` and redeploy).

## Security — do this before public launch

The policies in `supabase/schema.sql` are **permissive on purpose for the
admin MVP**: the anon key can currently write to the tables, because the
app has no real login yet. Before going public:

1. Turn on **Supabase Auth**, create real admin accounts, and replace the
   anon write policies with policies that only allow `authenticated` users
   with an admin role to write.
2. Change the hardcoded demo admin passwords in
   `src/components/admin/AdminPanel.tsx` (`DEFAULT_STAFF_PASSWORDS`) and in
   `src/data/defaultSiteData.ts`. Passwords are never synced to Supabase by
   this app — they belong in Supabase Auth, not in a table.

## Troubleshooting

- **Site still shows local data only:** check that both env vars are set
  and that you rebuilt after adding them (`npm run build` locally,
  redeploy on Netlify). Open the browser console — a Supabase load error
  is logged there and the app falls back to localStorage.
- **"relation does not exist" errors:** the schema in step 2 was not run,
  or was run in a different project. Re-run `supabase/schema.sql`.
- **Rows not appearing in Table Editor:** check RLS — the schema enables
  it with MVP policies; if you changed the policies, make sure the anon
  role can still read/write while testing.
