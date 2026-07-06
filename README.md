# ClinAudix — Clinical Quality & Safety Audit Portal

ClinAudix is a mobile-first, responsive Progressive Web Application (PWA) designed for healthcare quality improvement teams to perform monthly inspections and safety audits across 5 critical clinical units:
1. **Accident & Emergency (A&E)**
2. **Labour Ward**
3. **Theatre**
4. **Neonatal Unit (NICU/SCBU)**
5. **Paediatric Ward**

It provides real-time compliance tracking, immediate risk-zone categorisation (Green, Amber, Red), dynamic Corrective Action Plan (CAP) generation, and robust local and cloud database synchronization.

- **Production URL**: [https://clinaudix.jstarstudios.com](https://clinaudix.jstarstudios.com)
- **Tech Stack**: React 19, Vite, TypeScript, Tailwind CSS v4, Neon Serverless (PostgreSQL)

---

## Key Features

### 📋 Checklist Audits & Info Criteria
- Tailored checklists for 5 clinical units, populated from medical standards.
- Real-time scoring using binary (Yes/No) and scale (1–5) compliance controls.
- Contextual helper guidelines next to every checklist item to standardize audits.

### 🚦 Score Calculations & Compliance Zones
Calculated as: `(Sum of achieved scores) / (Total applicable items * 5) * 100` (where `Yes` = 5, `No` = 1, and scale is 1–5).
- **🟢 Green Zone (>= 90%)**: Sustained excellence. Maintain routine monthly monitoring.
- **🟡 Amber Zone (75% - 89%)**: Needs improvement. Requires CAP submission within 14 days.
- **🔴 Red Zone (< 75%)**: Critical risk. Immediate escalation, weekly spot-checks, and a detailed 5-Whys CAP.

### 📝 Corrective Action Plan (CAP) Builder
- Interactive Root Cause Analysis (RCA) covering protocols, training, resources, culture, and staffing.
- 5-Whys narrative fields and SMART intervention tables (Action, Indicator, Owner, Deadline, Resource Needs).

### 💾 Local-First Drafts & Autosave
- Continuous auto-saving to local storage (key prefix `clinaudix_audit_`) prevents data loss.
- Browser online/offline state detection (`navigator.onLine`).
- Autosave suggestions and click badges derived from local histories for facility names and locations.
- **Duplicate Prevention**: Detects if a facility/location matches a saved draft and prompts to load it or start fresh under a new session.

### ☁️ Neon Database Synchronization
- Serverless API endpoint (`/api/audit-records`) syncs device audits to a remote PostgreSQL database on Neon.
- Audit scoping via custom device identifiers (`x-clinaudix-device-id`) stored in local storage.

### 📄 Professional Multi-Format Exporting
- **PDF Export**: Clean audit summaries and CAP tables using `jspdf` and `jspdf-autotable`.
- **Word (.docx) Export**: High-fidelity structured tables and formatted audit documentation using `docx`.

---

## Project Structure

- [index.html](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/index.html) — Shell with SEO, OpenGraph/Twitter card, and PWA manifest links.
- [src/App.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/App.tsx) — Main layout, tab navigation, and local storage state coordinator.
- [src/components/](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components)
  - [AuditMetadataForm.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components/AuditMetadataForm.tsx) — Facility and auditor metadata setup with datalist history suggestions.
  - [AuditForm.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components/AuditForm.tsx) — Checklist questions, info dialogs, yes/no toggles, and scale rating stars.
  - [AuditResults.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components/AuditResults.tsx) — Real-time scoring visualizer, compliance gauge, and PDF/DOCX export commands.
  - [CorrectiveActionPlanBuilder.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components/CorrectiveActionPlanBuilder.tsx) — Form fields for Root Cause Analysis (RCA), 5 Whys, and SMART action steps.
  - [RecordsAutosave.tsx](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/components/RecordsAutosave.tsx) — Status inspector for local draft recovery, deletes, and remote sync indicators.
- [src/services/](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/services)
  - [auditRecords.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/services/auditRecords.ts) — Server communication client for remote Neon PostgreSQL saves.
  - [device.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/services/device.ts) — Custom persistent device ID generator.
  - [exportService.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/services/exportService.ts) — Implements PDF formatting and Word document styling logic.
  - [storage.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/services/storage.ts) — Handles LocalStorage draft list operations.
- [src/data/checklists.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/data/checklists.ts) — Primary database containing checklist items, metadata, and guidance criteria.
- [api/](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/api)
  - [audit-records.js](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/api/audit-records.js) — Serverless endpoint handling Neon database reads and updates.
  - [health.js](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/api/health.js) — Endpoint to confirm database availability.
- [docs/](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/docs) — Blueprints, requirements, and DB schemas.

---

## Local Development Setup

### 1. Prerequisites
- **Node.js**: v18 or later
- **pnpm**: Package manager (installed globally via `npm i -g pnpm`)

### 2. Environment Configuration
Create a `.env.local` file in the root of the project:
```env
DATABASE_URL="postgresql://[user]:[password]@[host]/[dbname]?sslmode=require"
```
*(You can copy [.env.example](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/.env.example) to start)*

### 3. Database Initialization
Deploy the schema into your Neon PostgreSQL database instance:
```bash
pnpm run db:init
```

### 4. Running the App
Start the Vite development server:
```bash
pnpm install
pnpm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Code Quality Check
Validate compilation, formatting, and linting rules before committing:
```bash
pnpm run build
pnpm run lint
```

---

## Deployment & Production Notes

### PWA Configuration
- The app manifest is located at [manifest.json](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/public/manifest.json) (includes shortcuts, branding colors, and splash info).
- Offline asset caching is managed by a customized [sw.js](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/public/sw.js) service worker registering automatic fetch handlers.
- Safe-zones, home-screen icons, and maskable visual layouts reside in `public/favicon.svg`, `public/logo.svg`, and `public/maskable-icon.svg`.

### SEO and Crawler Indexing
- **Canonical Setup**: Configured with direct `<link rel="canonical" href="https://clinaudix.jstarstudios.com" />`.
- **Search Metadata**: OpenGraph, Twitter Cards, description headers, and `robots.txt` are hosted in the web root.
- **Sitemap**: A static sitemap at `public/sitemap.xml` lists the deployment root path.

### Hosting
The application can be deployed directly to Vercel, Netlify, or other platforms that support serverless functions.
- For Vercel, the configuration automatically links endpoints under `/api/*` to corresponding Vercel serverless functions in the `api/` directory.

---

## Troubleshooting & Gotchas

- **Offline Mode**: Browser service workers and PWAs require HTTPS in production. Locally, they function on `localhost`.
- **Database Connection Failure**: If the remote Neon database is unreachable, the UI will display a red "Sync Error" badge, but will continue saving all audits locally to LocalStorage. Syncing will resume automatically when a stable connection is re-established.
- **PWA Updates**: If checklist criteria are updated in [checklists.ts](file:///c:/CreativeOS/01_Projects/Clients/OliveVineDental/2026-07-06_ClinAudix/src/data/checklists.ts), the Cache Version inside `public/sw.js` must be bumped to force client browsers to update.

---

*Last Reviewed: July 6, 2026*
