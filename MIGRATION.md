# Migration audit — Unbox the Unusual

## Source inventory

The supplied archive contains 138 text files, including `.jsx.txt`, `.js.txt`, `.json.txt` and `.jsonc.txt` export filenames, rather than a normal runnable checkout. The `src/component` folder was singular although the code imported `@/components`. There was no HTML entry point, generated route tree, package lock, original image binary, database export or environment secret supplied. The public route definitions were `src/routes/__root.jsx`, `index.jsx`, `about.jsx`, `contact.jsx`, `products.index.jsx`, `products.$slug.jsx` (all ending `.txt` in the archive). The root only wrapped the public site in an auth provider; no auth-protected or login/register route was actually present. The active site was a product discovery/enquiry website, not a shopping-cart/checkout application.

## Migration mapping

| Original | New implementation |
|---|---|
| `src/component/` active public components | `client/src/components/`, correct plural folder and actual extensions |
| `src/routes/` file router | `client/src/pages/` + `App.jsx` React Router routes |
| `src/lib/products.js` & `categories.js` | MongoDB models, exact original seed data (local image paths), Express read endpoints |
| `src/lib/server-fns.js` | Express POST enquiry endpoint, validation, durable DB record and optional SMTP notification |
| `src/lib/siteConfig.js` | Preserved in client, existing email and Instagram; blank phone/WhatsApp/address preserved |
| `src/lib/btn.js`, `src/index.css`, Tailwind config | Original styles and design tokens retained, unused UI animation plugin removed |
| Platform image and responsive-image helpers | Plain React image wrapper and local PNG paths |
| Platform SDK, generated client, app params, vite plugin, document scripts | Removed entirely from runtime |
| TanStack Start, Query, SSR, Cloudflare/Wrangler, error-capture middleware | Replaced by Vite SPA, React Context, Express HTTP API and normal server error handling |
| Unused auth pages, MFA, OAuth consent, auth middleware, user schema | Not migrated; they had no registered application routes and the public site did not require login |
| Unused AI gateway, Stripe libraries, UI primitives and hooks | Removed; no active feature invoked them |
| FAQ accordion | Simple React-controlled disclosure with original content and single-open behavior |

## Preserved functionality

- Home hero, rotating words, reveal/parallax animations, featured catalogue, category cards, brand intro, why-us and promotional CTA.
- About page, contact information, header/footer navigation, responsive mobile menu.
- Products listing and dynamic detail route, Gobo Projector (35W ₹11,999; 60W ₹15,999; 100W ₹19,999), Solar Mandala Lamp (1 ₹499; 3 ₹1,399; 4 ₹1,849), galleries, steps, features, support, warranty and FAQs.
- Contact form, product preselection from detail links, WhatsApp link if configured, email and Instagram links.
- Source copy and prices preserved in MongoDB seed records; image path conversion is the only intended content change in seed data. Original product claims are not independently fact-checked.

## Design decisions and boundaries

- Kept React, Tailwind 3, Framer Motion and Lucide to avoid redesigning the site. Standard React Router replaces the platform's router. Reduced many unrelated dependencies to the packages actually imported. Node's built-in test runner is used instead of a test framework.
- Added persistent MongoDB collections and insert-only initial catalogue seed. No imported live users, enquiries or database records were included in the source ZIP. No cart, payment system, admin UI, customer accounts or MFA added because these were not active features in the export. Catalogue edits and enquiry management are via a trusted database client.
- Original enquiry handler only sent a hosted email; the new app saves the enquiry first and optionally sends a standard SMTP email. No SMTP credentials were available. Database persistence is the default; the success message says received, not emailed.
- The 13 actual photos were missing from the archive, and both direct and external access attempts to the original media host failed. All runtime references now point to existing local PNG placeholders. Optional recovery manifest contains original URLs solely for manual one-time asset migration; removing `scripts/` and the `restore:images` npm script does not affect runtime. Google Fonts is an optional independent external styling resource, with local system fallback fonts.
- Vite SPA does not reproduce server-side rendering, route-level Open Graph metadata, hosted editor capabilities or hosted auth services. The visual layout remains the same source implementation, except the substituted images, FAQ/image components and small loading/error/accessibility adjustments. Visual equivalence was not verified in a browser.
- There is no fabricated password or database URI secret. `.env.example` contains only local defaults and empty credentials. No actual `.env` is shipped.

## Verification performed

| Check | Result |
|---|---|
| Source archive opened and inspected; public route and import graph traced | Done |
| Runtime platform SDK/imports/hosted image dependencies removed | Done |
| JS/JSX syntax transpilation check using environment's TypeScript parser | 62 files checked; no syntax errors |
| Static local module path resolution | No unresolved local imports |
| Node unit tests (`npm test`) | 5 passed, 0 failed |
| Real MongoDB integration test | Provided, skipped without `TEST_MONGODB_URI` |
| `npm install` | Attempted; failed with `EAI_AGAIN` resolving `registry.npmjs.org` |
| Frontend build / live browser / actual DB / SMTP | Not executed, because dependencies and MongoDB service were unavailable |

Run the installation and verification steps in README.md on a connected development machine before deploying. This is source code, not a pre-built or independently verified production release.
