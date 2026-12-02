# WORLDLINE — Open World Life Simulator

WORLDLINE is an original cross-platform browser-game prototype inside the AGROVERSE repository. It is designed for desktop browsers and mobile touch screens.

## Current playable prototype
- Procedurally generated 3D city blocks, roads, trees and distant hills using Three.js.
- A growing regional map with Nagpur Metro, Mumbai Coast, Saoner Town, Dusty Creek, Port Azure, Sunset Beach, Skyway International Airport and Green Valley; includes a runway, waterfront, industrial port, town market, highway links and rural settlements.
- Market storefronts, vehicle showroom, farm-supply shop, bank, police station and court; ambient pedestrians, moving traffic, crop rows, irrigation channel, barn and tractor prop.
- Timed day/night lighting, street lamps and a lightweight rain-weather cycle.
- Third-person on-foot movement and a drivable starter vehicle.
- Desktop keyboard/mouse controls and mobile joystick/buttons.
- Starter life/economy loop: daily work, farming income, shopping, a small shop, vehicle/property ownership, story task and a fictional underworld contract with a wanted-status indicator.
- Money, inventory, ownership and story chapter progress are saved locally in the same browser when local storage is available; this is not cloud sync.

## Controls
- Desktop: WASD to move/drive, Shift to run, E to enter/exit the starter car, mouse to look, scroll to zoom.
- Mobile: on-screen joystick, RUN, ENTER, GAS and BRAKE controls; drag to look.

## Roadmap
1. Stable playable city prototype and responsive controls.
2. Expand Indian-inspired urban, rural and farming districts with detailed landmarks.
3. Add original named NPCs, family/friend relationships and branching story chapters.
4. Expand shops, showrooms, homes, businesses, jobs, farming and transport systems.
5. Improve traffic, pedestrian navigation, day/night, weather and building interiors.
6. Expand police, court and fictional crime-story consequences.
7. Cloud saves, accessibility, performance profiles and device testing.
8. Larger world streaming and optional multiplayer research.

## Honest scope
A browser prototype cannot immediately match the scale, visual fidelity or content volume of a major AAA release such as GTA 6. The project will be built in testable stages, using original maps, characters, brands and assets. Real actors' likenesses and commercial vehicle brands require permission/licensing; until then, use original fictional characters and vehicle designs.

## Run locally
Serve the repository with any local static web server and open `game/index.html`. Three.js is loaded from jsDelivr, so an internet connection is needed for the current prototype.


## India-first global world foundation (Milestone 1)
- Added `world-data.js`, a data-driven registry for India and planned international destinations.
- India is the starting country, with state/Union Territory directory data and city destinations.
- Maharashtra includes Nagpur, Saoner and Mumbai as prototype-labelled locations; other destinations are explicitly labelled planned.
- Added an in-game World Map / Global Atlas panel accessible from the life panel.
- The atlas distinguishes prototype data from planned expansion so the UI does not claim that every listed country or city is already playable.
- This is a foundation milestone, not a completed full-country map. Next: connect location selection to streamed playable regions and build the first detailed Nagpur district.


## India expansion milestone 2
- Added Nagpur-inspired prototype landmarks: Sitabuldi Market, Zero Mile Plaza, Dharampeth, MIHAN Business Park, Sadar Bazaar, Civil Lines, Futala Lake Promenade and Ambazari Garden.
- Added original street-market stalls and auto-rickshaw scene props.
- Added an India district quick-travel panel with prototype destinations for the city, Saoner-style town, Green Valley farm, port and airport.
- Added a small fictional local-resident directory with regional names, occupations and short dialogue samples.
- Updated the opening HUD to welcome players to India.
- Corrected the world registry so the 28 states are listed as states and Delhi/Jammu and Kashmir remain Union Territories.
- Quick travel is a prototype convenience; it is not a finished transit/flight system. The named residents are a dialogue-directory prototype and are not yet connected to fully autonomous NPC schedules.

## Current milestone status
- [x] India-first country registry and global expansion data
- [x] In-game global atlas panel
- [x] Nagpur-inspired district landmarks
- [x] Prototype quick-travel destinations
- [x] Local resident directory and sample dialogue
- [ ] Full Nagpur road network and accurate geographic layout
- [ ] Enterable shops, homes and public buildings
- [ ] Autonomous named NPC schedules and interactions
- [ ] Playtest on desktop and mobile devices
 
## India expansion milestone 3 — road and interior prototype
- Added dedicated connecting road segments between key Nagpur-inspired landmarks, including market, lake, garden, business park, Saoner and airport routes.
- Added small junction islands and pedestrian crossing markings at selected intersections.
- Added three first-pass interior spaces: a general store, a city apartment and a MIHAN-style office.
- Added panel controls to enter each interior and return to the Nagpur Metro starting area.
- These are prototype rooms and navigation links. They do not yet include functional shop inventories, home ownership interiors, NPC shopkeepers, accurate real-world road geometry or public transport.
- Browser/device playtesting is still required; code has been committed but not runtime-verified.
 
## India expansion milestone 4 — named resident prototype
- Added five named local residents with distinct occupations, home/work/leisure points and short Hindi dialogue.
- Residents move between home, work and leisure locations according to the prototype's accelerated day cycle.
- Added nearby conversation interaction: approach a named resident and press **F**, or use the resident interaction button in the life panel.
- Added a dialogue panel showing the resident's name, role and a time-dependent line.
- This is a first-pass schedule simulation. It does not yet include full pathfinding, collision avoidance, persistent relationships, voice acting or branching dialogue.
- Code has been committed to GitHub; browser and mobile runtime testing remain outstanding.
