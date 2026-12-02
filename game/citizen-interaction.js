// WORLDLINE citizen interaction controls for desktop and touch devices.
const panel=document.querySelector('#lifePanel');
if(panel&&!document.querySelector('#citizenInteraction')){
 const section=document.createElement('section');
 section.id='citizenInteraction';
 section.style.cssText='margin-top:10px;padding-top:10px;border-top:1px solid #ffffff24';
 section.innerHTML=`
  <h3 style="margin:0 0 7px;color:#64e6ff;font:700 11px Orbitron">👥 LOCAL RESIDENTS</h3>
  <p style="margin:0 0 7px;color:#a9c3ce;font-size:9px;line-height:1.5">Walk close to a named resident and talk to them.</p>
  <button type="button" id="talkCitizen" style="width:100%">💬 Talk to nearby resident · F</button>
  <div id="citizenDialogue" hidden style="margin-top:7px;padding:8px;border-radius:8px;background:#102b3a;color:#dceef4;line-height:1.5"></div>`;
 panel.append(section);
 section.querySelector('#talkCitizen').addEventListener('click',()=>{
  if(typeof window.worldlineTalkToNearest==='function')window.worldlineTalkToNearest();
 });
}
addEventListener('keydown',event=>{
 if(event.code==='KeyF'&&!event.repeat){
  if(typeof window.worldlineTalkToNearest==='function')window.worldlineTalkToNearest();
 }
});
