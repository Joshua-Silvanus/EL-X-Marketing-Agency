# EL-X Marketing website

Seven public pages, project case pages, a privacy notice, an inquiry form and a private inquiries dashboard.
Built with Next.js, React and TypeScript, for hosting on Vercel.

## Run it on your computer

Needs Node.js 22.18 or newer.

```
npm install
npm run dev          # http://localhost:3000
```

Other commands: `npm run build`, `npm start`, `npm test`, `npm run typecheck`, `npm run check:launch`.

In `npm run dev`, inquiries are saved to `.data/inquiries.json`, so you can try the form without any accounts.

## Add the real company details

Anything not confirmed is `null` in the code and appears on the site as a dashed "To add" label.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Phone, email, address, hours, social links, founding story, testimonials |
| `content/team.ts` | Team members. Photos go in `public/team` |
| `content/projects.ts` | Portfolio. Images go in `public/work`. Set `sample: false` for real projects |
| `content/services.ts` | Services, packages and prices |
| `public/photos` | Page photographs. Replace a file, keeping its name, to use a company photo |
| `lib/inquiry.ts` | Budget options in the form |

Prices: a `price` shows as a draft until `pricingApproved` is set to `true`.
`npm run check:launch` lists what is still missing.

The service descriptions, values, package contents and promises to clients are drafts. The company should approve them.

## Folder structure

```
app/            Pages, API route, admin dashboard, sitemap, robots, share image
components/     Header, footer, form, cookie consent, artwork, project tiles
content/        Company details and page content (edit here)
lib/            Validation, storage, email, admin sign-in, settings
tests/          Automated tests
docs/DESIGN.md  Brand and design system
```

## Environment variables

Copy `.env.example` to `.env.local`. All are optional. A missing one switches that feature off, and the site says so.

| Variable | Feature |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for search engines and sharing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp button |
| `NEXT_PUBLIC_CALENDLY_URL` | Booking calendar |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4, after consent |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel, after consent |
| `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL`, `INQUIRY_TO_EMAIL` | Email for each new inquiry. The sender domain must be verified in Resend |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Inquiry storage (Upstash Redis) |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | Dashboard at `/admin`. Also needs storage |

On the live site the form needs email or storage. Without either, it tells visitors the inquiry was not sent.
After changing a variable on Vercel, redeploy.

## Deploy to Vercel

1. Put the project in a GitHub repository.
2. In Vercel choose Add New > Project and import the repository. Keep the default settings.
3. Add the environment variables under Settings > Environment Variables.
4. For inquiry storage, open the Storage tab and add Upstash Redis. It adds its own variables.
5. Deploy.

Or from this folder: `npx vercel`, then `npx vercel --prod`.

Check that the Vercel plan you pick allows commercial use.

## Connect a domain

1. In Vercel open Settings > Domains and add the domain.
2. At the company where you bought the domain, create the DNS records Vercel shows you.
3. Wait for Vercel to mark the domain as valid. HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy.

## Final checklist

- [ ] `npm run check:launch` shows nothing missing
- [ ] `npm test` and `npm run build` pass
- [ ] Prices, packages and service descriptions approved
- [ ] Privacy notice reviewed, retention period added, draft label removed in `app/privacy/page.tsx`
- [ ] A test inquiry arrives by email and in `/admin`
- [ ] WhatsApp opens the right chat
- [ ] Calendly shows the right calendar
- [ ] Analytics load only after accepting cookies
- [ ] Every page checked on a real phone
- [ ] `https://yourdomain.com/sitemap.xml` shows the real domain
