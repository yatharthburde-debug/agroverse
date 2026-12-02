# AGROVERSE

**Growing Knowledge. Growing the Future.**

AGROVERSE is an agriculture learning and planning website built with HTML, CSS and JavaScript. It brings crop information, soil education, farming calculators and agriculture resources into one place.

See [PROJECT-STATUS.md](PROJECT-STATUS.md) for the current completed features and remaining release work.

## Explore the website

- **Home** — platform overview and links to agriculture resources.
- **Crop Library** — crop growing conditions, soil needs and trial-planning notes for Indian and international crops.
- **Knowledge Center & Encyclopedia** — general agriculture learning material.
- **Organic Farming** — crop-oriented organic farming starter guides and safe-practice notes.
- **Disease & Pest Library** — educational crop-health information and integrated management principles.
- **Livestock & Animal Health** — educational cattle, buffalo, goat, sheep, pig, poultry and aquaculture health topics, warning signs and prevention.
- **Farmer Account** — Firebase email account, private farmer profile, cloud farm records, local JSON import, cloud JSON export and account deletion flow (backend activation required).
- **My Farm Dashboard** — a private device-only farm diary, income/expense summary, CSV export and JSON backup/restore.
- **Soil Health** — soil types, testing, nutrients, pH, organic matter and soil-care topics.
- **Farm Tools** — seed-rate, fertilizer-quantity, irrigation-volume, yield, plant-spacing, land-area, rainfall, germination, farm-profit, soil-moisture, plant-stand, harvest-loss and pest-scouting observation calculators, plus a local farm diary with income/expense tracking and CSV/JSON backups.
- **Bharat Agri Lab** — wet- and dry-weight soil-moisture calculations.
- **Weather & Farming Calendar** — weather information and seasonal planning.
- **Market Prices** — market-information display and links to official market resources.
- **Academy, Research, Schemes, Machinery and Business Hub** — agriculture learning and reference links.
- **Community** — local draft preview plus Firebase pending-post submission prototype; public posts require moderator approval.
- **Marketplace** — catalogue and seller listing submission prototype; public listings require moderator approval. No checkout or payments.
- **Moderator Console** — restricted review page at `admin.html`; trusted Firebase Cloud Functions check a server-assigned moderator claim.
- **Privacy & Data** — launch-review draft at `privacy.html`.

## Technology

- Static HTML pages
- CSS responsive layouts
- Vanilla JavaScript
- GitHub Pages hosting
- Open-Meteo weather data integration
- Browser local storage for a private community draft
- Service worker and web app manifest files are present; final installation/offline testing is still pending

## Important feature status

AGROVERSE is currently a primarily static, educational website.

- Firebase-backed farmer accounts, community submissions, marketplace submissions, moderator review and account deletion require an authorized owner to configure Firebase, deploy Cloud Functions and publish `firestore.rules`. See [FIREBASE-SETUP.md](FIREBASE-SETUP.md).
- Marketplace listings are pending moderation until approved. Seller verification, checkout, payments, direct contact and dispute handling are not active.
- Weather and market data depend on external services and may be unavailable or delayed. Always check the source and report date.
- The AI page includes an offline agriculture knowledge helper. A Cloudflare Worker backend has been prepared in `cloudflare-worker/worker.js`, but it is **not deployed or active** yet. See [AI-SETUP.md](AI-SETUP.md).
- Crop guides and calculators are educational tools, not a substitute for local soil testing, official product labels or advice from a qualified agricultural extension professional.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. For service-worker testing, use a local development server rather than opening files directly.

## Publish with GitHub Pages

The project is designed for GitHub Pages. In the repository settings, enable Pages for the `main` branch and the root folder. Changes pushed to `main` are then published by GitHub Pages.

## Development priorities

1. Expand and verify crop, soil, pest and disease knowledge.
2. Improve calculators and usability across devices.
3. Verify external data sources and provide clear freshness/source notes.
4. Configure Firebase Authentication, Firestore and Cloud Functions; assign trusted moderator claims and review the privacy notice.
5. Deploy the optional Cloudflare AI Worker, set its endpoint, and test account, community and marketplace flows.
6. Complete final PWA installation and offline checks before calling the release ready.

---

AGROVERSE — Knowledge • Innovation • Sustainable Agriculture
