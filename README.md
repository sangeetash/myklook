# TokyoGo

A Klook-style trip-booking site for Tokyo, featuring prebuilt 7-day travel packages with day-by-day itineraries.

## Features

- Home page with featured packages and top attractions
- Package listing page with theme filters (Classic, Family, Food & Culture, Pop Culture, Nature & Wellness, Luxury)
- Package detail page with a day-by-day itinerary, inclusions/exclusions, and a booking sidebar
- Attractions/places directory

## Tech stack

- React + TypeScript + Vite
- React Router
- Tailwind CSS v4

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Lint

```bash
npm run lint
```

## End-to-end tests

The app is covered by a Playwright test suite under `e2e/`, exercising navigation, the
packages listing and its theme filters, the package detail page (itinerary day tabs,
the booking sidebar's traveler counter and total, the reserve confirmation), the places
directory, the not-found route, and basic mobile layout checks. Tests read directly from
`src/data/packages.ts` and `src/data/places.ts` so counts and copy stay in sync with the
app's actual content.

```bash
# first time only
npx playwright install chromium

npm run test:e2e          # run the full suite headless
npm run test:e2e:ui       # interactive UI mode
npm run test:e2e:headed   # run with a visible browser
npm run test:e2e:report   # open the HTML report from the last run
npm run typecheck:e2e     # typecheck the e2e suite
```

`npm run test:e2e` builds the app and serves it with `vite preview` automatically (see
`playwright.config.ts`), so there's no need to start a dev server first. The suite also
runs in CI on every push and pull request via `.github/workflows/e2e-tests.yml`.

This is a demo project for portfolio purposes — bookings are not real.
