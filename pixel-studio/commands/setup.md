---
description: Set up this folder to make films with pixel-studio (links the toolkit and skills, copies a channel and the house rules, installs the toolkit's dependencies). Safe to re-run, and needed again after a plugin update.
argument-hint: "[--channel <id>] [--examples]"
---

Set up the current project folder for pixel-studio. Arguments: `$ARGUMENTS` (may be empty).

1. Run this from the project's root folder (the folder this session was started in), exactly once:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/init.mjs" --force $ARGUMENTS
   ```

   `--force` only re-points the studio's own links, which a plugin update moves to a new folder. It never
   overwrites the project's files: an existing `CLAUDE.md`, `channels/` or film is left alone.
   `--channel <id>` names the project's channel (default `why-arcade`); `--examples` also copies the five
   example films and decodes their sound.

2. Check the tools the films need, and list any that are missing with the command that installs it:
   `node --version` (20 or newer), `python3 --version`, `ffmpeg -version` (with libx264; `brew install ffmpeg`
   on macOS). Don't install anything yourself.

3. Report in a few plain lines: what `init` linked and copied, anything it warned about, and the missing tools.
   Then the next steps:
   - Run `/clear` (or start a new session here) so the studio's house rules load at session start. They load
     only in a folder set up like this one.
   - Make a film with `/pixel-studio:why-film <a "why" question>`. It needs `ELEVENLABS_API_KEY=...` in this
     folder's `.env` for the narrator and music; nothing is spent without a printed estimate and the owner's yes.
   - With `--examples`: render one with
     `node toolkits/pixel-space/tools/short.mjs films/why-arcade/rubber-ducks --only render,verify`.

Don't run anything else, and don't create or edit files beyond what `init` does.
