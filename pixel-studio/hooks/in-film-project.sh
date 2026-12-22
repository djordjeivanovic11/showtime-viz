#!/bin/sh
# Run a pixel-studio hook only in a film project, so the studio's house rules stay out of every other session.
#
#   sh in-film-project.sh node <hook.mjs> <mode>
#
# A film project has the toolkit in it: toolkits/pixel-space (made by /pixel-studio:setup or scripts/init.mjs),
# or pixel-studio/toolkits/pixel-space (the showtime-viz repository itself). Anywhere else the hook does nothing.
# PIXEL_STUDIO_HOOKS=on runs the hooks in every project; PIXEL_STUDIO_HOOKS=off turns them off everywhere.
p="${CLAUDE_PROJECT_DIR:-$PWD}"
case "${PIXEL_STUDIO_HOOKS:-}" in
  off) exit 0 ;;
  on) ;;
  *) [ -e "$p/toolkits/pixel-space" ] || [ -e "$p/pixel-studio/toolkits/pixel-space" ] || exit 0 ;;
esac
exec "$@"
