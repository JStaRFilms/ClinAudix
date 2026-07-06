# ClinAudix

Mobile-first PWA for monthly hospital quality and emergency-preparedness inspections.

## What is included

- Responsive React + TypeScript app generated with Anti-Gravity CLI.
- Installable PWA manifest and service worker for offline use.
- Hospital/auditor/date/unit setup.
- Step-by-step checklist tabs for A&E, Labour Ward, Theatre, Neonatal, and Paediatric units.
- Yes/No and 1–5 compliance controls.
- Info criteria beside each checklist item.
- Local draft autosave and draft management.
- Cloud-sync scaffold UI for a future secure endpoint/token integration.
- Results dashboard and corrective-action-plan builder.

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

## Source material

The inspection content was extracted from `docs/gemini-chat-export-1783326004485.md` and implemented in `src/data/checklists.ts`.
