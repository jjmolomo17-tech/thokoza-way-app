# AVBOB Thokoza Way

An offline-capable cross-platform mobile and web application built with **React Native (Expo)**, **TypeScript**, and **Supabase** to help mourners locate graves within **2-metre GPS accuracy**, download lightweight offline **Cemetery Packs (< 5 MB)**, and preserve family memories in **Digital Memorial Vaults**.

## Core Features
* **Deceased & Grave Record Search (`S4`, `S5`):** Search grave registries by surname, first name, or plot number with offline fallback.
* **Offline Cemetery Packs (`S6`):** Download compressed cemetery maps and grave records (`≤ 5 MB`) with SHA-256 integrity checks for zero-signal cemetery visits.
* **GPS Pedestrian Wayfinding (`S7`):** Real-time distance and compass bearing HUD with `≤ 2.0m` arrival detection.
* **Digital Memorial Vaults (`S8`, `S9`):** Create public or `family_only` memorial pages with epitaphs and family tributes enforced by Supabase Row Level Security (RLS).
* **Visit History & Statistics (`S10`):** Automatic visit logging with an offline sync queue.

## Tech Stack
* **Frontend:** Expo SDK, React Native, React Native Web, TypeScript, NativeWind
* **Backend & Auth:** Supabase (PostgreSQL, GoTrue Auth, Row Level Security, Storage)
* **Testing:** Jest, React Native Testing Library (RNTL), pgTAP, Maestro

## Prerequisites
* Node.js `>= 20.x` and `npm >= 10.x`
* Expo Go (Android/iOS) or a modern web browser

## Getting Started

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com
   cd thokoza-way-app
   npm install
   npx expo install react-native-web react-dom
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Fill in your `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `.env`.

3. **Run the application:**
   ```bash
   # Start Expo dev server (press 'w' for Web or scan QR with Expo Go)
   npx expo start

   # Or launch Web directly
   npx expo start --web
   ```

## Running Tests
```bash
# Run unit & component tests
npm test

# Run TypeScript typecheck
npx tsc --noEmit
```

## Project Documentation
* `IMPLEMENTATION_PLAN.md` — Phased TDD build specification, database schema, RLS rules, and traceability matrix.
* `docs/PRD.md` — Full Product Requirements Document (v1.0).
* `docs/designs/` — Stitch UI screen exports (`S1–S10`).
