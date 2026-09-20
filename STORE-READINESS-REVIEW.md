# Store readiness review — AI Study Coach

Reviewer: Chong Wei (`KCW89`), 20 Sep 2026.
This PR is a **review only**. It does not change app behaviour. Use the checklist below to get a build that App Store Connect and Google Play can actually accept.

**What I reviewed:** the code on `master` as of the 21 Jun 2026 push (`Final-Project-`).

---

## Honest verdict

This is not ready to publish. A store reviewer who installs the current build will see:

1. An app named **explore-share** whose icon is a **1×1 grey pixel**.
2. Login that **always succeeds**, even with a fake email, because the LAN backend is unreachable and mock login is the fallback.
3. Chat / quiz / plan screens that print **`[MOCK]`** instead of real answers.
4. A leftover M1 Project 03 README that still talks about Feed / Search / Share / Profile.

Apple Guideline **2.1** (incomplete) and **2.3.1** (inaccurate metadata), plus Play’s “broken / misleading” rejection, will stop this on the first submission.

The real product in `App.js` is **AI Study Coach** (Chat + Quiz + Study Plan + login). Finish *that* product. Delete or quarantine the leftover Explore & Share files. Then do the store paperwork.

---

## P0 — will fail the build or get an instant reject

### 1. App identity is still the M1 template

`app.json` still says:

```json
"name": "explore-share",
"slug": "explore-share",
"ios.bundleIdentifier": "com.m1.exploreshare",
"android.package": "com.m1.exploreshare"
```

`App.js` and `LoginScreen.js` already brand the product as **AI Study Coach**.

**Fix**

- Pick one public name (suggestion: `AI Study Coach`).
- Change `expo.name` and `expo.slug` to match.
- Register a bundle ID / package name you own, e.g. `com.andersonchng.aistudycoach`.
  - `com.m1.exploreshare` is a class template ID. You do not own it. Two students cannot ship the same ID.
- Create the App Store Connect app and the Play Console app **after** you lock these IDs. Changing them later is painful.

### 2. Icons and splash are 1×1 placeholders

Checked on disk:

| File | Actual size | Store needs |
|---|---|---|
| `assets/icon.png` | 1×1 | 1024×1024 |
| `assets/adaptive-icon.png` | 1×1 | 1024×1024, safe zone in the centre 66% |
| `assets/splash.png` | 1×1 | at least 1284×2778 (or use `expo-splash-screen`) |
| `assets/favicon.png` | 1×1 | 48×48+ if you keep web |

EAS / Xcode will either fail or ship a blank icon. Reviewers reject blank icons.

**Fix:** design one 1024×1024 master, export icon + adaptive icon + splash. Do not stretch the 1×1 file.

### 3. There is no production backend, and the app points at your home LAN

Hardcoded in four places:

- `contexts/AuthContext.js` → `http://192.168.1.8:5000/api`
- `screens/ChatScreen.js`
- `screens/QuizScreen.js`
- `screens/PlanScreen.js`

Why this cannot ship:

- `192.168.1.8` only works on *your* Wi-Fi.
- iOS App Transport Security **blocks cleartext HTTP**.
- Android 9+ blocks cleartext HTTP unless you set `usesCleartextTraffic` (you should not).
- `backend/` is an **in-memory** store (`BaseModel.store = []`). Restart the server and every account disappears.
- `backend/` has no `Dockerfile`, no host, no HTTPS, no `.env.example`.

**Fix, in order**

1. One config module, used everywhere. No more pasted IPs.

```js
// config.js
export const API_URL = process.env.EXPO_PUBLIC_API_URL;
if (!API_URL) throw new Error('Missing EXPO_PUBLIC_API_URL');
```

2. Host the API on HTTPS (Render, Railway, Fly.io, or Cloud Run).
3. Replace the in-memory `BaseModel` with a real database (Postgres / Mongo / Supabase). Users who register on Monday must still exist on Tuesday.
4. Put `JWT_SECRET` and `GEMINI_API_KEY` in the **server** environment only. Never in the app binary. Never prefix them `EXPO_PUBLIC_`.
5. Add `backend/.env.example` with dummy values so a reviewer / teammate can start the server.

### 4. Mock login and mock AI will fail Guideline 2.1

Current behaviour:

- `AuthContext.login` / `register`: if the request fails, it still signs the user in with `mock_token_123`.
- `backend/middleware/auth.js`: that exact token is treated as a valid admin-ish user.
- Chat / quiz / plan: on any error they show `[MOCK] ... Start the Node.js backend`.

A reviewer who types `test@test.com` / `password` will get in, then see mock answers. That is a reject.

**Fix**

- Delete the mock fallback on the client. Login failure must show an error.
- Delete the `mock_token_123` bypass on the server.
- If Gemini is down, show “AI is temporarily unavailable”, not a fake lesson.
- Add email format + password length checks on both client and `backend/routes/auth.js` (the app currently accepts empty-looking values as long as the fields are non-empty strings).

### 5. No EAS / store build config

Missing from the repo:

- `eas.json`
- `expo.extra.eas.projectId`
- `ios.buildNumber` / `android.versionCode`
- production `android.adaptiveIcon` that is a real image
- `privacyPolicy` / `privacyManifests`
- any iOS usage-description strings

Expo Go is not a store build. You need:

```bash
npm i -g eas-cli
eas login
eas build:configure
eas build --platform ios --profile production
eas build --platform android --profile production
```

Suggested `eas.json` once you run `eas build:configure`:

```json
{
  "cli": { "version": ">= 16.0.0" },
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": { "distribution": "internal" },
    "production": { "autoIncrement": true }
  },
  "submit": {
    "production": {}
  }
}
```

You also need a paid **Apple Developer** account (RM 399/year) and a **Google Play Console** account (one-time USD 25), plus the legal name / address of the person or company that will be the seller.

---

## P0 — privacy / account rules (Apple 5.1.1, Play Data safety)

You collect **email, username, password, chat text, quiz topics, exam dates**. You send prompts to **Google Gemini**. That triggers all of the following.

| Requirement | Status now | What to do |
|---|---|---|
| Hosted privacy policy URL | Missing | Publish a page (GitHub Pages is enough). Put the URL in App Store Connect, Play Console, **and** a Profile screen link. |
| In-app account deletion | Missing | Apple 5.1.1(v) and Play: a **Delete my account** button that actually wipes auth + chats + quizzes + plans. A mailto link is not enough. |
| App Privacy / Data safety form | Missing | Declare email, name, user content, and that data is sent to Google for AI. |
| AI consent before first send | Missing | Apple 5.1.2(i) (2025+): a screen that names **Google Gemini**, says student questions leave the device, with Accept / No thanks. |
| Terms of use | Missing | Especially because the app generates study answers that can be wrong. |
| Support / contact URL | Missing | Both stores want a way to reach you. |
| Age rating | Not decided | This is an AI tutor. Rate **12+** (not 4+). Do not put it in the Kids category. Add a short “I am 13 or older” gate on signup, or a parent-email confirm. |
| Privacy Nutrition Labels match the code | n/a | If you say “no data collected” while you have login + Gemini, that is a 5.1 reject. |

Minimum Profile actions to add: **Privacy policy**, **Terms**, **Delete account**, **Log out** (logout already exists).

---

## P1 — product bugs that reviewers will hit

### Leftover M1 class files (confusing + Guideline 2.3 / 4.2)

These are **not used** by `App.js` but they are still in the repo:

- `README.md` (still “Project 03: Explore & Share”, including “65-70% Educational Template”)
- `screens/FeedScreen.js`, `SearchScreen.js`, `ShareScreen.js`, `GalleryScreen.js`, `ProfileScreen.js`
- `services/CommunityAPI.js`, `PhotoStorage.js`, `ImageOptimizer.js`
- `components/EventCard.js`, `SearchBar.js`, `ActionButton.js`, `ChannelSidebar.js`, `ServerSidebar.js`

**Fix:** rewrite `README.md` for AI Study Coach. Move the leftover files to `_archive/` or delete them so a reviewer / collaborator is not looking at the wrong app.

### Auth token is not sent consistently

`AuthContext` sets `axios.defaults.headers.common['x-auth-token']`, but Chat / Quiz / Plan each build their own URL. If a future screen uses `fetch`, the token is dropped. The chat route requires `auth` middleware, so a missing header looks like “AI is broken”.

**Fix:** one `api.js` helper:

```js
import axios from 'axios';
import { API_URL } from './config';

export const api = axios.create({ baseURL: API_URL });
export function setAuthToken(token) {
  if (token) api.defaults.headers.common['x-auth-token'] = token;
  else delete api.defaults.headers.common['x-auth-token'];
}
```

Use `api.post('/chat/ask', …)` everywhere.

### Backend security holes (do this before the API is public)

- `cors()` with no origin allow-list.
- No rate limit on `/api/chat/ask`, `/api/quiz/generate`, `/api/plan/generate` — anyone with a token can spend your Gemini quota.
- `jwt.sign(..., process.env.JWT_SECRET)` crashes or signs with `undefined` if `.env` is missing. Fail fast at boot.
- JWT lifetime is **5 days** with no refresh flow.
- `Chat.findById` does not check `chat.userId === req.user.id` — users can read someone else’s history if they guess an id.
- `openai` is in `backend/package.json` but unused. Remove it.
- Register / login have no request-body validation (email regex, password min length, max body size).

### Missing mobile UX that stores expect to work

- No loading state on the login button (`LoginScreen` does not disable the button while `login()` runs).
- No “forgot password”.
- Quiz / Plan screens have no `ScrollView` around long Gemini output — tall quizzes will clip on small phones.
- `PlanScreen` exam date is a free-text field (`e.g., Oct 15`). Use a date picker.
- Dark mode exists, but `app.json` has `"userInterfaceStyle": "light"` so iOS may ignore the in-app toggle.
- No crash reporting (`sentry-expo` or similar). A silent crash on launch is an automatic reject if the reviewer hits it.
- No accessibility labels on icon-only header buttons (theme + logout).

### Gemini / content risk

You send free-form student text to Gemini as a “study coach”. Add:

- A system prompt that refuses harmful / exam-cheating / non-study requests.
- A visible disclaimer: “AI can be wrong. Check your textbook.”
- Logging + a report button (Apple has been asking this of generative-AI apps).

---

## P2 — store listing work (do this in week two)

You will need all of these even after the binary is clean:

**Apple**

- 1024 icon, 6.7" and 6.5" iPhone screenshots, iPad screenshots if `supportsTablet` stays `true` (it is `true` today — either add iPad screenshots or set it to `false`).
- Privacy policy URL, support URL, marketing URL (optional).
- Age rating questionnaire.
- Export compliance / encryption answers (HTTPS-only = usually the standard exemption).
- Reviewer demo account + a note: “Backend is at https://…. Gemini key is configured.”
- `PrivacyInfo.xcprivacy` (Expo SDK 54 can generate this if you use CNG / EAS). Do not hand-edit a bare RN project without prebuild.

**Google Play**

- Feature graphic 1024×500, at least 2 phone screenshots, 7" / 10" tablet if you claim tablets.
- Data safety form (email, name, user-generated content, cloud, AI).
- Target API: Expo 54 / RN 0.81 is recent enough **if you build with EAS production**. Do not upload an ancient debug APK.
- 16 KB page-size / 64-bit: EAS production handles this; a homemade debug APK may not.
- Content rating questionnaire (IARC). Because of AI + accounts, this will not come back as “Everyone” in the Kids sense.
- Play also requires a deletion path and a way to delete within 30 days? Play’s current rule is in-app deletion + completed within a stated window. Match Apple: delete immediately, or show a short confirmation + 24h grace.

---

## Suggested three-week order

**Week 1 — make the app true**

1. Rewrite `README.md` and `app.json` names / IDs.
2. Replace 1×1 assets.
3. One `config.js` + hosted HTTPS API + real database.
4. Remove mock login, mock token, mock AI.
5. Delete leftover Explore & Share files.

**Week 2 — make it legal**

6. Hosted privacy policy + terms (name Gemini, name your host, say you do not sell data, say how to delete).
7. In-app Delete account + Privacy / Terms links.
8. AI consent screen before the first Chat / Quiz / Plan request.
9. Age gate (13+) and 12+ store rating.

**Week 3 — make it shippable**

10. `eas build:configure` and a preview build on your own phone.
11. Screenshots, store listing copy that matches the real screens.
12. Demo account for reviewers.
13. Submit.

---

## Reviewer notes you should prepare

When you submit, put this in the App Review notes (fill in the real values):

```
Demo account: reviewer@example.com / (strong password)
API: https://<your-host>/api
AI: Google Gemini (study coach). Consent screen is shown on first use.
Account deletion: Profile → Delete account
Privacy policy: https://<your-page>
```

If the reviewer cannot reach the API, they reject. Do not leave `192.168.1.8` in a production binary.

---

## What is already in good shape

Keep these — they are the start of a real app:

- `App.js` navigation (Chat / Quiz / Plan) is simple and understandable.
- `ThemeContext` + dark mode.
- Backend route split (`auth`, `chat`, `quiz`, `plan`) is the right shape.
- Passwords are hashed with bcrypt *when* the real register path runs.
- Expo SDK 54 / React Native 0.81 is new enough for 2026 store targets.

The gap is not “learn more React Native”. The gap is **production identity, production backend, no mocks, privacy, and store assets**.
