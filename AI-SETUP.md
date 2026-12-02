# AGROVERSE Live Agriculture AI — Backend Setup

The public website is hosted on GitHub Pages. GitHub Pages serves static files, so the AI model must run behind a separate server-side endpoint. This folder contains the Worker backend; no AI secret or account token belongs in the website HTML.

## What is included

- `cloudflare-worker/worker.js`: agriculture-only chat API.
- `wrangler.toml`: Cloudflare Workers AI binding configuration.
- Website integration: the chat page can call the deployed endpoint once its URL is configured.

## Before deployment

A parent/guardian or other authorized adult should own and manage the hosting account, review the provider's age rules and usage/billing terms, and approve deployment. AI inference may incur usage charges; check the current pricing and account limits before enabling it. Do not share account passwords or API tokens in chat, GitHub, screenshots, or website code.

## Deploy the Worker (adult account owner)

1. Install a current Node.js LTS version on the development computer.
2. From the repository root, run:

   ```bash
   npx wrangler login
   npx wrangler deploy
   ```

3. In the hosting dashboard, confirm the Worker has the Workers AI binding named `AI`. The included `wrangler.toml` declares this binding.
4. Copy the deployed Worker URL. It will look similar to `https://agroverse-agriculture-ai.<account-subdomain>.workers.dev`.

## Connect the website

In `ai-assistant.html`, set the `AI_API_URL` constant to the deployed Worker base URL, for example:

```js
const AI_API_URL = "https://agroverse-agriculture-ai.<account-subdomain>.workers.dev";
```

Keep the URL's origin exactly as shown by the deployment. The Worker only allows requests from the current AGROVERSE GitHub Pages origin.

## Test

- Open `https://<worker-host>/health`. It should return JSON with `ok: true`.
- Send a test POST request to `https://<worker-host>/chat` from the AGROVERSE site.
- Confirm agriculture questions receive model-generated answers and unrelated questions are politely declined.
- Confirm the browser console contains no CORS errors.

## Safety and limitations

- The model is generative and can make mistakes. Verify crop-specific decisions with local agricultural universities or extension officers.
- It does not automatically access live weather, market prices, pesticide registries, local laws or research databases.
- Never rely on it for definitive disease diagnosis, pesticide dose selection or veterinary prescriptions.
- The Worker applies origin checks, request-size limits and a strict agriculture-only system instruction. Origin checks are not a complete abuse-prevention or rate-limiting system; add provider-side limits/monitoring before public promotion.
- Do not add private API tokens to `ai-assistant.html` or any public repository file.
