# AGROVERSE Firebase setup — adult/authorized project owner

This repository contains a Firebase email/password account page and a farmer-records data model. It is NOT live until the project owner completes every step below.

## 1. Create and secure the Firebase project
An authorized adult who owns/manages the service must create a Firebase project, enable billing only if needed after reviewing current pricing, and configure the project for the AGROVERSE GitHub Pages domain. Never share passwords or private credentials in chat or commit them.

## 2. Enable email authentication
Firebase Console → Authentication → Sign-in method → Email/Password → Enable. Also configure the authorized domain:
`yatharthburde-debug.github.io`.
Use the email verification and password-reset flows. Configure an appropriate support/contact and privacy policy before public registration.

## 3. Create Firestore
Firebase Console → Firestore Database → Create database. Review region/data residency and costs with the project owner. Open Rules and publish the contents of `firestore.rules` from this repository.

The rules ensure each authenticated user can access only:
- `users/{their UID}` (their own farmer profile)
- `users/{their UID}/farmRecords/{record ID}` (their own farm diary)

Community and marketplace collections are deliberately denied until their moderation, seller verification, abuse prevention and transaction design are ready.

## 4. Add the web app configuration
Firebase Console → Project settings → Your apps → Web app. Copy the public web-app configuration values (apiKey, authDomain, projectId, appId) into the `firebaseConfig` object at the top of `account.html`, replacing all `YOUR_...` placeholders. Firebase web config is not a server secret, but security must come from Authentication and Firestore Rules. Never put service-account private keys in browser code or GitHub.

## 5. Test before inviting users
Use a test account and verify: sign up, email verification, login, logout, password reset, profile save, record add/list/delete, and that a second account cannot read or modify the first account's records. Check mobile and desktop. Do not use real farmer personal data until privacy, consent, data retention, deletion and support processes are ready.

## Current limitations
- Account page supports email/password registration, login, password reset, farmer profile and per-account farm records once Firebase is configured.
- Existing `farm-dashboard.html` remains a local device-only diary; this account page is a separate cloud-account prototype. Migrate/import local records only after the owner has reviewed consent and tested the flow.
- Community publishing and Marketplace seller/order/payment features are NOT enabled by this setup. Do not collect payments or claim listings are verified until a proper backend, moderation and a compliant payment provider are implemented.
- Keep Firebase rules restrictive. Never use public test rules in production.


## Community and marketplace submissions
The Community and Marketplace pages support Firebase submission prototypes. Posts and seller listings are created with status pending; public queries show approved entries only. Deploy the updated firestore.rules. Approval must be done by a trusted server-side moderator using Firebase Admin SDK in a protected environment. Never place admin credentials in browser code. No checkout, payments, direct contact or dispute workflow is enabled.