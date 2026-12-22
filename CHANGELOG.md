# Changelog

## Unreleased

- Landscape films for YouTube: `format: "landscape"` in a film's `short.js` draws it on a 640x360 canvas upscaled x3
  to 1920x1080, with a landscape layout for the words, the live number, the mark and the close, a YouTube thumbnail
  (1920x1080 and 1280x720), YouTube-only publish drafts and a wide slide show of full frames. Vertical (1080x1920)
  stays the default.
- Any length: checks that assumed a minute now scale with the film (narration word budget, the window where the
  number lands, contact-sheet spacing).
- The dark band along the bottom of every frame is gone; the shade behind the words clears before the frame's edge.
- Every `cs2680` name removed from code, data and records.
- Plugin: a `humanizer` skill (upstream blader/humanizer 5.0.2, MIT) as the edit pass on a film's narrator lines and
  captions, after the draft and before the voice dry run. The narrator's `say` lines are both the ElevenLabs voice
  and the subtitles, so the pass checks that each line makes sense heard once or read once. `narration`, `voiceover`,
  `channel-showrunner`, the `human-voice` checklist, `/why-film`, `/why-review` and the project `CLAUDE.md` template
  now call it.
- Install in two lines plus one: `/plugin marketplace add djordjeivanovic11/showtime-viz`,
  `/plugin install pixel-studio@showtime`, then `/pixel-studio:setup [--examples] [--channel <id>]` in a film folder.
  It runs `init.mjs` from wherever the plugin is installed, re-points the links after an update and checks for
  Node, Python and ffmpeg. The hooks now run only in a folder set up that way, so other projects' sessions no longer
  carry the studio's rules (about 4,500 tokens at each session and subagent start) or its 10 scanners on every
  edit; `PIXEL_STUDIO_HOOKS=on|off` overrides. Plugin version 0.3.0.
- Repository: contributing guide, security policy, code of conduct, issue and pull-request templates, CI that runs
  the plugin tests and re-runs the analysis, a marketplace at the repository root so the plugin installs straight
  from GitHub, a plugin icon, and a citation file.
- Write-up revised for clarity (7 December): links to the repository and the plugin at the top, a plainer opening
  on how frames and the cache work, each point said once, clearer tables, and a birthday poster drawn by the same
  renderer (Figure 2, names and address changed).

## 0.2.0 (2026-12-06)

- The `pixel-studio` plugin: the pixel-space toolkit (framebuffer runtime, beat-sheet planner, lit pixel art and
  distance-function 3D kit with 288 2D assets and 75 3D models, worker-thread renderer with frame cache, browser
  preview, checks), 21 skills with their hooks and scanners, the showrunner agent, the `/why-film`, `/why-batch`,
  `/why-review` and `/deck` commands, five finished example films, and `init.mjs` to set up any repository.
- The script test: 90 runs over five setups on six held-out questions, with grading and analysis.
- The picture test: 18 films with and without the plugin, the model judge's scores and ranks, and the online tools
  (Fliki, Pictory, HeyGen) on the boomerang question.
- The write-up (`blog/index.md`), the poster, and the data and scripts behind every figure.
