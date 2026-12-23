# PW Kitaab Mela: Supabase deployment setup

## Important current state

The app files in this folder are prepared for the Vercel + Supabase connection. They do not become live until committed to the connected GitHub repository and deployed by Vercel. Submissions include parent/child information, so keep the service role key private.

## 1. Create the table

In Supabase, open **SQL Editor → New query**, paste `supabase/schema.sql`, and run it.

## 2. Set Vercel environment variables

In Vercel → project `pw-kitaab-mela` → **Settings → Environment Variables**, add:

- `SUPABASE_URL`: `https://xyzuxojtyvdznbhlrktg.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY`: copy the service-role/secret key from Supabase **Project Settings → API Keys**. Never put this key in browser code or commit it to GitHub.
- `MELA_ADMIN_TOKEN`: create a long random secret and keep it private. This protects the admin submissions list.

Apply variables to Production and redeploy after the code is pushed.

## 3. Upload these files to GitHub

Upload `index.html`, `vercel.json`, `package.json`, `api/mela.js`, and `supabase/schema.sql` to the root of `Khushi2210/PW-kitaab-mela`. Vercel will build and deploy from the connected repository.

## Current limitations

This starter endpoint centralizes submissions and protects reads with an admin token. It does not yet implement OTP verification, family-level points reconciliation, rate limiting, admin login, or file upload storage. Do not use it for a live public event until those controls and form flows are completed. The current front-end form workflow still needs final integration polish before production.
