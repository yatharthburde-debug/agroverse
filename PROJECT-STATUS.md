# AGROVERSE — Project Status

Last updated: 2 December 2026

This file records what is present in the repository and what still needs an external service, account owner or final testing. A feature is not marked live just because its frontend or setup files exist.

## Completed in the website

- [x] Premium green-and-white static website structure and responsive page layouts.
- [x] Home resource directory links to all 21 other HTML pages.
- [x] Global Crop Library with 71 crop entries, search and category filters.
- [x] Bharat Agri Lab with an India crop explorer (51 entries), gravimetric soil-moisture calculator, low-cost farming ideas and an introductory Indian agriculture heritage section.
- [x] Organic Farming Lab with crop-specific learning priorities, including turmeric, and safer integrated crop-protection guidance.
- [x] Crop disease and pest learning library.
- [x] Livestock and Animal Health Library with 21 learning topics covering cattle, buffalo, goats, sheep, pigs, poultry and aquaculture, plus official government links.
- [x] Soil Health and farming knowledge resources.
- [x] Farm Tools: seed rate, fertilizer quantity, irrigation volume, yield, plant spacing, land-area conversion, rainfall volume, seed germination, farm profit, soil moisture, plant stand, harvest loss and pest-scouting calculations.
- [x] Weather page uses Open-Meteo, displays the local data time and has request timeouts.
- [x] Market Prices page retrieves latest reported Maharashtra mandi records through its configured API, shows source links and has a request timeout. These are reported prices, not guaranteed or real-time selling quotes.
- [x] Research page links to official global and Indian agriculture statistics and rankings resources.
- [x] Community page can preview and save one private draft in the current browser/device. It does not publish posts.
- [x] Marketplace catalogue supports search and category filtering. It does not process orders.
- [x] Shared All Resources navigation link added across the pages.
- [x] README and this status document explain feature limitations.
- [x] Web app manifest and service worker are present. The offline cache list includes all 23 HTML pages and the cache version is updated. All HTML pages include manifest and service-worker registration.

## Not live / still pending

- [ ] **Live AI:** The offline agriculture knowledge helper is available. The Cloudflare Worker backend is prepared but has not been deployed or connected to a live Worker URL. See [AI-SETUP.md](AI-SETUP.md).
- [ ] **Community backend:** Shared accounts, public posts, moderation, database and reporting are not implemented.
- [ ] **Marketplace backend:** Seller accounts, verified listings, inventory, checkout, payments and order support are not implemented.
- [x] **Local Farm Dashboard:** A device-only farm diary, income/expense summary, CSV export and JSON backup/restore are available. This is not a secure account or cloud sync.
- [ ] **Real-device PWA test:** Verify installation, update behaviour and offline navigation on supported phones and desktop browsers.
- [x] **Static QA pass:** Checked all 23 HTML pages for manifest/service-worker setup and balanced section tags; checked the internal HTML page links in page navigation and the home directory. External API uptime, keyboard/screen-reader behaviour and real-device rendering still need a human browser test.
- [ ] **Production backend + release:** An authorized adult must provision and approve the production backend services (AI, shared community, marketplace and secure accounts) and then complete final device testing before a full release.

## Important safety and accuracy rules

- Crop guides are educational starting points. Check local climate, variety, soil, water, market and KVK/agricultural university advice before investing.
- Calculators perform arithmetic from user-entered values; they do not create crop-specific fertilizer, pesticide or irrigation prescriptions.
- Plant and animal health pages are educational and do not replace qualified diagnosis or treatment.
- Follow current product labels, official government guidance and qualified local professional advice.
- Do not publish API keys, passwords, private account data or other secrets in this public repository.
