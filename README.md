## # AVBOB Thokoza Way

## Overview

AVBOB Thokoza Way is a mobile application designed to help mourners locate graves quickly and accurately within cemeteries.

The application provides:

- Grave search functionality
- Grave details viewing
- Navigation support
- Memorial vault management
- Registration workflows
- Offline-ready architecture

---

## Tech Stack

Frontend

- React Native
- Expo
- TypeScript

Backend

- Supabase
- PostgreSQL

Libraries

- React Navigation
- Expo Location
- Async Storage

---

## Folder Structure

```text
app
│
├── components
│   ├── AppButton.tsx
│   ├── GraveCard.tsx
│   └── SearchBar.tsx
│
├── lib
│   ├── constants.ts
│   └── supabase.ts
│
├── navigation
│   └── AppNavigator.tsx
│
└── screens
    ├── WelcomeScreen.tsx
    ├── LoginScreen.tsx
    ├── HomeScreen.tsx
    ├── SearchScreen.tsx
    ├── GraveDetailsScreen.tsx
    ├── NavigationScreen.tsx
    ├── DownloadsScreen.tsx
    ├── MemorialVaultScreen.tsx
    ├── RegistrationScreen.tsx
    └── SettingsScreen.tsx
```

---

## Installation

Install dependencies:

```bash
npm install
```

Install Expo:

```bash
npm install expo
```

Run the application:

```bash
npx expo start
```

---

## Environment Variables

Create a .env file:

```env
EXPO_PUBLIC_SUPABASE_URL=your-project-url

EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

---

## Features

### Search Graves

Users can search for graves by name.

### Grave Details

Users can view grave information and location details.

### Navigation

GPS-based navigation guidance.

### Memorial Vault

Digital memorial functionality for family remembrance.

### Registration

Allows cemetery staff to register graves.

### Downloads

Offline cemetery pack management.

### Settings

Account and application settings.

---

## Future Enhancements

- Offline route calculation
- Cemetery map downloads
- GPS accuracy improvements
- Memorial image uploads
- Analytics dashboard
- Enhanced security controls

---

## Author

Joy Molomo



AVBOB Thokoza Way Project