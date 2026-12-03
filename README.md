# StrataForge Industrial
Next.js pre-launch application for industrial procurement. Public repository; do not commit private contact details, drawings or credentials.

## Run locally
Node.js 22 recommended. Run `npm install`, `npm run dev`, then open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deploying.

## Preview deployment
Import this repository in Vercel. Use the Next.js framework preset. Set deployment protection where available; do not share a production URL until the owner approves branding, legal, quality and employment checks.

## RFQ and supplier enquiries
Create a Supabase project and execute supabase/migrations/001_enquiries.sql in its SQL editor. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as server-only environment variables in Vercel or .env.local. No secrets in Git. Without config the API returns a truthful 503 and no data is stored. With config, submissions create a database record and return a reference after insertion. Review records via the Supabase console. Before enabling public submission, add rate limiting, bot protection, abuse monitoring, retention and privacy review. Email notification code and a private owner dashboard are available after configuration. See [setup guide](docs/enquiry-email-admin.md).

## Current scope
50 catalogue entries, five industry categories, individual routes, responsive design, search/filter, capability and quality pages, RFQ and supplier enquiry workflow, private database table migration. Concept geometry is original illustrative SVG, not verified product imagery. No actual suppliers, certifications, prices or customers claimed.

## Outstanding
Browser and production build tests, verified industrial photography, email provider configuration, production privacy notice, secure customer/supplier accounts and owner dashboard activation, approved NDA document access, file scanning, quotation and order tracking, authentication/RLS policies for portals, analytics and final launch. No confidential CAD uploads supported at this stage. Do not consider this a production-ready platform until these are completed.