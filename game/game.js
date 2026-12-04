import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const root=document.querySelector('#game'),progress=document.querySelector('#progress'),loadtext=document.querySelector('#loadtext');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8ab7c8);scene.fog=new THREE.Fog(0x8ab7c8,150,620);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,1200);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdaf4ff,0x43533a,2.0));
const sun=new THREE.DirectionalLight(0xffe2b5,3.2);sun.position.set(-120,180,90);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-180;sun.shadow.camera.right=180;sun.shadow.camera.top=180;sun.shadow.camera.bottom=-180;scene.add(sun);
const mats={grass:new THREE.MeshStandardMaterial({color:0x52764b,roughness:1}),road:new THREE.MeshStandardMaterial({color:0x26333a,roughness:.94}),line:new THREE.MeshBasicMaterial({color:0xc8d4c9}),side:new THREE.MeshStandardMaterial({color:0x9ca69c,roughness:1}),glass:new THREE.MeshStandardMaterial({color:0x6e9cae,metalness:.25,roughness:.2}),trunk:new THREE.MeshStandardMaterial({color:0x60452f}),leaf:new THREE.MeshStandardMaterial({color:0x2d6847,roughness:1})};
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),mats.grass);ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;scene.add(ground);
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(parent,x,y,z,sx,sy,sz,mat,shadow=true){const m=new THREE.Mesh(boxGeo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m}
function road(x,z,w,d){box(scene,x,.005,z,w,.12,d,mats.road,false);if(w>d){for(let p=-w/2+5;p<w/2-3;p+=13)box(scene,x+p,.071,z,.0+5,.025,.16,mats.line,false)}else{for(let p=-d/2+5;p<d/2-3;p+=13)box(scene,x,.071,z+p,.16,.025,5,mats.line,false)}}
road(0,0,18,1000);road(0,0,1000,18);
for(let i=-10;i<=10;i++){if(i===0)continue;road(i*52,0,10,1000);road(0,i*52,1000,10)}
const palettes=[0x9dabb0,0xc5b8a2,0x718b91,0xb7a18a,0x687985,0xd0c8b8,0x8c9a9c,0x9a8c7d];
const buildings=[];
for(let gx=-9;gx<=9;gx++)for(let gz=-9;gz<=9;gz++){if(Math.abs(gx)<1&&Math.abs(gz)<1)continue;const cx=gx*52,cz=gz*52;for(let k=0;k<3;k++){const x=cx+(k-1)*13+(Math.random()-.5)*3,z=cz+(Math.random()-.5)*22;const w=8+Math.random()*5,d=8+Math.random()*7,h=9+Math.random()* (Math.abs(gx)+Math.abs(gz)<5?65:24);const mat=new THREE.MeshStandardMaterial({color:palettes[Math.floor(Math.random()*palettes.length)],roughness:.83});const b=box(scene,x,h/2,z,w,h,d,mat);buildings.push(b);box(scene,x,h+.08,z,w+.3,.22,d+.3,new THREE.MeshStandardMaterial({color:0x35434a}),false);if(h>24){const roof=box(scene,x,h+.35,z,w*.45,.35,d*.45,new THREE.MeshStandardMaterial({color:0x53666b}),false);roof.position.y=h+.35}}}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);box(g,0,1.1*s,0,.45*s,2.2*s,.45*s,mats.trunk);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5*s,1),mats.leaf);crown.position.y=2.6*s;crown.castShadow=true;g.add(crown);scene.add(g)}
for(let x=-470;x<=470;x+=25)for(let z=-470;z<=470;z+=25){if(Math.abs(x%52)<12||Math.abs(z%52)<12)continue;if(Math.random()>.62)tree(x+(Math.random()-.5)*8,z+(Math.random()-.5)*8,.7+Math.random()*.7)}
// Distant mountain silhouettes
const mountainMat=new THREE.MeshStandardMaterial({color:0x627f78,roughness:1});
for(let i=0;i<32;i++){const r=14+Math.random()*28,h=35+Math.random()*85;const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,6),mountainMat);const a=i/32*Math.PI*2;m.position.set(Math.cos(a)*520,h/2-5,Math.sin(a)*520);m.rotation.y=Math.random()*3;scene.add(m)}
// Vehicle: original compact sport utility, simple stylized geometry
const car=new THREE.Group();const bodyMat=new THREE.MeshStandardMaterial({color:0x12a6a4,metalness:.65,roughness:.28});box(car,0,.78,0,2.25,.72,4.1,bodyMat);box(car,0,1.35,-.25,1.8,.72,2.05,mats.glass);box(car,0,1.05,1.45,1.9,.18,.65,bodyMat);const wheelGeo=new THREE.CylinderGeometry(.43,.43,.28,20);const wheelMat=new THREE.MeshStandardMaterial({color:0x111820,roughness:.9});const wheels=[];for(const x of [-1.12,1.12])for(const z of [-1.35,1.35]){const wh=new THREE.Mesh(wheelGeo,wheelMat);wh.rotation.z=Math.PI/2;wh.position.set(x,.43,z);wh.castShadow=true;car.add(wh);wheels.push(wh)}car.position.set(5,0,8);scene.add(car);
const player=new THREE.Group();const skin=new THREE.MeshStandardMaterial({color:0xc58d68}),shirt=new THREE.MeshStandardMaterial({color:0xe5a64b}),pants=new THREE.MeshStandardMaterial({color:0x263747});const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.65,5,10),shirt);torso.position.y=1.25;torso.castShadow=true;player.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),skin);head.position.y=1.95;head.castShadow=true;player.add(head);const legs=[];for(const x of [-.18,.18]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.55,4,8),pants);leg.position.set(x,.48,0);leg.castShadow=true;player.add(leg);legs.push(leg)}player.position.set(0,0,4);scene.add(player);
const keys={};let driving=false,speed=0,heading=0,walkHeading=0,run=false,stickX=0,stickY=0,gas=false,brake=false,last=performance.now(),lookX=0,lookY=0,camYaw=0,camPitch=.22,camDist=9;
function notify(t){const n=document.querySelector('#notice');n.textContent=t;n.classList.add('show');clearTimeout(notify.t);notify.t=setTimeout(()=>n.classList.remove('show'),1800)}
function toggleVehicle(){if(!driving&&player.position.distanceTo(car.position)<5){driving=true;player.visible=false;notify('Vehicle entered · Explore the city')}else if(driving){driving=false;player.visible=true;player.position.copy(car.position).add(new THREE.Vector3(2,0,0));speed=0;notify('Back on foot')}}
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')toggleVehicle();if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=false);
let pointerDown=false,px=0,py=0;renderer.domElement.addEventListener('pointerdown',e=>{pointerDown=true;px=e.clientX;py=e.clientY;if(e.pointerType==='mouse'&&renderer.domElement.requestPointerLock)renderer.domElement.requestPointerLock()});addEventListener('pointerup',()=>pointerDown=false);addEventListener('pointermove',e=>{if(document.pointerLockElement===renderer.domElement){camYaw-=e.movementX*.003;camPitch=Math.max(-.05,Math.min(.8,camPitch+e.movementY*.002))}else if(pointerDown&&e.pointerType!=='mouse'){camYaw-=(e.clientX-px)*.006;camPitch=Math.max(-.05,Math.min(.8,camPitch+(e.clientY-py)*.003));px=e.clientX;py=e.clientY}});
addEventListener('wheel',e=>camDist=Math.max(4,Math.min(18,camDist+e.deltaY*.01)),{passive:true});
const stick=document.querySelector('#stick'),nub=document.querySelector('#nub');let stickId=null;stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);moveStick(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)moveStick(e)});function moveStick(e){const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.min(42,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);stickX=Math.cos(a)*len/42;stickY=Math.sin(a)*len/42;nub.style.left='calc(50% + '+stickX*35+'px)';nub.style.top='calc(50% + '+stickY*35+'px)'}function resetStick(){stickId=null;stickX=stickY=0;nub.style.left='50%';nub.style.top='50%'}stick.addEventListener('pointerup',resetStick);stick.addEventListener('pointercancel',resetStick);
function hold(id,fn){const el=document.getElementById(id);el.addEventListener('pointerdown',e=>{e.preventDefault();fn(true)});['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,()=>fn(false)))}hold('gas',v=>gas=v);hold('brake',v=>brake=v);hold('run',v=>run=v);document.querySelector('#enter').addEventListener('click',toggleVehicle);

// Living city layer: lightweight pedestrian and traffic simulation.
const npcMat = new THREE.MeshStandardMaterial({color:0xd7b18b,roughness:.9});
const npcShirts = [0x347b8b,0xc66b42,0x67804c,0x8a6d9f,0xd0b75f].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.9}));
const pedestrians=[];
for(let i=0;i<24;i++){
  const npc=new THREE.Group();
  const torsoNpc=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.48,4,8),npcShirts[i%npcShirts.length]);torsoNpc.position.y=1.02;npc.add(torsoNpc);
  const headNpc=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),npcMat);headNpc.position.y=1.62;npc.add(headNpc);
  const side=i%2?1:-1, lane=Math.floor(i/2)%8, roadIndex=(lane-4)*52;
  npc.position.set(roadIndex+side*11,0,(Math.floor(i/16)*2-1)*((i*37)%420));
  npc.userData={axis:i%3===0?'x':'z',direction:i%2?1:-1,phase:i*.7};
  scene.add(npc);pedestrians.push(npc);
}
const traffic=[];
const trafficColors=[0xe8e8e2,0xc94e3c,0x263c56,0xd5ad42,0x4e8a75,0x25282d];
for(let i=0;i<12;i++){
  const vehicle=new THREE.Group();
  const paint=new THREE.MeshStandardMaterial({color:trafficColors[i%trafficColors.length],metalness:.35,roughness:.45});
  box(vehicle,0,.62,0,1.85,.65,3.5,paint);
  box(vehicle,0,1.12,-.2,1.5,.55,1.65,mats.glass);
  const trafficWheelMat=new THREE.MeshStandardMaterial({color:0x111820});
  for(const x of [-.94,.94])for(const z of [-1.1,1.1]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.18,12),trafficWheelMat);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.3,z);vehicle.add(wheel);
  }
  const lane=(i%5-2)*52, direction=i%2?1:-1;
  vehicle.position.set(lane+ (i%3===0?3:-3),0,(i*71)%850-425);
  vehicle.rotation.y=direction>0?0:Math.PI;
  vehicle.userData={direction,lane,speed:7+(i%4)*2};
  scene.add(vehicle);traffic.push(vehicle);
}
// Original district signboards identify areas of the expanding fictional Indian-inspired map.
function sign(textLabel,x,z,color=0x123b49){
  const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');
  ctx.fillStyle='#'+color.toString(16).padStart(6,'0');ctx.fillRect(0,0,512,128);
  ctx.strokeStyle='#70eaff';ctx.lineWidth=5;ctx.strokeRect(4,4,504,120);
  ctx.fillStyle='#ffffff';ctx.font='bold 42px Arial';ctx.textAlign='center';ctx.fillText(textLabel,256,80);
  const texture=new THREE.CanvasTexture(c);const board=new THREE.Mesh(new THREE.PlaneGeometry(12,3),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide}));
  board.position.set(x,5,z);scene.add(board);return board;
}
sign('NOVA CITY',0,38);sign('OLD TOWN',105,105,0x59402b);sign('GREEN VALLEY',-155,105,0x244b32);sign('INDUSTRIAL ZONE',155,-155,0x39434b);

// Green Valley agricultural expansion: crop rows, irrigation and an original tractor prop.
const farmGroup=new THREE.Group();farmGroup.position.set(-285,0,260);scene.add(farmGroup);
const soilMat=new THREE.MeshStandardMaterial({color:0x765536,roughness:1});
const cropMat=new THREE.MeshStandardMaterial({color:0x5f9b43,roughness:1});
const waterMat=new THREE.MeshStandardMaterial({color:0x3f9eb1,roughness:.25,metalness:.1});
box(farmGroup,0,-.04,0,150,.12,118,soilMat,false);
for(let row=-5;row<=5;row++){const z=row*9;box(farmGroup,0,.035,z,132,.05,.32,new THREE.MeshStandardMaterial({color:0x9a7548}),false);for(let x=-62;x<=62;x+=5){const crop=new THREE.Group();const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,.75,5),cropMat);stem.position.y=.42;crop.add(stem);const leaf=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),cropMat);leaf.scale.set(1.6,.45,.7);leaf.position.y=.72;crop.add(leaf);crop.position.set(x,.04,z+(Math.random()-.5)*1.4);farmGroup.add(crop)}}
box(farmGroup,0,.02,55,135,.08,2,waterMat,false);
const tractor=new THREE.Group();const tractorGreen=new THREE.MeshStandardMaterial({color:0x3d873e,roughness:.55});const tractorYellow=new THREE.MeshStandardMaterial({color:0xe4bd3f,roughness:.6});
box(tractor,0,.85,0,1.7,.8,2.7,tractorGreen);box(tractor,0,1.55,-.35,1.25,.9,1.3,mats.glass);box(tractor,0,1.28,1.15,1.5,.18,.55,tractorYellow);
for(const x of [-.95,.95]){for(const z of [-.8,.85]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(z>0?.55:.38,z>0?.55:.38,.28,16),wheelMat);wheel.rotation.z=Math.PI/2;wheel.position.set(x,z>0?.58:.42,z);tractor.add(wheel)}}
tractor.position.set(-320,.02,290);tractor.rotation.y=-.3;scene.add(tractor);
const barnMat=new THREE.MeshStandardMaterial({color:0x9b5537,roughness:1});box(farmGroup,48,3,-42,14,6,12,barnMat);
sign('GREEN VALLEY FARMS',-285,195,0x244b32);
// Dynamic atmosphere: a timed day/night cycle and lightweight rain particles.
const daySky=new THREE.Color(0x8ab7c8),nightSky=new THREE.Color(0x101d35);
const lampMat=new THREE.MeshStandardMaterial({color:0x3d4b50,metalness:.65,roughness:.45});
const lampGlow=new THREE.MeshStandardMaterial({color:0xffe1a1,emissive:0xffc96b,emissiveIntensity:0,roughness:.35});
for(let side=-1;side<=1;side+=2){for(let p=-390;p<=390;p+=78){const pole=new THREE.Group();box(pole,0,3.1,0,.16,6.2,.16,lampMat,false);const arm=box(pole,side*.75,6.1,0,1.6,.12,.12,lampMat,false);const bulb=box(pole,side*1.45,5.95,0,.55,.18,.42,lampGlow,false);pole.position.set(p,0,side*11);scene.add(pole)}}
const rainPositions=new Float32Array(300*3);for(let i=0;i<300;i++){rainPositions[i*3]=(Math.random()-.5)*180;rainPositions[i*3+1]=Math.random()*55;rainPositions[i*3+2]=(Math.random()-.5)*180}
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0xc8eaff,size:.16,transparent:true,opacity:.58,depthWrite:false}));rain.visible=false;scene.add(rain);
// Walkable-looking city market frontage: original fictional shops and civic buildings.
const shopWall=new THREE.MeshStandardMaterial({color:0xc7b9a0,roughness:.9});
const shopGlass=new THREE.MeshStandardMaterial({color:0x315d70,metalness:.25,roughness:.18});
function storefront(label,x,z,color){const group=new THREE.Group();group.position.set(x,0,z);
box(group,0,3.5,0,13,7,10,shopWall);box(group,0,2.1,5.08,5.4,4.2,.18,shopGlass);
box(group,-4.7,2.2,5.12,2.8,4.4,.2,shopGlass);box(group,4.7,2.2,5.12,2.8,4.4,.2,shopGlass);
box(group,0,5.9,5.5,13,.65,1.1,new THREE.MeshStandardMaterial({color,roughness:.7}));
scene.add(group);sign(label,x,z+5.8,color);}
storefront('CITY MARKET',22,22,0x27576a);storefront('AUTO SHOWROOM',38,22,0x6a3f30);
storefront('FARM SUPPLIES',22,42,0x315b35);storefront('CITY BANK',38,42,0x33445e);
storefront('POLICE STATION',-22,22,0x344d68);storefront('CITY COURT',-38,22,0x5a4a38);

// Expanded WORLDLINE map: distinct city, coastal, airport, industrial and small-town regions.
// All names and layouts are original; these are inspired by the scale and variety of open-world games.
const regionSigns = [
  ['MUMBAI COAST',-430,-410,0x14536b],
  ['NAGPUR METRO',0,0,0x123b49],
  ['SAONER TOWN',-420,330,0x59402b],
  ['PORT AZURE',420,330,0x174c63],
  ['SUNSET BEACH',420,-410,0x236b79],
  ['DUSTY CREEK',-420,-120,0x6b512f],
  ['SKYWAY AIRPORT',300,-300,0x34445f]
];
for(const [label,x,z,color] of regionSigns) sign(label,x,z,color);
const waterMatWorld=new THREE.MeshStandardMaterial({color:0x287e9a,roughness:.28,metalness:.12});
const sandMatWorld=new THREE.MeshStandardMaterial({color:0xc9b17c,roughness:1});
const runwayMat=new THREE.MeshStandardMaterial({color:0x303940,roughness:.95});
const markMat=new THREE.MeshBasicMaterial({color:0xe8e5d6});
// Coastal waterfront and beach strip.
box(scene,0,-.08,-535,1160,.12,90,waterMatWorld,false);
box(scene,0,-.015,-478,1160,.08,26,sandMatWorld,false);
for(let x=-500;x<=500;x+=42){box(scene,x,.1,-465,1.4,.12,5,new THREE.MeshStandardMaterial({color:0xe4d2a3}),false)}
// Airport district with runway, taxi lane, terminal and control tower.
box(scene,330,.015,-300,190,.1,32,runwayMat,false);
for(let x=245;x<=415;x+=18)box(scene,x,.08,-300,8,.025,.35,markMat,false);
box(scene,330,4,-270,76,8,20,shopWall);
box(scene,330,15,-290,8,22,8,new THREE.MeshStandardMaterial({color:0x75858b,roughness:.7}));
box(scene,330,27,-290,10,2,10,shopGlass);
sign('INTERNATIONAL AIRPORT',330,-255,0x34445f);
// Port and industrial estate: warehouses, cranes and container stacks.
const portX=420,portZ=330;
for(let i=0;i<5;i++){
  const x=portX-55+i*27;
  box(scene,x,5,portZ,22,10,24,new THREE.MeshStandardMaterial({color:[0x9b6847,0x657d86,0xb18a54][i%3],roughness:.85}));
  for(let j=0;j<3;j++)box(scene,x-5+j*5,1.5,portZ+15,4,3,7,new THREE.MeshStandardMaterial({color:[0xb74e3c,0x3d7188,0xd0a64e][(i+j)%3]}));
}
for(let i=0;i<3;i++){const crane=new THREE.Group();box(crane,0,12,0,1.4,24,1.4,lampMat);box(crane,9,24,0,20,1.2,1.2,tractorYellow);box(crane,17,18,0,.8,12,.8,lampMat);crane.position.set(360+i*48,0,285);scene.add(crane)}
// Saoner-style small town: compact homes, a bus stand and a local market square.
const townPalette=[0xd1b18b,0xb96e4d,0x9ba77e,0xd6c9a7];
for(let i=0;i<18;i++){
  const x=-455+(i%6)*18,z=300+Math.floor(i/6)*24;
  const h=5+(i%3)*1.5;
  box(scene,x,h/2,z,13,h,12,new THREE.MeshStandardMaterial({color:townPalette[i%townPalette.length],roughness:.9}));
  box(scene,x,h+1,z,14,1.2,13,new THREE.MeshStandardMaterial({color:i%2?0x884d37:0x5b5146}),false);
  box(scene,x,h*.42,z+6.1,2.2,2.5,.16,shopGlass,false);
}
box(scene,-405,.08,385,52,.16,28,side,false);
storefront('TOWN MARKET',-405,370,0x75502f);
// A rural highway connects the regional hubs and small settlements.
road(0,-440,22,300);road(0,440,22,300);
for(let i=0;i<10;i++){
  const x=-300+i*66;
  box(scene,x,.08,-440,5,.08,2.2,new THREE.MeshStandardMaterial({color:0xe0d6b5}),false);
}
// Additional green belts and small roadside settlements make the world feel less like one endless grid.
for(let i=0;i<24;i++){
  const x=-470+(i*41)%940,z=-390+((i*67)%780);
  if(Math.abs(x)<170&&Math.abs(z)<170)continue;
  if(i%3===0)tree(x,z,1.1);
  if(i%4===0){const h=4+(i%4);box(scene,x,h/2,z,9,h,9,new THREE.MeshStandardMaterial({color:townPalette[i%townPalette.length],roughness:.95}))}
}


// INDIA EXPANSION — Nagpur-inspired playable landmarks and neighborhood anchors.
const indiaStone = new THREE.MeshStandardMaterial({color:0xb99a70,roughness:.94});
const indiaWhite = new THREE.MeshStandardMaterial({color:0xe0d6c3,roughness:.88});
const indiaAccent = new THREE.MeshStandardMaterial({color:0x9d5138,roughness:.85});
const indiaGlass = new THREE.MeshStandardMaterial({color:0x477d8b,metalness:.2,roughness:.28});
function indianBlock(label,x,z,w,d,h,wall=indiaStone){
  const g=new THREE.Group();g.position.set(x,0,z);
  box(g,0,h/2,0,w,h,d,wall);
  box(g,0,h+.35,0,w+.8,.7,d+.8,indiaAccent,false);
  box(g,0,2.1,d/2+.06,w*.26,3.8,.12,indiaGlass,false);
  scene.add(g);sign(label,x,z+d/2+3,0x69452f);return g;
}
indianBlock('SITABULDI MARKET',-72,-62,28,20,12,indiaWhite);
indianBlock('ZERO MILE PLAZA',-28,-88,22,18,19,indiaStone);
indianBlock('DHARAMPETH',76,-70,30,22,16,indiaWhite);
indianBlock('MIHAN BUSINESS PARK',190,-180,48,32,28,indiaGlass);
indianBlock('SADAR BAZAAR',-120,72,34,24,11,indiaStone);
indianBlock('CIVIL LINES',82,94,38,28,17,indiaWhite);
// Futala-inspired lake, promenade and public garden.
const lakeMat=new THREE.MeshStandardMaterial({color:0x368fa4,roughness:.22,metalness:.08});
const lake=new THREE.Mesh(new THREE.CircleGeometry(43,48),lakeMat);lake.rotation.x=-Math.PI/2;lake.position.set(145,.015,105);scene.add(lake);
const promenadeMat=new THREE.MeshStandardMaterial({color:0xd0c2a6,roughness:.9});
for(let i=0;i<36;i++){const a=i/36*Math.PI*2;box(scene,145+Math.cos(a)*49,.12,105+Math.sin(a)*49,3,.22,3,promenadeMat,false)}
sign('FUTALA LAKE PROMENADE',145,155,0x24566a);
const gardenMat=new THREE.MeshStandardMaterial({color:0x376c43,roughness:1});
for(let i=0;i<14;i++){const a=i/14*Math.PI*2;tree(-155+Math.cos(a)*32,-115+Math.sin(a)*25,.85)}
sign('AMBAZARI GARDEN',-155,-145,0x285b3b);
// Small Indian street-market stalls and auto-rickshaw props.
const stallColors=[0xc65e38,0xd3a43f,0x477c67,0x547e9c];
for(let i=0;i<8;i++){
  const x=-95+(i%4)*12,z=18+Math.floor(i/4)*13;
  box(scene,x,1.5,z,8,3,6,new THREE.MeshStandardMaterial({color:stallColors[i%stallColors.length],roughness:.85}));
  box(scene,x,3.2,z,9,.35,7,indiaAccent,false);
}
function makeAuto(x,z,color){
  const g=new THREE.Group(),paint=new THREE.MeshStandardMaterial({color,roughness:.65});
  box(g,0,.62,0,1.55,.85,2.35,paint);
  box(g,0,1.22,-.12,1.25,.55,1.25,indiaGlass);
  const rubber=new THREE.MeshStandardMaterial({color:0x171a1c});
  for(const wx of [-.78,.78])for(const wz of [-.72,.72]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.14,12),rubber);wh.rotation.z=Math.PI/2;wh.position.set(wx,.25,wz);g.add(wh)}
  g.position.set(x,0,z);scene.add(g);return g;
}
makeAuto(-12,70,0xe1b52f);makeAuto(14,76,0x2f8b59);makeAuto(38,70,0xe1b52f);
// Teleport is an in-prototype fast-travel/debug convenience, not a claim of a finished transit network.
window.worldlineTravelTo=(x,z,label)=>{
  const destination=new THREE.Vector3(x,0,z);
  if(driving){car.position.copy(destination);speed=0}
  else player.position.copy(destination);
  camera.position.set(x,8,z-12);camera.lookAt(x,1,z);
  notify('Arrived: '+label);
};


// INDIA CITY SYSTEMS — connected Nagpur-style streets and first enterable interiors.
const nagpurRoadMat = mats.road;
function connectorRoad(x1,z1,x2,z2,width=10){
  const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),angle=Math.atan2(dx,dz);
  const segment=box(scene,(x1+x2)/2,.012,(z1+z2)/2,width,.13,len,nagpurRoadMat,false);
  segment.rotation.y=angle;
  const sideOffset=width*.28;
  for(const signSide of [-1,1]){
    const edge=box(scene,(x1+x2)/2+Math.cos(angle)*sideOffset,.085,(z1+z2)/2-Math.sin(angle)*sideOffset,len,.025,.13,mats.line,false);
    edge.rotation.y=angle;
  }
}
const cityRoads=[
  [[-72,-62],[-28,-88]], [[-28,-88],[76,-70]], [[76,-70],[145,105]],
  [[-72,-62],[-120,72]], [[-120,72],[82,94]], [[82,94],[145,105]],
  [[76,-70],[190,-180]], [[-120,72],[-155,-115]], [[-155,-115],[-285,260]],
  [[-72,-62],[-12,70]], [[-12,70],[38,70]], [[38,70],[82,94]],
  [[190,-180],[330,-300]], [[-285,260],[-420,330]]
];
for(const [[x1,z1],[x2,z2]] of cityRoads) connectorRoad(x1,z1,x2,z2,11);
// Junction circles and marked pedestrian crossings at key market intersections.
for(const [jx,jz] of [[-72,-62],[-28,-88],[76,-70],[-120,72],[82,94],[145,105]]){
  const island=new THREE.Mesh(new THREE.CircleGeometry(5.5,24),new THREE.MeshStandardMaterial({color:0x65716b,roughness:1}));
  island.rotation.x=-Math.PI/2;island.position.set(jx,.09,jz);scene.add(island);
  for(let k=-2;k<=2;k++) box(scene,jx+k*1.8,.17,jz+6.8,1,.05,3.8,mats.line,false);
}
// Small furnished room shells placed in a separate prototype interior zone.
// The solid exterior building models remain decorative; these rooms are first-pass interior spaces.
const interiorRooms=[
  {id:'market',name:'Sitabuldi General Store',x:610,z:0,color:0xb98c58,items:['Counter','Shelves','Checkout']},
  {id:'home',name:'Nagpur City Apartment',x:650,z:0,color:0xc9b89b,items:['Sofa','Bed','Kitchen']},
  {id:'office',name:'MIHAN Business Office',x:690,z:0,color:0x7797a3,items:['Work desks','Meeting table','Reception']}
];
const roomFloor=new THREE.MeshStandardMaterial({color:0x8d8779,roughness:.95});
const roomWall=new THREE.MeshStandardMaterial({color:0xd4c7ae,roughness:.9});
const roomAccent=new THREE.MeshStandardMaterial({color:0x31596b,roughness:.8});
for(const room of interiorRooms){
  const g=new THREE.Group();g.position.set(room.x,0,room.z);
  box(g,0,.12,0,24,.24,20,roomFloor,false);
  box(g,0,3,-10,24,6,.5,roomWall);box(g,-12,3,0,.5,6,20,roomWall);box(g,12,3,0,.5,6,20,roomWall);
  box(g,0,6,0,24,.35,20,roomWall,false);
  box(g,0,1.1,-9.55,5,2.2,.18,roomAccent,false);
  box(g,-7,.75,2,4,1.5,2,roomAccent,false);box(g,6,.75,-1,4,1.5,2,roomAccent,false);
  box(g,0,2.2,0,1.4,.12,1.4,new THREE.MeshStandardMaterial({color:room.color}),false);
  scene.add(g);
  sign(room.name.toUpperCase(),room.x,room.z-13,0x244b5c);
}
let previousBuildingPosition=null;
window.worldlineEnterBuilding=(id)=>{
  const room=interiorRooms.find(r=>r.id===id);if(!room)return;
  if(!previousBuildingPosition) previousBuildingPosition={x:player.position.x,z:player.position.z};
  driving=false;player.visible=true;speed=0;
  player.position.set(room.x,0,room.z+6);
  camera.position.set(room.x,7,room.z+18);camera.lookAt(room.x,1,room.z);
  notify('Entered: '+room.name);
  const status=document.querySelector('#lifeStatus');if(status)status.textContent='Inside '+room.name+'. Use Exit building to return to your last location.';
};
window.worldlineExitBuilding=()=>{
  const point=previousBuildingPosition||{x:0,z:4};
  player.position.set(point.x,0,point.z);previousBuildingPosition=null;
  camera.position.set(point.x,8,point.z-12);camera.lookAt(point.x,1,point.z);
  notify('Exited building');
  const status=document.querySelector('#lifeStatus');if(status)status.textContent='You returned to the place where you entered.';
};


// NAMED CITIZENS — scheduled NPC prototype with nearby interaction.
const namedCitizenData=[
 {name:'Aarav Deshmukh',job:'Auto mechanic',home:[-92,-48],work:[-72,-62],route:[-82,-55],shirt:0x347b8b,lines:['Garage mein repairs aur servicing ka kaam chalta hai.','Subah market khulne se pehle workshop pahunchta hoon.']},
 {name:'Meera Kulkarni',job:'Cafe owner',home:[95,-52],work:[76,-70],route:[88,-62],shirt:0xc66b42,lines:['Dharampeth mein mera chhota cafe hai.','Local farmers se fresh produce lena pasand karti hoon.']},
 {name:'Sameer Khan',job:'Market trader',home:[-142,90],work:[-120,72],route:[-132,82],shirt:0x67804c,lines:['Sadar bazaar mein subah se dukaan lagti hai.','Aaj market mein naya stock aaya hai.']},
 {name:'Kavita Wankhede',job:'Farm manager',home:[-305,280],work:[-285,260],route:[-295,270],shirt:0xd0b75f,lines:['Green Valley farm mein paani ka schedule dekhna hota hai.','Fasal ki dekhbhal roz ka kaam hai.']},
 {name:'Ananya Rao',job:'Software engineer',home:[68,112],work:[190,-180],route:[130,-28],shirt:0x8a6d9f,lines:['MIHAN business park mein software ka kaam karti hoon.','Office ke baad kabhi lake ke paas walk karti hoon.']}
];
const namedCitizens=[];
for(const data of namedCitizenData){
 const npc=new THREE.Group();
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.28,.52,4,8),new THREE.MeshStandardMaterial({color:data.shirt,roughness:.9}));
 torso.position.y=1.05;npc.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),npcMat);head.position.y=1.68;npc.add(head);
 const markerMesh=new THREE.Mesh(new THREE.SphereGeometry(.12,8,8),new THREE.MeshBasicMaterial({color:0x64e6ff}));
 markerMesh.position.y=2.15;npc.add(markerMesh);
 npc.position.set(data.home[0],0,data.home[1]);npc.userData={data};scene.add(npc);namedCitizens.push(npc);
}
window.worldlineShowCitizen=(citizen)=>{
 const ui=document.querySelector('#citizenDialogue');if(!ui)return;
 const data=citizen.userData.data,hour=(clock%150)/150*24;
 ui.hidden=false;ui.innerHTML='<strong style="color:#64e6ff">'+data.name+'</strong><br><span style="color:#a9c3ce">'+data.job+'</span><br>'+data.lines[Math.floor(hour/12)%data.lines.length];
};
window.worldlineTalkToNearest=()=>{
 if(driving){notify('Vehicle se utariye, phir F dabakar baat karein.');return}
 let nearest=null,best=7;
 for(const npc of namedCitizens){const d=player.position.distanceTo(npc.position);if(d<best){best=d;nearest=npc}}
 if(nearest)window.worldlineShowCitizen(nearest);else notify('Kisi resident ke paas jaakar F dabayein.');
};

function blockedAt(x,z,radius){
  if(Math.abs(x)>550||Math.abs(z)>550)return true;
  for(const b of buildings){
    if(Math.abs(x-b.position.x)<b.scale.x/2+radius && Math.abs(z-b.position.z)<b.scale.z/2+radius)return true;
  }
  return false;
}
let clock=0;function animate(now){requestAnimationFrame(animate);const dt=Math.min(.04,(now-last)/1000);last=now;clock+=dt;
const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-stickY;const side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stickX;
if(driving){const accel=(gas||keys.KeyW||keys.ArrowUp?1:0)-(brake||keys.KeyS||keys.ArrowDown?1:0);speed+=accel*18*dt;speed*=Math.pow(.985,dt*60);speed=Math.max(-13,Math.min(48,speed));const steer=(keys.KeyA||keys.ArrowLeft?1:0)-(keys.KeyD||keys.ArrowRight?1:0)+stickX;heading+=steer*dt*(.9+Math.abs(speed)*.035)*Math.sign(speed||1);car.rotation.y=heading;const nextCarX=car.position.x+Math.sin(heading)*speed*dt,nextCarZ=car.position.z+Math.cos(heading)*speed*dt;if(!blockedAt(nextCarX,nextCarZ,1.35)){car.position.x=nextCarX;car.position.z=nextCarZ}else{speed=0;notify('Vehicle stopped: obstacle ahead')}wheels.forEach(w=>w.rotation.x+=speed*dt*1.7);document.querySelector('#mode').textContent='DRIVING'}else{const mag=Math.min(1,Math.hypot(forward,side));if(mag>.03){walkHeading=Math.atan2(side,forward)+camYaw;const v=(run||keys.ShiftLeft?8:4.2)*dt;const nextX=player.position.x+Math.sin(walkHeading)*v*mag,nextZ=player.position.z+Math.cos(walkHeading)*v*mag;if(!blockedAt(nextX,player.position.z,.55))player.position.x=nextX;if(!blockedAt(player.position.x,nextZ,.55))player.position.z=nextZ;player.rotation.y=walkHeading;legs.forEach((l,i)=>l.rotation.x=Math.sin(clock*10+i*Math.PI)*.55*mag)}document.querySelector('#mode').textContent='ON FOOT'}
const target=driving?car.position:player.position;const yaw=camYaw+(driving?0:0);const dist=camDist;const camOffset=new THREE.Vector3(Math.sin(yaw)*Math.cos(camPitch),Math.sin(camPitch)+.16,Math.cos(yaw)*Math.cos(camPitch)).multiplyScalar(-dist);if(driving){camOffset.set(-Math.sin(heading)*dist*.8,dist*.42,-Math.cos(heading)*dist*.8);camOffset.applyAxisAngle(new THREE.Vector3(0,1,0),camYaw*.35)}camera.position.lerp(new THREE.Vector3(target.x+camOffset.x,target.y+camOffset.y+2,target.z+camOffset.z),1-Math.pow(.001,dt));camera.lookAt(target.x,target.y+1.15,target.z);

// Residents commute between home, work and leisure locations during the day.
for(const npc of namedCitizens){
 const data=npc.userData.data,phase=(clock%150)/150*24;
 const dest=phase<7?data.home:phase<17?data.work:phase<21?data.route:data.home;
 const dx=dest[0]-npc.position.x,dz=dest[1]-npc.position.z,dist=Math.hypot(dx,dz);
 if(dist>.8){const step=Math.min(dist,1.7*dt);npc.position.x+=dx/dist*step;npc.position.z+=dz/dist*step;npc.rotation.y=Math.atan2(dx,dz)}
}
// Move pedestrians along sidewalks and circulate ambient traffic.
for(const npc of pedestrians){
  const pace=2.1*dt*npc.userData.direction;
  if(npc.userData.axis==='x') npc.position.x+=pace; else npc.position.z+=pace;
  if(Math.abs(npc.position.x)>470) npc.userData.direction*=-1;
  if(Math.abs(npc.position.z)>470) npc.userData.direction*=-1;
  npc.rotation.y=npc.userData.axis==='x'?(npc.userData.direction>0?Math.PI/2:-Math.PI/2):(npc.userData.direction>0?0:Math.PI);
}
for(const vehicle of traffic){
  vehicle.position.z+=vehicle.userData.direction*vehicle.userData.speed*dt;
  if(vehicle.position.z>470) vehicle.position.z=-470;
  if(vehicle.position.z< -470) vehicle.position.z=470;
}

// Cycle the lighting and weather without heavy post-processing.
const dayPhase=(clock%150)/150;const nightBlend=Math.max(0,Math.min(1,(1-Math.cos(dayPhase*Math.PI*2))*.5));
sun.intensity=3.1-(nightBlend*2.45);sun.color.setRGB(1,.89-.35*nightBlend,.72-.25*nightBlend);
scene.background.copy(daySky).lerp(nightSky,nightBlend);scene.fog.color.copy(scene.background);
lampGlow.emissiveIntensity=nightBlend*2.2;
rain.visible=(Math.floor(clock/65)%3)===2;
if(rain.visible){const arr=rainGeo.attributes.position.array;for(let i=0;i<300;i++){arr[i*3+1]-=24*dt;if(arr[i*3+1]<0){arr[i*3]=(Math.random()-.5)*180;arr[i*3+1]=45+Math.random()*15;arr[i*3+2]=(Math.random()-.5)*180}}rainGeo.attributes.position.needsUpdate=true}
const distCity=Math.hypot(target.x,target.z);const px=target.x,pz=target.z;let region='OUTER HIGHWAY';if(px>250&&pz>220)region='PORT AZURE';else if(pz< -430)region='SUNSET BEACH';else if(px>220&&pz< -220)region='SKYWAY AIRPORT';else if(px< -300&&pz>220)region='SAONER TOWN';else if(px< -300&&pz< -260)region='MUMBAI COAST';else if(px< -300&&pz<0)region='DUSTY CREEK';else if(Math.hypot(px,pz)<155)region='NAGPUR METRO';else if(px< -150&&pz>100)region='GREEN VALLEY';document.querySelector('#loc').textContent=region;document.querySelector('#task').textContent=driving?'Cruise through the districts. Explore at your own pace.':'Explore the city. Walk to the teal vehicle and press E to drive.';
renderer.render(scene,camera)}
for(let i=0;i<4;i++){progress.style.width=((i+1)*24)+'%';loadtext.textContent=['GENERATING TERRAIN','BUILDING CITY BLOCKS','PLACING VEHICLES','PREPARING CONTROLS'][i];await new Promise(r=>setTimeout(r,120))}
camera.position.set(0,7,-12);camera.lookAt(0,0,0);document.querySelector('#loading').classList.add('hide');document.querySelector('#startHint').textContent='WASD TO MOVE · FIND THE TEAL CAR · PRESS E TO DRIVE';requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight)});

// Public read-only player position for mission and map systems.
window.worldlineGetPosition=()=>{const target=driving?car:player;return {x:target.position.x,z:target.position.z};};
