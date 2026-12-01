# Dynamic Product Catalog

A responsive product catalog with cascading filters, URL-persisted state, and a simulated data-loading flow. Built for the **1st Code Challenge W5**.

**Public repository:** [github.com/AI-NovaNX/dynamic-product-catalog](https://github.com/AI-NovaNX/dynamic-product-catalog)

## Features

- Cascading `Main Category → Sub-Category → Brand` filters.
- URL search parameters as the single source of truth.
- Filter state survives refresh and can be shared as a link.
- Dynamic breadcrumb and product results.
- Reset filter behavior that restores the initial state.
- React Router Data API loader with simulated latency.
- Accessible labels, disabled states, semantic product `<section>`, and the required breadcrumb attributes.
- Responsive product grid for mobile, tablet, and desktop.
- Locally served, freely licensed product imagery with documented attribution.
- Unit and integration tests for filtering, URL hydration, DOM requirements, invalid URL combinations, and currency formatting.

## Tech Stack

- React 18
- React Router DOM 6 (Data API)
- Tailwind CSS 4
- Vite 6
- Vitest and Testing Library
- npm

No backend, external state manager, or form library is used. Product image sources and licenses are documented in [`public/product-image/LICENSE.md`](./public/product-image/LICENSE.md).

## Getting Started

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Available commands

```bash
npm run dev       # Start the development server
npm test          # Run the unit tests once
npm run test:watch
npm run build     # Create a production build
npm run preview   # Preview the production build
```

## Project Structure

```text
.
├── public/
│   └── screenshots/          # Visual deliverables
├── src/
│   ├── components/
│   │   ├── filters/          # Cascading filter controls
│   │   ├── layout/           # Header and breadcrumb
│   │   └── products/         # Product grid and cards
│   ├── data/
│   │   └── catalog.json      # Challenge dummy data
│   ├── routes/               # Route pages and loader
│   ├── styles/               # Tailwind entry stylesheet
│   ├── test/                 # Unit test setup and specs
│   ├── utils/                # Filtering and formatting logic
│   ├── main.jsx
│   └── router.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Implementation Walkthrough

### 1. Load the catalog with React Router

The application uses `createBrowserRouter`. The root route calls `catalogLoader`, which waits briefly to simulate asynchronous data loading and returns the local JSON dataset. Components consume the result through `useLoaderData`.

### 2. Keep filter state in the URL

The application does not use `useState` for filters. `useSearchParams` reads and writes these parameters:

```text
?category=C1&subcategory=S1&brand=B1
```

This makes the selected state persistent after refresh, bookmarkable, and shareable.

### 3. Validate cascading relationships

`getCatalogView` derives the entire screen from the dataset and current URL. A sub-category is accepted only if it belongs to the selected category, and a brand is accepted only if it belongs to the selected sub-category. Invalid or manually edited dependent parameters are safely ignored.

### 4. Reset stale child filters

Selecting a new category removes both `subcategory` and `brand`. Selecting a new sub-category removes `brand`. This prevents selections from the previous parent from leaking into the next result.

### 5. Derive the interface

Dropdown options, disabled states, breadcrumb items, result counts, and the product list are derived from the validated URL state. The product list is wrapped in a semantic `<section>`. The breadcrumb uses both `class="product-breadcrumb"` and `aria-label="breadcrumb"` as required.

### 6. Reset to the initial state

The Reset Filter button clears every search parameter. All products return, the category selector remains enabled, and the sub-category and brand selectors become empty and disabled.

## Expected Behavior

| State | Category | Sub-category | Brand | Products |
| --- | --- | --- | --- | --- |
| Initial | Enabled | Empty, disabled | Empty, disabled | All 8 |
| Category selected | Selected | Relevant options, enabled | Empty, disabled | Category products |
| Sub-category selected | Selected | Selected | Relevant options, enabled | Sub-category products |
| Brand selected | Selected | Selected | Selected | Brand products |
| Reset | Enabled | Empty, disabled | Empty, disabled | All 8 |

## Testing

The automated test suite covers:

1. Initial state and all-product result.
2. Progressive category, sub-category, and brand filtering.
3. Rejection of invalid dependent URL parameters.
4. Indonesian Rupiah formatting.
5. Initial dropdown enabled and disabled states.
6. URL hydration plus the required breadcrumb and semantic section DOM contracts.

Run it with:

```bash
npm test
```

Current result: **6 tests passed** across unit and integration suites.

## Visual Documentation

Save the final browser captures in `public/screenshots/` using the exact filenames below. Keep the browser address bar visible so the URL-based state can be verified.

### Initial catalog state

**Filename:** `catalog-initial.png`<br>
**Caption:** *Initial catalog — all products are displayed while dependent filters remain disabled.*

> Screenshot placeholder: capture the page with no URL search parameters. Main Category must show its placeholder, Sub-category and Brand must be empty and disabled, the Reset Filter button must be disabled, and the product count must show 8 items. Include the breadcrumb, all three dropdowns, and the first row of products.

![Initial catalog — all products are displayed while dependent filters remain disabled](./public/screenshots/catalog-initial.png)

### Category selected

**Filename:** `catalog-category-selected.png`<br>
**Caption:** *Cascading filter — selecting Electronics enables only its related sub-categories.*

> Screenshot placeholder: select Electronics only. The address bar must show `?category=C1`, Sub-category must be enabled with its placeholder visible, Brand must remain disabled, the breadcrumb must include Electronics, and the product count must show 4 items. Include the dropdown panel and visible filtered products.

![Cascading filter — selecting Electronics enables only its related sub-categories](./public/screenshots/catalog-category-selected.png)

### Fully filtered catalog

**Filename:** `catalog-filtered.png`<br>
**Caption:** *Complete cascading selection — Electronics, Laptop, and Asus display the matching product.*

> Screenshot placeholder: select Electronics, Laptop, and Asus. The address bar must show `?category=C1&subcategory=S1&brand=B1`, all three dropdown values must be visible, the breadcrumb must show the full selection, the product count must show 1 item, and Asus ROG Zephyrus must be visible.

![Complete cascading selection — Electronics, Laptop, and Asus display the matching product](./public/screenshots/catalog-filtered.png)


## Requirement Checklist

- [x] React Router DOM Data API (`createBrowserRouter`, `loader`)
- [x] Tailwind CSS styling
- [x] No external state manager or form library
- [x] Correct initial disabled states
- [x] Cascading filter behavior
- [x] URL parameters named `category`, `subcategory`, and `brand`
- [x] Dynamic breadcrumb and product list
- [x] Required breadcrumb class and ARIA attribute
- [x] Semantic product `<section>`
- [x] Refresh-persistent filters
- [x] Reset Filter behavior
- [x] Provided JSON data and simulated loader
- [x] Unit and integration tests plus successful production build
- [ ] Verified final screenshots (browser connector unavailable in the current session)

## Build Status

```text
Test Files  2 passed (2)
Tests       6 passed (6)
Production build completed successfully
```
