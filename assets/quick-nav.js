(() => {
  "use strict";
  if (document.getElementById("agroverseQuickNav")) return;

  const style = document.createElement("style");
  style.textContent = `
    #agroverseQuickNav{position:fixed;right:18px;bottom:18px;z-index:9999;display:flex;gap:8px;align-items:center;padding:7px;background:rgba(255,255,255,.96);border:1px solid #dce8dd;border-radius:14px;box-shadow:0 8px 28px rgba(15,55,30,.18);backdrop-filter:blur(10px)}
    #agroverseQuickNav a{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 13px;border-radius:9px;background:#edf6eb;color:#174d2c;text-decoration:none;font:700 13px/1.2 system-ui,sans-serif;white-space:nowrap}
    #agroverseQuickNav a:last-child{background:#176b3a;color:#fff}
    #agroverseQuickNav a:focus-visible{outline:3px solid #b9e6a5;outline-offset:2px}
    @media(max-width:480px){#agroverseQuickNav{right:10px;bottom:10px;left:10px;justify-content:center}#agroverseQuickNav a{flex:1;padding:11px 8px;font-size:12px}}
  `;
  const nav = document.createElement("nav");
  nav.id = "agroverseQuickNav";
  nav.setAttribute("aria-label", "Quick navigation");
  nav.innerHTML = '<a href="./index.html" aria-label="Go to AGROVERSE home">⌂ Home</a><a href="./index.html#all-pages" aria-label="View all AGROVERSE sections">▦ All Sections</a>';
  document.head.appendChild(style);
  document.body.appendChild(nav);
})();