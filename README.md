# Showtime: ask a question, get an animated explainer

[![test](https://github.com/djordjeivanovic11/showtime-viz/actions/workflows/test.yml/badge.svg)](https://github.com/djordjeivanovic11/showtime-viz/actions/workflows/test.yml)

Showtime is a Claude Code plugin (`pixel-studio`) that turns a "why" question into a finished pixel-art film
with sourced facts, a narrator, music and sound. Films come out vertical (1080 x 1920) for YouTube Shorts,
Instagram Reels and TikTok, or landscape (1920 x 1080) for YouTube, at 60 fps and whatever length the story
needs.

Claude Code writes plain files: a source ledger with every number and where it comes from, a beat sheet with the
on-screen words and the narrator's lines, and JavaScript scenes. A renderer then draws every frame from that
code, so the same moment always gives the same picture, and the number on screen is typed text with a source
behind it. There are no generated images and no stock footage.

See what it makes at [whyarcade.com](https://whyarcade.com) and [@whyarcade](https://www.instagram.com/whyarcade/)
on Instagram, or on YouTube: [why do cats land on their feet?](https://www.youtube.com/watch?v=Nrpfcp1nNeM),
[why is this shrimp hotter than lava?](https://www.youtube.com/watch?v=BQVAE3Nx33A),
[why did america's cheapest car vanish?](https://www.youtube.com/watch?v=_9D2WFgEEjw) and
[why do gta's cops never let go?](https://www.youtube.com/watch?v=jS1HIhGK70k). The Yugo film is one of five
examples in this repository, and you can render it yourself.

## Install

In any Claude Code session:

```
/plugin marketplace add djordjeivanovic11/showtime-viz
/plugin install pixel-studio@showtime
```

Then, in the folder where you want to make films:

```
/pixel-studio:setup --examples
/clear
```

`setup` links the toolkit and skills into the folder, copies the channel files and the house rules
(`CLAUDE.md`), installs the toolkit's dependencies, copies the five example films and checks for Node, Python
and ffmpeg. Leave out `--examples` for an empty project, and add `--channel <id>` to name your own channel.
`/clear` loads the house rules. They load only in a folder set up this way, so your other projects aren't
affected. The skills, such as `/pixel-studio:humanizer`, work in any session.

You need Node.js 20 or newer, Python 3 and ffmpeg with libx264 (`brew install ffmpeg` on macOS).

To update, run `/plugin marketplace update showtime` and `/plugin update pixel-studio@showtime`, then
`/pixel-studio:setup` again in each film folder. An update moves the plugin to a new folder, and `setup`
re-points the links without touching your files.

## Make a film

```
/pixel-studio:why-film why do onions make you cry?
```

This runs one film through research, the beat sheet, scenes, voice, sound and render, loading the right skills
at each stage, and stops for your review. Before it spends anything, it prints a cost estimate and waits for
your yes. The step-by-step guide, including your own brand and what to review, is
[`pixel-studio/FIRST-FILM.md`](pixel-studio/FIRST-FILM.md).

A new film needs:

- **An ElevenLabs API key** in the folder's `.env` (`ELEVENLABS_API_KEY=...`) for the narrator, music and
  sound effects. The narrator is "Annika" from the ElevenLabs Voice Library (`voice_id` `j08RBkJwvXYv5AZ961JE`,
  model `eleven_v4`, set in `channels/_persona/voices.json`). If your account rejects the id, add the voice to
  *My Voices* in ElevenLabs or put any voice you like in that file. Music uses the ElevenLabs music endpoint, so
  check that your plan includes it.
- **A model.** The films so far were made mostly with Claude Opus 5.5. Other models are untested.
- **Your own review.** Expect to look at the frames and revise, as with any edit. A new topic may need new
  drawing assets; the `world-builder` skill adds them to the kit.
- **Your own brand, if you want one.** Films carry the Why Arcade mark (a "?" with a square dot) until you run
  `setup --channel <your-id>` and rewrite `channels/<your-id>/` (identity, format, brand).

What it costs: across the first 107 films, voice, music and render came to about $0.45 a film. Claude Code,
priced at API rates, was a median of $5.35 for the sessions spent on one film, or about $20 a film counting
every session. Sound effects are generated per film, which costs extra credits.

## Watch the examples on your own machine

The five examples are `rubber-ducks` (46.5 s), `tunguska-1908` (47.7 s), `owl-head-270` (72 s),
`yugo-cheapest-car` (75 s) and `panda-gibbon` (50.4 s). Each folder holds the film's code, its research ledger
and its finished sound mix, so none of this needs a key or a network. Run these from a folder set up with
`--examples`.

Play one live in the browser, with sound. The preview shows the pixel art only; the final render adds the
words, the number and the mark.

```bash
node toolkits/pixel-space/preview/serve.mjs films/why-arcade/owl-head-270
# open the printed link; space plays, arrow keys step frames, shift+arrow jumps beats
```

Draw a few finished frames, exactly as the film shows them (times in seconds):

```bash
node toolkits/pixel-space/tools/short-frames.mjs films/why-arcade/rubber-ducks --at 0,12.5,30.2 --out stills
open stills/sheet.png
```

Render the full MP4. This draws every frame: `rubber-ducks` (2,790 frames) takes about 9 minutes on an Apple
M2 Max with 10 workers, and longer on smaller machines and for the 72-75 s films.

```bash
node toolkits/pixel-space/render/render.mjs films/why-arcade/rubber-ducks --no-remote
open films/why-arcade/rubber-ducks/out/film.mp4
```

`--jobs N` sets the number of workers (default: one per core, minus one), and `--encoder vt` gives a faster
hardware encode on a Mac. Frames are cached in `out/.cache/` (about 3 GB per film), so a second render is
quick; delete that folder when you're done. `node toolkits/pixel-space/tools/verify-mp4.mjs <film>` checks a
finished film.

## What it can make

- **Lit 3D pixel art,** the default: heroes and sets are 3D models shaded as pixel art (light, shadow, fog,
  bloom), with crisp words and a live number on top. Every example uses it.
- **Flat 8-bit and 16-bit art** when you ask for it. The kit has 288 flat assets (sprites, rooms, cities,
  vehicles, people, charts) and pixel transitions (dither dissolve, iris, whip, dive).
- **Slides.** `/pixel-studio:deck` builds 16:9 PowerPoint decks whose slides are pixel-art pictures of an idea,
  with editable text and the full explanation and sources in the speaker notes. `show.mjs` turns any finished
  film into a PPTX or PDF, one slide per beat.

Every ready-made asset, model and transition is pictured in [`pixel-studio/KIT.md`](pixel-studio/KIT.md). How the
plugin is laid out is in [`pixel-studio/README.md`](pixel-studio/README.md).

## Without Claude Code

To run the tests or render the examples from a clone:

```bash
git clone https://github.com/djordjeivanovic11/showtime-viz.git
cd showtime-viz/pixel-studio
npm ci
npm test            # 371 tests (209 Node, 162 Python), a few seconds, no video drawn

mkdir ../demo-project && cd ../demo-project && git init
node ../pixel-studio/scripts/init.mjs --examples
```

`init` is what `/pixel-studio:setup` runs. Run the commands above from `demo-project/`.

## Not included

The paid sound-effect library, publishing and account code, and cloud render credentials
(`toolkits/pixel-space/render/remote.json` ships disabled). None of them is needed to make or render a film.

## Background

Showtime started as a class project. Its write-up, poster, evaluation and data are kept at the
[`class-project-2026`](https://github.com/djordjeivanovic11/showtime-viz/tree/class-project-2026) tag. The
plugin is maintained here from version 0.3.0 on.

## Contributing

Bug reports, new drawing assets, renderer fixes and clearer skills are welcome; see
[`CONTRIBUTING.md`](CONTRIBUTING.md). Please report security problems privately ([`SECURITY.md`](SECURITY.md)) and
follow the [code of conduct](CODE_OF_CONDUCT.md). Changes are listed in [`CHANGELOG.md`](CHANGELOG.md).

## Licence

Code, skills and documents: Apache License 2.0 ([`LICENSE`](LICENSE)). Fonts (Jost, Instrument Sans, Geist
Mono): SIL Open Font License 1.1, with licence files in `pixel-studio/fonts/`. The `humanizer` skill is MIT
([`pixel-studio/skills/humanizer/LICENSE`](pixel-studio/skills/humanizer/LICENSE)). Sources cited in the films'
research ledgers belong to their authors.
