// WORLDLINE India expansion: district travel panel and original local character directory.
const panel=document.querySelector('#lifePanel');
if(panel && !document.querySelector('#indiaDistricts')){
  const wrap=document.createElement('section');
  wrap.id='indiaDistricts';
  wrap.style.cssText='margin-top:10px;padding-top:10px;border-top:1px solid #ffffff24';
  wrap.innerHTML=`
    <h3 style="margin:0 0 7px;color:#64e6ff;font:700 11px Orbitron">🇮🇳 EXPLORE INDIA</h3>
    <p style="margin:0 0 8px;color:#a9c3ce;font-size:9px;line-height:1.5">Prototype fast-travel points inside the current playable region.</p>
    <div class="india-destinations"></div>
    <button type="button" id="indiaResidents" style="width:100%;margin-top:7px">👥 Meet local residents</button>
    <div id="indiaResidentCard" hidden style="margin-top:7px;padding:8px;border-radius:8px;background:#102b3a;color:#dceef4;line-height:1.5"></div>`;
  panel.append(wrap);
  const destinations=[
    {name:'Sitabuldi Market',x:-72,z:-62,desc:'Busy shopping streets and local stores.'},
    {name:'Zero Mile Plaza',x:-28,z:-88,desc:'Central city landmark and meeting point.'},
    {name:'Dharampeth',x:76,z:-70,desc:'Residential streets, cafes and services.'},
    {name:'Futala Lake',x:145,z:105,desc:'Lakeside promenade and public garden.'},
    {name:'Ambazari Garden',x:-155,z:-115,desc:'Green space and walking paths.'},
    {name:'MIHAN Business Park',x:190,z:-180,desc:'Modern offices and industrial business district.'},
    {name:'Sadar Bazaar',x:-120,z:72,desc:'Market district and neighborhood shops.'},
    {name:'Civil Lines',x:82,z:94,desc:'Civic buildings and premium residences.'},
    {name:'Saoner Town',x:-420,z:330,desc:'Small-town market and rural surroundings.'},
    {name:'Green Valley Farm',x:-285,z:260,desc:'Crop fields, irrigation and farm equipment.'},
    {name:'Port Azure',x:420,z:330,desc:'Original fictional coastal port district.'},
    {name:'Skyway Airport',x:330,z:-300,desc:'Regional airport prototype.'}
  ];
  const list=wrap.querySelector('.india-destinations');
  list.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:5px';
  destinations.forEach(d=>{
    const b=document.createElement('button');b.type='button';b.textContent='📍 '+d.name;
    b.style.cssText='min-height:34px;padding:6px 3px;border:1px solid #ffffff30;border-radius:7px;background:#102b3a;color:#eafaff;font-size:9px;cursor:pointer';
    b.title=d.desc;
    b.addEventListener('click',()=>{
      if(typeof window.worldlineTravelTo!=='function'){const s=document.querySelector('#lifeStatus');if(s)s.textContent='World is still loading. Try again in a moment.';return}
      window.worldlineTravelTo(d.x,d.z,d.name);
      const s=document.querySelector('#lifeStatus');if(s)s.textContent=d.desc;
    });
    list.append(b);
  });
  const residents=[
    {name:'Aarav Deshmukh',role:'Auto mechanic · Sitabuldi',line:'“Garage mein service aur repairs ka kaam mil jayega.”'},
    {name:'Meera Kulkarni',role:'Cafe owner · Dharampeth',line:'“Naye cafe ke liye local suppliers dhoondh rahi hoon.”'},
    {name:'Sameer Khan',role:'Market trader · Sadar',line:'“Subah market jaldi lagta hai; fresh stock dekhna.”'},
    {name:'Kavita Wankhede',role:'Farm manager · Green Valley',line:'“Is season mein irrigation schedule par dhyan dena.”'},
    {name:'Rohan Bawankule',role:'Small business owner · Saoner',line:'“Town market mein naye business ke liye jagah hai.”'},
    {name:'Ananya Rao',role:'Software engineer · MIHAN',line:'“Business park mein technology jobs ke options hain.”'}
  ];
  let residentIndex=0;
  const card=wrap.querySelector('#indiaResidentCard');
  wrap.querySelector('#indiaResidents').addEventListener('click',()=>{
    const p=residents[residentIndex++%residents.length];
    card.hidden=false;
    card.innerHTML='<strong style="color:#64e6ff">'+p.name+'</strong><br><span style="color:#a9c3ce">'+p.role+'</span><br>'+p.line;
  });
}
