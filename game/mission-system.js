// WORLDLINE exploration missions: visit real prototype locations and claim rewards.
const panel = document.querySelector('#lifePanel');
if (panel && !document.querySelector('#missionBoard')) {
  const section = document.createElement('section');
  section.id = 'missionBoard';
  section.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid #ffffff24';
  section.innerHTML = `
    <h3 style="margin:0 0 7px;color:#64e6ff;font:700 11px Orbitron">🧭 EXPLORATION MISSIONS</h3>
    <div id="missionList" style="display:grid;gap:7px"></div>
  `;
  panel.append(section);

  const missions = [
    { id: 'market', title: 'Visit City Market', detail: 'Reach the market district near the central city.', x: 22, z: 22, reward: 150 },
    { id: 'farm', title: 'Visit Green Valley Farm', detail: 'Travel to the farm and inspect the crop fields.', x: -285, z: 260, reward: 250 },
    { id: 'airport', title: 'Reach Skyway Airport', detail: 'Explore the airport district on the edge of the map.', x: 330, z: -300, reward: 200 }
  ];
  const saveKey = 'worldline-missions-v1';
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(saveKey) || '{}') || {}; } catch { progress = {}; }
  const list = section.querySelector('#missionList');

  function save() {
    try { localStorage.setItem(saveKey, JSON.stringify(progress)); } catch { /* missions still work for this session */ }
  }
  function render() {
    list.innerHTML = '';
    for (const mission of missions) {
      const state = progress[mission.id] || 'active';
      const card = document.createElement('div');
      card.style.cssText = 'padding:8px;border-radius:8px;background:#102b3a;border:1px solid #ffffff20';
      const title = document.createElement('strong');
      title.style.cssText = 'display:block;color:#eafaff;font-size:10px';
      title.textContent = mission.title;
      const detail = document.createElement('div');
      detail.style.cssText = 'margin:4px 0;color:#a9c3ce;font-size:9px;line-height:1.4';
      detail.textContent = state === 'claimed' ? 'Completed · Reward received' : state === 'complete' ? 'Mission complete · Claim your reward' : mission.detail;
      const button = document.createElement('button');
      button.type = 'button';
      button.style.width = '100%';
      if (state === 'claimed') {
        button.textContent = '✓ COMPLETED';
        button.disabled = true;
        button.style.opacity = '.6';
      } else if (state === 'complete') {
        button.textContent = 'CLAIM ₹' + mission.reward;
        button.addEventListener('click', () => {
          const economy = window.worldlineEconomy;
          if (!economy) return;
          economy.earn(mission.reward, mission.title + ' reward');
          progress[mission.id] = 'claimed';
          save();
          render();
        });
      } else {
        button.textContent = 'GO TO LOCATION';
        button.addEventListener('click', () => {
          if (typeof window.worldlineTravelTo === 'function') window.worldlineTravelTo(mission.x, mission.z, mission.title);
        });
      }
      card.append(title, detail, button);
      list.append(card);
    }
  }

  function checkLocations() {
    if (typeof window.worldlineGetPosition === 'function') {
      const position = window.worldlineGetPosition();
      for (const mission of missions) {
        if (!progress[mission.id] || progress[mission.id] === 'active') {
          if (Math.hypot(position.x - mission.x, position.z - mission.z) < 17) {
            progress[mission.id] = 'complete';
            save();
            render();
            const status = document.querySelector('#lifeStatus');
            if (status) status.textContent = mission.title + ' complete! Claim your ₹' + mission.reward + ' reward below.';
          }
        }
      }
    }
    requestAnimationFrame(checkLocations);
  }
  render();
  requestAnimationFrame(checkLocations);
}
