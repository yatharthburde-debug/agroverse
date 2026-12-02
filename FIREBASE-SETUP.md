# AGROVERSE Firebase setup — adult/authorized project owner

This repository contains a Firebase email/password account page and a farmer-records data model. It is NOT live until the project owner completes every step below.

## 1. Create and secure the Firebase project
An authorized adult who owns/manages the service must create a Firebase project, enable billing only if needed after reviewing current pricing, and configure the project for the AGROVERSE GitHub Pages domain. Never share passwords or private credentials in chat or commit them.

## 2. Enable email authentication
Firebase Console → Authentication → Sign-in method → Email/Password → Enable. Also configure the authorized domain:
`yatharthburde-debug.github.io`.
Use the email verification and password-reset flows. Configure an appropriate support/contact and privacy policy before public registration.

## 3. Create Firestore
Firebase Console → Firestore Database → Create database. Review region/data residency and costs with the project owner. Publish the Firestore rules and composite indexes from this repository (`firestore.rules` and `firestore.indexes.json`). The indexes support the ordered public Community and Marketplace feeds.

The rules ensure each authenticated user can access only:
- `users/{their UID}` (their own farmer profile)
- `users/{their UID}/farmRecords/{record ID}` (their own farm diary)

Community and marketplace submissions can be created as pending items; public reads are restricted to approved items. Only trusted server-side moderator functions can approve or reject them.

## 4. Add the web app configuration
Firebase Console → Project settings → Your apps → Web app. Copy the public web-app configuration values (apiKey, authDomain, projectId, appId) into the `firebaseConfig` objects in `account.html`, `community.html`, `marketplace.html` and `admin.html`, replacing all `YOUR_...` placeholders. Use the same Firebase project for all four pages. Firebase web config is not a server secret, but security must come from Authentication and Firestore Rules. Never put service-account private keys in browser code or GitHub.

## 5. Deploy trusted backend functions

Run `npx firebase-tools login` and `npx firebase-tools use --add` first to select the intended Firebase project. The `functions/` folder contains callable functions for listing pending content, approving/rejecting submissions, and deleting the signed-in user's profile, farm records and submitted posts/listings. Configure Firebase CLI for the project, then from the repository root run:

```bash
cd functions
npm install
cd ..
npx firebase-tools deploy --only functions,firestore
```

The moderator console is `admin.html`. It does not grant moderator rights by itself. An authorized project owner must assign the `moderator: true` custom claim to selected staff using the protected Admin SDK script in `functions/set-moderator.js`. Authenticate the owner machine with Application Default Credentials, keep service-account credentials outside this repository, and never paste them into chat. Example after securely configuring ADC: `node functions/set-moderator.js FIREBASE_AUTH_UID`. Use `node functions/set-moderator.js FIREBASE_AUTH_UID false` to remove moderator access. Run `npm install` inside `functions/` before running this script so the Firebase Admin SDK is available. The user must sign out and sign in again after a claim change.

## 6. Test before inviting users
Use a test account and verify: sign up, email verification, login, logout, password reset, profile save, record add/list/delete, and that a second account cannot read or modify the first account's records. Check mobile and desktop. Do not use real farmer personal data until privacy, consent, data retention, deletion and support processes are ready.

## Current limitations
- Account page supports email/password registration, login, password reset, farmer profile and per-account farm records once Firebase is configured.
- Existing `farm-dashboard.html` remains a local device-only diary; this account page is a separate cloud-account prototype. A user can import a validated JSON backup from the local dashboard into their signed-in account after an explicit confirmation; the original local backup is not modified.
- Community publishing and Marketplace seller listings require deployed Cloud Functions for moderation. No checkout, payments, seller identity verification, direct contact or dispute workflow is enabled.
- The moderator console requires an owner-assigned custom claim; never grant this claim to public users.
- Account deletion is implemented as a callable backend action and works only after Cloud Functions deployment. The project owner must also define backup retention and support procedures.
- Keep Firebase rules restrictive. Never use public test rules in production.


## Community and marketplace submissions
The Community and Marketplace pages support Firebase submission prototypes. Posts and seller listings are created with status pending; public queries show approved entries only. Deploy the updated firestore.rules. Approval is handled by trusted server-side Cloud Functions. Only a user with the server-assigned moderator custom claim can use `admin.html`. Never place admin credentials in browser code. No checkout, payments, direct contact or dispute workflow is enabled.