# Sophie's Adventures

**A cozy pixel-art platformer starring Sophie, a real golden Scottish Fold who just wants a quiet sunny spot.**

![Sophie running through the Garden](docs/gameplay.gif)

**▶ [Play it here](https://lizb-droid.github.io/sophies-adventures/)** · made for laptops and desktops (keyboard)

---

## The story

Sophie wants to be left alone in the sun, but her house is never quiet. The chickens squawk in the garden, two Frenchies wrestle in the house, a toddler wants hugs and a baby grabs tails. Help Sophie sneak, bounce and sled through her world to find the warmest, quietest, sunniest spot of all.

Hidden along the way are **five heart charms**. Find them all for the true ending and a place on the leaderboard.

## The worlds

| | |
|---|---|
| ![The map](docs/screenshots/02-map.png) **The map** · a floating island where each world unlocks the next | ![The Garden](docs/screenshots/03-garden.png) **1 · The Garden** · tiptoe past the squawking hens |
| ![The House](docs/screenshots/04-house.png) **2 · The House** · Frenchies, a toddler, a baby and a rainbow bridge | ![The Pond](docs/screenshots/05-pond.png) **3 · The Pond** · swim up through crystal caves |
| ![Sled Day](docs/screenshots/06-sled-day.png) **4 · Sled Day** · sled downhill, dodge snowballs, jump crevasses | ![The Backyard](docs/screenshots/07-backyard-boss.png) **5 · The Backyard** · boss battle: bop the Frenchie three times |
| ![The Dream World](docs/screenshots/08-dream-world.png) **6 · The Dream World** · cat trees under a twilight sky | ![Under the Coop](docs/screenshots/09-under-the-coop.png) **Secret · Under the Coop** · a dark tunnel, explored by headlamp |

## How to play

| Key | Action |
|---|---|
| ← → or A D | Run |
| Space or ↑ | Jump (hold to jump higher) |
| Esc | Menu (map, leaderboard, how to play, credits, sound) |
| M | Sound on or off |

- Bounce on anyone's head: chickens, Frenchies, even the kids (they giggle).
- Catnip gives Sophie the zoomies: speed, big jumps, and nothing can hurt her.
- Sledding: hold → to zoom, ← to brake, and jump the crevasses.
- Something's hidden in the Garden… look for a hole in the ground.

## Features

- **Seven worlds**, including a secret one, each with its own look, enemies and mechanic: platforming, swimming, sledding, a boss fight and a headlamp-lit tunnel.
- **Five hidden heart charms** and a true ending with your score and play time.
- **A shared leaderboard**, so everyone who plays competes on one board.
- **Original music** for every world, written as code and played live.
- **Installable** as a desktop app from Chrome or Edge, and playable **offline** after the first visit.
- **No game engine and no art files.** Every sprite is drawn from tiny letter grids in code.

## How it was made

Sophie's Adventures was designed by Liz and built together with **Claude** in Claude Code, step by step from a first sketch of a cat in a garden to the finished game. The process:

- **Design by conversation:** each world, character and rule was described, reviewed in screenshots and refined, from "make the trees greener" to "the boss is too easy".
- **Pixel art in code:** characters and tiles are letter grids (`o` for outline, `g` for golden fur…) turned into pixels at load time, all in one clean pixel style.
- **Music in code:** each world's tune is a short score (chords, melody, tempo) played by a tiny synthesizer built on the Web Audio API.
- **Tested by bots:** small automated players run through every world to make sure each one can be finished, the hidden charms sit on the path, and nothing breaks after a change.

### Under the hood

- A single `index.html` with plain JavaScript and an HTML5 canvas at 240×144 pixels, scaled up crisply.
- Leaderboard and anonymous play counts on [Supabase](https://supabase.com) (Postgres with row-level security: anyone can read scores and add one, nobody can edit or delete them).
- A web app manifest and a small service worker (`sw.js`) for installing and offline play.
- Fonts built in: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) and [Nunito](https://fonts.google.com/specimen/Nunito).

## Run it yourself

It's a static site, so any web server works:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

**Leaderboard:** create a free Supabase project, run [`supabase/setup.sql`](supabase/setup.sql) in its SQL Editor, and put the project URL and public anon key into the `SB` setting in `index.html`. Without it, scores are kept on the player's own computer.

## Credits

- **Made by** Liz
- **Starring** Sophie, the real golden Scottish Fold
- **Built with** Claude (code, pixel art and music)
- **Fonts** Pixelify Sans and Nunito (SIL Open Font License)
- **Special thanks** to Sophie for having such a fun personality, the two Frenchies, the kids, and a flock of very loud chickens

## License

The game's code is released under the [MIT License](LICENSE). The fonts are under the SIL Open Font License 1.1.
