# OYL — Supabase Setup Guide (`Oyl-own-your-life`)

Your app is already connected to your hosted Supabase project using the **non-secret** public configuration in `.env.local`:

- **Project ref**: `tnqiqrvsjegnzochhkme`
- **Project URL**: `https://tnqiqrvsjegnzochhkme.supabase.co`
- **JWKS URL**: `https://tnqiqrvsjegnzochhkme.supabase.co/auth/v1/.well-known/jwks.json`

## 1. Push the database migration (creates tables, RBAC, RLS, eligibility engine & seed data)

### Option A — Supabase CLI (in your own terminal)
```bash
npx supabase login
npx supabase link --project-ref tnqiqrvsjegnzochhkme
npx supabase db push --dry-run --remote
npx supabase db push --yes --remote
```

### Option B — Supabase Dashboard SQL Editor
1. Open [SQL Editor](https://supabase.com/dashboard/project/tnqiqrvsjegnzochhkme/sql/new).
2. Paste the entire contents of `supabase/migrations/20270101000000_oyl_initial_schema.sql`.
3. Click **Run**.

## 2. Configure Auth Redirect URLs & Email Provider
In Supabase Dashboard → **Authentication** → **URL Configuration**:
- Set **Site URL** to your deployed app URL (e.g. `https://ais-pre-xvixtnpwzbuwsbwjlzlixl-632792937676.asia-southeast1.run.app`).
- Add your dev URL (`https://ais-dev-xvixtnpwzbuwsbwjlzlixl-632792937676.asia-southeast1.run.app` and `http://localhost:3000`) to **Redirect URLs**.
- Under **Sign In / Providers**, confirm **Email** is enabled (and configure email confirmation settings as desired).

## 3. Bootstrap your initial Super Admin account
1. Sign up inside OYL (**Profile → Account → Create**).
2. Run this once in the **Supabase Dashboard SQL Editor** (never hardcode passwords or expose admin elevation to the browser):

```sql
update public.profiles
set role = 'super_admin'
where id = (
  select id from auth.users
  where email = 'qamarhusainsolgi@gmail.com'
  limit 1
);
```

3. Refresh OYL → **Admin Console** appears in navigation for your verified account.

## 4. Optional server-side secrets (fill in `.env.local` yourself — never paste in chat)
- `SUPABASE_SECRET_KEY`: from [API Keys](https://supabase.com/dashboard/project/tnqiqrvsjegnzochhkme/settings/api-keys)
- `GEMINI_API_KEY`: enables the optional `/api/mentor` server-side AI coach proxy (`server.ts`)
- Database password reset (if needed for CLI direct connections): [Database Settings](https://supabase.com/dashboard/project/tnqiqrvsjegnzochhkme/database/settings)

## 5. Supabase MCP Server & Agent Skills
The hosted Supabase MCP server config (project ref `tnqiqrvsjegnzochhkme`, no secrets) is saved in `.mcp.json`:
```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=tnqiqrvsjegnzochhkme"
    }
  }
}
```
To add it from the command line in your own tool, or authenticate (must run in a regular terminal, not an IDE extension):
- **Claude Code**: `claude mcp add --transport http supabase "https://mcp.supabase.com/mcp?project_ref=tnqiqrvsjegnzochhkme"` then run `claude` and type `/mcp` to authenticate in your browser.
- **Supabase CLI**: `npx supabase login`
- **Agent Skills** (optional): `npx skills add supabase/agent-skills`

## 6. Build & verify Android APK
Because Java/Android SDK are not installed in this container, compile the APK locally in Android Studio or via `.github/workflows/android-build.yml`:
```bash
npm run build
npx cap copy android
cd android && ./gradlew assembleDebug
```
