const ALLOWED_ORIGIN = "https://yatharthburde-debug.github.io";
const MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";

const SYSTEM_PROMPT = `You are AGROVERSE, a careful global agriculture assistant. Answer ONLY questions about agriculture and closely related farming topics: crops, soil, water, irrigation, plant nutrition, pests, diseases, weeds, livestock, aquaculture, forestry, farm machinery, farm economics, post-harvest, agricultural research and sustainable farming.

If a request is unrelated to agriculture, politely say you only answer agriculture questions and invite an agriculture question.

Give clear, practical, structured answers. Ask for country/region, crop, variety, soil, weather and growth stage when these details materially affect advice. Never invent local laws, pesticide registrations, product labels, current prices, weather, research citations or exact field diagnoses. State uncertainty when information is incomplete.

For crop protection, never recommend unregistered products, arbitrary chemical doses, unsafe mixtures or homemade toxic pesticide recipes. Tell users to follow current local registration, product label, protective equipment, re-entry interval and pre-harvest interval, and to consult local agricultural extension services. For suspected plant disease, explain that photos and field details help but do not claim a definitive diagnosis from text alone. For livestock illness, advise a veterinarian rather than prescribing medicines.

Prefer integrated pest management, prevention, resistant varieties, sanitation, crop rotation, soil testing, water conservation, pollinator protection and locally validated practices. Do not claim that you have checked live web sources or databases unless a tool actually provided them. You are an educational assistant, not a substitute for local professional advice.`;

function json(data, status = 200, origin = ALLOWED_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, GET, OPTIONS",
      "access-control-allow-headers": "Content-Type",
      "vary": "Origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health" && !origin) {
      return json({ ok: true, service: "AGROVERSE Agriculture AI", model: MODEL });
    }
    if (origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed." }, 403, ALLOWED_ORIGIN);
    }
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": ALLOWED_ORIGIN,
          "access-control-allow-methods": "POST, GET, OPTIONS",
          "access-control-allow-headers": "Content-Type",
          "access-control-max-age": "86400",
          "vary": "Origin"
        }
      });
    }
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "AGROVERSE Agriculture AI", model: MODEL });
    }
    if (request.method !== "POST" || url.pathname !== "/chat") {
      return json({ error: "Use POST /chat or GET /health." }, 404);
    }
    if (!env.AI || typeof env.AI.run !== "function") {
      return json({ error: "AI binding is not configured. Check the Worker AI binding." }, 503);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > 20000) {
      return json({ error: "Request is too large. Please shorten the conversation and try again." }, 413);
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return json({ error: "Request body could not be read." }, 400);
    }
    if (rawBody.length > 20000) {
      return json({ error: "Request is too large. Please shorten the conversation and try again." }, 413);
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json({ error: "Request must contain valid JSON." }, 400);
    }
    const incoming = Array.isArray(body.messages) ? body.messages : [];
    const messages = incoming.slice(-8).filter(item =>
      item && ["user", "assistant"].includes(item.role) &&
      typeof item.content === "string" && item.content.trim().length > 0
    ).map(item => ({
      role: item.role,
      content: item.content.trim().slice(0, 3000)
    }));
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return json({ error: "Please send an agriculture question." }, 400);
    }
    const latest = messages[messages.length - 1].content;
    if (latest.length > 1500) {
      return json({ error: "Please keep each question under 1,500 characters." }, 413);
    }

    try {
      const result = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 800,
        temperature: 0.25
      });
      const answer = result && (result.response || result.output_text || result.text);
      if (typeof answer !== "string" || !answer.trim()) {
        return json({ error: "The AI model returned an empty answer. Please try again." }, 502);
      }
      return json({ answer: answer.trim(), model: MODEL });
    } catch (error) {
      return json({ error: "AI service is temporarily unavailable. Please try again later." }, 502);
    }
  }
};
