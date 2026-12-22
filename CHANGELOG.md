# Changelog

## Unreleased

## 0.3.0 (2026-12-21)

The first public release of the `pixel-studio` plugin.

- Install with `/plugin marketplace add djordjeivanovic11/showtime-viz` and `/plugin install pixel-studio@showtime`,
  then run `/pixel-studio:setup [--examples] [--channel <id>]` in a film folder. `setup` runs `init.mjs` from
  wherever the plugin is installed, re-points the links after an update and checks for Node, Python and ffmpeg.
- The hooks run only in a folder set up for films, so other projects' sessions don't load the house rules or run
  the scanners on every edit. `PIXEL_STUDIO_HOOKS=on` or `off` overrides this.
- Landscape films for YouTube: `format: "landscape"` in a film's `short.js` gives 1920x1080, with a landscape
  layout for the words, the live number and the mark, a YouTube thumbnail (1920x1080 and 1280x720) and a wide
  slide show. Vertical (1080x1920) stays the default.
- Films can be any length. Checks that assumed a minute now scale with the film: the narration's word budget, the
  window where the number lands and the contact sheet's spacing.
- The dark band along the bottom of every frame is gone.
- New `humanizer` skill (from [blader/humanizer](https://github.com/blader/humanizer) 5.0.2, MIT). It edits a
  film's narrator lines and captions after the draft and before the voice is generated. The narrator's lines are
  both the ElevenLabs voice and the subtitles, so it checks that each line makes sense heard once or read once.
- Contributing guide, security policy, code of conduct, issue and pull-request templates, and CI that runs the
  plugin's tests.

The plugin also ships the pixel-space toolkit (lit pixel art and a 3D kit with 288 2D assets and 75 3D models, a
renderer with a frame cache, a browser preview and checks), 22 skills with their hooks and scanners, the
showrunner agent, the `/why-film`, `/why-batch`, `/why-review` and `/deck` commands, and five example films.

## Before 0.3.0

Showtime began as a class project. Its versions up to 0.2.0, with the write-up, poster, evaluation and data, are
kept at the [`class-project-2026`](https://github.com/djordjeivanovic11/showtime-viz/tree/class-project-2026) tag.
