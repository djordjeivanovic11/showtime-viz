# pixel-studio (Claude Code plugin)

A Claude Code plugin that turns a "why" question into a film at 60 fps: vertical (1080x1920) for Shorts, Reels
and TikTok, or landscape (1920x1080) for YouTube, at any length. The films are lit, 3D pixel art drawn in code,
with one exact sourced number, music, sound effects, a few on-screen words and a light narrator. The output is an
MP4 with sound. Any finished film can also be exported as a PPTX or PDF show, and the plugin builds PPTX study
decks (`pixel-deck`).

**Why Arcade** is the example channel the films were made for; its brand, format and narrator, Annika, live in
`channels/why-arcade/`. The skills are method files written for Claude, which loads them stage by stage. They
call you "the owner" and the workspace "the studio". Nothing spends money or posts without your yes.

New here? Start with [`FIRST-FILM.md`](FIRST-FILM.md).

## Install

```
/plugin marketplace add djordjeivanovic11/showtime-viz
/plugin install pixel-studio@showtime
```

Then run `/pixel-studio:setup` in the folder where you want to make films (add `--examples` for the five
example films and `--channel <id>` for your own channel), and then `/clear`.

The skills, the agent and the commands work in every session (`/pixel-studio:humanizer`,
`/pixel-studio:why-film`, ...). The hooks load each skill's house rules at session start and scan the words after
every edit. They run only in a folder that `setup` has prepared (one with `toolkits/pixel-space`), so your other
projects don't carry them. `PIXEL_STUDIO_HOOKS=on` runs them everywhere and `=off` nowhere.

To update, run `/plugin marketplace update showtime` and `/plugin update pixel-studio@showtime`, then
`/pixel-studio:setup` again in each film folder. The update moves the plugin, and `setup` re-points the links.

You need Node 20+, ffmpeg and ffprobe on your PATH, and Python 3 for the text scanners (`tells.py`,
`policy_check.py`). `npm ci` also installs `playwright`; you only need `npx playwright install chromium` for
the browser half of the determinism check.

To work on the plugin itself, `claude --plugin-dir /path/to/pixel-studio` loads it from disk without
installing. Installing from a local folder copies the whole folder, including untracked renders and
`node_modules`.

## What `setup` does

`/pixel-studio:setup [--channel <id>] [--examples]` runs `scripts/init.mjs` from wherever the plugin is installed
and checks for Node, Python and ffmpeg. Without Claude Code, run the script from a clone:

```
node /path/to/pixel-studio/scripts/init.mjs [--channel <id>] [--examples]
```

It's safe to re-run. It:

- links `toolkits/pixel-space`, `skills` and `assets/sfx` into the project (`skills` only if the project has no
  `skills/` folder of its own; the tools use the plugin's skills either way);
- copies `channels/why-arcade` to `channels/<id>` (default `why-arcade`; any other id starts as a copy for you to
  rewrite) and copies `channels/_persona`;
- creates `films/<id>/`;
- copies `templates/CLAUDE.md` to the project's `CLAUDE.md` if there isn't one: the house rules and which skills
  to load at each stage;
- runs `npm install` in the plugin folder if `node_modules` is missing (`@napi-rs/canvas`, `pptxgenjs`);
- with `--examples`, copies the five films to `films/why-arcade/` and decodes each `audio/mix.flac` to
  `audio/mix.wav`.

Node resolves links to real paths, so a film's `../../../toolkits/pixel-space/...` imports and the tools' own
imports load the same modules. The tools therefore find `skills/`, `assets/` and `channels/` relative to the
plugin, not the project (this matters for `youtube.mjs`, and for `lint.mjs` with no argument).

## Folder map

```
pixel-studio/
  FIRST-FILM.md  KIT.md  README.md   start here; pictures of every kit asset; this file
  .claude-plugin/        plugin manifest
  agents/                showrunner (runs a batch of films)
  commands/              /setup  /why-film  /why-batch  /why-review  /deck
  hooks/                 each skill's compass at session start and its scanner after every edit (film folders only)
  skills/                the methods, with their scanners and tests (pixel-film is the main one)
  toolkits/pixel-space/  the engine: runtime/, kit/ (lit.js light, sdf.js 3D, 288 2D assets, 75 3D models),
                         render/, preview/, tools/ (short.mjs, keyframes.mjs, short-frames.mjs, show.mjs, ...)
  channels/why-arcade/   the example channel: identity, format, pillars, narrator, brand/ (mark, fonts, sound logo)
  channels/_persona/     the narrator's voice settings
  films/why-arcade/      five finished example films: source, research, audio mix
  examples/              the source of a 14-slide PPTX study deck
  profiles/  fonts/      deck profiles; the OFL fonts
  scripts/init.mjs       sets up a project (what /pixel-studio:setup runs)
  templates/CLAUDE.md    the house rules setup copies into your project
  docs/                  the two kit pictures KIT.md shows
```

The skills: `pixel-film`, `channel-showrunner`, `attention`, `teaching`, `human-voice`, `narration`,
`humanizer`, `editorial-director`, `continuity`, `creativity`, `character`, `field-study`, `world-builder`,
`audiovisual-director`, `voiceover`, `voice-performance`, `score-and-sfx`, `thumbnail`, `virality` (with
instagram, tiktok and youtube), `platform-policy`, `carousel` and `pixel-deck`.

## The five examples

Each has its source (the `short.js` beat sheet, `film.js`, `scenes/`), research with the sourced ledger,
`beats.md`, the audio plan files (`timing.json`, `voice-durations.js`, `sfx.js`, the voice lines) and the finished
mix as `audio/mix.flac`. They render to the published films.

| Film | Question | Look |
|---|---|---|
| `rubber-ducks` (46.5 s) | why did 28,800 ducks cross the ocean? | open sea, bath toys, the North Pacific gyre on a chart |
| `yugo-cheapest-car` (75 s) | why did america's cheapest car vanish? | 3D cars and a crew, a long road |
| `tunguska-1908` (47.7 s) | what blew up over siberia in 1908? | a meteor airburst over a forest, a reconstruction |
| `owl-head-270` (72 s) | why can owls turn their heads 270 degrees? | a night owl in SDF 3D |
| `panda-gibbon` (50.4 s) | why did an ai call a panda a gibbon? | a panda and a bamboo grove in 3D, a live confidence meter |

The voice takes (`audio/chunks/`), music stems, covers and rendered MP4s aren't included, so render the examples
with `--only render,verify`:

```
node toolkits/pixel-space/tools/short-frames.mjs films/why-arcade/rubber-ducks --at 0,12.5,30.2,45 --out /tmp/ducks
node toolkits/pixel-space/tools/short.mjs films/why-arcade/rubber-ducks --only render,verify --encoder vt   # drop --encoder vt off macOS
node toolkits/pixel-space/tools/short.mjs films/why-arcade/rubber-ducks --only render --clean              # later: drop the caches
```

## Make a film

With Claude, run `/pixel-studio:why-film <topic>` for one film, which stops for your review, or
`/pixel-studio:why-batch <N>` for several. `/pixel-studio:why-review <film>` runs a review panel in fresh
contexts. Each loads the right skills at each stage. The house rules are in the project's `CLAUDE.md` and in the
skills: drawn in code, one exact sourced number per film, every film different, look at the frames after every
change, sound from the first frame, and words that sound like a person (`tells.py`).

The one command that builds a film is cached per step, and never posts or spends:

```
node toolkits/pixel-space/tools/short.mjs films/<id>/<slug>
```

It measures the voice, plans the timing (`short.js` to `audio/timing.json` and `beats.md`), mixes the sound,
renders, verifies, and writes covers, captions, caption drafts (`publish.md`) and a contact sheet. Options:
`--only render,verify`, `--skip ...`, `--encoder vt` (macOS hardware encoder, for fast drafts), `--jobs N` and
`--clean` (drops the multi-GB render caches after a good master).

Other tools: `keyframes.mjs <film>` (beat frames and a contact sheet), `short-frames.mjs <film> --at 0,3.2`
(finished stills), `beatsheet.mjs <film> --check`, `lint.mjs <film>`, `verify-mp4.mjs <film>`,
`preview/serve.mjs <film>` (a browser scrubber with sound; pixel art only, no words) and `kitsheet.mjs` (every
kit asset as a labelled cell).

## Export a film as a PPTX or PDF show

```
node toolkits/pixel-space/tools/show.mjs films/why-arcade/rubber-ducks --format pptx|pdf|both [--layout wide|portrait] [--every 2] [--clips]
```

You get one slide per beat from the film's real frames, with the beat's spoken line and a time code. `--clips`
embeds each slide's part of `out/film.mp4`. The output goes to `<film>/out/show/`.

## Study decks

`/pixel-studio:deck <topic or path>` builds a 16:9 PPTX whose slides are lit pixel art, with editable text and
notes that carry the sources (`skills/pixel-deck`; example in `examples/os-virtual-memory/`):

```
node <plugin>/skills/pixel-deck/scripts/deck.mjs decks/<slug>          # pptx + previews
node <plugin>/skills/pixel-deck/scripts/setup.mjs --install-fonts      # optional: fonts for PowerPoint / Keynote
```

## What costs money

Rendering, frames, shows, decks, the beat sheet and the scanners are free and run locally. ElevenLabs is used
only for a new film's voice (Annika, the `voiceover` skill), its music and any missing sound effects
(`score-and-sfx`). It needs `ELEVENLABS_API_KEY` in the environment or in the project's `.env`. Every paid step
prints a dry-run estimate first (`short-voice.mjs`, or `sound.mjs` without `--generate`) and waits for your yes.
Without it, a film stays `awaiting: voice approval` rather than shipping silent. Nothing posts to a platform;
you approve and upload.

## Not included

The paid sound-effect library (`assets/sfx/`). `setup` still creates the link, which points nowhere; that's
harmless for the examples, and a new film's sound step generates its own effects. Also left out: platform tokens
and publishing code. Cloud rendering (`toolkits/pixel-space/render/remote.mjs`) is off by default and needs a
machine of your own.

## Licences

Code and skills: Apache License 2.0 (the repository's `LICENSE`). The `humanizer` skill: MIT
(`skills/humanizer/LICENSE`). Fonts: SIL OFL 1.1 (licence files in `fonts/` and
`channels/why-arcade/brand/fonts/`).
