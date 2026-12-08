# Final steps

The site is live at https://all-star-utility.vercel.app/. Lead email is working: `noreply@mb-servicesllc.com` sends to `jim@mb-servicesllc.com`. What is left is legal copy, spam protection, the database lock, and the custom domain.

## 1. Point lead email at Jim — done

Production is set to:

- `EMAIL_FROM` = `All-Star Utilities <noreply@mb-servicesllc.com>`
- `INQUIRY_TO_EMAIL` = `jim@mb-servicesllc.com`

`mb-servicesllc.com` is verified in Resend. A live form submit arrived at Jim. The public address on the site is already `jim@mb-servicesllc.com` in `src/lib/site.ts`.

## 2. Confirm the business facts — done

Published from `src/lib/site.ts`:

- Address: 27498 Olinda Trail, Lindstrom, MN 55045
- Main phone: 612-710-8892
- 24/7 emergency: 651-248-1697
- Fax: 612-460-9370
- Hours: weekdays 7 a.m. to 5 p.m., closed Saturday and Sunday
- Warranty: 10-year craftsmanship warranty
- Brand: All-Star Utilities
- Public site: https://allstarutilities.com (currently the GoDaddy site; this build replaces it when DNS points at Vercel)

## 3. Replace the draft legal pages — done

Privacy, terms, and the disclaimer use the existing M&B Services text with All-Star Utilities, `https://allstarutilities.com`, `jim@mb-servicesllc.com`, and the Lindstrom address. The footer links those three pages beside the copyright line.

## 4. Turn on Turnstile — code done, redeploy required

The contact form renders the Cloudflare widget on the last step and the submit routes verify the token before saving. Vercel needs `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`, then a redeploy. Optional `TURNSTILE_HOSTNAMES` is a comma-separated allowlist. Production defaults to `all-star-utility.vercel.app`, `allstarutilities.com`, and `www.allstarutilities.com`, and never treats localhost as a production host.

## 5. Lock the database — done

`drizzle/0002_enable_rls.sql` is applied on Supabase. Row-level security is on for users, inquiries, notes, events, email events, and consultation sessions. The public Supabase API roles have no grants on those tables. The app still uses `DATABASE_URL`, which bypasses that API.

## 6. Attach the real domain

1. In Vercel → **Settings → Domains**, add `allstarutilities.com` and `www.allstarutilities.com`.
2. At GoDaddy, point those DNS records at Vercel. That replaces the current GoDaddy website with this build. Set `APP_URL` to `https://allstarutilities.com` and redeploy. Sitemap and `robots.txt` still advertise `all-star-utility.vercel.app` until then.
3. Add the new host to Turnstile and finish Resend domain verification if it is not done.
4. Submit the form once on the custom domain.

## 7. Analytics and search

- Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` and confirm a visit in GA4 Realtime.
- If running ads, set `NEXT_PUBLIC_GOOGLE_ADS_ID` and `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`.
- Verify the domain in Google Search Console and Bing, then submit `/sitemap.xml`.
- Point the Google Business Profile website and phone at this site.

## 8. Smoke check

- Home and one service page
- `/contact` with no demo banner, and Turnstile on the last step
- One real inquiry: Supabase row plus email at `jim@mb-servicesllc.com`
- `/admin` login shows that inquiry
- Legal pages have no “Draft”
- `/sitemap.xml` uses the final host

## Later

Customer confirmation emails, file uploads, CSV export, password reset, and extra admin filters. None of these are required to take leads.
