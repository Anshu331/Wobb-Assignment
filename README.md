# Influencer Search — Wobb Frontend Assignment

A modern influencer discovery app built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**. Browse creators across Instagram, YouTube, and TikTok, view profile details, and save favourites to a persistent list.

---

## Quick Start

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

```bash
node -v
npm -v
```

### Setup

```bash
git clone <your-repo-url>
cd vibe-coder-assignment
npm install
```

### Run

```bash
# Development (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## App Overview

| Route | Page |
|-------|------|
| `/` | Discover — search and filter influencers |
| `/profile/:username` | Profile detail with stats |
| `/list` | My List — saved profiles |

**Features:** platform filter (Instagram / YouTube / TikTok), case-insensitive search, Add to List, persistent saved list, responsive layout, dark mode, accessibility (ARIA, keyboard nav).

**Tech stack:** React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · React Router 7 · Zustand · Lucide React

---

## Submission Notes

*Required documentation for the Wobb assignment submission.*

### What I Changed

#### Bug fixes
- Fixed engagement rate display — was multiplied by `10000` instead of `100`; now uses shared `formatEngagementRate()` helper
- Fixed engagements stat — was showing engagement rate instead of the engagements count
- Fixed case-sensitive username search — now case-insensitive like full name search
- Removed stale `clickCount` handler with closure bug on `SearchPage`
- Removed fixed `700px` card width — cards are now fully responsive
- Added `alt` text on images and `rel="noopener noreferrer"` on external links
- Added loading skeleton, proper error states, and fetch cleanup on unmount
- Added profile detail fallback — when no detail JSON exists, shows summary data from search results so all 30 profiles are viewable
- Removed unused `react-beautiful-dnd` (deprecated, incompatible with React 19)

#### UI/UX redesign
- New sticky header with **Discover** and **My List** navigation + badge count
- Platform filter tabs with gradient active states
- Card-based responsive profile grid with hover effects
- Redesigned profile detail page with stat cards and loading skeleton
- Dedicated `/list` page with empty state and clear-all action
- Toast notifications for add/remove list actions
- Dark mode support via `prefers-color-scheme` and CSS design tokens

#### State management
- Implemented **Zustand** instead of React Context
- `useListStore` — saved profiles with `persist` middleware (`localStorage`)
- `useToastStore` — global toast notifications

#### Add to List feature
- Fully implemented (was a disabled stub in the starter)
- Add from search cards and profile detail page
- Duplicate prevention by `user_id` + `platform`
- Toggle button: **Add to List** / **In List**
- View, remove individual profiles, or clear entire list on `/list`
- List persists across page refresh via `localStorage`

#### Code quality & structure
- Reorganised into `components/`, `pages/`, `store/`, `types/`, `utils/`
- Reusable components: `Button`, `AddToListButton`, `ToastContainer`
- Consolidated formatters in `utils/formatters.ts`
- Added `SavedProfile`, `ProfileLoadResult`, and other TypeScript types

#### Performance
- `React.memo` on `ProfileCard`, `ProfileList`, `SavedListItem`, `AddToListButton`
- `useMemo` / `useCallback` on search page for filtering and handlers
- Zustand selectors to avoid unnecessary re-renders
- Lazy image loading (`loading="lazy"`)
- Code-split profile JSON via Vite `import.meta.glob`

---

### Libraries Added

| Library | Version | Why |
|---------|---------|-----|
| [zustand](https://github.com/pmndrs/zustand) | ^5.0 | State management for saved list and toasts; `persist` middleware for `localStorage` |
| [lucide-react](https://lucide.dev) | ^1.23 | Lightweight, consistent icon set for navigation, buttons, and UI |

**Removed:** `react-beautiful-dnd` — was in the starter but unused, deprecated, and had a peer dependency conflict with React 19.

---

### Assumptions Made

1. **Profile identity** — A saved profile is uniquely identified by `user_id` + `platform`. The same username on different platforms is treated as two separate entries.

2. **Platform routing** — Platform context is passed via the query param `?platform=instagram` when navigating to profile details. Invalid or missing values default to `instagram`.

3. **Static data only** — No external API or backend. All influencer data comes from bundled JSON files in `src/assets/data/`. Profile images load from CDN URLs inside the JSON.

4. **Partial detail data** — Only 6 of 30 search profiles have extended detail JSON files. For the rest, the app falls back to summary fields from search data (followers, engagement rate, etc.).

5. **localStorage persistence** — Saved list is stored in the browser under the key `wobb-saved-profiles`. No server sync or cross-device support is expected.

6. **Toggle behaviour** — The Add to List button toggles membership (add/remove) for convenience. Duplicates are still blocked at the store level.

---

### Trade-offs

| Choice | Trade-off |
|--------|-----------|
| **Zustand + localStorage** over Context + API | Simpler setup, no backend needed; list does not sync across devices or browsers |
| **Toggle add/remove** on one button | Faster UX on cards; slightly less explicit than separate Add and Remove buttons |
| **Search data fallback** for missing profile JSON | All profiles are viewable; detail pages for 24 creators show fewer stats than the 6 with full JSON |
| **No React Query / SWR** | Acceptable for static local JSON; would add value if data came from a live API |
| **No test suite** | Faster delivery of core features; tests (Vitest + Testing Library) are the top follow-up |
| **Toast store separate from list store** | Two small stores instead of one; keeps concerns separated and selectors focused |
| **lucide-react over a full UI kit** | Lightweight and flexible; more custom CSS work than using shadcn/MUI |

---

### Remaining Improvements

- **Tests** — unit tests for `filterProfiles`, `addProfile` duplicate logic, and integration tests for Add to List flow
- **Profile caching** — cache loaded detail JSON in Zustand or React Query to avoid re-fetching on back navigation
- **List reordering** — drag-and-drop to prioritise saved profiles
- **Export** — download saved list as CSV or JSON
- **Deployment** — deploy to Vercel or Netlify with a live demo URL
- **Platform icons** — brand SVG icons on filter tabs instead of text-only labels
- **Full profile data** — add detail JSON for all 30 creators (or connect to a real API)
- **Optimistic UI** — show list updates before `localStorage` write completes

---

## Project Structure

```
src/
├── assets/data/
│   ├── search/              # instagram.json, youtube.json, tiktok.json
│   └── profiles/            # 6 extended profile JSON files
├── components/
│   ├── ui/                  # Button, ToastContainer
│   ├── AddToListButton.tsx
│   ├── Layout.tsx
│   ├── PlatformFilter.tsx
│   ├── ProfileCard.tsx
│   ├── ProfileList.tsx
│   ├── SavedListItem.tsx
│   ├── SearchBar.tsx
│   └── VerifiedBadge.tsx
├── pages/
│   ├── SearchPage.tsx
│   ├── ProfileDetailPage.tsx
│   └── SavedListPage.tsx
├── store/
│   ├── useListStore.ts
│   └── useToastStore.ts
├── types/index.ts
├── utils/
│   ├── dataHelpers.ts
│   ├── formatters.ts
│   └── profileLoader.ts
├── App.tsx
├── main.tsx
└── index.css
```

---

## Data Source

There is **no external API**. Data is loaded from local JSON files:

| Source | Path | Profiles |
|--------|------|----------|
| Search summaries | `src/assets/data/search/` | 30 (10 per platform) |
| Full detail JSON | `src/assets/data/profiles/` | 6 creators |
| Saved list | Browser `localStorage` | User-controlled |

Profiles with full detail data: `instagram`, `cristiano`, `MrBeast6000`, `tseries`, `khaby.lame`, `mrbeast`.

---

## Assignment Checklist

| Requirement | Status |
|-------------|--------|
| Find and fix bugs | Done |
| Redesign UI/UX | Done |
| Replace Context with Zustand | Done |
| Implement Add to List | Done |
| Improve code quality | Done |
| Optimise performance | Done |
| Use helpful libraries | Done |
| `npm run build` passes | Done |
| README with submission notes | Done |

---

## License

Created as a submission for the **Wobb Frontend Assignment**.
