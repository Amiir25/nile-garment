# Ethiopian Garment Manufacturing Website

A responsive marketing website for an Ethiopian garment manufacturer that supplies retailers wholesale.
Visitors browse the products, learn how the garments are made, and send a wholesale order request.

> **Status:** design review. Most page content (numbers, history, team, hours, FAQ) is **sample data** and the
> brand name is not final. See [Before launch](#before-launch).

## Tech stack

| Area       | Choice                                                                           |
| ---------- | -------------------------------------------------------------------------------- |
| Framework  | [Next.js 15](https://nextjs.org) (App Router)                                    |
| Language   | TypeScript                                                                       |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com) (tokens in CSS, no `tailwind.config`) |
| Components | shadcn/ui conventions (`class-variance-authority`, `tailwind-merge`, Radix Slot) |
| Icons      | [lucide-react](https://lucide.dev)                                               |
| Fonts      | Inter (body) and Manrope (headings) via `next/font`                              |
| Hosting    | [Vercel](https://vercel.com)                                                     |

## Pages

| Route              | Page            | Purpose                                                                      |
| ------------------ | --------------- | ---------------------------------------------------------------------------- |
| `/`                | Home            | Hero, product categories, benefits, process summary, company intro, contact  |
| `/products`        | Products        | Filterable product grid with a link to order each item                       |
| `/manufacturing`   | Manufacturing   | Facility, detailed process, capacity and lead times, quality checks, gallery |
| `/about-us`        | About Us        | Story, mission and vision, values, journey, team                             |
| `/contact`         | Contact         | Call, Telegram and email, address, hours, map, inquiry form, FAQ             |
| `/order-wholesale` | Order Wholesale | Pick products and quantities and send an order request                       |

The layout is mobile-first. Phones get a top bar and a bottom tab bar. From `lg` (1024px) up, the bottom bar is
replaced by the top navigation.

## Getting started

Requirements: **Node.js 20 or newer** and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see Environment variables)
npm run dev                  # http://localhost:3000
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm run start` | Run the production build locally |
| `npm run lint`  | Run ESLint                       |

## Environment variables

Order requests and contact inquiries are sent to the owner by `src/lib/notify.ts`. Set **one or more** channels.
With none set, messages are only logged to the server console, which is fine for local development.

| Variable             | Channel  | Notes                                                                                           |
| -------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `TELEGRAM_BOT_TOKEN` | Telegram | Create a bot with [@BotFather](https://t.me/BotFather)                                          |
| `TELEGRAM_CHAT_ID`   | Telegram | Message the bot, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` to find the chat id |
| `RESEND_API_KEY`     | Email    | From [resend.com](https://resend.com)                                                           |
| `ORDER_EMAIL_TO`     | Email    | Where requests are delivered                                                                    |
| `ORDER_EMAIL_FROM`   | Email    | Use a verified domain in production, e.g. `Orders <orders@yourdomain.com>`                      |

On Vercel add them under **Project Settings → Environment Variables**, then redeploy. Never commit `.env.local`.

## Project structure

```
├── public/
│   └── images/                  Logo files and all photos (see Images)
├── src/
│   ├── app/
│   │   ├── layout.tsx           Fonts, header, footer, mobile bottom nav
│   │   ├── globals.css          Design tokens (colors, spacing, type scale)
│   │   ├── icon.svg             Favicon
│   │   ├── page.tsx             Home
│   │   ├── products/  manufacturing/  about-us/  contact/  order-wholesale/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── order/route.ts     Order request endpoint (validates, then notifies)
│   │       └── inquiry/route.ts   Contact form endpoint
│   ├── components/
│   │   ├── ui/                  Button, Input, Textarea, Label, NativeSelect
│   │   ├── layout/              SiteHeader, SiteFooter, MobileBottomNav
│   │   ├── shared/              Logo, ImagePlaceholder, SectionHeading, PageHeader
│   │   ├── sections/            Home page sections and the wholesale CTA
│   │   ├── products/            ProductCatalog, ProductCard
│   │   ├── manufacturing/       Facility, process, capacity, quality, gallery
│   │   ├── about/               Story, mission and vision, values, journey, team
│   │   ├── contact/             Contact details, map, FAQ
│   │   ├── order/               OrderForm, OrderSidebar
│   │   └── forms/               InquiryForm (contact form)
│   └── lib/
│       ├── constants.ts         Site info, routes, navigation, home page content, image slots
│       ├── products-data.ts     Product list
│       ├── manufacturing-data.ts  Facility facts, process, capacity, quality checks
│       ├── about-data.ts        Story, values, milestones, team
│       ├── contact-data.ts      Address, hours, Telegram link, FAQ
│       ├── order-data.ts        Timeframe options and process steps
│       ├── notify.ts            Sends messages to Telegram and/or email (server only)
│       └── utils.ts             cn() helper
├── .env.example
├── components.json              shadcn/ui config
└── next.config.ts
```

## Editing content

All page text lives in `src/lib`, not in the components. Edit the data file for the page you want to change.

| To change                                                    | Edit                            |
| ------------------------------------------------------------ | ------------------------------- |
| Brand name, phone, email, location, navigation, route paths  | `src/lib/constants.ts`          |
| Products, colors, sizes, minimum orders                      | `src/lib/products-data.ts`      |
| Facility numbers, process steps, capacity, quality checks    | `src/lib/manufacturing-data.ts` |
| Company story, values, milestones, team                      | `src/lib/about-data.ts`         |
| Address, map location, hours, Telegram or WhatsApp link, FAQ | `src/lib/contact-data.ts`       |
| Order form options and "what happens next" steps             | `src/lib/order-data.ts`         |

Files that contain invented content start with a `⚠️ SAMPLE DATA` comment.

## Images

Every image slot shows a labeled placeholder until it has a `src`. To add a photo, save it in `public/images/`
and set the `src` in the matching data file, for example `src: "/images/hero.webp"`.

| Folder                         | Files                                                                                             | Set in                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `public/images/`               | `logo.webp`, `logo-white.webp`, `hero.webp`, `company.webp`                                       | `constants.ts`, `shared/logo.tsx`     |
| `public/images/products/`      | `underwear.webp`, `tshirts.webp`, `other-garments.webp` (home cards), and the nine product photos | `constants.ts` and `products-data.ts` |
| `public/images/manufacturing/` | `facility`, `process-*` (4), `gallery-*` (6)                                                      | `manufacturing-data.ts`               |
| `public/images/about/`         | `story`, `team-*` (3)                                                                             | `about-data.ts`                       |

Use `.webp`, 4:3 aspect ratio, about 1200 to 1600 px wide. Hero and above-the-fold images use `priority`.

## Design system

Colors, spacing, radius and the type scale are defined once in the `@theme` block of `src/app/globals.css`.

| Role            | Color      | Hex       |
| --------------- | ---------- | --------- |
| Brand           | Deep navy  | `#142B45` |
| Accent          | Sage green | `#49654E` |
| Warm background | Sand beige | `#EAE1D2` |
| Page background | Off-white  | `#F7F9FF` |

- **Type scale:** custom tokens such as `text-headline-lg` and `text-body-md`. `cn()` in `src/lib/utils.ts` is configured
  for them, so use `cn()` and not plain string concatenation when merging classes.
- **Fonts:** `font-headline` (Manrope) and `font-body` (Inter).
- **Breakpoints:** mobile first. Desktop layouts start at `lg:`, and some grids switch at `md:`.

To add a shadcn/ui component: `npx shadcn@latest add <component>`.

## Deployment

1. Push the repository to GitHub.
2. Import it in Vercel. The Next.js preset needs no changes.
3. Add the environment variables.
4. Every push to `main` deploys automatically, and pull requests get preview URLs.

Linux deployments are case-sensitive. If the build fails with "Module not found", check that file names and imports
use exactly the same letter case, and that the file is committed.

## Git workflow

[Conventional Commits](https://www.conventionalcommits.org): `feat(scope):`, `fix:`, `refactor:`, `docs:`, `chore:`.
Create a branch per piece of work, for example `feat/seo` or `fix/mobile-header`, and open a pull request.

## Before launch

- [ ] Choose the final brand name, then rename it in `constants.ts`, page metadata and `package.json`
- [ ] Replace all sample data (see **Editing content**) with the company's real information
- [ ] Replace placeholder and AI-generated images with real photos, especially the factory and the team
- [ ] Fill in the real phone number, email and Telegram or WhatsApp link
- [ ] Set the delivery environment variables on Vercel and send a test order
- [ ] Confirm the claims on the site, such as "every piece checked" and "reply within one business day"
- [ ] Add SEO: sitemap, `robots.txt`, Open Graph image and structured data
- [ ] Connect the custom domain
- [ ] Add analytics (Vercel Analytics or Plausible)
- [ ] Test on a real phone, including the bottom navigation and the forms
