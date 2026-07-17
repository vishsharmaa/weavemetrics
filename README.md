# WeaveMetrics — Supply-Chain Carbon Dashboard

[![CI](https://github.com/vishsharmaa/weavemetrics/actions/workflows/ci.yml/badge.svg)](https://github.com/vishsharmaa/weavemetrics/actions/workflows/ci.yml)

A responsive, accessible **React + TypeScript** dashboard for tracking supplier
carbon emissions across a textile supply chain — built to mirror the kind of
sustainability tooling fashion brands use to decarbonise their supply base.

Buyers see each supplier's emissions, year-over-year trend, renewable-energy
share, and a traffic-light decarbonisation status, with live search, filtering,
and sorting.

> Run `npm run dev`, then add a screenshot at `docs/screenshot.png` to show the dashboard here.

## Highlights (what this project demonstrates)

- **Reusable components** — `StatCard`, `StatusBadge`, `RenewableBar`,
  `FilterBar`, `SupplierTable`, each with a single responsibility and typed props.
- **State management with the Context API** — `FiltersContext` holds search/
  filter/sort state and syncs the toolbar with the table without prop-drilling.
- **Custom hook + effect lifecycle** — `useSuppliers` wraps a REST call, models
  loading/success/error as a discriminated union, and **aborts the in-flight
  request on unmount** so no late response updates a dead component.
- **REST integration** — `api/suppliers.ts` stands in for `GET /api/suppliers`
  with realistic latency and an abortable promise; swap it for a real `fetch`
  and nothing else changes.
- **Accessibility** — skip link, keyboard focus rings, `role="progressbar"` with
  `aria-valuenow`, semantic table headers, and status conveyed by **text, not
  colour alone**.
- **Tested** — Vitest + React Testing Library cover the pure emissions logic and
  component rendering/ARIA.
- **CI** — GitHub Actions runs `build` + `test` on every push.

## Tech stack

React 18 · TypeScript · Vite · Vitest · React Testing Library · plain CSS (design tokens)

## Run it

Requires Node 18+.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # run the test suite
npm run build    # type-check + production build
```

## Project structure

```
src/
  api/suppliers.ts          mock REST endpoint (abortable promise)
  lib/emissions.ts          pure domain logic (trend, status, aggregates)
  hooks/useSuppliers.ts     data-fetching hook with abort on unmount
  context/FiltersContext.tsx search/filter/sort state via Context API
  components/               reusable, accessible UI pieces
  pages/Dashboard.tsx       composes the summary + toolbar + table
```

## Design notes

- **Emissions logic is framework-free.** Everything in `lib/emissions.ts` is
  pure and unit-tested, so the decarbonisation rules don't depend on React.
- **Status is derived, never stored.** A supplier's on-track / at-risk /
  off-track state is computed from its year-over-year trend, so it can't drift
  out of sync with the underlying numbers.
- **Renewable share is emissions-weighted**, not a naive average — a small clean
  supplier shouldn't mask a large dirty one.

## Swapping in a real API

Replace the body of `fetchSuppliers` with:

```ts
export async function fetchSuppliers(signal?: AbortSignal) {
  const res = await fetch('/api/suppliers', { signal });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}
```

The hook, context, and components need no changes.
