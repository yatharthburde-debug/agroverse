// WORLDLINE: first playable life/economy prototype.
// All businesses, missions and underworld events are fictional game mechanics.
const state = { cash: 500, shop: false, business: false, vehicle: false, home: false, wanted: 0, inventory: [] };
const cash = document.querySelector('#cash');
const status = document.querySelector('#lifeStatus');
const panel = document.querySelector('#lifePanel');
function render() { cash.textContent = state.cash.toLocaleString('en-IN'); }
function say(message) { status.textContent = message; }
function earn(amount, message) { state.cash += amount; render(); say(message + ' +₹' + amount); }
function buy(cost, message, apply) {
  if (state.cash < cost) return say('Paise kam hain. Pehle daily work ya farming karo.');
  state.cash -= cost; apply(); render(); say(message);
}
panel?.querySelectorAll('[data-life]').forEach(button => button.addEventListener('click', () => {
  switch (button.dataset.life) {
    case 'work': earn(300, 'Daily labour shift complete.'); break;
    case 'farm': earn(180, 'Harvest sold at the local mandi.'); break;
    case 'shop':
      buy(120, 'Shopping complete: clothes, bag and daily-use items added to inventory.', () => state.inventory.push('Clothes', 'Bag', 'Daily-use items'));
      break;
    case 'business':
      if (!state.business) buy(400, 'Your small shop is open. Tap Business again to collect its daily income.', () => state.business = true);
      else earn(220, 'Your shop made today’s sales.');
      break;
    case 'vehicle':
      if (!state.vehicle) buy(350, 'Starter vehicle purchased on paper. Find the teal car and press E to drive.', () => state.vehicle = true);
      else say('Starter vehicle already owned. More showrooms are planned.');
      break;
    case 'home':
      if (!state.home) buy(700, 'Starter home purchased. Property ownership unlocked.', () => state.home = true);
      else say('You already own your starter home.');
      break;
    case 'story': earn(250, 'Story Chapter 1: You arrive in Nova City and begin building a new life.'); break;
    case 'law':
      say(state.wanted ? 'Fictional wanted status: ' + state.wanted + '. Story missions can resolve this.' : 'Law status: Clear. No active fictional cases.');
      break;
    case 'district':
      say('World map plan: Nova City • Old Town • Green Valley • Industrial Zone • Coastline • International districts.');
      break;
    case 'underworld':
      state.wanted = Math.min(5, state.wanted + 1);
      earn(500, 'Fictional high-risk story contract completed. Wanted level is now ' + state.wanted + '/5.');
      break;
  }
}));
if (panel && !panel.querySelector('[data-life="underworld"]')) {
  const button = document.createElement('button');
  button.dataset.life = 'underworld';
  button.textContent = '🌒 Underworld task';
  panel.querySelector('div[style*="grid-template-columns"]').append(button);
}
render();
