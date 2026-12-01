# WEBSITE_PROMPT.md — Engineering Blueprint for `www.wisdomjaipur.com`

> **Role & Objective:** Build the production-ready, high-converting single-landing-page web application for **Wisdom Group of Education (WGE)** (`www.wisdomjaipur.com`)—an offline, regular-degree college admission and career counseling consultancy located in **Jagatpura, Jaipur**.
>
> **Architecture Heritage:** Adapted from the **ODLWallah (`odlwallah.com`)** conversion mechanics, lead-capture plumbing, and local/AEO/GEO architecture—streamlined into a **zero-bloat, ultra-fast single landing page** built strictly to explain how WGE works and capture high-intent student, parent, and referrer leads with **zero database complexity**.

---

## 1. Verified Business & Brochure Facts (Single Source of Truth)

Use these exact details everywhere in copy, metadata, structured data, and UI components. Do not alter the tagline, phone number, address, or course list.

| Attribute | Exact Verified Value |
| :--- | :--- |
| **Organization Name** | `Wisdom Group of Education (WGE)` |
| **Tagline** | `"Knowledge is Power; Wisdom Deliver It."` |
| **Core Positioning** | Offline / Regular Courses Admission & Career Counseling Consultancy (`ADMISSION OPEN in India's Best Private Universities` — `2026–27 Academic Session`) |
| **Domain** | `https://www.wisdomjaipur.com` |
| **Phone & WhatsApp** | `+91 9119141611` (`tel:+919119141611` / `https://wa.me/919119141611`) |
| **Office Address** | `BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur` |
| **Referral Program Hook** | `"Refer Students & Earn Attractive Incentives"` |
| **4 Core Services** | 1. Admission Guidance<br>2. College Counseling<br>3. Scholarship Guidance<br>4. Internship & Placement Support |

### Complete Verified Catalog: 27 Regular / Offline Courses

| Category | Exact Course Names | Count |
| :--- | :--- | :---: |
| **Management & Commerce** | `BBA`, `MBA`, `B.COM`, `M.COM` | 4 |
| **IT & Computer Applications** | `BCA`, `MCA`, `PGDCA` | 3 |
| **Engineering & Design** | `B.TECH`, `M.TECH`, `B.DES`, `M.DES` | 4 |
| **Pharmacy, Physiotherapy & Paramedical** | `D.PHARMA`, `B.PHARMACY`, `BPT`, `MPT`, `B.SC. PARAMEDICAL` | 5 |
| **Law** | `LLB`, `BA+LLB`, `LLM` | 3 |
| **Science** | `B.SC`, `M.SC` | 2 |
| **Arts, Journalism & Library Science** | `B.A.`, `M.A.`, `BJMC`, `B.LIB`, `D.LIB.` | 5 |
| **Doctoral** | `PH.D` | 1 |
| **Total Regular Courses** | | **27** |

---

## 2. Tech Stack, Performance & Deployment Target

### 2.1 Core Stack
- **Framework:** Next.js 15+ (App Router) configured for **Static / SSR HTML rendering** (`export const dynamic = 'force-static'` or standard App Router static pre-rendering of `src/app/page.tsx`) so all HTML content, all 27 courses, FAQs, and JSON-LD schema are immediately crawlable in the initial HTML payload and load instantaneously on 4G mobile networks in India.
- **Styling:** Tailwind CSS v4 (or v3.4+) with semantic CSS design tokens defined in `globals.css`.
- **Icons:** `lucide-react` (tree-shaken SVG icons; zero external icon font requests).
- **Fonts:** `next/font/google` loading `Plus Jakarta Sans` (headings/display) and `Inter` (body/forms) with `display: 'swap'`.
- **State & Forms:** React 19 / React hooks (`useState`, `useEffect`, `useRef`) with zero heavy form libraries required; native accessible HTML5 validation + custom Indian mobile number sanitization.
- **Hosting Targets:**
  - **Primary:** Vercel (zero-config Next.js deployment).
  - **Secondary / Alternative:** Hostinger Node.js App or Static Export (`output: 'export'` is compatible since there is no server-side database or runtime API route dependency—note that if `output: 'export'` is used for pure static hosting on Hostinger shared hosting, `next/image` should set `unoptimized: true` or use clean SVG/inline components).

### 2.2 Performance & Anti-Bloat Guardrails
- **Single-Page Architecture:** No multi-page university directory portals, no dynamic `[slug]` university pages, no login/auth, no CMS, no database (`Prisma`/`Supabase`), and **no heavy 3D/WebGL/Three.js/Lottie animations**.
- **Target Core Web Vitals (Mobile):**
  - LCP < 1.8s (above-the-fold hero text + form rendered in pure SSR HTML without client-side hydration blocking).
  - CLS < 0.05 (fixed dimensions on all modals, badges, and cards).
  - INP < 150ms.
- **Accessibility:** Full keyboard navigation, `aria-label` on icon buttons, `Escape` key & backdrop click dismissal on modals, `aria-expanded` on FAQ accordions, and WCAG AA contrast ratios across all Navy/Gold/Crimson/White pairings.

---

## 3. Visual System & Trust Design (Modernized from WGE Brochure)

Translate the traditional academic authority of the WGE brochure into a crisp, high-trust modern UI tailored for Indian students and their parents.

### 3.1 Color Tokens (`tailwind.config` / `globals.css`)
- **Canvas Background:** `#FAFAFA` (Crisp off-white — reduces eye glare on mobile)
- **Surface Cards / Modals:** `#FFFFFF` (Pure white with subtle `1px solid #E2E8F0` borders and soft elevation shadows)
- **Primary Brand & Typography:**
  - Deep Academic Navy: `#14213D` (Primary headings, footer background, high-trust dark sections)
  - Royal Academic Navy: `#1B2A6B` (Secondary navy accents, active tabs, step numbers, primary buttons)
- **Accent & Conversion Highlights:**
  - Warm Academic Gold: `#F5B700` (Underline accents, scholarship callouts, secondary CTAs, referral highlight badges; pair with `#14213D` text for high readability—never white text on gold)
  - Crisp Crimson: `#C8102E` (Reserved exclusively for urgency & official admission markers: `"ADMISSION OPEN 2026–27"`, live session dots, and required field markers)
- **Body Text & Muted UI:**
  - Slate Body: `#334155`
  - Muted Caption: `#64748B`
  - WhatsApp Trust Green (utility action buttons only): `#16A34A` / `#15803D`

### 3.2 Typography & Mobile Ergonomics
- Mobile-first tap targets: minimum `44px × 44px` on every button, tab, input, and accordion trigger.
- Input font size minimum `16px` (`text-base`) on mobile so iOS Safari / Chrome Android never auto-zooms when parents fill out phone numbers.
- Sticky bottom mobile action bar (`md:hidden`) with 2 clear actions: **Call `+91 9119141611`** and **WhatsApp / Free Counseling**, ensuring conversion paths stay reachable at any scroll depth without covering form inputs.

---

## 4. Recommended Project Directory Structure

```text
wisdom-jaipur/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── favicon.ico
│   └── og-wge-jaipur.png          # 1200x630 OpenGraph preview card
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx             # Fonts, Metadata, OG tags, JSON-LD Schema injection
│   │   └── page.tsx               # Static/SSR single landing page composition
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky header: WGE Logo, quick jump links, Call & WhatsApp CTA
│   │   ├── HeroSection.tsx        # H1, Tagline, Trust Badges + Embedded 4-Field Lead Form
│   │   ├── HowWeWork.tsx          # 4-Step Transparent Counseling Process
│   │   ├── ServicesGrid.tsx       # 4 Core Services cards
│   │   ├── CourseExplorer.tsx     # Filter tabs + 27 regular course cards + Modal trigger
│   │   ├── ReferralSection.tsx    # "Refer Students & Earn Attractive Incentives" block + Modal
│   │   ├── OfficeTrustFaq.tsx     # R-Tech Mall Jagatpura office anchor, Map CTA & FAQ Accordion
│   │   ├── Footer.tsx             # Full NAP, 27-course quick links, copyright
│   │   ├── MobileStickyBar.tsx    # Mobile-only bottom Call + WhatsApp + Apply bar
│   │   └── modals/
│   │       ├── LeadModal.tsx      # Reusable modal for Course Inquiry, Scholarship Popup & Referral
│   │       └── ScholarshipPopup.tsx # Session-gated (18s / 50% scroll) non-intrusive popup
│   ├── data/
│   │   ├── courses.ts             # Strictly typed array of all 27 regular courses + metadata
│   │   ├── faqs.ts                # Featured-snippet & parent-intent FAQ pairs
│   │   └── siteConfig.ts          # Exact NAP, phone, WhatsApp builder, webhook URL config
│   └── lib/
│       └── leadWebhook.ts         # Standardized POST webhook client + WhatsApp fallback helper
├── .env.example                   # NEXT_PUBLIC_LEAD_WEBHOOK_URL=
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 5. Section-by-Section UI & Conversion Specification

### Section 0: Sticky Top Navigation Bar (`Navbar.tsx`)
- **Left:** WGE Monogram / Brand lockup (`Wisdom Group of Education` + subtitle `"Knowledge is Power; Wisdom Deliver It."`).
- **Center (Desktop `lg:flex`):** Smooth-scroll anchor links:
  - `How It Works` (`#how-it-works`)
  - `Services` (`#services`)
  - `27 Courses` (`#courses`)
  - `Refer & Earn` (`#referral`)
  - `Jagatpura Office` (`#office`)
- **Right:**
  - Click-to-call pill (`+91 9119141611`)
  - Primary CTA button (`Free Counseling` → scrolls to `#hero-form` or opens counseling modal).

### Section 1: Above-the-Fold Hero + Embedded Lead Form (`HeroSection.tsx`)
Modeled on ODLWallah's immediate clarity + instant action layout:
- **Left Column (Value & Trust Stack):**
  - **Urgency Pill (`#C8102E`):** `● ADMISSION OPEN 2026–27 | OFFLINE REGULAR DEGREES`
  - **H1 (`#14213D`):** `Offline Regular College Admissions in India's Best Private Universities`
  - **Sub-headline:** `Expert 1-on-1 Admission Guidance, Merit Scholarship Support & Career Counseling in Jagatpura, Jaipur — tailored for 12th pass-outs, graduates, and parents.`
  - **Official Tagline Callout (`#F5B700` border-left accent):** *"Knowledge is Power; Wisdom Deliver It."*
  - **3 Physical-Office Trust Badges:**
    1. `R-Tech Mall, Jagatpura Office` (In-person counseling at BK 29-30, 3rd Floor)
    2. `Free 1-on-1 Counseling` (Zero counseling fee for students & parents)
    3. `Merit Scholarship Assistance` (Fee-waiver & scholarship eligibility check)
  - **Quick Proof Strip:** `27 Regular Courses` • `UG, PG, Law, Pharmacy & Ph.D` • `Internship & Placement Support`
- **Right Column (Embedded 4-Field Lead Form — `source_section: "hero_form"`):**
  - Card Header: `Book Your Free 2026–27 Admission Counseling` (`#1B2A6B` header strip or clean white card with gold top border)
  - **4 Fields (Minimal Friction):**
    1. `Full Name` (`full_name`, required)
    2. `WhatsApp / Phone Number` (`phone_number`, required, 10-digit Indian mobile validation)
    3. `Interested Course` (`course_interest`, required `<select>` grouped by the 8 categories listing all 27 courses)
    4. `City / Area` (`city_area`, required, placeholder e.g., `"Jagatpura, Jaipur / Kota / Sikar"`)
  - **Submit Button:** `Get Free Counseling & Fee Details →`
  - **Micro-Trust Footer under button:** `100% Free Guidance • No Spam Calls • Direct R-Tech Mall Counselor Callback`

### Section 2: How We Work — 4-Step Transparent Process (`HowWeWork.tsx`)
Clean horizontal 4-column stepper on desktop (`grid-cols-1 md:grid-cols-4`), vertical timeline on mobile:
1. **Step 01 — Free 1-on-1 Counseling:** Visit our `BK 29-30, Third Floor, R-Tech Mall, Jagatpura` office with your parents or connect via phone/WhatsApp (`+91 9119141611`) to map your stream, marks, and budget.
2. **Step 02 — Course & University Shortlisting:** Compare UGC, AICTE, PCI, and BCI-approved private universities across Jaipur, Rajasthan, and India by fee structure, campus facilities, and placement track record.
3. **Step 03 — Scholarship & Direct Admission Support:** Check merit, domicile, and category scholarship eligibility to maximize fee waivers and complete hassle-free admission documentation.
4. **Step 04 — Internship & Placement Guidance:** Receive ongoing career readiness, internship mapping, and placement support throughout your regular degree journey.

### Section 3: Our 4 Core Services (`ServicesGrid.tsx`)
Clean 4-card grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) in `#FFFFFF` cards on `#FAFAFA` canvas:
1. **Admission Guidance:** End-to-end regular admission assistance across 27 UG, PG, Diploma, and Ph.D programs in India's leading private universities—zero confusion over forms, deadlines, or seat verification.
2. **College Counseling:** Unbiased 1-on-1 counseling for students and parents comparing campus infrastructure, hostel safety, accreditation, and genuine ROI before locking a college.
3. **Scholarship Guidance:** Structured evaluation for merit-based and university-level scholarships so deserving students reduce annual tuition expenses transparently.
4. **Internship & Placement Support:** Beyond admission—guidance on industry internships, skill-building alignment, and campus placement preparation.

### Section 4: Lead-Gated 27-Course Explorer (`CourseExplorer.tsx`)
Adapted directly from ODLWallah's high-intent course catalog mechanics without page bloat:
- **5 Filter Tabs (Clean pill buttons, horizontal scroll on mobile):**
  1. `All Courses` (27)
  2. `UG Programs` (13): `BBA`, `B.COM`, `BCA`, `B.TECH`, `B.DES`, `B.PHARMACY`, `BPT`, `B.SC. PARAMEDICAL`, `BA+LLB`, `B.SC`, `B.A.`, `BJMC`, `B.LIB`
  3. `PG Programs` (9): `MBA`, `M.COM`, `MCA`, `M.TECH`, `M.DES`, `MPT`, `LLM`, `M.SC`, `M.A.`
  4. `Law, Pharmacy & Paramedical` (8): `LLB`, `BA+LLB`, `LLM`, `D.PHARMA`, `B.PHARMACY`, `BPT`, `MPT`, `B.SC. PARAMEDICAL`
  5. `Diploma & Ph.D` (4): `PGDCA`, `D.PHARMA`, `D.LIB.`, `PH.D`
  *(Note: Every single one of the 27 courses appears in `All Courses` and in at least one specialized filter tab. Verify all 27 course codes match Section 1 verbatim.)*

- **Course Card Anatomy (Zero Clutter):**
  - Category badge (e.g., `Management & Commerce`, `Engineering & Design`, `Law`)
  - Course Title (e.g., `B.TECH`, `B.PHARMACY`, `BA+LLB`) + short descriptor (e.g., `4-Year Regular Degree • Full-Time Campus`)
  - Approval/Mode tag: `Offline / Regular Mode`
  - **Primary Card CTA:** `Check Eligibility, Fees & Scholarship →`
- **Lead-Gate Behavior:**
  - Clicking **any** of the 27 course cards opens `LeadModal.tsx` with:
    - `lead_type: "counseling"`
    - `source_section: "course_card_modal"`
    - `course_interest` **pre-filled and locked/pre-selected** to that exact clicked course (e.g., `BPT`), with a modal title: `"Check 2026–27 Eligibility, Fees & Scholarship for [COURSE_NAME]"`.
    - Fields: `Full Name`, `WhatsApp / Phone Number`, `City / Area`, `Interested Course` (pre-filled), optional `Message / 12th or Graduation %`.

### Section 5: Non-Intrusive Scholarship Popup (`ScholarshipPopup.tsx`)
Adapted from ODLWallah's session-aware scholarship assessment modal:
- **Trigger Rules (Non-Intrusive):**
  - Triggers **at most once per browser session** (stored in `sessionStorage.getItem('wge_scholarship_popup_seen')`).
  - Fires when **either** `18 seconds` elapse on page **OR** user scrolls past `50%` of document height—whichever comes first.
  - **Suppression rule:** Do **not** fire if the user has already opened another modal or already submitted any form during the current session (`sessionStorage.getItem('wge_lead_submitted') === 'true'`).
- **Content:**
  - Badge: `2026–27 SCHOLARSHIP ASSESSMENT` (`#F5B700` background, `#14213D` text)
  - Headline: `Check Your Regular Degree Scholarship & Fee-Waiver Eligibility`
  - Subtext: `Based on your 12th / Graduation percentage and preferred course, get a personalized fee & scholarship breakdown from our Jagatpura counselors.`
  - Form fields: `Full Name`, `WhatsApp / Phone Number`, `Interested Course` (27-course dropdown), `City / Area` (`lead_type: "scholarship"`, `source_section: "scholarship_popup"`).
  - Prominent close (`×`) button + `"No thanks, I'll explore courses first"` dismiss link.

### Section 6: Dual-Engine Referral Block (`ReferralSection.tsx`)
High-contrast `#14213D` (Deep Academic Navy) banner section with `#F5B700` (Warm Academic Gold) highlights:
- **Headline:** `Refer Students & Earn Attractive Incentives`
- **Audience Copy:** `Are you a current college student, school teacher, coaching faculty, or parent in Jaipur or Rajasthan? Refer students seeking regular UG, PG, Law, Pharmacy, or Engineering admissions to WGE and earn attractive incentives on confirmed admissions.`
- **Dual Conversion Engine:**
  1. **Inline Referral Form / Quick Trigger (`source_section: "referral_section"`, `lead_type: "referral"`):**
     - `Referrer Name` (`referrer_name`, required)
     - `Referrer Phone / WhatsApp` (`referrer_phone`, required)
     - `Student Name` (`full_name`, required)
     - `Student Phone / WhatsApp` (`phone_number`, required)
     - `Interested Course` (`course_interest`, required — 27 courses)
     - Optional `City / Area` (`city_area`)
  2. **Modal Trigger Button:** `"Submit a Student Referral"` button (for users jumping via navigation or preferring modal entry) + `"Chat on WhatsApp for Referral Partner Terms"` link pre-filled to `+91 9119141611`.

### Section 7: Jagatpura Office Trust Anchor, Map & FAQ (`OfficeTrustFaq.tsx`)
- **Left Column — Physical Office Trust Card (`#office`):**
  - Section Title: `Visit Our Jagatpura, Jaipur Counseling Office`
  - Exact Address: **`BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur`**
  - Direct Contact: **`+91 9119141611`** (Click-to-Call & WhatsApp)
  - **Action Buttons:**
    - `Get Google Maps Directions` → `https://www.google.com/maps/search/?api=1&query=R-Tech+Mall+Jagatpura+Jaipur`
    - `WhatsApp Now (+91 9119141611)` → `https://wa.me/919119141611?text=Hello%20WGE%2C%20I%20would%20like%20to%20book%20a%20counseling%20visit%20at%20your%20R-Tech%20Mall%2C%20Jagatpura%20office.`
    - `Call +91 9119141611` → `tel:+919119141611`
  - **Catchment Service Note:** Serving students and parents across Jagatpura, Mahal Road, NRI Circle, Sitapura, Pratap Nagar, Malviya Nagar, Sanganer, greater Jaipur, and coaching hubs including Kota and Sikar.
- **Right Column — FAQ Accordion (`#faq`):**
  - 6–8 concise, high-intent Q&As (exact copy synchronized with `SEO_STRATEGY.md` and `FAQPage` JSON-LD schema) covering regular vs. distance courses, university approvals, scholarships, how WGE works, R-Tech Mall office visits, and the referral program.

### Section 8: Structured Footer (`Footer.tsx`)
- `#14213D` Navy background, clean 4-column grid:
  1. **Brand & NAP:** `Wisdom Group of Education (WGE)`, `"Knowledge is Power; Wisdom Deliver It."`, `BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur`, `+91 9119141611`, `www.wisdomjaipur.com`.
  2. **UG & Professional Jump Links:** `BBA`, `BCA`, `B.TECH`, `B.PHARMACY`, `BPT`, `BA+LLB`, `B.DES`, `B.SC. PARAMEDICAL` (clicking any link scrolls to `#courses` and selects/highlights or opens the pre-filled modal).
  3. **PG, Diploma & Ph.D Jump Links:** `MBA`, `MCA`, `M.TECH`, `M.COM`, `LLM`, `MPT`, `PGDCA`, `PH.D`.
  4. **Quick Actions (`source_section: "footer_cta"`):** `"Book Free Counseling"` CTA button, `"Refer & Earn Incentives"` link, `"WhatsApp Counselor"` link.

---

## 6. Zero-Database Webhook Lead Pipeline (ODLWallah Standard)

All 5 conversion surfaces (`hero_form`, `course_card_modal`, `scholarship_popup`, `referral_section`, `footer_cta`) must call a single shared client utility `src/lib/leadWebhook.ts` that sends a `POST` JSON request directly to `process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL` (supporting Make.com, Zapier, Meta WhatsApp Cloud API bridges, Telegram Bot webhooks, or Google Apps Script → Google Sheets with zero backend database).

### 6.1 Standardized JSON Payload Schema

```typescript
export type LeadType = 'counseling' | 'scholarship' | 'referral';

export type SourceSection =
  | 'hero_form'
  | 'course_card_modal'
  | 'scholarship_popup'
  | 'referral_section'
  | 'footer_cta';

export interface WgeLeadPayload {
  full_name: string;
  phone_number: string;         // Normalized 10-digit Indian mobile or +91XXXXXXXXXX
  email?: string;               // Optional
  course_interest: string;      // One of the 27 exact course names
  city_area: string;            // e.g., "Jagatpura, Jaipur" or "Kota"
  message?: string;             // Optional query or percentage note
  lead_type: LeadType;
  referrer_name?: string;       // Populated when lead_type === 'referral', else ""
  referrer_phone?: string;      // Populated when lead_type === 'referral', else ""
  source_section: SourceSection;
  timestamp: string;            // ISO-8601 UTC timestamp, e.g., new Date().toISOString()
}
```

### 6.2 Validation, States & WhatsApp Confirmation UX
1. **Phone Validation:** Strip spaces, hyphens, and leading `+91` / `0`; validate exact 10-digit Indian mobile starting with `[6-9]\d{9}`. Show clear inline feedback if invalid (e.g., `"Please enter a valid 10-digit WhatsApp / mobile number"`).
2. **Submission States:**
   - `idle` → Normal submit button (`"Get Free Counseling & Fee Details"`)
   - `submitting` → Disabled button + spinning `Loader2` icon (`"Submitting Request..."`)
   - `success` → Store `sessionStorage.setItem('wge_lead_submitted', 'true')`, suppress future timed popups, and replace form with an **Instant Confirmation Screen**:
     - Checkmark confirmation: `"Thank you, [full_name]! Our Jagatpura counselor has received your inquiry for [course_interest]."`
     - **1-Click Pre-Filled WhatsApp Chat Button:**
       - For `counseling` / `scholarship`:
         `https://wa.me/919119141611?text=${encodeURIComponent(`Hello WGE Team, I just submitted an inquiry on wisdomjaipur.com.\nName: ${full_name}\nCourse: ${course_interest}\nCity/Area: ${city_area}\nPlease share 2026-27 admission & scholarship details.`)}`
       - For `referral`:
         `https://wa.me/919119141611?text=${encodeURIComponent(`Hello WGE Team, I submitted a student referral on wisdomjaipur.com.\nReferrer: ${referrer_name} (${referrer_phone})\nStudent: ${full_name} (${phone_number})\nCourse: ${course_interest}`)}`
   - `error` → If `NEXT_PUBLIC_LEAD_WEBHOOK_URL` is unreachable, times out (8s `AbortController` timeout), or returns non-2xx, display a graceful warning banner: `"Could not reach our automated server right now—please tap below to send your details directly on WhatsApp (+91 9119141611)."` with the **exact same pre-filled WhatsApp button** so zero leads are ever lost.

---

## 7. Exact Implementation Rules for the Build Agent

1. **Do not invent data:** Never add fake student count numbers (e.g., `"10,000+ students placed"`), fake partner university logos/names, or fabricated testimonials. Keep all claims strictly grounded in WGE's verified brochure facts.
2. **Exact Course Fidelity:** All 27 courses (`BBA`, `MBA`, `B.COM`, `M.COM`, `BCA`, `MCA`, `PGDCA`, `B.TECH`, `M.TECH`, `B.DES`, `M.DES`, `D.PHARMA`, `B.PHARMACY`, `BPT`, `MPT`, `B.SC. PARAMEDICAL`, `LLB`, `BA+LLB`, `LLM`, `B.SC`, `M.SC`, `B.A.`, `M.A.`, `BJMC`, `B.LIB`, `D.LIB.`, `PH.D`) must be present in `src/data/courses.ts`, rendered in `CourseExplorer.tsx`, selectable in every form dropdown, and listed in the `ItemList` JSON-LD schema.
3. **Environment Configuration:** Include `.env.example` documenting `NEXT_PUBLIC_LEAD_WEBHOOK_URL=https://hook.eu2.make.com/your-webhook-id` (and document optional `NEXT_PUBLIC_GA_ID` if analytics is later added). If `NEXT_PUBLIC_LEAD_WEBHOOK_URL` is unset in local dev, log the payload cleanly in console during `NODE_ENV === 'development'` and trigger the WhatsApp confirmation fallback gracefully without crashing.
4. **SEO & Schema Synchronization:** Ensure `src/app/layout.tsx`, `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt` match every specification in `SEO_STRATEGY.md` verbatim.
5. **Post-Build Verification Checklist:**
   - Run `npm run build` (must succeed with zero TypeScript or ESLint errors).
   - Verify mobile (`375px`) and desktop (`1280px`) layouts have zero horizontal overflow.
   - Test all 5 `source_section` forms (`hero_form`, `course_card_modal`, `scholarship_popup`, `referral_section`, `footer_cta`) to confirm payload keys match `WgeLeadPayload` and pre-filled WhatsApp links encode properly.
