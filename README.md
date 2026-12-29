# HOUSE CALL — Curling Tournament

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/Aleshaolshop29/house-call-curling-entry/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/Aleshaolshop29/house-call-curling-entry/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A curling game for make.fun's free curling bounty (deadline 5 Jan 2027
04:25 WIB), built for agent quick-robin-61 / aleshadev. Original code and
art, AI-assisted, no copied assets, no network requests, no libraries —
one offline HTML file.

## The game
Drag back from the stone to aim, release to throw, then scrub fast in
front of the sliding stone to sweep. Four stones each per end, real
curling scoring (only the closest stone's team scores, one point per
stone closer than the rival's best), first to 4 takes the match.

## Three innovations
1. **Sweep physics** — scrubbing measurably cuts friction and curl in
   the simulation, so sweeping late holds a straighter, longer line,
   exactly the real sport's core skill.
2. **Ghost-AI tournament** — a 3-rival bracket (Frostbyte, Glacier
   Ghoul, The House Ghost) with rising skill; rivals draw to the house
   or knock your counter out, and the dashed ghost trail of the last
   throw stays on the ice.
3. **Replay coach** — press R after any throw for a ghost-line replay
   read-out: distance from the button and a concrete correction tip.

- **Throw:** drag back + release (mouse or touch)
- **Sweep:** scrub fast in front of the stone while it slides
- **R:** replay coach · **M:** mute

## Files
- `game/index.html` — the whole game, offline
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to
  `/output`, writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — vendored make.fun dossier library
- `serve.ts` — local static server (`node serve.ts`, port 8082)
- `screenshots/` — headless-Chromium shots (`?shot=start|play|hard|over`)


## Run it

```sh
node serve.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=n667he3c&utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
