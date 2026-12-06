# Unbox the Unusual — MERN

Independent React + Node.js + Express + MongoDB implementation of the supplied public product-catalogue website. No platform account, SDK, API key, hosted backend, edge worker, or generated route tree is required. The original design components, Tailwind palette, responsive structure, copy, animations, product details and prices are retained wherever possible. See [MIGRATION.md](MIGRATION.md) for the source audit, limitations and verification.

## 1. Prerequisites

- Node.js 22 LTS or newer, with npm.
- MongoDB Community Server running locally, **or** a MongoDB Atlas connection string. MongoDB Compass is optional (a GUI, not the database server).
- Internet access for the initial `npm install`. SMTP credentials are optional.

## 2. Start in development (Windows / VS Code)

Extract this ZIP. Open the **Unbox-Unusual-MERN** folder in VS Code (the one containing `package.json`, `client`, and `server`). In the integrated PowerShell terminal:

```powershell
npm install
Copy-Item server/.env.example server/.env
npm run dev
```

For macOS/Linux, use `cp server/.env.example server/.env` in place of `Copy-Item`.

Before `npm run dev`, start your MongoDB service. If using Atlas, edit `server/.env`, replace `MONGODB_URI` with your connection string, create a database user, and allow your IP address in Atlas Network Access. The local default is `mongodb://127.0.0.1:27017/unbox_unusual`. If using a local Windows service, start it via Services; if running MongoDB manually, follow your installation's instructions for `mongod`.

Open **http://localhost:5173**. API runs at **http://localhost:5000/api/health**. The server automatically inserts the two original products and six categories if missing. No manual seed step is needed. `npm run seed` explicitly repeats the same safe insert-only seeding. MongoDB must be available for startup; the website shows a retry message if the API is down.

The root `npm install` installs both workspaces. No need to install packages in each subfolder, no global npm packages needed. A lockfile is created by the successful install; commit it for reproducible future installs using `npm ci`. Do not copy `node_modules` between machines.

### Separate terminals (alternative)

From the root, run `npm run dev -w server` in one terminal and `npm run dev -w client` in another. Vite proxies `/api` to port 5000, so no CORS configuration or client-side secrets are required. If you change `PORT` in `server/.env`, change the API proxy port in `client/vite.config.js` too.

## 3. Folder structure

```text
Unbox-Unusual-MERN/
├── client/                       # React + Vite
│   ├── public/images/             # Local image assets
│   ├── src/
│   │   ├── api/client.js          # fetch calls to Express
│   │   ├── components/
│   │   │   ├── home/             # Home page sections
│   │   │   ├── product/          # Details, prices, galleries, FAQs
│   │   │   └── ui/image.jsx      # Native image wrapper
│   │   ├── context/              # Catalogue state and loading/error handling
│   │   ├── lib/                  # Contact config, formatters, button styles
│   │   ├── pages/                # Home, Products, ProductPage, About, Contact, NotFound
│   │   ├── App.jsx               # Routes
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Original global design tokens
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── server/                       # Node + Express + Mongoose
│   ├── src/
│   │   ├── config/               # Environment and MongoDB connection
│   │   ├── controllers/          # Request handlers
│   │   ├── data/                 # Original catalogue seed records
│   │   ├── models/               # Product, Category, Enquiry
│   │   ├── routes/               # REST endpoints
│   │   ├── services/             # Catalogue seeding and SMTP mail
│   │   ├── utils/                # Enquiry validation
│   │   ├── app.js                # Express app and production frontend serving
│   │   ├── index.js              # Server startup
│   │   └── seed.js               # Manual seeding entry point
│   ├── test/                     # Unit and optional integration tests
│   ├── .env.example
│   └── package.json
├── scripts/                      # Optional original image recovery, not runtime
├── .gitignore
├── package.json                  # Root workspace scripts
├── MIGRATION.md
└── README.md
```

## 4. REST API and database

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Database readiness |
| GET | `/api/products` | Ordered product catalogue |
| GET | `/api/products/:slug` | Product by slug, or 404 |
| GET | `/api/categories` | All categories |
| POST | `/api/enquiries` | Validate and persist an enquiry; 201 on success |

The database `unbox_unusual` has `products`, `categories` and `enquiries` collections. Enquiries are private: there is intentionally **no public GET enquiries endpoint**, and no public write endpoints for catalogue records. View/manage enquiries and update products using MongoDB Compass or an authorized database client. Product prices are in INR. The original variant pricing, gallery content, warranty statements, FAQs and category availability are in `server/src/data/`.

Example POST body (from a client, or Postman with `Content-Type: application/json`):

```json
{
  "name": "Test Customer",
  "email": "test@example.com",
  "phone": "",
  "product": "Gobo Projector",
  "message": "Please share more details about the 35W variant.",
  "website": "",
  "elapsedMs": 3000
}
```

The `/api/enquiries` endpoint includes server-side validation, body limits, a honeypot, a client elapsed-time heuristic and in-memory rate limiting (5 requests per IP per 15 minutes). These are basic protections, not comprehensive bot prevention. For multi-instance deployments use a shared rate-limit store, configure the reverse proxy explicitly and add suitable monitoring and a privacy/retention policy. Avoid publishing personal enquiry details or database credentials.

### Updating products and contact details

- For a new installation, edit `server/src/data/products.js` or `categories.js` and start the server. Seeds only insert missing entries; to update existing records, edit those records in MongoDB. Set `AUTO_SEED=false` if you want to manage all records manually without re-inserting deleted seed entries on restart.
- Contact details: `client/src/lib/siteConfig.js`. The original export had a blank phone, WhatsApp and physical address. Supply your actual contact details if needed; blank values stay hidden. Instagram and the original email are preserved. WhatsApp accepts digits with country code. If blank, enquiry links open the contact page instead.

## 5. Image assets — important

The source ZIP provided 13 remote image URLs but no original image binaries. The remote image host was inaccessible while preparing this project. To keep the app standalone, every runtime image URL now uses `client/public/images/`. The supplied 13 files are **clearly labeled placeholders**, not original product photographs. A local fallback image is also included. Replace the PNGs with your own original images using the same file names. No source-code edits are needed.

If the original public URLs are still accessible from your computer, you can optionally run this one-time recovery command:

```bash
npm run restore:images
```

It uses `scripts/image-sources.json` to download the originals into the local folder, only overwriting a placeholder after a successful PNG response. It is not part of application startup or build. If some downloads fail, replace those images manually. Once recovered, the assets remain local. The original design's Google Fonts link is optional; system font fallbacks are included and the app functions without it.

## 6. Contact form email delivery

The website contact form sends enquiries through EmailJS. Put your existing EmailJS service ID, template ID, and public key in `client/.env`, using the variable names in `client/.env.example`. Restart Vite after editing the file. For a production deployment, provide the same variables when building the client. Vite exposes these values in the browser, so use only the EmailJS public key there.

In your EmailJS template, set **To Email** to `unboxtheunusual@gmail.com` and **Reply To** to `{{email}}`. Use `{{name}}`, `{{email}}`, `{{phone}}`, `{{product}}`, and `{{message}}` in the template for the five form fields. If your EmailJS account restricts allowed origins, include the domains where you use the form.

The separate `POST /api/enquiries` endpoint saves enquiries in MongoDB and supports optional SMTP notifications. The website form submits directly to EmailJS.

## 7. Production build

After installation and MongoDB configuration, from the root:

```bash
npm run build
npm start
```

Open **http://localhost:5000**. Express serves the compiled React app and REST API on the same origin, with SPA deep-link support. Use a reverse proxy/hosting service with HTTPS for a real deployment; set environment variables on the server, restrict MongoDB network access and back up data. This is a client-rendered SPA rather than the original TanStack SSR app: per-page titles work in the browser, but server-rendered social preview metadata and SSR SEO are not reproduced.

## 8. Tests and manual verification

```bash
npm test
```

Pure Node unit tests cover enquiry validation, original catalogue content/prices and local image files. An opt-in integration test uses a unique temporary database and drops it afterwards. Run only against a dedicated test MongoDB instance with permission to create and drop a test DB:

PowerShell:
```powershell
$env:TEST_MONGODB_URI="mongodb://127.0.0.1:27017"
npm test
Remove-Item Env:TEST_MONGODB_URI
```

macOS/Linux:
```bash
TEST_MONGODB_URI=mongodb://127.0.0.1:27017 npm test
```

After the development server starts, verify Home → Products → each product detail → Enquire → preselected product → submit. Verify the enquiry reaches the company inbox. Also check mobile navigation, FAQ toggles, 404 page, direct product URL refresh, and `npm run build`.

**Preparation status:** 5 unit tests passed, 1 database integration test skipped (no MongoDB server available), syntax and local static imports checked successfully. npm install was attempted but failed because DNS resolution for `registry.npmjs.org` was unavailable. Consequently, dependency installation, browser rendering/build, live API/database and SMTP delivery could not be verified here. A lockfile and `node_modules` are not included; the initial install generates them. See MIGRATION.md for further details.
