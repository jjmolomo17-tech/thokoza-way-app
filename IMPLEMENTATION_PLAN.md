# IMPLEMENTATION_PLAN.md — AVBOB Thokoza Way

## 0. Plan Details

| Field | Value |
| :--- | :--- |
| **App Name** | AVBOB Thokoza Way |
| **PRD Version** | v1.0 (`docs/PRD.md`) |
| **Designs Link** | `docs/designs/` (Stitch Exports: S1–S10) |
| **Repository** | `https://github.com` *(update with exact repo URL)* |
| **Plan Version** | v1.1 |
| **Last Updated** | 2026-12-02 |
| **Status** | Draft *(change to `Ready to Build` once Section 2 verbatim rules and PRD IDs are verified)* |

---

## 1. Start Here
This document is the single source of truth for building **AVBOB Thokoza Way**, an offline-capable mobile grave-locator, turn-by-turn cemetery pedestrian navigator, and digital memorial vault built for families visiting Thokoza and partner cemeteries.

**How to use this plan:**
1. Read `docs/PRD.md` and inspect `docs/designs/` before writing code.
2. Execute phases strictly in order from **Phase 1** to **Phase 9**.
3. Follow strict Test-Driven Development (TDD): write the failing tests in Step 1, verify they fail, implement backend and frontend code, run the full check command, commit, and **STOP** at the end of each phase.

---

## 2. Rules for Coding Agent
> **ACTION REQUIRED BEFORE COMMITTING:** Paste the **15 rules word-for-word** from your Melsoft Academy Implementation Plan Template below so zero words differ from the rubric check:
1. **Read before writing:** Read `IMPLEMENTATION_PLAN.md`, `docs/PRD.md`, and relevant existing files before modifying code.
2. **Follow phase order:** Complete phases sequentially (1 -> 2 -> 3 ...). Do not skip ahead or combine phases.
3. **TDD first:** Write failing tests from Step 1 before writing production code. Confirm they fail for the right reason.
4. **Never cheat a test:** Never weaken assertions, skip tests (`it.skip`), or hardcode return values to make a test pass.
5. **No surprise libraries:** Only install packages listed in Section 4. Ask before adding any new dependency.
6. **Secrets stay out of app code:** Never import `SUPABASE_SERVICE_ROLE_KEY` or `SEED_TEST_PASSWORD` into `src/` or `app/`.
7. **Respect RLS:** Never bypass Row Level Security in client queries; test both allow and deny cases.
8. **TypeScript strictness:** Zero `any` types and zero `@ts-ignore` comments. `npm run typecheck` must pass with 0 errors.
9. **Design fidelity:** Match Stitch design layouts, spacing, and AVBOB brand tokens defined in Section 7.
10. **Handle all UI states:** Every screen must implement Loading, Empty, Error, and Offline states.
11. **Small, atomic commits:** Commit only at the end of a completed phase using the exact commit message specified.
12. **Stuck rule:** If a test or build error persists after 3 targeted fix attempts, stop, document the blocker in Section 17/18, and ask for help.
13. **Keep docs synced:** Update Section 17 (Progress Log) and Section 15 (Acceptance Checklist) as each phase completes.
14. **Verify web & mobile:** Ensure changes compile cleanly for both Expo native and `react-native-web`.
15. **STOP at phase boundaries:** Stop after each phase Definition of Done is met and await review before starting the next phase.

---

## 3. Project Summary and Scope

### 3.1 Product Overview
AVBOB Thokoza Way solves the difficulty families face locating unmarked or weathered graves in large municipal cemeteries with poor cellular reception. Users search deceased records, download offline cemetery map & database packs (< 5MB), navigate via GPS within 2m accuracy, view/manage family memorial vaults, and log visits.

### 3.2 Feature Scope & Phase Mapping

| Feature ID | Feature Name | User Stories | Priority | Assigned Phase |
| :--- | :--- | :--- | :--- | :--- |
| **F1** | Authentication & Guest/Family Profiles | US-01, US-02 | Must | Phase 3 |
| **F2** | Deceased & Grave Record Search | US-03, US-04 | Must | Phase 4 |
| **F3** | Offline Cemetery Pack Download & Sync | US-05, US-06 | Must | Phase 5 |
| **F4** | GPS Turn-by-Turn Grave Wayfinding (≤2m) | US-07, US-08 | Must | Phase 6 |
| **F5** | Digital Memorial Vault & Tributes | US-09, US-10 | Must | Phase 7 |
| **F6** | Visit & Navigation History | US-11 | Should | Phase 8 |
| **F7** | Cemetery & Family Visit Statistics | US-12 | Should | Phase 8 |

### 3.3 Deferred (Out of Scope for v1.0)
* Live funeral livestreaming and video uploads (exceeds 5MB offline pack budget).
* Direct AVBOB insurance policy underwriting or claims payout processing.
* AR (Augmented Reality) camera overlay navigation.
* Multi-language voice turn-by-turn audio synthesis (visual compass & distance vector only in v1.0).

---

## 4. Tech Stack & Commands

### 4.1 Stack
* **Framework:** Expo SDK 52+ (Managed Workflow) with Expo Router (`app/`) & `react-native-web`
* **Language:** TypeScript (strict mode)
* **Styling:** NativeWind v4 (Tailwind CSS for React Native)
* **Backend & Auth:** Supabase (PostgreSQL 15, GoTrue Auth, PostgREST, Row Level Security, Storage)
* **Offline Storage:** `@react-native-async-storage/async-storage` & `expo-file-system`
* **Location & Maps:** `expo-location`, `react-native-maps`
* **Testing:** Jest (unit), React Native Testing Library / RNTL (component), pgTAP (database & RLS), Maestro (E2E)
* **Build & Release:** EAS Build & EAS Update

### 4.2 Prerequisites
* Node.js `>= 20.x`, npm `>= 10.x`
* Supabase CLI (`supabase --version`) & Docker Desktop (for local pgTAP tests)
* Expo Go on Android/iOS or Android Emulator / Web browser
* Maestro CLI (`maestro --version`) for E2E flows

### 4.3 Command Table

| Action | Command |
| :--- | :--- |
| Install dependencies | `npm install` |
| Start dev server (all) | `npx expo start` |
| Start web preview | `npx expo start --web` |
| Typecheck | `npm run typecheck` (`tsc --noEmit`) |
| Lint | `npm run lint` (`expo lint`) |
| Unit & Component tests | `npm test` (`jest --coverage`) |
| DB & RLS tests | `supabase test db` (`pg_prove supabase/tests/*.sql`) |
| E2E tests | `maestro test .maestro/` |
| **Full Check Command** | `npm run check` (`npm run typecheck && npm run lint && npm test -- --watchAll=false`) |

---

## 5. Folder Structure
```text
thokoza-way-app/
├── app/                          # Expo Router screens (S1–S10)
│   ├── (auth)/
│   │   ├── sign-in.tsx           # S2: Sign In / Register
│   │   └── forgot-password.tsx   # S3: Password Reset
│   ├── (tabs)/
│   │   ├── index.tsx             # S4: Home & Grave Search
│   │   ├── packs.tsx             # S6: Offline Cemetery Packs
│   │   ├── vaults.tsx            # S8: Memorial Vaults List
│   │   └── profile.tsx           # S10: Profile, History & Stats
│   ├── grave/[id].tsx            # S5: Grave Details & Navigation Preview
│   ├── navigate/[id].tsx         # S7: Live GPS Wayfinding Compass/Map
│   ├── vault/[id].tsx            # S9: Memorial Vault Detail & Tributes
│   ├── _layout.tsx               # Root Auth & Offline Provider
│   └── index.tsx                 # S1: Welcome / Splash Gate
├── src/
│   ├── components/               # Reusable UI primitives & modals (M1–M3)
│   ├── lib/
│   │   ├── supabase.ts           # Typed Supabase client (public anon key only)
│   │   ├── offlineStore.ts       # AsyncStorage & FileSystem pack manager
│   │   └── geo.ts                # Haversine distance & bearing math (≤2m accuracy)
│   ├── services/                 # Typed data access functions (graves, packs, vaults, history)
│   ├── hooks/                    # Custom hooks (useAuth, useLocation, useOfflinePack)
│   ├── theme/tokens.ts           # Design tokens (colors, typography, spacing)
│   └── types/database.types.ts   # Generated Supabase TypeScript types
├── supabase/
│   ├── migrations/               # Timestamped SQL schema & RLS migrations
│   ├── seed.sql                  # Thokoza Cemetery & sample grave records
│   └── tests/                    # pgTAP RLS allow/deny tests
├── __tests__/
│   ├── unit/                     # Jest unit tests (geo math, pack parser, validators)
│   └── components/               # RNTL screen & component tests
├── .maestro/                     # Maestro E2E YAML flows
├── docs/
│   ├── PRD.md                    # Product Requirements Document
│   └── designs/                  # Stitch screen exports
├── .env.example                  # Committed environment variable template
├── IMPLEMENTATION_PLAN.md        # This build plan
└── README.md                     # Setup, architecture, and test instructions
```

---

## 6. Environment Variables

### 6.1 Variable Specification

| Variable | Public / Secret | Scope / Where Used | Description |
| :--- | :--- | :--- | :--- |
| `EXPO_PUBLIC_SUPABASE_URL` | **Public** | App code (`src/lib/supabase.ts`) | Supabase project API URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | **Public** | App code (`src/lib/supabase.ts`) | Supabase anonymous public key (RLS enforced) |
| `EXPO_PUBLIC_DEFAULT_CEMETERY_ID` | **Public** | App code (`src/services/`) | Default UUID for Thokoza Cemetery |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret** | Scripts / integration tests only (NEVER app code) | Bypasses RLS for seeding and test cleanup |
| `SEED_TEST_PASSWORD` | **Secret** | Scripts / integration tests only (NEVER app code) | Password for test accounts in `seed.sql` & Maestro |

### 6.2 `.env.example`
```env
# Public client variables (safe to bundle in Expo app)
EXPO_PUBLIC_SUPABASE_URL=https://supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key-here
EXPO_PUBLIC_DEFAULT_CEMETERY_ID=00000000-0000-0000-0000-000000000001

# Secret variables (scripts / integration tests only — NEVER import in app/ or src/)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key-here
SEED_TEST_PASSWORD=ChangeMeTest123!
```

---

## 7. Design System and Screens

### 7.1 Design Tokens (`src/theme/tokens.ts`)
* **Colors:**
  * `brandPrimary`: `#005A32` (AVBOB Heritage Green — primary headers, active tabs, CTA buttons)

• brandSecondary: #C8102E (AVBOB Crimson — emergency/error badges, high-contrast pin markers)
• brandAccent: #C59B27 (Memorial Gold — verified grave badges, vault borders)
• surfaceBg: #F8F9FA (Warm Alabaster background)
• surfaceCard: #FFFFFF (Elevated card surface)
• textPrimary: #111827 (High-contrast charcoal for outdoor sunlight readability)
• textSecondary: #4B5563 (Muted slate)
• statusSuccess: #15803D | statusWarning: #B45309 | statusError: #B91C1C
• Typography: System Sans / Inter (heading1: 24px Bold, heading2: 18px SemiBold, body: 16px Regular, caption: 13px Medium).
• Spacing & Radii: Base 4px grid (sm: 8, md: 16, lg: 24), cardRadius: 12, minimum touch target 48x48dp.

7.2 Shared Components (src/components/)

• ScreenContainer: Safe-area wrapper with offline network banner (OfflineBanner) when disconnected.
• GraveCard: Displays deceased full name, date of death, section/plot code, and offline availability badge.
• CompassHud: High-contrast directional arrow, bearing degrees, and live meter countdown (≤ 2m arrival pulse).
• StateView: Unified Loading spinner, Empty illustration + CTA, and Error retry block.
• ConfirmModal (M1), AddTributeModal (M2), PackDownloadModal (M3).

7.3 Screen Table


Screen ID	Screen Name	Route / File	Stitch Design	Who Can Open (Else Redirect To)	Required States
S1	Welcome / Splash	app/index.tsx	S1_welcome.png	Public (if signed in -> S4)	Loading, Ready
S2	Sign In / Sign Up	app/(auth)/sign-in.tsx	S2_signin.png	Unauthenticated (if signed in -> S4)	Idle, Submitting, Validation Error, Network Error
S3	Forgot Password	app/(auth)/forgot-password.tsx	S3_forgot.png	Unauthenticated (if signed in -> S4)	Idle, Submitting, Email Sent, Error
S4	Home & Grave Search	app/(tabs)/index.tsx	S4_search.png	Public / Guest & Authenticated	Loading, Empty Results, Results List, Offline Cached, Error
S5	Grave Detail	app/grave/[id].tsx	S5_grave_detail.png	Public / Guest & Authenticated	Loading, Found (Online/Offline), Not Found, Error
S6	Offline Cemetery Packs	app/(tabs)/packs.tsx	S6_packs.png	Public / Guest & Authenticated	Loading, Available List, Downloading (%), Downloaded, Storage Full Error
S7	Live GPS Wayfinding	app/navigate/[id].tsx	S7_navigate.png	Public / Guest & Authenticated	Acquiring GPS (>2m), Navigating, Arrived (≤2m), GPS Permission Denied
S8	Memorial Vaults List	app/(tabs)/vaults.tsx	S8_vaults.png	Authenticated User (else -> S2)	Loading, Empty Vaults, Vault List, Offline Read-Only, Error
S9	Memorial Vault Detail	app/vault/[id].tsx	S9_vault_detail.png	Public vaults: All; Private vaults: Owner/Family (else -> S8)	Loading, Loaded + Tributes, Unauthorized, Offline Cached
S10	Profile, History & Stats	app/(tabs)/profile.tsx	S10_profile.png	Authenticated User (else -> S2)	Loading, Empty History, Loaded Stats & History, Error
M1	Delete Confirmation	src/components/ConfirmModal.tsx	M1_confirm.png	Authenticated Owner	Open, Deleting, Error
M2	Add Tribute / Photo	src/components/AddTributeModal.tsx	M2_tribute.png	Authenticated User (else -> S2)	Idle, Uploading, Validation Error
M3	Offline Pack Info	src/components/PackDownloadModal.tsx	M3_pack_info.png	Public / Guest & Authenticated	Open, Downloading, Complete


8. Data Model and Database


8.1 Entity Tables


1. users (extends auth.users)


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	—	PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
full_name	text	NO	—	CHECK (char_length(full_name) >= 2)
phone	text	YES	NULL	UNIQUE
role	text	NO	'family'	CHECK (role IN ('family', 'admin'))
created_at	timestamptz	NO	now()	—


2. cemeteries


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	gen_random_uuid()	PRIMARY KEY
name	text	NO	—	UNIQUE
municipality	text	NO	'Ekurhuleni'	—
center_lat	double precision	NO	—	CHECK (center_lat BETWEEN -90 AND 90)
center_lng	double precision	NO	—	CHECK (center_lng BETWEEN -180 AND 180)
boundary_geojson	jsonb	NO	—	—
created_at	timestamptz	NO	now()	—


3. grave_records


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	gen_random_uuid()	PRIMARY KEY
cemetery_id	uuid	NO	—	REFERENCES cemeteries(id) ON DELETE RESTRICT
grave_number	text	NO	—	UNIQUE (cemetery_id, grave_number)
section_code	text	NO	—	—
deceased_first_name	text	NO	—	—
deceased_last_name	text	NO	—	—
date_of_birth	date	YES	NULL	—
date_of_death	date	NO	—	—
latitude	double precision	NO	—	CHECK (latitude BETWEEN -90 AND 90)
longitude	double precision	NO	—	CHECK (longitude BETWEEN -180 AND 180)
gps_accuracy_m	numeric(4,2)	NO	1.50	CHECK (gps_accuracy_m <= 2.00)
status	text	NO	'verified'	CHECK (status IN ('verified', 'unmarked', 'maintenance'))
updated_at	timestamptz	NO	now()	—


4. memorial_vaults


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	gen_random_uuid()	PRIMARY KEY
grave_id	uuid	NO	—	UNIQUE REFERENCES grave_records(id) ON DELETE CASCADE
owner_id	uuid	NO	—	REFERENCES users(id) ON DELETE CASCADE
epitaph	text	YES	NULL	CHECK (char_length(epitaph) <= 500)
biography	text	YES	NULL	—
visibility	text	NO	'public'	CHECK (visibility IN ('public', 'family_only'))
tributes	jsonb	NO	'[]'::jsonb	Array of {id, author_id, author_name, message, created_at}
created_at	timestamptz	NO	now()	—
updated_at	timestamptz	NO	now()	—


5. cemetery_packs


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	gen_random_uuid()	PRIMARY KEY
cemetery_id	uuid	NO	—	REFERENCES cemeteries(id) ON DELETE CASCADE
version	integer	NO	1	UNIQUE (cemetery_id, version)
bundle_url	text	NO	—	Storage path to compressed JSON + tile bundle
size_bytes	integer	NO	—	CHECK (size_bytes > 0 AND size_bytes <= 5242880) (Hard 5MB cap)
checksum_sha256	text	NO	—	—
is_active	boolean	NO	true	—
created_at	timestamptz	NO	now()	—


6. navigation_history


Column	Type	Null	Default	Constraints & On-Delete
id	uuid	NO	gen_random_uuid()	PRIMARY KEY
user_id	uuid	NO	—	REFERENCES users(id) ON DELETE CASCADE
grave_id	uuid	NO	—	REFERENCES grave_records(id) ON DELETE CASCADE
visited_at	timestamptz	NO	now()	—
arrived_within_2m	boolean	NO	false	—
duration_seconds	integer	YES	NULL	CHECK (duration_seconds >= 0)


8.2 Relationships & Delete Behaviour

• auth.users (1) -> (1) users (ON DELETE CASCADE)
• cemeteries (1) -> (N) grave_records (ON DELETE RESTRICT so active graves cannot be orphaned)
• cemeteries (1) -> (N) cemetery_packs (ON DELETE CASCADE)
• grave_records (1) -> (0..1) memorial_vaults (ON DELETE CASCADE)
• users (1) -> (N) memorial_vaults (ON DELETE CASCADE)
• users (1) -> (N) navigation_history (ON DELETE CASCADE)

8.3 Status Transitions

• grave_records.status: unmarked -> verified (admin GPS survey) or verified -> maintenance.
• memorial_vaults.visibility: public <-> family_only (toggled by owner_id).

8.4 Indexes

• idx_grave_records_name: CREATE INDEX idx_grave_records_name ON grave_records USING gin (to_tsvector('english', deceased_first_name || ' ' || deceased_last_name));
• idx_grave_records_cemetery_num: CREATE INDEX idx_grave_records_cemetery_num ON grave_records (cemetery_id, grave_number);
• idx_navigation_history_user: CREATE INDEX idx_navigation_history_user ON navigation_history (user_id, visited_at DESC);

8.5 Triggers & Jobs

• on_auth_user_created: Trigger on auth.users AFTER INSERT executing handle_new_user() to insert a row into public.users.
• set_updated_at: Trigger on grave_records and memorial_vaults BEFORE UPDATE to refresh updated_at = now().

8.6 Migrations

• supabase/migrations/202612020001_init_schema.sql (tables, constraints, indexes, triggers)
• supabase/migrations/202612020002_rls_policies.sql (RLS enablement and policies)

8.7 Seed Data & Test Accounts

• supabase/seed.sql inserts:
	• Thokoza Cemetery (00000000-0000-0000-0000-000000000001) with 25 realistic South African deceased records across Sections A–D.
	• 1 active offline pack (size_bytes = 1843200, ~1.8MB).
	• 2 test users (family1@thokoza.test and family2@thokoza.test using SEED_TEST_PASSWORD) with 1 public vault and 1 family_only vault.

9. Security and Permissions

RLS is enabled on all 6 tables.

Rule ID	Permission Rule	Table & RLS Policy Name	Allow Test (T-SEC-#a)	Deny Test (T-SEC-#b)
SEC-1	Users can only read/update their own profile row	users: users_select_own, users_update_own (auth.uid() = id)	T-SEC-1a: family1 reads/updates own users row -> succeeds	T-SEC-1b: family1 queries family2 profile -> returns 0 rows / denied
SEC-2	Anyone (anon & auth) can read cemeteries, grave records, and active packs; only admins write	cemeteries, grave_records, cemetery_packs: public_read_all (USING (true)), admin_write_only	T-SEC-2a: Anon client selects grave_records -> returns rows	T-SEC-2b: family1 attempts INSERT/UPDATE on grave_records -> RLS error 42501
SEC-3	Anyone can read public vaults; only owner_id can read family_only vaults	memorial_vaults: vaults_select_policy (visibility = 'public' OR auth.uid() = owner_id)	T-SEC-3a: family2 selects family1's public vault -> succeeds	T-SEC-3b: family2 selects family1's family_only vault -> returns 0 rows
SEC-4	Only authenticated owner_id can insert, update, or delete their memorial vault	memorial_vaults: vaults_owner_write (auth.uid() = owner_id)	T-SEC-4a: family1 updates epitaph on own vault -> succeeds	T-SEC-4b: family2 updates family1's vault -> 0 rows affected / denied
SEC-5	Users can only read and insert their own navigation history	navigation_history: history_own_all (auth.uid() = user_id)	T-SEC-5a: family1 inserts & reads own visit log -> succeeds	T-SEC-5b: family2 queries family1's navigation_history -> returns 0 rows


10. Backend Operations


Op ID	Operation	Input	Output	Business Rules & Errors	Built Via & Tests
OP-1	signInWithEmail	{ email, password }	Session	Must be valid email & min 8 chars. Error: "Invalid email or password."	Supabase Auth (T-US-01, T-EDGE-01)
OP-2	searchGraves	{ cemeteryId, query }	GraveRecord[]	Queries Supabase if online; falls back to local downloaded pack if offline. Empty query returns recent/featured graves. Error: "Unable to load grave records. Check connection or download an offline pack."	src/services/graves.ts (T-US-03, T-US-04, T-EDGE-02)
OP-3	downloadCemeteryPack	{ packId }	LocalPackMeta	Rejects if size_bytes > 5242880 (BR-02). Verifies SHA-256 checksum after saving to FileSystem.documentDirectory. Error: "Pack exceeds 5MB limit or failed integrity check."	src/lib/offlineStore.ts (T-US-05, T-US-06, T-EDGE-03)
OP-4	calculateWayfindingVector	{ userLat, userLng, targetLat, targetLng, accuracy }	{ distanceM, bearingDeg, arrived, lowAccuracy }	arrived = distanceM <= 2.0 (BR-01). Flags lowAccuracy = accuracy > 5.0. Error: "GPS signal too weak. Move to an open area."	src/lib/geo.ts (T-US-07, T-US-08, T-EDGE-04)
OP-5	upsertMemorialVault	{ graveId, epitaph, biography, visibility }	MemorialVault	Epitaph max 500 chars (BR-03). Must be authenticated. Error: "Epitaph must be 500 characters or fewer."	src/services/vaults.ts (T-US-09, T-SEC-4a)
OP-6	addVaultTribute	{ vaultId, message }	MemorialVault	Appends tribute object via RPC/update; message 1–280 chars. Error: "Tribute cannot be empty."	src/services/vaults.ts (T-US-10, T-EDGE-05)
OP-7	logNavigationVisit	{ graveId, arrivedWithin2m, durationSeconds }	NavigationHistory	Inserts row for auth.uid(); queues in AsyncStorage if offline and syncs on reconnect.	src/services/history.ts (T-US-11, T-US-12)


11. Navigation Rules

• Root Gate (app/index.tsx — S1): Checks Supabase session. Authenticated users go directly to app/(tabs)/index.tsx (S4). Unauthenticated users can either tap "Sign In" (S2) or "Continue as Guest" (S4).
• Auth Stack (app/(auth)/): Houses S2 (sign-in.tsx) and S3 (forgot-password.tsx). If an active session is detected while on S2 or S3, automatically redirect to S4.
• Bottom Tab Navigator (app/(tabs)/):
	1. Search (S4 — index.tsx): Accessible to both Guests and Authenticated users.
	2. Offline Packs (S6 — packs.tsx): Accessible to both Guests and Authenticated users.
	3. Vaults (S8 — vaults.tsx): Protected. If logged out, renders an auth gate or redirects immediately to S2 with ?redirect=/(tabs)/vaults.
	4. Profile & Stats (S10 — profile.tsx): Protected. If logged out, redirects immediately to S2 with ?redirect=/(tabs)/profile.
• Detail Stack:
	• S5 (app/grave/[id].tsx): Pushed from S4 or S10. Accessible to Guests and Authenticated users.
	• S7 (app/navigate/[id].tsx): Pushed from S5. Accessible to Guests and Authenticated users.
	• S9 (app/vault/[id].tsx): Pushed from S5 or S8. If vault visibility === 'family_only' and user is logged out or not owner_id, redirect to S8 (or S2 if logged out) with toast "This memorial vault is private."

12. Testing Strategy


12.1 Test Levels, Folders & Commands


Test Level	Tool	Folder	Command	What It Covers
Unit	Jest	__tests__/unit/	npx jest __tests__/unit	Haversine distance/bearing (≤2m), 5MB pack validation, offline fallback logic, input validators
Component / Integration	Jest + RNTL	__tests__/components/	npx jest __tests__/components	Screen rendering (S1–S10), auth redirects, loading/empty/error/offline states, form submissions
Database & RLS	pgTAP	supabase/tests/	supabase test db	Table constraints, triggers, and all allow/deny RLS policies (T-SEC-1a through T-SEC-5b)
End-to-End (E2E)	Maestro	.maestro/	maestro test .maestro/	Critical user journeys: search -> download pack -> navigate (≤2m) -> view/create vault


13. Implementation Phases


13.0 Phases Overview


Phase	Name	Covers	Primary Output
Phase 1	Foundation & Navigation Shell	Setup, Tokens, S1–S3, Tab Shell	Expo TS + NativeWind + Web config, typed Supabase client, Auth screens & route guards
Phase 2	Data Model & RLS Security	Schema, Migrations, Seed, RLS	6 Postgres tables, triggers, seed.sql, and passing pgTAP allow/deny tests
Phase 3	Authentication & Profiles (F1)	US-01, US-02, S2, S3, S10	Working Email Sign In/Up, Password Reset, Guest mode, and Session persistence
Phase 4	Grave Record Search & Detail (F2)	US-03, US-04, S4, S5	Live deceased/grave number search, filters, and Grave Detail screen
Phase 5	Offline Cemetery Packs (F3)	US-05, US-06, S6, M3	<5MB pack download, SHA-256 verification, and offline search fallback
Phase 6	GPS Turn-by-Turn Wayfinding (F4)	US-07, US-08, S7	Real-time compass & distance HUD with ≤2m arrival detection
Phase 7	Digital Memorial Vaults (F5)	US-09, US-10, S8, S9, M1, M2	Vault creation, privacy toggle (public/family_only), and family tributes
Phase 8	Visit History & Statistics (F6, F7)	US-11, US-12, S10	Automatic visit logging, offline sync queue, and family visit summary stats
Phase 9	Hardening & Release	E2E, Web Check, Docs, EAS	Maestro E2E suite, .env audit, complete README.md, and EAS preview build


Phase 1: Foundation & Navigation Shell

• Goal: Configure strict TypeScript, NativeWind, react-native-web, design tokens, Supabase client, and the S1–S10 navigation skeleton with logged-out redirects.
• Covers: Architecture setup, Section 5, Section 6, Section 7, Section 11.
• Starts when: Repository is cloned and .env is configured from .env.example.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-FND-01	Component	__tests__/components/navigation.test.tsx	Given user is logged out When navigating to S8 (/vaults) or S10 (/profile) Then app redirects to S2 (/sign-in).
T-FND-02	Unit	__tests__/unit/env.test.ts	Given src/ files When scanned for SUPABASE_SERVICE_ROLE_KEY Then zero matches are found.

• Step 2: Backend: Create src/lib/supabase.ts using EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY with AsyncStorage session persistence.
• Step 3: Frontend: Create src/theme/tokens.ts, src/components/ScreenContainer.tsx, src/components/StateView.tsx, and route files app/index.tsx, app/(auth)/*, app/(tabs)/*, app/grave/[id].tsx, app/navigate/[id].tsx, app/vault/[id].tsx. Install react-native-web and react-dom.
• Step 4: Refactor & Full Check: Run npm run check and npx expo export --platform web to verify zero TS/lint/web-bundle errors.
• Step 5: Manual Checks: Open web and Expo Go; verify S1 Welcome loads, Guest button reaches S4, and tapping Vaults/Profile tabs while logged out redirects to S2.
• Definition of Done: T-FND-01 and T-FND-02 pass; npm run check passes; .env is gitignored and .env.example is committed.
• Commit Message: feat(foundation): setup expo router shell, brand tokens, and route guards
• STOP: Stop and verify Phase 1 commit on GitHub before starting Phase 2.

Phase 2: Data Model & RLS Security

• Goal: Create all 6 Supabase tables, constraints, indexes, triggers, seed data, and verify every RLS policy with pgTAP allow/deny tests.
• Covers: Section 8 (8.1–8.7), Section 9 (SEC-1 through SEC-5).
• Starts when: Phase 1 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-SEC-1a/b	pgTAP	supabase/tests/rls_users.test.sql	Given family1 and family2 When family1 queries users Then family1 row is returned (1a) and family2 row is hidden (1b).
T-SEC-2a/b	pgTAP	supabase/tests/rls_graves.test.sql	Given anon & family1 users When reading grave_records Then allowed (2a); When family1 inserts into grave_records Then rejected with 42501 (2b).
T-SEC-3a/b	pgTAP	supabase/tests/rls_vaults.test.sql	Given family1 owns 1 public and 1 family_only vault When family2 selects vaults Then public is visible (3a) and family_only returns 0 rows (3b).
T-SEC-4a/b	pgTAP	supabase/tests/rls_vaults.test.sql	Given family1 owns a vault When family1 updates epitaph Then succeeds (4a); When family2 updates it Then 0 rows updated (4b).
T-SEC-5a/b	pgTAP	supabase/tests/rls_history.test.sql	Given family1 logs a visit When family1 selects history Then returned (5a); When family2 selects family1 history Then 0 rows (5b).

• Step 2: Backend: Write supabase/migrations/202612020001_init_schema.sql, supabase/migrations/202612020002_rls_policies.sql, and supabase/seed.sql. Generate src/types/database.types.ts.
• Step 3: Frontend: None (database & types phase).
• Step 4: Refactor & Full Check: Run supabase db reset, supabase test db, and npm run check.
• Step 5: Manual Checks: Inspect Supabase Table Editor and Authentication policies to confirm RLS badges are active on all 6 tables.
• Definition of Done: All 10 pgTAP allow/deny tests pass; seed data populates 25 Thokoza graves.
• Commit Message: feat(db): add schema migrations, rls policies, seed data, and pgtap tests
• STOP: Stop and verify Phase 2 commit on GitHub before starting Phase 3.

Phase 3: Authentication & Profiles (F1)

• Goal: Implement email/password sign-up, sign-in, password reset, guest mode, and profile loading on S2, S3, and S10.
• Covers: F1 (US-01, US-02), OP-1, Screens S1, S2, S3, S10.
• Starts when: Phase 2 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-01	Component	__tests__/components/auth.test.tsx	Given valid credentials on S2 When submitting Sign In Then signInWithPassword is called and user navigates to S4.
T-US-02	Component	__tests__/components/auth.test.tsx	Given S1 Welcome When tapping "Continue as Guest" Then user enters S4 without a session.
T-EDGE-01	Component	__tests__/components/auth.test.tsx	Given invalid password on S2 When submitting Then exact error "Invalid email or password." is displayed.

• Step 2: Backend: Create src/hooks/useAuth.tsx context provider listening to supabase.auth.onAuthStateChange and fetching public.users profile.
• Step 3: Frontend: Build S2 (sign-in.tsx), S3 (forgot-password.tsx), and sign-out action on S10 (profile.tsx).
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Sign up a new user, sign out, trigger password reset, and sign in as family1@thokoza.test.
• Definition of Done: T-US-01, T-US-02, and T-EDGE-01 pass; npm run check passes.
• Commit Message: feat(auth): implement sign in, sign up, password reset, and guest mode
• STOP: Stop and verify Phase 3 commit on GitHub before starting Phase 4.

Phase 4: Grave Record Search & Detail (F2)

• Goal: Enable searching deceased records by name or grave number and viewing full grave metadata on S4 and S5.
• Covers: F2 (US-03, US-04), OP-2, Screens S4, S5.
• Starts when: Phase 3 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-03	Component	__tests__/components/search.test.tsx	Given S4 Search When typing "Mokoena" Then matching GraveCard items render with section and grave number.
T-US-04	Component	__tests__/components/graveDetail.test.tsx	Given a selected grave on S5 When screen loads Then full name, dates, GPS accuracy (≤2m), and "Navigate to Grave" button render.
T-EDGE-02	Component	__tests__/components/search.test.tsx	Given a search query with zero matches When results return empty Then Empty state renders "No grave records found" with clear filter button.

• Step 2: Backend: Implement searchGraves and getGraveById in src/services/graves.ts.
• Step 3: Frontend: Build src/components/GraveCard.tsx, S4 (app/(tabs)/index.tsx), and S5 (app/grave/[id].tsx).
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Search by surname and by grave number (e.g., THK-A-012), open S5, and verify all states.
• Definition of Done: T-US-03, T-US-04, and T-EDGE-02 pass; npm run check passes.
• Commit Message: feat(search): implement grave search and grave detail screens
• STOP: Stop and verify Phase 4 commit on GitHub before starting Phase 5.

Phase 5: Offline Cemetery Packs (F3)

• Goal: Allow users to download cemetery map & grave bundles (≤ 5MB) for 100% offline search and detail viewing.
• Covers: F3 (US-05, US-06), OP-3, Screens S6, M3, offline fallback in S4/S5.
• Starts when: Phase 4 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-05	Unit	__tests__/unit/offlineStore.test.ts	Given a valid pack < 5MB When downloadCemeteryPack runs Then bundle is saved locally and listed as downloaded.
T-US-06	Unit	__tests__/unit/offlineStore.test.ts	Given device is offline and pack is downloaded When searchGraves runs Then results are served from local pack storage.
T-EDGE-03	Unit	__tests__/unit/offlineStore.test.ts	Given a pack with size_bytes > 5242880 When download is attempted Then throws "Pack exceeds 5MB limit or failed integrity check."

• Step 2: Backend: Implement src/lib/offlineStore.ts (download, SHA-256 verification, delete pack, local query) and update src/services/graves.ts to auto-fallback when offline.
• Step 3: Frontend: Build S6 (app/(tabs)/packs.tsx), M3 (PackDownloadModal.tsx), and wire OfflineBanner in ScreenContainer.
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Download Thokoza Cemetery pack on S6, enable Airplane Mode, and search/open graves on S4 and S5.
• Definition of Done: T-US-05, T-US-06, and T-EDGE-03 pass; npm run check passes.
• Commit Message: feat(offline): add <5MB cemetery pack downloader and offline search fallback
• STOP: Stop and verify Phase 5 commit on GitHub before starting Phase 6.

Phase 6: GPS Turn-by-Turn Wayfinding (F4)

• Goal: Build live GPS pedestrian wayfinding from the user's current position to the target grave coordinates with ≤ 2m arrival detection.
• Covers: F4 (US-07, US-08), OP-4, Screen S7.
• Starts when: Phase 5 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-07	Unit	__tests__/unit/geo.test.ts	Given two coordinates 15.0m apart due North When calculateWayfindingVector runs Then distanceM is 15.0 ± 0.2, bearingDeg is 0, and arrived is false.
T-US-08	Unit	__tests__/unit/geo.test.ts	Given user coordinate is 1.8m from grave When calculateWayfindingVector runs Then arrived is true.
T-EDGE-04	Component	__tests__/components/navigate.test.tsx	Given location permission is denied on S7 When screen mounts Then displays permission error state and "Open Settings" CTA.

• Step 2: Backend: Implement src/lib/geo.ts (Haversine distance, forward azimuth bearing, ≤2m threshold) and src/hooks/useLocation.ts (expo-location high-accuracy watcher).
• Step 3: Frontend: Build src/components/CompassHud.tsx and S7 (app/navigate/[id].tsx).
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Open S7 with simulated GPS coordinates; verify arrow rotates toward target and triggers arrival banner at ≤ 2m.
• Definition of Done: T-US-07, T-US-08, and T-EDGE-04 pass; npm run check passes.
• Commit Message: feat(navigation): implement live gps grave wayfinding with 2m arrival detection
• STOP: Stop and verify Phase 6 commit on GitHub before starting Phase 7.

Phase 7: Digital Memorial Vaults (F5)

• Goal: Allow authenticated families to create/edit memorial vaults (public or family_only), post tributes, and delete owned vaults.
• Covers: F5 (US-09, US-10), OP-5, OP-6, Screens S8, S9, M1, M2.
• Starts when: Phase 6 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-09	Component	__tests__/components/vault.test.tsx	Given authenticated user on S9 When saving valid epitaph (≤500 chars) and visibility Then upsertMemorialVault succeeds and updates UI.
T-US-10	Component	__tests__/components/vault.test.tsx	Given AddTributeModal (M2) When submitting "Forever in our hearts" Then tribute appears in S9 tribute list.
T-EDGE-05	Unit	__tests__/unit/vaultValidator.test.ts	Given an epitaph of 501 characters When validated Then rejects with "Epitaph must be 500 characters or fewer."

• Step 2: Backend: Implement src/services/vaults.ts (getAccessibleVaults, getVaultById, upsertMemorialVault, addVaultTribute, deleteVault).
• Step 3: Frontend: Build S8 (app/(tabs)/vaults.tsx), S9 (app/vault/[id].tsx), M1 (ConfirmModal.tsx), and M2 (AddTributeModal.tsx).
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Create a vault as family1, toggle family_only, verify family2 cannot view it, then toggle public and post a tribute as family2.
• Definition of Done: T-US-09, T-US-10, and T-EDGE-05 pass; npm run check passes.
• Commit Message: feat(vaults): implement digital memorial vaults, privacy controls, and tributes
• STOP: Stop and verify Phase 7 commit on GitHub before starting Phase 8.

Phase 8: Visit History & Statistics (F6, F7)

• Goal: Automatically log grave visits upon ≤ 2m arrival (with offline queue sync) and display visit history and summary stats on S10.
• Covers: F6 (US-11), F7 (US-12), OP-7, Screen S10.
• Starts when: Phase 7 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-US-11	Unit	__tests__/unit/history.test.ts	Given authenticated user arrives within 2m on S7 When logNavigationVisit runs Then visit is saved (or queued if offline).
T-US-12	Component	__tests__/components/profileStats.test.tsx	Given user has 3 logged visits When S10 loads Then displays "3 Visits", distinct graves count, and chronological history list.

• Step 2: Backend: Implement src/services/history.ts (logNavigationVisit, flushOfflineVisitQueue, getUserVisitHistoryAndStats).
• Step 3: Frontend: Wire arrival callback in S7 (app/navigate/[id].tsx) and build History & Stats cards in S10 (app/(tabs)/profile.tsx).
• Step 4: Refactor & Full Check: Run npm run check.
• Step 5: Manual Checks: Complete a simulated navigation on S7 while logged in, then open S10 to confirm visit count and timestamp increment.
• Definition of Done: T-US-11 and T-US-12 pass; npm run check passes.
• Commit Message: feat(history): add visit logging, offline sync queue, and profile statistics
• STOP: Stop and verify Phase 8 commit on GitHub before starting Phase 9.

Phase 9: Hardening, E2E & Release

• Goal: Verify end-to-end flows with Maestro, audit secrets/gitignore, finalize README.md, and verify web + mobile builds.
• Covers: Release readiness, Section 15, Section 16.
• Starts when: Phase 8 is committed.
• Step 1: Failing-Tests Table
Test ID	Level	File	Given / When / Then
T-E2E-01	E2E	.maestro/core_journey.yaml	Given app launches When user signs in, searches grave, downloads pack, and opens wayfinding Then all screens render without crash.

• Step 2: Backend: Verify production Supabase migrations and RLS policies are applied cleanly.
• Step 3: Frontend: Polish empty/error copy, verify 48dp touch targets, and update README.md with setup, architecture, test commands, and screenshots.
• Step 4: Refactor & Full Check: Run npm run check, supabase test db, maestro test .maestro/, and npx expo export --platform web.
• Step 5: Manual Checks: Inspect GitHub main branch in browser to confirm .env is absent, .env.example is present, and all code/docs are pushed.
• Definition of Done: All tests pass across Jest, RNTL, pgTAP, and Maestro; Release Checklist (Section 16) is 100% checked.
• Commit Message: chore(release): finalize e2e tests, readme documentation, and release hardening
• STOP: Final release complete.

14. Traceability Matrix


Feature	User Story	Business Rule	Screen(s)	Backend Op	Test ID(s)	Phase
F1 Auth & Profiles	US-01, US-02	BR-04 (Auth gates)	S1, S2, S3, S10	OP-1	T-US-01, T-US-02, T-EDGE-01, T-SEC-1a/b	Phase 3
F2 Grave Search	US-03, US-04	BR-01 (2m accuracy)	S4, S5	OP-2	T-US-03, T-US-04, T-EDGE-02, T-SEC-2a/b	Phase 4
F3 Offline Packs	US-05, US-06	BR-02 (≤ 5MB pack)	S6, M3, S4, S5	OP-3	T-US-05, T-US-06, T-EDGE-03	Phase 5
F4 GPS Wayfinding	US-07, US-08	BR-01 (≤ 2m arrival)	S7	OP-4	T-US-07, T-US-08, T-EDGE-04	Phase 6
F5 Memorial Vaults	US-09, US-10	BR-03 (≤ 500 chars)	S8, S9, M1, M2	OP-5, OP-6	T-US-09, T-US-10, T-EDGE-05, T-SEC-3a/b, T-SEC-4a/b	Phase 7
F6 Visit History	US-11	BR-05 (Offline queue)	S7, S10	OP-7	T-US-11, T-SEC-5a/b	Phase 8
F7 Visit Statistics	US-12	BR-05	S10	OP-7	T-US-12	Phase 8


15. Acceptance Checklist

• T-FND-01: Logged-out users accessing S8 or S10 are redirected to S2.
• T-FND-02: Zero secret keys exist anywhere inside app/ or src/.
• T-SEC-1a / T-SEC-1b: Users can read/update only their own users profile row.
• T-SEC-2a / T-SEC-2b: Public/anon users can read grave_records but cannot insert/update/delete.
• T-SEC-3a / T-SEC-3b: public vaults are readable by all; family_only vaults are readable only by owner_id.
• T-SEC-4a / T-SEC-4b: Only owner_id can update or delete their memorial_vaults record.
• T-SEC-5a / T-SEC-5b: Users can read and insert only their own navigation_history rows.
• T-US-01: Authenticated sign-in succeeds with valid credentials and routes to S4.
• T-US-02: Guest mode allows searching and navigating without an account.
• T-EDGE-01: Invalid login displays "Invalid email or password."
• T-US-03: Searching by surname or grave number returns matching graves on S4.
• T-US-04: Grave Detail (S5) displays plot metadata and GPS accuracy ≤ 2m.
• T-EDGE-02: Empty search query results show clean Empty state on S4.
• T-US-05: Offline cemetery pack < 5MB downloads and passes SHA-256 verification.
• T-US-06: Search and Grave Detail work seamlessly in Airplane Mode using downloaded pack.
• T-EDGE-03: Packs > 5MB are rejected with exact size/integrity error message.
• T-US-07: Wayfinding HUD (S7) displays accurate live distance and directional bearing.
• T-US-08: Arriving within ≤ 2.0m of target coordinates triggers arrival confirmation.
• T-EDGE-04: Denied GPS permissions display actionable recovery UI on S7.
• T-US-09: Authenticated owner can create/edit a memorial vault and toggle visibility.
• T-US-10: Authenticated user can post a tribute on a public memorial vault.
• T-EDGE-05: Epitaphs exceeding 500 characters are blocked with validation error.
• T-US-11: Arriving at a grave logs a visit in navigation_history (with offline queue support).
• T-US-12: Profile screen (S10) displays accurate total visits, unique graves visited, and history list.

16. Release Checklist

• IMPLEMENTATION_PLAN.md, docs/PRD.md, docs/designs/, and README.md are pushed to main.
• .env is removed from Git history/index (git ls-files .env returns empty) and .env.example is committed.
• npm run check passes with 0 TypeScript, ESLint, or Jest/RNTL errors.
• supabase test db passes all pgTAP RLS allow/deny tests.
• npx expo export --platform web builds cleanly (react-native-web installed).
• maestro test .maestro/ passes core end-to-end journey.
• Status in Section 0 updated to Ready to Build / Released.

17. Progress Log


Date	Phase	Summary	Commits / Notes
2026-12-02	Plan v1.1	Rebuilt full implementation plan from evaluator feedback with complete schemas, RLS tests, and TDD phases.	Status: Draft (awaiting verbatim Section 2 paste)


18. Clarifications & Architectural Decisions

• GPS Arrival Threshold (BR-01): Set to ≤ 2.0 meters based on municipal grave plot spacing in Thokoza Cemetery.
• Offline Pack Size Cap (BR-02): Enforced at ≤ 5MB (5,242,880 bytes) via both database CHECK constraint and client pre-download check to support low-end Android devices and limited mobile data.
• Guest vs. Authenticated Boundaries (BR-04): Searching graves (S4), viewing grave details (S5), downloading offline packs (S6), and GPS wayfinding (S7) are open to Guests so grieving visitors are never blocked at the cemetery gate; creating/managing Memorial Vaults (S8, S9) and tracking personal visit history (S10) require authentication.
• Open Question to Verify Against docs/PRD.md: Confirm exact screen titles and US-# / BR-# numbering in docs/PRD.md match Section 3.2 and Section 7.3 before running Phase 1.

19. Change Log


Version	Date	Author	Changes
v1.0	2026-11-03	Joy Molomo	Initial 1-page summary draft.
v1.1	2026-12-02	Joy Molomo	Expanded all sections (0–19) to full coding-agent specification with exact database schemas, RLS allow/deny tests, screen state tables, and 9 TDD phases.
