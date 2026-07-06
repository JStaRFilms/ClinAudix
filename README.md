# ClinAudix

Mobile-first PWA for monthly hospital quality and emergency-preparedness inspections.

## What is included

- Responsive React + TypeScript app.
- Installable PWA manifest and service worker for offline use.
- Hospital/auditor/date/unit setup.
- Step-by-step checklist tabs for A&E, Labour Ward, Theatre, Neonatal, and Paediatric units.
- Yes/No and 1–5 compliance controls.
- Info criteria beside each checklist item.
- Local draft autosave and draft management.
- Results dashboard and corrective-action-plan (CAP) builder.

## Run locally

```bash
pnpm install
pnpm run dev
```

## Verify

```bash
pnpm run build
pnpm run lint
```

## Domain, Deployment & SEO Notes

- **Domain**: `https://clinaudix.jstarstudios.com`
- **Canonical URL**: All routes point canonically to `https://clinaudix.jstarstudios.com/`.
- **Search Configuration**: 
  - `public/robots.txt` governs crawler access and points to `public/sitemap.xml`.
  - `public/sitemap.xml` provides index coverage for the main site URL.
- **OpenGraph & Twitter Card**: Fully configured inside `index.html` referencing `https://clinaudix.jstarstudios.com/social-preview.png` for rich card previews.
- **PWA Manifest & Assets**:
  - The PWA manifest at `public/manifest.json` specifies categories (`["medical", "productivity", "utilities"]`), SVG and PNG icons (`public/favicon.svg`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`), maskable icon (`public/maskable-icon.svg`), screenshots, and home screen action shortcuts (Start New Audit, View Saved Records).
  - PWA uses local storage key prefix `clinaudix_audit_` to maintain backward-compatibility with existing audits.

## Source material

The inspection content was extracted from `docs/gemini-chat-export-1783326004485.md` and implemented in `src/data/checklists.ts`.
