# Spin The KAIF — reconstruction workspace

This is the first implementation milestone based on the two supplied screen recordings.
It is a portrait-first Telegram Mini App shell, not a claim that all original game logic has been reproduced.

## What the recordings establish

### Main play screen
- Telegram Mini App inside a Telegram chat.
- A narrow top HUD: heart/balance at left and circular orange/gold shortcut icons.
- Full-height decorative play field with a floral center motif and a bottle that rotates.
- Player profile cards arranged around the play field; some show turn counters / status badges.
- Prompts appear over the play field, including player selection and answer/result states.
- Theme/background changes are visible across the recording (blue, orange, pale aqua, green intro).

### Other observed screens
- Intro splash with “Spin the Bottle” title and loading bar.
- Settings sheet: sounds, music, invite friends, profile parameters, profile link.
- Rating / leaderboard sheet with player rows and points.
- Achievement collection with medal-like collectible tiles and detail dialogs.
- Bottle inventory with bottle thumbnails, selected-item detail and action buttons.
- Profile frame / decoration inventory with many square collectible tiles.
- Play-time rewards sheet with timer, reward milestones, task shortcuts and TOP list.
- Question/reward panel with question counter and answer controls.
- Emoji/reaction and accessory trays below the Mini App.

## Milestone 1
- Responsive portrait Mini App shell.
- Main game-table layout and top HUD.
- Modal navigation for the observed sections.
- Bottle spin interaction as a visual-only placeholder.

## Not yet implemented / must be verified
- Exact original image assets, fonts, item names, item counts, prices and rarity.
- Server-side state, user accounts, payments, moderation, persistence and real multiplayer.
- Exact turn-selection algorithm, timer rules, reward calculations and ranking formulas.
- All text must be checked against the original Telegram UI before being finalized.

## Run
Open `index.html` in a browser or serve this folder with a static HTTP server.
