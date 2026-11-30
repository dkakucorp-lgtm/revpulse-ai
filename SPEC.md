# RevPulse — Current System Specification (`SPEC.md`)

**Last Updated:** November 30, 2026
**Frontend:** React (`src/App.jsx`) deployed on Vercel (`revpulse.tools`)
**Backend:** Supabase (`revpulse-production`)

---

## 1. Supabase Database (`public` schema)

### `public.reviews`
Stores intercepted customer reviews, comments, and messages rendered in the **Live Feedback Intercept & Recovery Queue**.
* **Columns:** `id` (uuid, PK), `user_id` (uuid, FK → `auth.users`), `platform` (text), `reviewer_name` (text), `rating` (int), `location_id` (text), `review_text` (text), `ai_private_draft` (text), `status` (text, default `'pending'`), `external_event_id` (text, unique), `created_at` (timestamptz).
* **RLS & Realtime:** Row-Level Security enabled (`SELECT` and `UPDATE` restricted to `auth.uid() = user_id`). Enabled on `supabase_realtime` publication.

### `public.channel_connections`
Maps verified business page identifiers to RevPulse user accounts.
* **Columns:** `id` (uuid, PK), `user_id` (uuid, FK → `auth.users`), `platform` (text), `page_id` (text), `page_access_token` (text, nullable), `created_at` (timestamptz).
* **Constraints & RLS:** Unique constraint on `(platform, page_id)`. RLS enabled (`ALL` operations restricted to `auth.uid() = user_id`).

---

## 2. Supabase Edge Functions & Secrets

### Secrets Configured
* `RESEND_API_KEY` (Active)
* `ADMIN_ALERT_EMAIL` (Active)
* `RESEND_FROM_EMAIL` (Optional — defaults to `RevPulse <support@revpulse.tools>`)

### Deployed Functions
1. **`send-channel-code`**
   * **Purpose:** Sends a 6-digit verification code via Resend when a user links a business page in RevPulse.
   * **Payload:** `{ email, platformName, pageIdentifier, code }`.
2. **`meta-webhook`**
   * **Purpose:** Public endpoint (`Verify JWT with legacy secret` = **OFF**) designed to accept `GET` verification (`hub.verify_token = revpulse_meta_verify_2026`) and `POST` event payloads into `public.reviews`.
   * **Status:** Deployed, currently unused because customer onboarding does not require Meta Developer setup.

---

## 3. Current State & Immediate Next Tasks
* **Working:**
  * User authentication (`dkakucorp@gmail.com` active in production).
  * 7-day trial banner, Sandbox Testing Mode toggle, and dashboard metrics.
  * Two-step **Connect Business Pages** modal (Page ID/URL input → 6-digit Resend email verification code → marks channel **Verified** in frontend state).
* **Pending Implementation:**
  1. **Persist Verified Channels to Supabase:** Update `src/App.jsx` so completing the 6-digit email verification code inserts/upserts `(user_id, platform, page_id)` into `public.channel_connections` (currently only updates local React state).
  2. **Zero-Config Data Ingestion Worker:** Build a backend polling Edge Function (scheduled via `pg_cron` or triggered from the dashboard) that reads saved URLs/IDs from `public.channel_connections` and populates `public.reviews` automatically without requiring customers to configure Meta Developers.
