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
  const actions=document.createElement('div');
  actions.id='interiorActions';
  actions.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:7px';
  actions.innerHTML='<button type="button" data-action="seed">🌱 Buy seed pack · ₹80</button><button type="button" data-action="clothes">👕 Buy clothes · ₹120</button><button type="button" data-action="office">💼 Office shift · +₹250</button><button type="button" data-action="inventory">🎒 My inventory</button>';
  section.append(actions);
  actions.addEventListener('click',event=>{
    const button=event.target.closest('[data-action]'); if(!button)return;
    const economy=window.worldlineEconomy; if(!economy)return;
    if(button.dataset.action==='seed') economy.buyItem('Seed pack',80);
    if(button.dataset.action==='clothes') economy.buyItem('Clothes',120);
    if(button.dataset.action==='office') economy.earn(250,'Office shift complete.');
    if(button.dataset.action==='inventory'){
      const items=economy.getInventory();
      const status=document.querySelector('#lifeStatus');
      if(status)status.textContent=items.length?'Inventory: '+items.join(', '):'Inventory is empty.';
    }
  });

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
