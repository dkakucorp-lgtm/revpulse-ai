# RevPulse — Architectural & Product Decisions (`DECISIONS.md`)

**Project:** RevPulse (`www.revpulse.tools`)
**Status:** Active Development — Production Supabase + Vercel

---

## 1. Customer Onboarding & Page Connection (Non-Negotiable)
* **Zero External Developer Setup for Customers:** Customers must connect all business pages (Facebook Business Page, Google Business Profile, Yelp, Instagram, Trustpilot) **strictly inside the RevPulse dashboard**.
* **No Meta Developers / Tokens / Webhooks for Users:** Never instruct or require RevPulse customers to open Meta Developers, Graph API Explorer, generate Page Access Tokens, or configure webhook URLs.
* **Approved Verification UX:** Customers enter their Page ID or Page URL inside RevPulse, click **Send Email Verification Code**, receive a 6-digit code via email (`send-channel-code`), and enter that code to mark the channel as **Verified**.
* **Backend Ingestion Responsibility:** Any data fetching, polling, or API integration required to populate `public.reviews` from connected pages must run invisibly on the backend without exposing technical setup steps to the customer.

## 2. UI, Aesthetic & Product Architecture
* **Minimalist Corporate Design:** Maintain clean, high-contrast dark-mode SaaS styling without decorative clutter or heavy drop shadows.
* **Human-in-the-Loop Recovery:** Incoming negative or neutral feedback routes into the **Live Feedback Intercept & Recovery Queue** (`public.reviews`) with an AI-generated private recovery draft ready for owner review/approval.
* **AI Assistant:** Embedded assistant is named **Kaku** (*Ask Kaku / Situation Room*).
* **Trial & Billing Model:** 7-day free trial (no credit card required), with a +3-day extension option and paid tiers ($29 / $79).

## 3. Engineering & Deployment Guardrails
* **Supabase Edge Functions for Public Webhooks/Callbacks:** Any Edge Function called externally (without a logged-in Supabase user session) must have **Verify JWT with legacy secret** toggled **OFF**.
* **Idempotent SQL Migrations:** Always use `create table if not exists`, `add column if not exists`, and `drop policy if exists` before `create policy` so SQL scripts can be re-run safely without `42710` / `42P07` errors.
