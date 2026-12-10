# Sitemap — Wisdom Group Of Education (`wisdomjaipur.com`)

> Master reference of all indexable web pages, XML sitemap routes, homepage anchor sections, AEO/GEO discovery endpoints, verification files, and media assets for **Wisdom Group Of Education (WGE / Wisdom Jaipur)**.
>
> - **Canonical Domain:** `https://wisdomjaipur.com` (`www` and `http` redirect via `301` in `.htaccess`)
> - **Dynamic XML Sitemap Source:** `src/app/sitemap.ts` → `https://wisdomjaipur.com/sitemap.xml`
> - **Last Updated:** `2026-12-10`

---

## 1. Official XML Sitemap URLs (`/sitemap.xml`)

Submitted to Google Search Console and Bing Webmaster Tools via `https://wisdomjaipur.com/sitemap.xml`:

| Page | Live URL | Source File | Indexable | Last Modified |
| :--- | :--- | :--- | :---: | :--- |
| **Home** | `https://wisdomjaipur.com/` | `src/app/page.tsx` | Yes | `2026-12-10` |
| **About Us** | `https://wisdomjaipur.com/about` | `src/app/about/page.tsx` | Yes | `2026-12-10` |
| **Regular Courses (27)** | `https://wisdomjaipur.com/courses` | `src/app/courses/page.tsx` | Yes | `2026-12-10` |
| **Admission Services** | `https://wisdomjaipur.com/services` | `src/app/services/page.tsx` | Yes | `2026-12-10` |
| **Refer & Earn** | `https://wisdomjaipur.com/refer-and-earn` | `src/app/refer-and-earn/page.tsx` | Yes | `2026-12-10` |
| **FAQ** | `https://wisdomjaipur.com/faq` | `src/app/faq/page.tsx` | Yes | `2026-12-10` |
| **Contact Us** | `https://wisdomjaipur.com/contact` | `src/app/contact/page.tsx` | Yes | `2026-12-10` |

> **Search Console Copy-Paste List (for URL Inspection → Request Indexing):**
> - `https://wisdomjaipur.com/`
> - `https://wisdomjaipur.com/about`
> - `https://wisdomjaipur.com/courses`
> - `https://wisdomjaipur.com/services`
> - `https://wisdomjaipur.com/refer-and-earn`
> - `https://wisdomjaipur.com/faq`
> - `https://wisdomjaipur.com/contact`

---

## 2. Homepage Section Anchors (`/`)

| Section | URL | Component Source |
| :--- | :--- | :--- |
| **Hero Free Counseling Form** | `https://wisdomjaipur.com/#hero-form` | `src/components/HeroSection.tsx` |
| **How It Works (4-Step Process)** | `https://wisdomjaipur.com/#how-we-work` | `src/components/HowWeWork.tsx` |
| **Core Admission Services** | `https://wisdomjaipur.com/#services` | `src/components/ServicesGrid.tsx` |
| **Explore Regular Courses** | `https://wisdomjaipur.com/#courses` | `src/components/CourseExplorer.tsx` |
| **Refer Students & Earn Incentives** | `https://wisdomjaipur.com/#referral` | `src/components/ReferralSection.tsx` |
| **Jagatpura Office & Map Desk** | `https://wisdomjaipur.com/#office` | `src/components/OfficeTrustFaq.tsx` |
| **Frequently Asked Questions (FAQ)** | `https://wisdomjaipur.com/#faq` | `src/components/OfficeTrustFaq.tsx` |

---

## 3. Technical SEO, Verification & Crawler Directives

| Endpoint | Live URL | Source File | Purpose |
| :--- | :--- | :--- | :--- |
| **XML Sitemap** | `https://wisdomjaipur.com/sitemap.xml` | `src/app/sitemap.ts` | Canonical sitemap index (`lastModified: "2026-12-10"`) |
| **Robots Directives** | `https://wisdomjaipur.com/robots.txt` | `src/app/robots.ts` | Allows `/`, disallows `/api/`, links sitemap |
| **GSC Verification File** | `https://wisdomjaipur.com/googled87e1456d22371da.html` | `public/googled87e1456d22371da.html` | Google Search Console ownership verification |
| **Web App Manifest** | `https://wisdomjaipur.com/manifest.webmanifest` | `public/manifest.webmanifest` | Brand name, icons, `#111111` black theme color |

---

## 4. AEO & GEO Endpoints (AI Search Discovery)

| File | Live URL | Source File | Purpose |
| :--- | :--- | :--- | :--- |
| **LLMs Summary** | `https://wisdomjaipur.com/llms.txt` | `public/llms.txt` | Concise brand identity, NAP, services, 27 courses, referral info |
| **LLMs Full Dossier** | `https://wisdomjaipur.com/llms-full.txt` | `public/llms-full.txt` | Complete AEO Q&A, course catalog, process, Rajasthan coverage |
| **AI Crawler Policy** | `https://wisdomjaipur.com/ai.txt` | `public/ai.txt` | Explicit citation preference & AI crawler permissions |
| **Structured Entity JSON** | `https://wisdomjaipur.com/.well-known/ai-entity.json` | `public/.well-known/ai-entity.json` | Schema.org JSON-LD business & course entity card |

---

## 5. Brand Icons & Media Assets

| Asset | Live URL | Source File | Dimensions / Use |
| :--- | :--- | :--- | :--- |
| **Brand Logo** | `https://wisdomjaipur.com/images/wge-logo.png` | `public/images/wge-logo.png` | `512x512` WGE black & gold logo |
| **Favicon ICO** | `https://wisdomjaipur.com/favicon.ico` | `public/favicon.ico` | Multi-size browser & Search favicon |
| **Favicon PNGs** | `https://wisdomjaipur.com/favicon-{48x48,96x96,192x192}.png` | `public/favicon-*.png` | Google Search square favicons (`48`, `96`, `192`) |
| **App / Apple Icons** | `https://wisdomjaipur.com/icon.png` / `/apple-icon.png` | `src/app/icon.png`, `src/app/apple-icon.png` | `192x192` & `180x180` icons |
| **OpenGraph Banner** | `https://wisdomjaipur.com/og-wge-jaipur.png` | `public/og-wge-jaipur.png` | `1200x630` social share card |
| **Hero Campus (Desktop)** | `https://wisdomjaipur.com/images/campus-hero.jpg` | `public/images/campus-hero.jpg` | `1376x768` widescreen hero backdrop |
| **Hero Campus (Mobile)** | `https://wisdomjaipur.com/images/campus-hero-mobile.jpg` | `public/images/campus-hero-mobile.jpg` | `768x1376` vertical 9:16 mobile backdrop |

---

## 6. Non-Indexed Backend Endpoints (`Disallow: /api/`)

| Route | Live URL | Source File | Notes |
| :--- | :--- | :--- | :--- |
| **Lead Webhook API** | `https://wisdomjaipur.com/api/lead` | `src/app/api/lead/route.ts` / `hostinger/api-lead.php` | `POST` only; forwards validated leads to Telegram |
