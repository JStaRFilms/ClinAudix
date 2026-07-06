# Blueprint: ClinAudix SEO & PWA Branding Implementation

This blueprint details the SEO and PWA branding updates for **ClinAudix**, hosted at the domain **https://clinaudix.jstarstudios.com**.

## 1. Goal
Upgrade the application with production-grade SEO tags, complete PWA manifests, standards-compliant search/indexing configuration, and highly polished visual assets.

---

## 2. Branding Details
- **Brand Name**: ClinAudix
- **Domain**: `https://clinaudix.jstarstudios.com`
- **Visual Identity**: Modern clinical theme utilizing deep surgical teal-grey, warm parchment, bright surgical teal, clinical olive, and restrained red.
- **Logo Concept**: An elegant SVG showing a medical stethoscope and cross merged with a checklist checkmark, designed for high legibility at all resolutions (app icon, favicon, social preview).

---

## 3. SEO Requirements (`index.html`)
- **Canonical URL**: `<link rel="canonical" href="https://clinaudix.jstarstudios.com" />`
- **Title**: `ClinAudix — Clinical Quality & Safety Audit Portal`
- **Description**: `Comprehensive real-time mobile clinical audit, compliance tracking, and corrective action plan (CAP) management tool for healthcare institutions.`
- **OpenGraph Tags**:
  - `og:title`: `ClinAudix — Clinical Quality & Safety Audit Portal`
  - `og:description`: `Real-time compliance tracking, checklist audits, and automated Corrective Action Plan (CAP) builder.`
  - `og:image`: `https://clinaudix.jstarstudios.com/social-preview.png` (Or SVG, but standard is PNG. We will serve a high-quality SVG social-preview/image and ensure index.html references the absolute URL. Let's use `/social-preview.svg` or `/social-preview.png`. Wait, the prompt says "social preview SVG assets under public" so we will generate it as SVG under public, and we can link to it.)
  - `og:url`: `https://clinaudix.jstarstudios.com`
  - `og:type`: `website`
- **Twitter Tags**:
  - `twitter:card`: `summary_large_image`
  - `twitter:title`: `ClinAudix — Clinical Quality & Safety Audit Portal`
  - `twitter:description`: `Real-time compliance tracking and CAP management for hospital clinical units.`
  - `twitter:image`: `https://clinaudix.jstarstudios.com/social-preview.svg`
- **Theme & PWA Meta**:
  - `<meta name="theme-color" content="#0a0f0d" />`
  - `<meta name="apple-mobile-web-app-title" content="ClinAudix" />`
  - `<meta name="apple-mobile-web-app-capable" content="yes" />`
  - `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />`

---

## 4. Search and Crawling Configuration
- **`robots.txt`**: Standard declaration permitting all user agents to crawl but specifying the sitemap.
- **`sitemap.xml`**: Lists the domain root with high priority and frequent modifications.

---

## 5. Web App Manifest (`manifest.json`)
- **name**: `ClinAudix - Hospital Audit & Quality Improvement`
- **short_name**: `ClinAudix`
- **description**: `Comprehensive quality of care and emergency preparedness audit tool for hospital wards.`
- **categories**: `["medical", "productivity", "utilities"]`
- **scope**: `/`
- **start_url**: `/?utm_source=pwa`
- **display**: `standalone`
- **orientation**: `portrait`
- **background_color**: `#0a0f0d`
- **theme_color**: `#24978a` (Bright surgical teal theme accent)
- **icons**:
  - `/logo.svg` (512x512, any)
  - `/icon-192.png` or SVG equivalent
  - `/icon-512.png` or SVG equivalent
  - `/maskable-icon.svg` (purpose: `maskable`)
- **screenshots**:
  - Mock screenshot placeholder/SVG or metadata representation if practical.
- **shortcuts**:
  - `New Audit`: `/` (Direct access to start a monthly audit)
  - `Saved Records`: `/` (Tab/Records navigation hint)

---

## 6. Implementation Steps
1. **Logo & Asset Generation**: Create SVG assets under `public/`:
   - `public/logo.svg` (polished master logo)
   - `public/favicon.svg` (simple favicon derivative)
   - `public/maskable-icon.svg` (padded variant for safe zones)
   - `public/social-preview.svg` (social media meta card with branding context)
2. **manifest.json Update**: Apply new PWA properties.
3. **robots.txt & sitemap.xml**: Write files to the root `public/` folder so they are served directly.
4. **index.html Update**: Populate all meta tags, titles, canonical headers, and social tags.
5. **App Title/UI Update**: Align UI references (headers, labels, and text) to `ClinAudix`.
6. **Documentation & Readme**: Document the deployment process and SEO requirements.
7. **Verification**: Run `pnpm build` and `pnpm lint` and fix any issues.
