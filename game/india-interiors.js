// WORLDLINE first interior interaction panel. Rooms are prototype spaces, not finished shop/home gameplay.
const panel=document.querySelector('#lifePanel');
if(panel && !document.querySelector('#indiaInteriors')){
  const section=document.createElement('section');
  section.id='indiaInteriors';
  section.style.cssText='margin-top:10px;padding-top:10px;border-top:1px solid #ffffff24';
  section.innerHTML=`
    <h3 style="margin:0 0 7px;color:#64e6ff;font:700 11px Orbitron">🏠 ENTER BUILDINGS</h3>
    <p style="margin:0 0 7px;color:#a9c3ce;font-size:9px;line-height:1.5">First interior prototypes. Select a place to enter.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
      <button type="button" data-room="market">🛍️ General store</button>
      <button type="button" data-room="home">🏡 Apartment</button>
      <button type="button" data-room="office">🏢 MIHAN office</button>
      <button type="button" id="exitInterior">↩ Exit building</button>
    </div>`;
  panel.append(section);
  section.querySelectorAll('[data-room]').forEach(button=>{
    button.addEventListener('click',()=>{
      if(typeof window.worldlineEnterBuilding!=='function')return;
      window.worldlineEnterBuilding(button.dataset.room);
    });
  });
  section.querySelector('#exitInterior').addEventListener('click',()=>{
    if(typeof window.worldlineExitBuilding==='function')window.worldlineExitBuilding();
  });
}
