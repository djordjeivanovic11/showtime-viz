// shortFilm(): the film definition of a Why Arcade-style short at 60 fps. Its length is whatever the beat sheet adds up to.
// short.format picks the frame (kit/shortbrand.js FORMATS): "vertical" (default) is 360x640 x3 -> 1080x1920 for Shorts, Reels
// and TikTok; "landscape" is 640x360 x3 -> 1920x1080 for YouTube. Scenes draw on the logical canvas (g.width x g.height), so a scene
// written against W and H works in both; one placed by fixed coordinates has to be laid out for its format.
//   // films/<channel>/<slug>/film.js
//   import { shortFilm } from "<root>/toolkits/pixel-space/kit/short.js";
//   import short from "./short.js";            // beat sheet + meter + sound (see runtime/shortplan.js)
//   import brand from "<root>/channels/<id>/short-brand.mjs";
//   export default shortFilm(short, { brand, sequences: [s01, s02, ...] });
// It wires the house grade (post, on the logical picture) and the brand overlay (output resolution).
import { film, definePalette } from "../runtime/index.js";
import { planOf } from "../runtime/shortplan.js";
import { makeGrade } from "./grade.js";
import { makeOverlay, formatOf } from "./shortbrand.js";

export function shortFilm(short, { brand, sequences, size, scale, fps = 60, art }) {
  const plan = planOf(short);
  const F = formatOf(short);
  size = size ?? F.size; scale = scale ?? F.scale;
  if (size[0] * scale !== F.out.w || size[1] * scale !== F.out.h) throw new Error(`shortFilm: a ${F.id} film is ${F.out.w}x${F.out.h}; ${size[0]}x${size[1]} x${scale} is not (use size ${F.size.join("x")}, scale ${F.scale})`);
  const palette = definePalette({ K: brand.ink, W: brand.paper, Y: brand.accent }, `${brand.id}-short`);
  const post = short.grade ? makeGrade({ ink: brand.ink, paper: brand.paper, ...short.grade }) : undefined;
  return film({ title: short.title, size, scale, out: [F.out.w, F.out.h], fps, palette, sequences, post, overlay: makeOverlay(plan, brand, { art, format: F.id }) });   // art: optional film vector layer (kit/shortbrand.js)
}
export const meta = [{ id: "short", note: "film definition for a short with the house grade and the brand overlay" }];
