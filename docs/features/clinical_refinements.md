# Blueprint: Clinical Styling & Local Database Scaffold Refinements

This blueprint outlines the refinement of the **ClinAudix** PWA with a custom clinical design system, an updated local-first Records/Autosave tab, and a Neon/Postgres database integration scaffold.

## 1. Goals & Requirements
- **Clinical Design System**:
  - Replace the default indigo/slate styling with custom CSS variables mapped in Tailwind CSS v4.
  - Base colors: warm clinical parchment (`slate-100` override as text/highlights, slate backgrounds as deep surgical teal-grey), deep surgical teal (`indigo` override), olive (`emerald` override), amber (`amber` override), and restrained red (`rose` override).
  - Modern typography: Import and use "Outfit" for display headings and "Plus Jakarta Sans" for body/UI.
- **Records/Autosave Tab**:
  - Update the "Sync" tab to "Records" (or "Records/Autosave").
  - Remove mock cloud credentials (API endpoint URL, auth token), manual server configuration inputs, simulated cloud upload, and the sync button.
  - Retain local draft list (saved audits), loading drafts, and deleting drafts.
  - Add text explaining that audits automatically save to local storage as you work.
  - The status panel must display actual browser online/offline status passed as a prop from `App` using `navigator.onLine`.
- **Neon/Postgres Integration Scaffold**:
  - Create a database schema file (`docs/database/neon_schema.sql`) defining the `facilities` and `audit_records` tables.
  - Provide a `.env.example` file with configuration placeholders (`DATABASE_URL`, etc.).
  - Add a typed facilities service (`src/services/facilities.ts`) that fetches from a simulated endpoint with fallback to a list of Nigerian/local teaching hospitals when running in the browser context.
- **Facility Selector**:
  - Integrate the facilities service in the `AuditMetadataForm`.
  - Use an HTML `<datalist>` to allow selecting from loaded facilities with a seamless fallback to manual text entry.
- **Build & Quality Gates**:
  - Verify that `pnpm build` and `pnpm lint` compile successfully without typescript or linting errors.

## 2. Component & Code Changes

### A. CSS & Styling System (`src/index.css`)
We will import Google Fonts and configure custom colors under `@theme` to override standard tailwind colors with clinical equivalents:
- `slate` -> Surgical Teal-Grey (950: `#0a0f0d` to 100: `#f2ebe1` - warm parchment)
- `indigo` -> Bright Surgical Teal (`#24978a`)
- `emerald` -> Clinical Olive (`#71934e`)
- `amber` -> Warm Amber (`#bf6d15`)
- `rose` -> Restrained Red (`#b33939`)

### B. Typed Facilities Service (`src/services/facilities.ts`)
- Interface `Facility` containing `id`, `name`, `state`.
- Local fallback list containing major Nigerian hospitals (e.g., FETHAE Ado-Ekiti, EKSUTH, ABUAD MSH).
- Fetch method mimicking an API call with automatic local fallback.

### C. Records & Autosave Component (`src/components/RecordsAutosave.tsx`)
- Renamed from `CloudSync.tsx` (and component renamed to `RecordsAutosave`).
- Removed API settings and sync buttons.
- Included explanations about automatic local saving.
- Displays connectivity status (`navigator.onLine` prop passed from parent).

### D. Audit Identification Form (`src/components/AuditMetadataForm.tsx`)
- Loads facility list using the service.
- Provides input box connected to a `<datalist>` displaying the loaded facilities.

### E. App Component (`src/App.tsx`)
- Imports `RecordsAutosave` instead of `CloudSync`.
- Replaces tab icons/labels (`Sync` -> `Records`).
- Passes `isOnline` down to `RecordsAutosave`.

### F. Neon SQL Schema (`docs/database/neon_schema.sql`)
- Script to initialize the tables, now including `facility_location`.

### G. `.env.example`
- Database connection placeholders.

## 3. July 2026 Facility & Location Refinement
- **No Prefilled/Seeded Facilities**: Completely decoupled the client from hardcoded lists or seeded facility tables. Decoupled `AuditMetadataForm` from `/api/facilities` and removed obsolete services (`src/services/facilities.ts`, `api/facilities.js`).
- **Location Field & Type Integration**: Added `location` to `AuditMetadata` and mapped it to the `facility_location` table column in Neon. Location is populated throughout the types, saved drafts list, pinned header, and database schema.
- **Local History Autofill Suggestions**: Unique hospital and location names are derived from local saved records and supplied via `<datalist>` autofills and clickable history badges.
- **Existing Draft Prompt Card**: Automatically detects if the typed/selected hospital+location matches an existing saved draft. Prompts the user inline to either load the existing draft or start a new audit record (generating a new session ID, clearing responses/CAP, but keeping the metadata).
