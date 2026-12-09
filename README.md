# Unbox the Unusual — MERN

Independent React + Node.js + Express + MongoDB implementation of the supplied public product-catalogue website. No platform account, SDK, API key, hosted backend, edge worker, or generated route tree is required. The original design components, Tailwind palette, responsive structure, copy, animations, product details and prices are retained wherever possible. See [MIGRATION.md](MIGRATION.md) for the source audit, limitations and verification.

## 1. Prerequisites

- Node.js 22 LTS or newer, with npm.
- MongoDB Community Server running locally, **or** a MongoDB Atlas connection string. MongoDB Compass is optional (a GUI, not the database server).
- Internet access for the initial `npm install`. SMTP credentials are optional.

## 2. Local development

Install both apps from the repository root:

```bash
npm ci --prefix server
npm ci --prefix client
```

Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`. Use a running local MongoDB instance or set `MONGODB_URI` to an Atlas URI. Fill in the client EmailJS variables to enable the contact form.

Start each app in its own terminal from the repository root:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

Open http://localhost:5173. The health check is at http://localhost:5000/api/health. Vite proxies `/api` to port 5000. If you change the API port, set the local `API_BASE_URL` in `client/.env`.

The API inserts missing catalogue records on startup. You can repeat this with `npm run seed --prefix server`.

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

## 7. Deploy to Vercel and Render

Import the same GitHub repository into both platforms. Use the platform dashboards to enter the environment variables from [`server/.env.example`](server/.env.example) and [`client/.env.example`](client/.env.example).

1. **MongoDB Atlas.** Create a database user with read/write access to the catalogue database. Include the database name in the connection string.
2. **Render API.** Create a Blueprint from the repository. The included `render.yaml` configures a free Node web service, installs the server dependencies, starts Express, and checks `/api/health`. Enter `MONGODB_URI` and set `CORS_ORIGINS` to the frontend origin, for example `https://your-project.vercel.app`. If you have yet to choose the Vercel domain, update `CORS_ORIGINS` once Vercel assigns it. Separate multiple allowed origins with commas. Add the new Render service's outbound IP ranges to Atlas Network Access, then retry the deploy if the first startup timed out. Render supplies `PORT`, and the API seeds missing catalogue records at startup. Check that `https://your-service.onrender.com/api/health` returns HTTP 200.
3. **Vercel frontend.** Set the project's Root Directory to `client` and use Node.js 24.x. The included `client/vercel.json` configures the Vite build and serves the React app on direct visits to routes such as `/products`. Set `VITE_API_BASE_URL` to `https://your-service.onrender.com` without the `/api` suffix. Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, and `EMAILJS_PUBLIC_KEY` for the contact form. Add the deployed frontend origin in EmailJS if origin restrictions are enabled.
4. **Verify.** Open the deployed catalogue, refresh a product page directly, and send a test enquiry to confirm it reaches the configured inbox. Apply environment variables to the Vercel environments you use and redeploy after changing any frontend environment variable. For preview domains, add the exact frontend origins to `CORS_ORIGINS` and to EmailJS if restricted.

Vite exposes `VITE_` values and the three public EmailJS settings in the browser. Keep the MongoDB connection string and SMTP credentials in Render. SMTP is optional for the direct API enquiry endpoint. The website contact form uses EmailJS, which also works with Render's free plan.

### Run a same-origin production build locally

Leave `VITE_API_BASE_URL` blank, configure `server/.env`, and run from the repository root:

```bash
npm run build --prefix client
npm start --prefix server
```

Express serves the compiled website and API at http://localhost:5000.

## 8. Tests and manual verification

```bash
npm test --prefix server
```

Pure Node unit tests cover enquiry validation, original catalogue content/prices and local image files. An opt-in integration test uses a unique temporary database and drops it afterwards. Run only against a dedicated test MongoDB instance with permission to create and drop a test DB:

PowerShell:
```powershell
$env:TEST_MONGODB_URI="mongodb://127.0.0.1:27017"
npm test --prefix server
Remove-Item Env:TEST_MONGODB_URI
```

macOS/Linux:
```bash
TEST_MONGODB_URI=mongodb://127.0.0.1:27017 npm test --prefix server
```

After the development server starts, verify Home → Products → each product detail → Enquire → preselected product → submit. Verify the enquiry reaches the company inbox. Also check mobile navigation, FAQ toggles, 404 page, direct product URL refresh, and `npm run build --prefix client`.
