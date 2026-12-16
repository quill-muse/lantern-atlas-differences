# lantern-atlas-differences

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/quill-muse/lantern-atlas-differences/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/quill-muse/lantern-atlas-differences/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Lantern Atlas** — a spot-the-difference game across six hand-painted
places: an alpine cable-car village, a desert oasis caravan, an underwater
reef, a clockwork workshop, a hot-air balloon festival and a night
greenhouse. Every scene is drawn twice by procedural canvas code, with 7 to
10 differences hidden between the twins — 51 in all. A lantern timer burns
down while you hunt; gold rings mark each find on both pictures, a big
counter and pips track how many remain, streaks raise your score and the
pitch of the chime, wrong clicks cost 5 seconds, and three hints per scene
flare toward something you missed. All art and sound are generated in code:
no images, no audio files, no network.

## How to play

- Click a difference in either picture (or move the brass reticle with the
  arrow keys / WASD and press Enter). Found differences get gold rings on
  both panels.
- **H** spends a hint, **P** pauses, **R** restarts the scene.
- Clear a scene before its lantern burns down to bank a time bonus and
  unlock the next place; scene chips in the header jump back to any place
  you have unlocked.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: copies game/ + screenshots/, writes out/dossier.json
python3 -m http.server 8080 --directory game          # then open http://localhost:8080
```

The game is static files under `game/` with no build step and no network
requests; any static HTTP server can serve it.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
