# FruitBox

Mobile-first Next.js App Router store with TypeScript, Tailwind CSS and Stripe Checkout.

## Local development

Use Node.js 24 and npm. Run `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. Visit http://localhost:3000. The catalog and builder work without Stripe. Checkout returns a temporary unavailable message until configured.

Run `npm test` for catalog and order rules. Run `npm run build` followed by `npm start` for production testing.

## Configuration

- Set SITE_URL to the checkout return origin without a trailing slash. Use the same origin as the storefront so subscription cookies work.
- Set STRIPE_SECRET_KEY on the server only. Start in Stripe test mode. Stripe hosts card entry and handles recurring billing.
- Enable Stripe Customer Portal login by email, payment method updates, address changes and cancellation. Set NEXT_PUBLIC_STRIPE_PORTAL_URL to the hosted login link for the corresponding mode.
- Set NEXT_PUBLIC_CONTACT_EMAIL to a monitored support address.

## Deploy on Vercel

Import the GitHub repository, select Next.js and Node 24, add the variables above for each deployment environment and deploy. Redeploy after public variable changes. Use test credentials for previews. Verify US shipping, successful and canceled checkout, weekly and biweekly renewals, skip and cancellation in Stripe test mode before accepting live orders.

Subscriptions cost $4.74 per bag after rounding a 5% discount. The last paid box is saved in local storage on return from Checkout. The latest paid subscription on that browser has a six-month HTTP-only cookie for quantity changes and skipping the next invoice at /manage. Changes keep at least one of each existing flavor. Skipping voids the next invoice and resumes collection one day later. Use the hosted portal for billing and cancellation from any device.

## Before launch

Review the provisional mix recipes, discount, packaging illustration, support address, privacy policy and terms. Edit the brand and catalog in app/store.ts. Put matching WebP files in public/photos and rebuild to replace emoji placeholders. Replace public/hero.webp for final packaging.

Plan fulfillment separately. This version does not dispatch shipments or sync a warehouse. For manual fulfillment verify paid payments and paid subscription invoices in Stripe, including shipping details. Never ship voided invoices.
