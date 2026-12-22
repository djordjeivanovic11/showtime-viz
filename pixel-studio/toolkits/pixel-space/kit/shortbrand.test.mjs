// Frame formats of a short (kit/shortbrand.js FORMATS, kit/short.js) and the bottom edge of the brand layer.
//   node --test toolkits/pixel-space/kit/shortbrand.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { FORMATS, formatOf, makeOverlay, OUT, SAFE, LAYOUT } from "./shortbrand.js";
import { shortFilm } from "./short.js";
import { planOf } from "../runtime/shortplan.js";
import { compileFilm, sequence, layer } from "../runtime/index.js";
import brand from "../../../channels/why-arcade/short-brand.mjs";

const require = createRequire(import.meta.url);
const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");
for (const f of Object.values(brand.fonts)) if (!GlobalFonts.has?.(f.family)) GlobalFonts.registerFromPath(f.path, f.family);

const short = (extra = {}) => ({
  title: "why test?", bpm: 120, question: "why test?",
  beats: [
    { id: "b1", beats: 6, plate: ["why *test*?"] },
    { id: "b2", beats: 6, plate: ["because"], src: "a source" },
    { id: "b3", beats: 10, plate: [] },
  ],
  meter: { label: "count", segments: [{ at: "b2", over: 1, to: 10 }], payoffAt: "b2+1" },
  ...extra,
});

test("a film without `format` is vertical; aliases map to the two formats; an unknown one is refused", () => {
  assert.equal(formatOf(short()).id, "vertical");
  for (const a of ["shorts", "reels", "tiktok", "portrait", "9:16"]) assert.equal(formatOf(a).id, "vertical");
  for (const a of ["landscape", "youtube", "wide", "horizontal", "16:9", "YouTube"]) assert.equal(formatOf(a).id, "landscape");
  assert.throws(() => formatOf("square"), /unknown format/);
});

test("the vertical tables keep their old names and values", () => {
  assert.deepEqual(OUT, { w: 1080, h: 1920 });
  assert.equal(SAFE, FORMATS.vertical.safe);
  assert.equal(LAYOUT, FORMATS.vertical.layout);
  assert.equal(LAYOUT.words.bottom, 1410);
});

test("each format's logical canvas scales exactly to its output", () => {
  for (const F of Object.values(FORMATS)) {
    assert.equal(F.size[0] * F.scale, F.out.w);
    assert.equal(F.size[1] * F.scale, F.out.h);
  }
});

test("the overlay takes its size from the film's format", () => {
  assert.deepEqual(makeOverlay(planOf(short()), brand).size, [1080, 1920]);
  const ov = makeOverlay(planOf(short({ format: "landscape" })), brand);
  assert.deepEqual(ov.size, [1920, 1080]);
  assert.equal(ov.format, "landscape");
  assert.equal(ov.layout, FORMATS.landscape.layout);
});

test("no dark band: the bottom rows of a frame are the picture itself, in both formats", () => {
  for (const fmt of ["vertical", "landscape"]) {
    const F = FORMATS[fmt];
    const ov = makeOverlay(planOf(short({ format: fmt })), brand);
    const pic = createCanvas(F.size[0], F.size[1]), px = pic.getContext("2d");
    px.fillStyle = "#ffffff"; px.fillRect(0, 0, F.size[0], F.size[1]);
    const out = createCanvas(F.out.w, F.out.h), ctx = out.getContext("2d");
    ov.draw(ctx, { t: 4, pic, pic0: () => pic });                    // inside b2: words, source cue and meter on screen
    const row = ctx.getImageData(0, F.out.h - 2, F.out.w, 1).data;
    let min = 255;
    for (let i = 0; i < row.length; i += 4) min = Math.min(min, row[i], row[i + 1], row[i + 2]);
    // the old layer laid ink at 62% over the bottom 360 px (a white picture came out about 90/255); the edge may only be shaded lightly
    assert.ok(min >= (fmt === "vertical" ? 250 : 200), `${fmt}: bottom row darkened to ${min}/255`);
    const last = F.fade[F.fade.length - 1];
    if (fmt === "vertical") assert.equal(last[1], 0, "the vertical fade ends clear above the bottom edge");
  }
});

test("shortFilm builds a 1920x1080 film for format landscape and refuses a size that does not fit its format", () => {
  const seq = sequence({ id: "s01", span: ["b1"], layers: [layer("bg", (g) => g.rect(0, 0, g.width, g.height, "K"))] });
  const plan = planOf(short({ format: "landscape" }));
  const timing = { duration: plan.duration, words: [], beats: Object.fromEntries(plan.beats.map((b) => [b.id, b.start])) };
  const def = shortFilm(short({ format: "landscape" }), { brand, sequences: [seq] });
  assert.deepEqual(def.size, [640, 360]);
  const film = compileFilm(def, timing);
  assert.equal(film.outW, 1920);
  assert.equal(film.outH, 1080);
  assert.deepEqual(film.overlay.size, [1920, 1080]);
  assert.throws(() => shortFilm(short({ format: "landscape" }), { brand, sequences: [seq], size: [360, 640] }), /landscape film is 1920x1080/);
});
