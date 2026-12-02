# AGROVERSE — Project Status

Last updated: 2 December 2026

This file records what is present in the repository and what still needs an external service, account owner or final testing. A feature is not marked live just because its frontend or setup files exist.

## Completed in the website

- [x] Premium green-and-white static website structure and responsive page layouts.
- [x] Home resource directory and navigation link to the farmer account page; all existing agriculture resource pages remain linked.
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
- [x] Community page supports local drafts and Firebase post submissions pending trusted moderation.
- [x] Marketplace catalogue supports search/category filtering and Firebase seller submissions pending trusted moderation; no checkout.
- [x] Shared All Resources navigation link added across the pages.
- [x] Moderator console frontend and trusted Firebase callable functions added for pending community/marketplace review; moderator access requires a server-side custom claim.
- [x] Account deletion callable added to remove the signed-in user's profile, farm-record subcollection, community posts, marketplace listings and Auth identity.
- [x] Farmer Account can import a validated JSON backup from the device-only Farm Dashboard into the signed-in cloud account after confirmation.
- [x] Privacy/data information draft page added for owner/legal review.
- [x] Firestore rules validate profile, farm-record, community-post and marketplace fields; users cannot approve their own submissions or modify moderation metadata.\n- [x] Firestore composite indexes defined for the ordered approved Community and Marketplace feeds.
- [x] README and this status document explain feature limitations.
- [x] Added a dependency-free static QA script (`scripts/qa.py`) to detect duplicate HTML IDs and broken local file/anchor links.
- [x] Added a GitHub Actions quality workflow for website-link checks, inline JavaScript syntax checks, Firebase Functions syntax checks and Cloudflare Worker syntax checks on pushes and pull requests.\n- [x] Extended static QA to validate Firebase deployment JSON, required Firestore feed indexes, baseline security controls and all service-worker precache file paths.
- [x] Hardened the live AI Worker with a 20 KB request-body limit before JSON parsing.
- [x] Web app manifest and service worker are present. The offline cache list includes all 24 HTML pages and the cache version is updated. The new account page is also included in the cache and registers the app shell.

## Not live / still pending

- [x] **Offline AI assistant:** The agriculture knowledge helper works without a live AI connection. The optional live AI service is part of the final production setup below.
- [x] **Community preview:** Users can prepare and save a private local draft. Public shared posts and moderation require the final production setup below.
- [x] **Marketplace catalogue:** Search and category filtering work. Seller accounts, verified live listings and checkout require the final production setup below.
- [x] **Local Farm Dashboard:** A device-only farm diary, income/expense summary, CSV export and JSON backup/restore are available. This is not a secure account or cloud sync.
- [x] **Static QA pass:** Previously checked the 23 existing HTML pages for manifest/service-worker setup and balanced section tags; the new account page was separately checked for signup/login/reset controls, per-user record paths, owner-only rules, home link and offline cache entry. Full browser/device QA remains outstanding. External API uptime, accessibility with assistive technology and real-device rendering still need final human testing.
- [ ] **External activation & device test:** An authorized project owner must deploy Firebase Cloud Functions, Firestore rules and indexes; assign trusted moderator claims; configure Firebase web app values in account/community/marketplace/admin pages; deploy Cloudflare Worker and set its endpoint; review the privacy notice; then test account/community/marketplace flows on supported devices.

## Latest automated verification

- [x] GitHub Actions run `46870450917` completed successfully on 2 December 2026. The run passed the static website QA check (duplicate IDs and local links), Firebase Functions JavaScript syntax check, and Cloudflare Worker module syntax check. See: https://github.com/yatharthburde-debug/agroverse/actions/runs/46870450917
- [ ] This automated pass does not replace Firebase/Cloudflare deployment, Firestore Rules emulator tests, API integration checks, browser testing, accessibility review or testing with real user accounts.

## Important safety and accuracy rules

- Crop guides are educational starting points. Check local climate, variety, soil, water, market and KVK/agricultural university advice before investing.
- Calculators perform arithmetic from user-entered values; they do not create crop-specific fertilizer, pesticide or irrigation prescriptions.
- Plant and animal health pages are educational and do not replace qualified diagnosis or treatment.
- Follow current product labels, official government guidance and qualified local professional advice.
- Do not publish API keys, passwords, private account data or other secrets in this public repository.


## Navigation and section-directory update — 2 December 2026

- Rebuilt the homepage resource directory as a searchable, card-based directory covering the existing AGROVERSE sections.
- Added short descriptions and topic previews to help visitors understand what each section contains before opening it.
- Simplified the main navigation to the most-used destinations.
- Connected the homepage search to the full section directory and corrected featured-card destinations so they open their relevant pages.
- Added a persistent Home and All Sections quick-navigation dock to the site's section pages through `assets/quick-nav.js`.
- Added the shared navigation script to the service-worker precache and advanced the cache version so installed copies can receive the update.
- Automated quality and GitHub Pages workflows are triggered by the latest commits; verify their final status before calling the live deployment complete.
