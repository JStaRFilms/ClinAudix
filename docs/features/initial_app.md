# Blueprint: ClinAudix Hospital Audit & Quality Improvement PWA

This blueprint details the implementation plan for **ClinAudix**, a responsive, mobile-first Hospital Inspection & Quality Improvement PWA.

## 1. Goal
Develop a fully functional, mobile-first React, TypeScript, and Tailwind CSS PWA that enables quality improvement teams to perform monthly audits across 5 clinical units:
1. **Accident & Emergency (A&E) Unit**
2. **Labour Ward Unit**
3. **Theatre Unit**
4. **Neonatal Unit (NICU/SCBU)**
5. **Paediatric Ward**

The app will calculate real-time compliance scores, place units in compliance zones (Green, Amber, Red), and prompt corrective action plan (CAP) generation if required.

---

## 2. Technology Stack & Key Libraries
- **Framework**: Vite + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (utilizing utility-first classes, modern color palettes, clean spacing)
- **Icons**: `lucide-react`
- **State Management**: React state + Custom LocalStorage custom hooks (for local persistence and draft saving)
- **Deployment & Service Worker**: Standard manual service worker (`sw.js` and `manifest.json`) for seamless offline operation.

---

## 3. Data Schema & Models

### Audit Metadata
```typescript
interface AuditMetadata {
  id: string;
  hospitalName: string;
  auditorName: string;
  auditDate: string;
  unitId: 'ae' | 'labour' | 'theatre' | 'neonatal' | 'paediatric';
  status: 'draft' | 'completed';
}
```

### Checklist Item
```typescript
interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  type: 'binary' | 'scale'; // binary: Yes/No, scale: 1-5 Compliance
  guidance: string; // Detail on criteria for scoring
}

interface Domain {
  id: string;
  name: string;
  items: ChecklistItem[];
}
```

### Audit Session Data
```typescript
interface AuditResponses {
  [itemId: string]: {
    value: 'yes' | 'no' | number | null; // Yes/No for binary, 1-5 for scale
    comment?: string;
  };
}

interface CorrectiveActionStep {
  id: string;
  intervention: string;
  action: string;
  indicator: string;
  owner: string;
  deadline: string;
}

interface CorrectiveActionPlan {
  failedDomainId: string;
  deficiency: string;
  rootCauses: {
    protocol: boolean;
    training: boolean;
    resources: boolean;
    culture: boolean;
    staffing: boolean;
  };
  rootCauseNarrative: string;
  steps: CorrectiveActionStep[];
  resourceNeeds: {
    equipment: string;
    training: string;
    it: string;
  };
}

interface AuditSession {
  metadata: AuditMetadata;
  responses: AuditResponses;
  cap?: CorrectiveActionPlan;
  createdAt: string;
  updatedAt: string;
}
```

---

## 4. UI Architecture & Components

The application will feature a responsive, mobile-first tabbed view:

```
+-------------------------------------------------------------+
| ClinAudix Header (App Status & Offline Indicator)          |
+-------------------------------------------------------------+
| Hospital & Audit Header (Pinned: Hospital, Unit, Date)      |
+-------------------------------------------------------------+
| Tab Bar: [Metadata] [Audit Checklist] [Results & CAP] [Sync] |
+-------------------------------------------------------------+
| Active Tab Content:                                         |
|                                                             |
| (a) Metadata Tab:                                           |
|     - Simple form to set Hospital Name, Auditor, Unit.       |
|                                                             |
| (b) Audit Checklist Tab:                                    |
|     - Domain selector (horizontal pills or accordion)       |
|     - For each item:                                        |
|       - Item Title & description                            |
|       - Info Icon (opens modal/drawer with criteria)        |
|       - Control: (Yes/No) toggle OR (1 to 5) star/pill selector|
|       - Optional comments button/field                      |
|                                                             |
| (c) Results & CAP Tab:                                      |
|     - Progress bars showing domain compliance               |
|     - Traffic Light overall score (Green: >=90%, Amber: 75-89%, Red: <75%)|
|     - If Amber/Red: CAP builder (RCA, SMART table, resources)|
|                                                             |
| (d) Sync Tab:                                               |
|     - Local Drafts Manager (Save, Delete, Load draft)       |
|     - Cloud Sync Settings Placeholder (Endpoint URL, Token) |
|     - "Sync now" button showing simulated progress          |
+-------------------------------------------------------------+
```

---

## 5. Scoring & Zone Logic
For each item in the audit:
- **Binary items (Yes/No)**:
  - Yes = 100% (treated as fully compliant, 5 points)
  - No = 0% (treated as non-compliant, 1 point)
  - **Proposed Unified Scoring**: 
    - Binary items: `Yes` = 5 points, `No` = 1 point.
    - Scale items: Rated 1 to 5.
    - Non-applicable responses are excluded.
    - **Score Formula**: `(Sum of achieved scores) / (Total applicable items * 5) * 100`

### Zone Thresholds:
- **Green Zone (>= 90%)**: Sustained excellence. Maintain routine monthly monitoring.
- **Amber Zone (75% - 89%)**: Needs improvement. Requires Corrective Action Plan (CAP) submitted within 14 days.
- **Red Zone (< 75%)**: Critical risk. Requires immediate escalation, weekly spot-checks, and a detailed CAP with root-cause analysis (5 Whys).

---

## 6. Offline Support (PWA Features)
- `manifest.json`: Web app manifest configured for standalone mode, colors, orientations, and app icons.
- `sw.js`: Manual service worker utilizing Cache-First for static assets (HTML, CSS, JS, Fonts, Icons) and routing fallbacks.
- Live connectivity monitor displaying "Online" or "Offline / Working Locally" status badge in the header.

---

## 7. Plan of Action

1. **Setup Package Dependencies**: Install Tailwind CSS v4, Lucide icons.
2. **Configure Tailwind v4**: Add Tailwind directives to CSS, configure Vite to compile Tailwind.
3. **PWA Setup**: Write `public/manifest.json`, `public/sw.js` and register the service worker in `src/main.tsx`.
4. **Data Seed**: Create `src/data/checklists.ts` containing the qualitative checklists parsed from `gemini-chat-export-1783326004485.md`.
5. **App Shell & Layout**: Build a responsive header, hospital/audit details card, and tab manager in `src/App.tsx`.
6. **Feature Split**:
   - `src/components/AuditForm.tsx` (Handles Checklist rendering, Yes/No and 1-5 scoring)
   - `src/components/AuditMetadataForm.tsx` (Handles Hospital details, auditor, unit select)
   - `src/components/AuditResults.tsx` (Handles score calculations, traffic lights, and export/CAP creation)
   - `src/components/CorrectiveActionPlanBuilder.tsx` (Handles RCA checklist, 5 Whys narrative, SMART steps)
   - `src/components/CloudSync.tsx` (Draft management, mock cloud sync, config placeholder)
7. **Type Checking and Code Quality**: Run `tsc --noEmit` and build verification.
