# TrackWise AI - Agent Development Guide

This file is the implementation contract for building and updating this project.

## Product Goal
Build a full-stack AI expense tracker where users enter natural language expense text and the app parses, categorizes, stores, and displays expenses.

## Current Stack
- Mobile: React Native + Expo + TypeScript
- Backend: Node.js + Express + TypeScript
- Database: SQLite (`better-sqlite3`)
- AI: Groq/OpenAI-compatible Chat Completions API

## App Identity
- App Name: `TrackWise AI`
- Expo Slug: `trackwise-ai`
- Android Label: `TrackWise AI`
- Icon asset: `mobile/assets/Ai-expense-tracker.png`

## End-to-End Flow
1. User logs in/signs up (demo auth).
2. Auth state is persisted in AsyncStorage.
3. On app launch, auth is hydrated from storage.
4. Root navigation shows in-app `SplashScreen` while hydrating.
5. App routes to Auth stack or Main tabs.
6. User submits natural language expense from mobile.
7. Backend parses with AI, validates, stores in SQLite.
8. Mobile refreshes list and shows toast feedback.
9. User can delete expense with confirmation.

## Backend Contract

### Env Variables
- `PORT` (default `3000`)
- `AI_API_KEY` (required)
- `AI_BASE_URL` (default `https://api.groq.com/openai/v1`)
- `AI_MODEL` (default `llama-3.3-70b-versatile`)

### Endpoints
- `GET /health`
- `POST /api/expenses`
- `GET /api/expenses`
- `DELETE /api/expenses/:id`

### Backend Rules
- Strict request validation.
- Consistent response shape (`success`, `error`/payload).
- Allowed categories must remain exact:
  - Food & Dining
  - Transport
  - Shopping
  - Entertainment
  - Bills & Utilities
  - Health
  - Travel
  - Other
- Keep parser, database, and routes separated.

## Mobile Architecture

### Required Folder Structure
```text
mobile/src/
├── components/
│   ├── expense/
│   ├── feedback/
│   └── ui/
├── context/
│   ├── AuthContext.tsx
│   ├── ExpenseContext.tsx
│   └── ToastContext.tsx
├── navigation/
├── screens/
│   ├── SplashScreen/
│   ├── LoginScreen/
│   ├── SignupScreen/
│   ├── HomeScreen/
│   └── ProfileScreen/
├── services/
├── types/
└── utilities/
    ├── constants/
    ├── storage.ts
    ├── strings.ts
    ├── theme.ts
    └── validation.ts
```

### 4-File Pattern (Mandatory)
Every screen/component must follow:
- `index.ts`
- `Container.tsx` (logic only)
- `View.tsx` (UI only)
- `Styles.ts` (StyleSheet only)

### UI/Code Rules
- No inline styles.
- Use `CustomText` instead of raw `Text`.
- Use `TextField` for form inputs.
- Use `react-hook-form` + `Controller`.
- Keep validation in `utilities/validation.ts`.
- Use `FlatList` for list rendering.
- Use `React.memo`, `useMemo`, `useCallback` where useful.

### Styling Rules
- Use scaling helpers only (`horizontalScale`, `verticalScale`, `scale`).
- Use shared constants (`spacing`, `fontSizes`, `radius`, `iconSize`, `Colors`).
- Use DM Sans font setup from `utilities/theme.ts` and `App.tsx`.

### Safe Area Rules
- All screens must respect top and bottom safe areas.
- Use `SafeAreaView` from `react-native-safe-area-context` with `edges={["top", "bottom"]}`.

### Icon Rules
- Use `lucide-react-native` for app icons.
- Do not mix with `@expo/vector-icons`.

### Toast Rules
- `CustomToast` supports:
  - gradient backgrounds by type
  - leading status icon
  - animated show/hide

### Bottom Sheet Rules
- Add Expense bottom sheet:
  - opens to ~40% of screen
  - closes on outside tap
  - closes on successful submit

## Navigation Rules
- Root stack uses 3 routes:
  - `Splash` (while auth is hydrating)
  - `Auth` (login/signup stack)
  - `Main` (bottom tabs)
- Main tabs:
  - `Home`
  - `Profile`
- Keep shared navigation helpers in `NavigationService.ts`.

## Local Storage Rules
- Use `mobile/src/utilities/storage.ts` for AsyncStorage access.
- Auth persistence key: `@trackwise_ai/auth_user`.
- Persist user on sign-in/sign-up; clear on sign-out.

## App Config Rules
- `app.json` contains app name/slug/icon and adaptive icon.
- Splash is implemented as an in-app `SplashScreen` route (not via Expo splash image block).
- Android identity must stay in sync:
  - `android/app/src/main/res/values/strings.xml`
  - `android/settings.gradle`
  - `android/app/src/main/AndroidManifest.xml`

## Manual Test Checklist
1. App starts and shows in-app splash screen first.
2. Splash transitions to Auth or Main based on persisted session.
3. Login and signup validations work.
4. Add expense from natural language works.
5. Invalid parse shows error toast.
6. Pull-to-refresh works.
7. Delete flow confirms and removes item.
8. Toast icon + gradient matches success/error/info states.
9. Safe areas look correct on all screens.
10. App icon/name render correctly after Android rebuild.

## Run Commands

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Mobile
```bash
cd mobile
npm install
npx expo start -c
```

### Android Native Build
```bash
cd mobile
adb uninstall com.anonymous.aiexpensetracker || true
npx expo run:android
```
