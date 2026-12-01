# Repository Guide

## Stack
- Node.js with CommonJS modules; Express 4 and body-parser serve the API.
- The browser UI is static HTML, CSS, and JavaScript under `public/`.
- Application data is stored as JSON in `data/db.json` by `lib/store.js`.

## Module map
- `routes/customers.js` — customer balances and Khata settlement endpoints.
- `routes/orders.js` — order listing, creation, lookup, and cancellation endpoints.
- `routes/products.js` — product and coupon listing endpoints.
- `routes/reports.js` — dashboard, GST reconciliation, pricing preview, and export endpoints.
- `lib/coupons.js` — coupon lookup, validation, discounts, and active coupon listing.
- `lib/dates.js` — current date, date normalization, and fiscal year helpers.
- `lib/inventory.js` — product lookup, stock checks, reservations, releases, and summaries.
- `lib/invoice.js` — invoice calculations and HTML rendering.
- `lib/ledger.js` — customer balances, Khata charges, reversals, and settlements.
- `lib/orders.js` — order creation, lookup, cancellation, and filtered listing.
- `lib/pricing.js` — subtotal, discounts, tax breakdowns, and order totals.
- `lib/reports.js` — dashboard summaries and GST reconciliation.
- `lib/store.js` — reads and writes `data/db.json` and records audit entries.
- `lib/tax.js` — GST rate lookup and CGST/SGST splitting.

## Commands
- Start the app: `npm start` (runs `node server.js`; default port is 3000).
- Run tests: `node --test`.

## Rules
1. Write characterization tests before changing behaviour.
2. Change only the module(s) the ticket is about.
3. Tests never read or write `data/db.json`; use in-memory data.
4. Add no dependencies.
5. Make the smallest fix that works.
6. Do not commit anything without approval.

## Current ticket
Order history sorting and date filtering are broken, and Khata settlements corrupt customer balances.
Allowed files: `lib/orders.js` (list only), `lib/dates.js`, `lib/ledger.js`, and `routes/customers.js`.
