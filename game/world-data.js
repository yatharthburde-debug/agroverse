// WORLDLINE — India-first global world registry.
// This is a planning/data layer: only locations marked prototype are represented
// in the current playable demo. Other destinations are planned expansion targets.
export const WORLDLINE_WORLD = {
  startingCountry: "India",
  countries: [
    { id: "IN", name: "India", status: "home", currency: "INR", regions: [
      { name: "Maharashtra", status: "prototype", cities: [
        { name: "Nagpur", status: "prototype", note: "Metro-inspired urban hub" },
        { name: "Saoner", status: "prototype", note: "Rural town and farming surroundings" },
        { name: "Mumbai", status: "prototype", note: "Coastal metropolitan district" },
        { name: "Pune", status: "planned" },
        { name: "Nashik", status: "planned" },
        { name: "Chhatrapati Sambhajinagar", status: "planned" },
        { name: "Amravati", status: "planned" },
        { name: "Wardha", status: "planned" }
      ]},
      { name: "Delhi", status: "planned", cities: [{ name: "New Delhi", status: "planned" }] },
      { name: "Karnataka", status: "planned", cities: [{ name: "Bengaluru", status: "planned" }, { name: "Mysuru", status: "planned" }] },
      { name: "Telangana", status: "planned", cities: [{ name: "Hyderabad", status: "planned" }] },
      { name: "Tamil Nadu", status: "planned", cities: [{ name: "Chennai", status: "planned" }, { name: "Coimbatore", status: "planned" }] },
      { name: "West Bengal", status: "planned", cities: [{ name: "Kolkata", status: "planned" }] },
      { name: "Gujarat", status: "planned", cities: [{ name: "Ahmedabad", status: "planned" }, { name: "Surat", status: "planned" }] },
      { name: "Rajasthan", status: "planned", cities: [{ name: "Jaipur", status: "planned" }, { name: "Jaisalmer", status: "planned" }] },
      { name: "Madhya Pradesh", status: "planned", cities: [{ name: "Bhopal", status: "planned" }, { name: "Indore", status: "planned" }] },
      { name: "Uttar Pradesh", status: "planned", cities: [{ name: "Lucknow", status: "planned" }, { name: "Varanasi", status: "planned" }] },
      { name: "Punjab", status: "planned", cities: [{ name: "Amritsar", status: "planned" }, { name: "Ludhiana", status: "planned" }] },
      { name: "Haryana", status: "planned", cities: [{ name: "Gurugram", status: "planned" }] },
      { name: "Kerala", status: "planned", cities: [{ name: "Kochi", status: "planned" }, { name: "Thiruvananthapuram", status: "planned" }] },
      { name: "Goa", status: "planned", cities: [{ name: "Panaji", status: "planned" }] },
      { name: "Assam", status: "planned", cities: [{ name: "Guwahati", status: "planned" }] },
      { name: "Bihar", status: "planned", cities: [{ name: "Patna", status: "planned" }] },
      { name: "Odisha", status: "planned", cities: [{ name: "Bhubaneswar", status: "planned" }] },
      { name: "Jharkhand", status: "planned", cities: [{ name: "Ranchi", status: "planned" }] },
      { name: "Chhattisgarh", status: "planned", cities: [{ name: "Raipur", status: "planned" }] },
      { name: "Himachal Pradesh", status: "planned", cities: [{ name: "Shimla", status: "planned" }] },
      { name: "Uttarakhand", status: "planned", cities: [{ name: "Dehradun", status: "planned" }] },
      { name: "Jammu and Kashmir", status: "planned", cities: [{ name: "Srinagar", status: "planned" }] },
      { name: "Andhra Pradesh", status: "planned", cities: [{ name: "Visakhapatnam", status: "planned" }] },
      { name: "Arunachal Pradesh", status: "planned", cities: [{ name: "Itanagar", status: "planned" }] },
      { name: "Manipur", status: "planned", cities: [{ name: "Imphal", status: "planned" }] },
      { name: "Meghalaya", status: "planned", cities: [{ name: "Shillong", status: "planned" }] },
      { name: "Mizoram", status: "planned", cities: [{ name: "Aizawl", status: "planned" }] },
      { name: "Nagaland", status: "planned", cities: [{ name: "Kohima", status: "planned" }] },
      { name: "Sikkim", status: "planned", cities: [{ name: "Gangtok", status: "planned" }] },
      { name: "Tripura", status: "planned", cities: [{ name: "Agartala", status: "planned" }] }
    ], unionTerritories: [
      "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
      "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Delhi", "Puducherry"
    ]},
    { id: "US", name: "United States", status: "planned", currency: "USD", cities: ["New York", "Los Angeles", "Miami", "Chicago", "San Francisco"] },
    { id: "AE", name: "United Arab Emirates", status: "planned", currency: "AED", cities: ["Dubai", "Abu Dhabi"] },
    { id: "GB", name: "United Kingdom", status: "planned", currency: "GBP", cities: ["London", "Manchester", "Edinburgh"] },
    { id: "JP", name: "Japan", status: "planned", currency: "JPY", cities: ["Tokyo", "Osaka", "Kyoto"] },
    { id: "FR", name: "France", status: "planned", currency: "EUR", cities: ["Paris", "Marseille", "Nice"] },
    { id: "DE", name: "Germany", status: "planned", currency: "EUR", cities: ["Berlin", "Munich", "Hamburg"] },
    { id: "IT", name: "Italy", status: "planned", currency: "EUR", cities: ["Rome", "Milan", "Venice"] },
    { id: "AU", name: "Australia", status: "planned", currency: "AUD", cities: ["Sydney", "Melbourne", "Perth"] },
    { id: "SG", name: "Singapore", status: "planned", currency: "SGD", cities: ["Singapore"] },
    { id: "TH", name: "Thailand", status: "planned", currency: "THB", cities: ["Bangkok", "Phuket", "Chiang Mai"] },
    { id: "NP", name: "Nepal", status: "planned", currency: "NPR", cities: ["Kathmandu", "Pokhara"] },
    { id: "LK", name: "Sri Lanka", status: "planned", currency: "LKR", cities: ["Colombo", "Kandy"] },
    { id: "CA", name: "Canada", status: "planned", currency: "CAD", cities: ["Toronto", "Vancouver", "Montreal"] },
    { id: "ZA", name: "South Africa", status: "planned", currency: "ZAR", cities: ["Cape Town", "Johannesburg"] },
    { id: "BT", name: "Bhutan", status: "planned", currency: "BTN", cities: ["Thimphu", "Paro"] }
  ]
};

const panel = document.querySelector("#lifePanel");
if (panel && !document.querySelector("#worldMapButton")) {
  const button = document.createElement("button");
  button.id = "worldMapButton";
  button.textContent = "🌍 World map";
  button.style.gridColumn = "span 2";
  panel.querySelector('div[style*="grid-template-columns"]')?.append(button);

  const overlay = document.createElement("section");
  overlay.id = "worldMapOverlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="wm-card">
      <button class="wm-close" aria-label="Close map">✕</button>
      <div class="wm-kicker">WORLDLINE GLOBAL ATLAS</div>
      <h2>India first. The world next.</h2>
      <p class="wm-intro">Choose a country or explore India's regions. Labels show honest development status.</p>
      <div class="wm-legend"><span>● Prototype data</span><span>○ Planned expansion</span></div>
      <div class="wm-countries"></div>
      <div class="wm-details" aria-live="polite">Select a country to view its regions and destinations.</div>
    </div>`;
  document.body.append(overlay);

  const style = document.createElement("style");
  style.textContent = `
    #worldMapOverlay{position:fixed;inset:0;z-index:1000;background:#020810df;display:grid;place-items:center;padding:16px;font-family:Inter,Arial,sans-serif}
    #worldMapOverlay[hidden]{display:none}
    .wm-card{position:relative;width:min(920px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(145deg,#102b39,#07131e);border:1px solid #64e6ff66;border-radius:18px;padding:24px;color:#effaff;box-shadow:0 24px 90px #0009}
    .wm-close{position:absolute;right:16px;top:16px;border:1px solid #ffffff40;background:#18394a;color:white;border-radius:9px;padding:8px 12px;cursor:pointer}
    .wm-kicker{font-size:10px;letter-spacing:3px;color:#64e6ff;font-weight:800}
    .wm-card h2{font-size:clamp(22px,4vw,34px);margin:9px 0}
    .wm-intro{color:#a9c3ce;font-size:13px}
    .wm-legend{display:flex;gap:18px;flex-wrap:wrap;font-size:11px;color:#b9d0d9;margin:16px 0}
    .wm-countries{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px}
    .wm-country{background:#153344;border:1px solid #ffffff20;border-radius:10px;padding:11px;text-align:left;color:white;cursor:pointer}
    .wm-country:hover,.wm-country.active{border-color:#64e6ff;background:#1b4a5d}
    .wm-country small{display:block;color:#9bb9c5;margin-top:4px}
    .wm-details{margin-top:14px;padding:15px;border-radius:12px;background:#06111b;border:1px solid #ffffff18;color:#d9edf4;font-size:12px;line-height:1.8}
    .wm-details h3{margin:0 0 8px;color:#64e6ff;font-size:15px}
    .wm-tag{display:inline-block;padding:3px 7px;border-radius:6px;margin:3px;background:#18394a}
    .wm-tag.prototype{border:1px solid #43d6a0;color:#8ff0c4}.wm-tag.planned{border:1px solid #718494;color:#b9c8d0}
    @media(max-width:600px){.wm-card{padding:17px}.wm-countries{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.append(style);

  const countriesEl = overlay.querySelector(".wm-countries");
  const details = overlay.querySelector(".wm-details");
  function showCountry(country, selectedButton) {
    overlay.querySelectorAll(".wm-country").forEach(el => el.classList.toggle("active", el === selectedButton));
    const regions = country.regions || [];
    const regionMarkup = regions.map(region => {
      const cities = (region.cities || []).map(city => `<span class="wm-tag ${city.status}">${city.name} · ${city.status}</span>`).join("");
      return `<div><strong>${region.name}</strong> <span class="wm-tag ${region.status}">${region.status}</span><div>${cities}</div></div>`;
    }).join("");
    const cityMarkup = (country.cities || []).map(city => `<span class="wm-tag planned">${city}</span>`).join("");
    const uts = country.unionTerritories ? `<p><strong>Union Territories:</strong><br>${country.unionTerritories.join(" · ")}</p>` : "";
    details.innerHTML = `<h3>${country.name}</h3><p>Development status: <strong>${country.status}</strong> · Currency: ${country.currency || "Regional"}</p>${regionMarkup || cityMarkup}${uts}`;
  }
  WORLDLINE_WORLD.countries.forEach(country => {
    const btn = document.createElement("button");
    btn.className = "wm-country";
    btn.innerHTML = `${country.id === "IN" ? "🇮🇳 " : "🌐 "}${country.name}<small>${country.status === "home" ? "Starting country" : "Expansion planned"}</small>`;
    btn.addEventListener("click", () => showCountry(country, btn));
    countriesEl.append(btn);
  });
  button.addEventListener("click", () => { overlay.hidden = false; showCountry(WORLDLINE_WORLD.countries[0], countriesEl.firstElementChild); });
  overlay.querySelector(".wm-close").addEventListener("click", () => { overlay.hidden = true; });
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.hidden = true; });
}
