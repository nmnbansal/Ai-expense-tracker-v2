# TrackWise AI

TrackWise AI is a full-stack expense tracker that converts natural language expense input into structured data using AI and stores it in SQLite.

## Features
- Demo auth (login/signup)
- Persisted session with AsyncStorage
- In-app splash route during auth hydration
- Add expense from plain English
- AI parse + category mapping
- Expense list with pull-to-refresh
- Delete with confirmation
- Gradient + icon toasts
- Add Expense bottom sheet (40% height, outside tap close)
- Safe-area aware UI on all screens

## Tech Stack
- Mobile: React Native, Expo, TypeScript
- Backend: Node.js, Express, TypeScript
- Database: SQLite (`better-sqlite3`)
- AI API: Groq/OpenAI-compatible chat completions

## Project Structure

```text
.
├── AGENT.md
├── backend
│   ├── .env.example
│   ├── package.json
│   └── src
│       ├── config/env.ts
│       ├── database/db.ts
│       ├── routes/expenseRoutes.ts
│       ├── services/
│       │   ├── aiParserService.ts
│       │   └── expenseService.ts
│       ├── types/expense.ts
│       └── index.ts
└── mobile
    ├── .env.example
    ├── App.tsx
    ├── app.json
    ├── assets/
    │   └── Ai-expense-tracker.png
    ├── package.json
    └── src
        ├── components
        ├── context
        ├── navigation
        ├── screens
        │   ├── SplashScreen
        │   ├── LoginScreen
        │   ├── SignupScreen
        │   ├── HomeScreen
        │   └── ProfileScreen
        ├── services
        ├── types
        └── utilities
            ├── constants
            ├── storage.ts
            ├── strings.ts
            ├── theme.ts
            └── validation.ts
```

## Mobile Architecture Rules
- 4-file MVVM pattern for every screen/component:
  - `index.ts`
  - `Container.tsx`
  - `View.tsx`
  - `Styles.ts`
- No inline styles
- Reusable primitives:
  - `CustomText`
  - `TextField`
  - `Button`
- Use `react-hook-form` + centralized validation
- Use `lucide-react-native` icons
- Use shared constants/scaling helpers

## Navigation Flow
Root stack:
1. `Splash` while auth is hydrating from local storage
2. `Auth` if no user session
3. `Main` tabs if session exists

Main tabs:
- Home
- Profile

## Environment Setup

### Backend
```bash
cd backend
cp .env.example .env
```

Set `backend/.env`:

```env
PORT=3000
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.groq.com/openai/v1
AI_MODEL=llama-3.3-70b-versatile
```

### Mobile
```bash
cd mobile
cp .env.example .env
```

Set `mobile/.env`:

```env
EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:3000
```

Base URL guidance:
- Android emulator: `http://10.0.2.2:3000`
- iOS simulator: `http://localhost:3000`
- Physical device: `http://<your-lan-ip>:3000`

## Run

### 1) Backend
```bash
cd backend
npm install
npm run dev
```

Health check:
```bash
curl http://localhost:3000/health
```

### 2) Mobile
```bash
cd mobile
npm install
npx expo start -c
```

### 3) Android native build (recommended for icon/name updates)
```bash
cd mobile
adb uninstall com.anonymous.aiexpensetracker || true
npx expo run:android
```

## API Endpoints

### POST `/api/expenses`
Request:
```json
{ "input": "Spent 850 on lunch at Taj Hotel" }
```

Success (201):
```json
{
  "success": true,
  "expense": {
    "id": 1,
    "amount": 850,
    "currency": "INR",
    "category": "Food & Dining",
    "description": "Lunch at Taj Hotel",
    "merchant": "Taj Hotel",
    "original_input": "Spent 850 on lunch at Taj Hotel",
    "created_at": "2025-01-20T10:30:00Z"
  }
}
```

Error (400):
```json
{
  "success": false,
  "error": "Could not parse expense. Please include an amount."
}
```

### GET `/api/expenses`
Returns all expenses (newest first).

### DELETE `/api/expenses/:id`
Deletes an expense by id.

## App Config Notes
- App name: `TrackWise AI`
- Icon source: `mobile/assets/Ai-expense-tracker.png`
- Expo config in `mobile/app.json`
- Splash is an in-app screen (`src/screens/SplashScreen`) rather than Expo native splash config.

## Troubleshooting

### App stuck on loader after startup
- Ensure dependencies installed in `mobile`
- Ensure app reaches `Splash` route and then Auth/Main
- Clear Metro cache: `npx expo start -c`

### `Network request failed`
- Confirm backend is running
- Confirm `EXPO_PUBLIC_API_BASE_URL` is correct for your device

### `AI_API_KEY is not configured`
- Add key to `backend/.env`
- Restart backend
- Check `/health` response for `aiKeyLoaded: true`

## License
MIT
