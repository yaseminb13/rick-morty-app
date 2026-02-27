# Rick & Morty Characters (Next.js 16)

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind
- shadcn/ui
- React Query (prefetch + hydration)
- nuqs (URL query state, `shallow: false`)
- Zustand (selected character state)

## Features
- List characters from Rick & Morty API
- Filter by status & gender via URL query params
  - Example: `/?status=alive&gender=male`
- Pagination via `page` query param
- SSR on filter/page change (route re-renders server-side)

## SSR approach
- Server: `app/page.tsx` prefetches data with React Query based on `searchParams`
- Client: hydrated with `HydrationBoundary`
- nuqs is configured with Next App Router adapter and `shallow: false` to trigger server navigation

## Verify SSR
- Open a filtered URL and use **View Page Source**
- Search for a character name (e.g. "Goddess Beth") in the HTML source

## Scripts
```bash
npm install
npm run dev
npm run lint
npm run build
npm run start