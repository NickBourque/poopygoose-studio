// Paper-style 2D art: the goose (cut from the logo) and the paper scenery, drawn in the logo's style
// (thick brown outlines, white, orange and sage). Everything gets the logo's white sticker border.

export const INK = '#4A2418';
export const PAL = {
  white: '#FFFFFF', shade: '#E1E6DC', sage: '#AFC8A1', sageDeep: '#8FAE80',
  orange: '#FE8920', orangeDark: '#E06A10', orangeLight: '#FFC08A', mouth: '#B83A2E', tongue: '#F07C70',
  grass: '#B7C7AB', grassDeep: '#98B08A', trunk: '#9A6A4A', water: '#A9D3D8', waterDeep: '#86BFC6',
  cream: '#F6F1E7', sky: '#FFFFFF',
};
const LW = 13; // outline width at goose-frame scale

const path = d => new Path2D(d);
function fillStroke(g, p, fill, lw = LW) {
  g.fillStyle = fill; g.fill(p);
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p);
}
function clipFill(g, clip, draw) { g.save(); g.clip(clip); draw(); g.restore(); }

// ---------- the goose ----------
// His head and body are cut straight from the logo, so they match it exactly:
// tools/make-goose-sprite.html builds assets/goose-sprite.png from source/logo.jpg. It holds the goose
// without his near wing and the logo's (sitting) feet ("under"), plus the pieces the animation moves.
// Legs and feet are drawn here in the logo's style so he can walk. All coordinates are logo pixels.
export const GOOSE_SRC = { x: 600, y: 400, w: 740, h: 880 };      // the goose's box in the logo
export const GOOSE_PARTS = {
  under: GOOSE_SRC,
  wing: { x: 688, y: 958, w: 296, h: 220 },
  blink: { x: 900, y: 535, w: 262, h: 95 },   // face patch with both eyes shut
  honk: { x: 925, y: 680, w: 200, h: 130 },   // face patch with the bill open
};
// the logo's own feet, which the sprite tool takes off (the walking feet replace them)
export const LOGO_FEET = [
  'M 895 1274 L 895 1186 L 906 1168 L 925 1161 L 945 1153 L 962 1144 L 980 1133 L 1002 1133 L 1022 1145 L 1048 1160 L 1066 1172 L 1066 1274 Z',
  'M 1196 1250 L 1196 1152 L 1230 1150 L 1260 1145 L 1282 1150 L 1298 1166 L 1302 1192 L 1314 1210 L 1314 1250 Z',
];
// The near wing (cut along this outline) lifts about the shoulder; when lifted it gets a top edge.
export const WING_OUTLINE = `M 800 982 L 775 988 L 748 1000 L 731 1016 L 729 1032 L 712 1046 L 694 1058 L 694 1074
  L 712 1090 L 725 1100 L 720 1116 L 722 1134 L 738 1152 L 775 1166 L 830 1170 L 885 1165 L 925 1150
  L 955 1125 L 972 1085 L 976 1040 L 968 1000 L 955 982 L 920 968 L 870 972 L 830 980 Z`;
const WING_PIVOT = [955, 992];
const WING_TOP = 'M 788 988 Q 874 952 957 991';
const PIECES = ['wing', 'blink', 'honk'];

/** Where each part sits in goose-sprite.png: "under" on top, the pieces in a row below it. */
export function goosePartsLayout() {
  const parts = { under: { x: 0, y: 0 } };
  let x = 0;
  for (const name of PIECES) { parts[name] = { x, y: GOOSE_SRC.h }; x += GOOSE_PARTS[name].w + 4; }
  return { parts, w: GOOSE_SRC.w, h: GOOSE_SRC.h + Math.max(...PIECES.map(n => GOOSE_PARTS[n].h)) };
}

let gooseSprite = null;
/** Loads the goose sprite; await it before drawGoose / gooseAtlas. */
export async function loadGoose(url = new URL('./assets/goose-sprite.png', import.meta.url).href) {
  if (!gooseSprite) gooseSprite = await createImageBitmap(await (await fetch(url)).blob());
  return gooseSprite;
}

// ---- legs and feet, in the logo's style: brown outline, orange, a lighter top ----
const LEG_INK = 'rgb(69,35,25)';                       // the logo's outline colour
const ORANGE = { near: 'rgb(246,140,40)', far: 'rgb(226,116,30)', light: 'rgb(252,178,92)' };
// webbed foot from the side, toes forward (right), ankle at the origin
const FOOT = path(`M -20 -6 C -8 -16 22 -16 46 -12 C 66 -9 82 -4 90 4 C 98 12 92 20 83 20 C 91 27 86 37 76 35
  C 74 44 62 46 54 39 L 6 33 C -12 33 -25 24 -25 11 C -25 3 -24 -2 -20 -6 Z`);
const FOOT_TOP = path('M -30 -30 L 100 -30 L 100 4 C 70 2 30 4 -30 10 Z');   // lit top of the foot
const TOE_LINES = path('M 82 20 C 72 18 63 16 55 15 M 75 35 C 66 31 57 28 48 27');
// hips sit up inside his body (which covers the top of each leg); ankles rest above the ground
const HIP = { near: [985, 1252], far: [1098, 1246] }, ANKLE_Y = { near: 1308, far: 1302 };
const FOOT_SCALE = 1.35;
// Gaits: stride is how far each foot travels either side of its hip, stepH how high it lifts, bob how
// far his body rises as each leg passes under him, rise how far the whole body is lifted off the hips
// (the legs stretch to reach the ground). contact is the share of a stride a foot is planted; below 0.5
// both feet leave the ground for a moment each step. push tips the toes down as the foot pushes off,
// reach lifts them as it swings forward. The walk is the site's stroll; the run (the game's) is a
// cartoon scamper: long reaching strides, high knees, a bouncing body and a hop between steps.
const GAITS = {
  walk: { stride: 40, stepH: 26, bob: 8, bobAt: 0, rise: 0, contact: 0.5, push: 0.3, reach: 0.12, heel: 12 },
  run: { stride: 180, stepH: 86, bob: 8, bobAt: 0.3, rise: 24, contact: 0.4, push: 0.75, reach: 0.45, heel: 24 },
};
// bobAt shifts the bob: walking he's highest as a leg passes under him; running, in the hop between steps
// Skidding to a stop: body sunk, both feet braced out in front with the toes up, the wing out.
const SKID = { near: { dx: 78, lift: 12, rot: -0.38 }, far: { dx: 50, lift: 10, rot: -0.3 }, rise: -8, flap: 0.6 };
// In the air (the game's jump): rising, legs trailing back from the push-off with the toes pointing down
// and back, the wing a little up; falling, legs dangling well down and reaching forward, toes up ready to
// land (the far foot higher and further ahead), and the wing half up. (A wingbeat lifts it all the way.)
const AIR = {
  rise: { near: { dx: -62, lift: 8, rot: 1.25 }, far: { dx: -48, lift: 22, rot: 1.15 }, flap: 0.3 },
  fall: { near: { dx: 44, lift: -50, rot: -0.35 }, far: { dx: 34, lift: -24, rot: -0.1 }, flap: 0.6 },
};

// Whose legs: where the hips and ankles are, how big the feet, the colours. The goose's by default; other
// birds (Bill) pass their own to drawGooseLegs.
export const GOOSE_LEGS = { hip: HIP, ankleY: ANKLE_Y, footScale: FOOT_SCALE, ink: LEG_INK, orange: ORANGE, width: [34, 15] };

// The foot turned to face us, sole on (Bill flinging a plop off it): the web fanned out below the ankle (the
// origin), three toes spread along its scalloped edge.
const FOOT_SOLE = path(`M -9 -2 C -22 16 -38 38 -44 56 C -47 67 -37 72 -30 66 Q -19 57 -8 67 C -4 76 4 76 8 67
  Q 19 57 30 66 C 37 72 47 67 44 56 C 38 38 22 16 9 -2 C 5 -8 -5 -8 -9 -2 Z`);
const SOLE_TOES = path('M -2 10 L -32 58 M 0 12 L 0 62 M 2 10 L 32 58');

function legAndFoot(g, [hx, hy], ax, ay, rot, side, legs, sole = false, scale = 1) {
  const fill = legs.orange[side], s = legs.footScale * scale;
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = legs.ink; g.lineWidth = legs.width[0]; g.beginPath(); g.moveTo(hx, hy); g.lineTo(ax, ay); g.stroke();
  g.strokeStyle = fill; g.lineWidth = legs.width[1]; g.stroke();
  g.save(); g.translate(ax, ay); g.rotate(rot); g.scale(s, s);
  if (sole) {
    g.fillStyle = fill; g.fill(FOOT_SOLE);
    g.strokeStyle = legs.ink; g.lineWidth = 17 / s; g.stroke(FOOT_SOLE); g.lineWidth = 8 / s; g.stroke(SOLE_TOES);
  } else {
    g.fillStyle = fill; g.fill(FOOT);
    g.save(); g.clip(FOOT); g.fillStyle = side === 'far' ? legs.orange.near : legs.orange.light; g.fill(FOOT_TOP); g.restore();
    g.strokeStyle = legs.ink; g.lineWidth = 17 / s; g.stroke(FOOT); g.lineWidth = 8 / s; g.stroke(TOE_LINES);
  }
  g.restore();
}

// One leg at phase q (0-1): first planted and sliding back as he moves forward (the gait's contact share
// of the stride), then lifted and swinging forward. rot > 0 tips the toes down.
function legPose(q, { stride, stepH, contact, push, reach, heel }) {
  const ease = t => t * t * (3 - 2 * t);
  if (q < contact) {
    const s = q / contact, peel = ease(Math.max(0, (s - 0.7) / 0.3));   // heel peels up at the end
    return { dx: stride - 2 * stride * s, lift: peel * heel, rot: peel * push };
  }
  const s = (q - contact) / (1 - contact);
  return { dx: -stride + 2 * stride * ease(s), lift: Math.sin(Math.PI * s) * stepH, rot: push - (push + reach) * s };
}

// logo px -> sprite frame: his box (x 640-1310, y 432-1368 with feet) scaled to fit the frame
export const TO_FRAME = { s: 0.76, ox: 640, oy: 440, x: 45, y: 44 };

/**
 * Draws his legs and feet for a pose (logo px) and returns how far his body is lifted above them. Shared
 * with other drawings of the goose (the game's vector rig) so they stand on the same legs, and with Bill,
 * who walks the same gaits on his own legs (pass them as legs, in his own px). pose.legs ({ near, far }, each
 * { dx, lift, rot, sole, scale }) sets a leg outright, for poses no gait has (Bill flinging a plop off his foot);
 * sole turns that foot to face us, sole on, and scale sizes it (bigger, nearer us). sides: which legs to draw,
 * so a leg kicked out towards us can be drawn over his body.
 */
export function drawGooseLegs(g, pose = {}, legs = GOOSE_LEGS, sides = ['far', 'near']) {
  const at = gooseLegsAt(pose, legs);
  for (const side of sides) {
    const { hip, ankle, rot, sole, scale } = at[side];
    legAndFoot(g, hip, ...ankle, rot, side, legs, sole, scale);
  }
  return at.lift;
}

/**
 * Where drawGooseLegs puts his legs for a pose: how far his body is lifted, and for each side its hip, its
 * ankle (where the foot hangs from) and the foot's turn, so a drawing can put something on a foot (Bill's goo).
 */
export function gooseLegsAt(pose = {}, legs = GOOSE_LEGS) {
  const { walk, run, skid = false, air } = pose;
  const gait = run !== undefined ? GAITS.run : walk !== undefined ? GAITS.walk : null;
  const phase = run ?? walk;
  // body rises as each leg passes under him (twice a cycle), on top of the gait's lift
  const lift = gait ? gait.rise + gait.bob * Math.sin(2 * Math.PI * (phase + gait.bobAt)) ** 2 : skid ? SKID.rise : 0;
  const at = { lift };
  for (const [side, offset] of [['far', 0.5], ['near', 0]]) {
    const p = pose.legs?.[side] ?? (gait ? legPose((phase + offset) % 1, gait) : air ? AIR[air][side] : skid ? SKID[side] : { dx: 0, lift: 0, rot: 0 });
    const [hx, hy] = legs.hip[side];
    at[side] = { hip: [hx, hy - lift], ankle: [hx + p.dx, legs.ankleY[side] - p.lift], rot: p.rot, sole: !!p.sole, scale: p.scale ?? 1 };
  }
  return at;
}

/** A walk's leg at phase q (0-1), as drawGooseLegs places it: { dx, lift, rot }. */
export const walkLegPose = q => legPose(q, GAITS.walk);
/** The share of a walking stride a foot is planted. */
export const WALK_CONTACT = GAITS.walk.contact;

/**
 * Draws his near wing for a pose with draw(): lifted about the shoulder when flapping (or skidding), with
 * the top edge it shows when lifted.
 */
export function drawGooseWing(g, pose, draw) {
  const flap = pose.flap ?? (pose.skid ? SKID.flap : pose.air ? AIR[pose.air].flap : 0);
  g.save();
  if (flap) { g.translate(...WING_PIVOT); g.rotate(flap * 0.45); g.translate(-WING_PIVOT[0], -WING_PIVOT[1]); }
  draw();
  if (flap) { g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.stroke(path(WING_TOP)); }
  g.restore();
}

/**
 * Draws one frame of the goose in logo pixels.
 * pose: { walk or run: phase 0-1 (or neither to stand), skid, air ('rise' or 'fall'), blink, honk, flap (0-1),
 *   hop (logo px) }
 */
export function drawGooseParts(g, pose = {}) {
  if (!gooseSprite) throw new Error('drawGoose: await loadGoose() first');
  const { blink = false, honk = false, hop = 0 } = pose;
  const layout = goosePartsLayout().parts;
  const part = name => { const r = GOOSE_PARTS[name], a = layout[name]; g.drawImage(gooseSprite, a.x, a.y, r.w, r.h, r.x, r.y, r.w, r.h); };
  g.save(); g.translate(0, -hop);
  g.translate(0, -drawGooseLegs(g, pose));
  part('under');
  drawGooseWing(g, pose, () => part('wing'));
  if (blink) part('blink');
  if (honk) part('honk');
  g.restore();
}

/** Draws one frame of the goose into a 600 x 780 frame (see drawGooseParts for the pose). */
export function drawGoose(g, pose = {}) {
  g.save();
  g.translate(TO_FRAME.x, TO_FRAME.y); g.scale(TO_FRAME.s, TO_FRAME.s); g.translate(-TO_FRAME.ox, -TO_FRAME.oy);
  drawGooseParts(g, pose);
  g.restore();
}

// The goose's frames, in atlas order: standing ones, then an 8-step walk cycle (walk0-walk7).
export const WALK_FRAMES = 8;
export const GOOSE_FRAMES = [
  { name: 'idle' },
  { name: 'blink', blink: true },
  { name: 'honk', honk: true },
  { name: 'flap', flap: 1, hop: 10 },
  ...Array.from({ length: WALK_FRAMES }, (_, i) => ({ name: `walk${i}`, walk: i / WALK_FRAMES })),
];

// ---------- sticker border ----------
// Grows a white border round everything drawn on `src`, like the logo's sticker outline.
export function sticker(src, border = 16) {
  const w = src.width, h = src.height;
  const mask = document.createElement('canvas'); mask.width = w; mask.height = h;
  const mg = mask.getContext('2d');
  mg.filter = `blur(${border * 0.55}px)`; mg.drawImage(src, 0, 0); mg.filter = 'none';
  // threshold the blurred alpha into a smooth, grown silhouette
  const d = mg.getImageData(0, 0, w, h), px = d.data;
  for (let i = 0; i < px.length; i += 4) {
    const a = px[i + 3] / 255, t = Math.min(1, Math.max(0, (a - 0.04) / 0.1));
    px[i] = px[i + 1] = px[i + 2] = 255; px[i + 3] = Math.round(t * t * (3 - 2 * t) * 255);
  }
  mg.putImageData(d, 0, 0);
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const o = out.getContext('2d');
  o.drawImage(mask, 0, 0);
  o.drawImage(src, 0, 0);
  return out;
}

// Frame box and where his feet touch the ground (px), for standing the sprite on the floor.
export const GOOSE_FRAME = { w: 600, h: 780, groundY: 746, centerX: 300 };

/** Renders the goose frames into one atlas canvas (cols x rows). */
export function gooseAtlas({ frameW = GOOSE_FRAME.w, frameH = GOOSE_FRAME.h, cols = 4, scale = 1 } = {}) {
  const fw = frameW * scale, fh = frameH * scale;
  const rows = Math.ceil(GOOSE_FRAMES.length / cols);
  const atlas = document.createElement('canvas'); atlas.width = fw * cols; atlas.height = fh * rows;
  const ag = atlas.getContext('2d');
  GOOSE_FRAMES.forEach((pose, i) => {
    const f = document.createElement('canvas'); f.width = fw; f.height = fh;
    const g = f.getContext('2d'); g.scale(scale, scale);
    drawGoose(g, pose);
    ag.drawImage(sticker(f, 16 * scale), (i % cols) * fw, Math.floor(i / cols) * fh);
  });
  return { canvas: atlas, cols, rows, frames: GOOSE_FRAMES.map(f => f.name) };
}

// ---------- scenery ----------
// Each returns a canvas already given a sticker border; sizes are in px (scaled into the scene later).
// setSceneryDetail(2) draws each one with twice the px in each direction, the same picture for wherever it's going to
// be big (the game's storybook, exported at 4K): whoever places it then says what size to draw it.
let sceneryDetail = 1;
export const setSceneryDetail = detail => { sceneryDetail = detail; };
function canvasOf(w, h, draw, border = 14) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * sceneryDetail); c.height = Math.ceil(h * sceneryDetail);
  const g = c.getContext('2d'); g.scale(sceneryDetail, sceneryDetail); g.lineJoin = 'round'; g.lineCap = 'round';
  draw(g);
  return border ? sticker(c, border * sceneryDetail) : c;
}

export const scenery = {
  tree: (variant = 0) => canvasOf(420, 560, g => {
    fillStroke(g, path('M 196 540 L 206 330 L 226 330 L 236 540 Z'), PAL.trunk, 11);
    const canopy = variant ? path('M 210 40 C 300 40 360 110 350 190 C 380 230 370 320 300 340 C 260 370 160 370 120 340 C 50 320 40 230 72 190 C 62 110 122 40 210 40 Z')
      : path('M 210 30 C 310 30 380 120 370 210 C 366 300 300 360 210 360 C 120 360 54 300 50 210 C 40 120 110 30 210 30 Z');
    fillStroke(g, canopy, variant ? PAL.grassDeep : PAL.grass, 12);
    clipFill(g, canopy, () => { g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(160, 120, 90, 60, -0.4, 0, Math.PI * 2); g.fill(); });
    g.lineWidth = 12; g.strokeStyle = INK; g.stroke(canopy);
    // little leaf tufts (three-stroke "v" marks)
    g.lineWidth = 7;
    for (const [x, y] of [[140, 230], [270, 150], [262, 280], [110, 150]]) {
      g.beginPath(); g.moveTo(x - 16, y - 10); g.quadraticCurveTo(x - 6, y + 6, x, y + 10); g.quadraticCurveTo(x + 6, y + 6, x + 16, y - 10); g.stroke();
    }
  }),
  bush: () => canvasOf(360, 220, g => {
    const b = path('M 30 200 C 10 140 60 100 100 110 C 110 50 190 40 210 90 C 250 50 330 80 320 140 C 350 160 340 210 310 200 Z');
    fillStroke(g, b, PAL.grassDeep, 11);
    g.fillStyle = PAL.orange; for (const [x, y] of [[110, 140], [200, 120], [260, 160]]) { g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  }),
  reeds: () => canvasOf(300, 420, g => {
    for (const [x, h, lean] of [[70, 300, -0.12], [130, 380, 0.04], [180, 330, 0.12], [215, 250, 0.2]]) {
      g.save(); g.translate(x, 410); g.rotate(lean);
      g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); g.stroke();
      g.strokeStyle = PAL.grassDeep; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); g.stroke();
      fillStroke(g, path(`M -14 ${-h + 30} C -14 ${-h - 30} 14 ${-h - 30} 14 ${-h + 30} C 14 ${-h + 70} -14 ${-h + 70} -14 ${-h + 30} Z`), PAL.trunk, 9);
      g.restore();
    }
    for (const [x, lean] of [[90, -0.5], [150, 0.4]]) {
      g.save(); g.translate(x, 410); g.rotate(lean);
      fillStroke(g, path('M 0 0 C -16 -80 -10 -150 6 -200 C 14 -150 16 -80 10 0 Z'), PAL.grass, 8);
      g.restore();
    }
  }),
  cloud: (look = null) => canvasOf(480, 240, g => drawCloud(g, 11, look)),
  sun: (colour = '#FFC56B') => canvasOf(300, 300, g => {
    g.strokeStyle = INK; g.lineWidth = 10;
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; g.beginPath(); g.moveTo(150 + Math.cos(a) * 92, 150 + Math.sin(a) * 92); g.lineTo(150 + Math.cos(a) * 128, 150 + Math.sin(a) * 128); g.stroke(); }
    fillStroke(g, path('M 150 70 A 80 80 0 1 1 149.9 70 Z'), colour, 11);
  }),
  sign: () => canvasOf(520, 360, g => {
    fillStroke(g, path('M 240 340 L 250 170 L 278 170 L 288 340 Z'), PAL.trunk, 10);
    const board = path('M 40 50 L 480 40 L 488 190 L 36 200 Z');
    fillStroke(g, board, '#E9C79A', 11);
    g.fillStyle = INK; g.textAlign = 'center';
    g.font = '800 64px "Baloo 2", system-ui'; g.fillText('Poopy Goose', 262, 128);
    g.font = '800 30px "Nunito", system-ui'; g.fillStyle = '#26394E'; g.fillText('POND  →', 262, 172);
  }),
  flower: (color = PAL.white) => canvasOf(120, 200, g => {
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(60, 190); g.lineTo(60, 80); g.stroke();
    g.strokeStyle = PAL.grassDeep; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 190); g.lineTo(60, 80); g.stroke();
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; fillStroke(g, path(`M ${60 + Math.cos(a) * 26} ${60 + Math.sin(a) * 26} m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0`), color, 6); }
    fillStroke(g, path('M 60 60 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0'), '#FFC56B', 6);
  }, 10),
  slice: () => canvasOf(200, 210, g => drawSlice(g)),
  breadcrumb: (shape = 0) => canvasOf(128, 124, g => drawBreadcrumb(g, BREADCRUMB_SHAPES[shape])),
  honk: () => canvasOf(360, 230, g => {
    const bubble = path('M 40 30 L 320 22 C 344 22 350 40 348 60 L 340 150 C 338 170 322 178 300 178 L 150 180 L 90 222 L 104 180 L 50 180 C 28 180 18 166 20 146 L 20 52 C 20 36 28 30 40 30 Z');
    fillStroke(g, bubble, PAL.white, 11);
    g.fillStyle = INK; g.textAlign = 'center'; g.font = '800 92px "Baloo 2", system-ui'; g.fillText('HONK!', 184, 136);
  }, 12),
  plop: () => canvasOf(160, 140, g => drawPlop(g), 10),
};

// ---------- bread and plops (shared with the game) ----------
// Drawn once here: the site's scenery above and the game's art export (poopygoose-game's
// Tools/ArtExport/props.html) both use these, so the two never drift. Each draws into its own box (given
// with it) without a sticker border; the caller adds the border and any scale. lw is the ink line's width.

// The plop's colours: goose-poop olive with an off-white cap, the logo's chest splash grown up, and a halo
// halfway between them so the cap blends in without a line. Other foods swap all three (DESIGN.md).
export const PLOP = { body: '#7F9A5A', halo: '#B9C59E', cap: '#F4F1E2' };

// A plop, sitting on its bottom (y 124), in a 160 x 140 box: a low splat of rounded lobes stepping down to
// each side, its dome pulled up into a single peak flicked over to the right, a droplet flung off to the left.
// The pale cap fills the peak and fades into the body through the halo, with no ink between them. White googly
// eyes, pink cheeks and a little smile on the splat.
export function drawPlop(g, lw = 9, colours = PLOP) {
  const k = lw / 9;
  const body = path('M 19.6 124 C 9 124 9 107.2 21.7 107.2 C 23.8 97.6 30.2 92.8 38.7 92.8 C 34.4 80.8 42.9 73.6 51.4 78.4 C 55.6 66.4 63 60.4 70.5 58 C 74.7 47.2 81.1 40 89.5 35.2 C 86.4 42.4 85.3 49.6 87.4 58 C 95.9 60.4 104.4 67.6 106.5 78.4 C 115 71.2 125.6 76 123.5 88 C 131.9 88 138.3 97.6 136.2 107.2 C 148.9 107.2 151 124 138.3 124 Z');
  g.fillStyle = colours.body; g.fill(body);
  g.save(); g.clip(body);
  g.fillStyle = colours.halo; g.fill(path('M 40.8 95.2 C 40.8 66.4 62 11.2 81.1 11.2 C 100.1 11.2 117.1 66.4 117.1 92.8 C 108.6 90.4 104.4 100 95.9 96.4 C 87.4 92.8 81.1 102.4 70.5 97.6 C 59.9 92.8 49.3 102.4 40.8 95.2 Z'));
  g.fillStyle = colours.cap; g.fill(path('M 51.4 85.6 C 53.5 66.4 68.3 20.8 81.1 20.8 C 93.8 20.8 104.4 66.4 106.5 83.2 C 100.1 80.8 95.9 90.4 89.5 86.8 C 83.2 83.2 76.8 91.6 68.3 86.8 C 62 83.2 55.6 90.4 51.4 85.6 Z'));
  plopSeeds(g, colours);
  g.restore();
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(body);
  // the droplet flung off the left lobe
  g.beginPath(); g.arc(17.5, 85.6, 5, 0, Math.PI * 2);
  g.fillStyle = colours.body; g.fill(); g.lineWidth = lw * 0.6; g.stroke();
  // the face, its eyes 14 either side of x 80, y 106
  g.fillStyle = '#F5B4A0'; g.beginPath(); g.ellipse(51.4, 113.2, 7.5, 4.5, 0, 0, Math.PI * 2); g.ellipse(108.6, 113.2, 7.5, 4.5, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(66.2, 106, 7, 0, Math.PI * 2); g.moveTo(100.8, 106); g.arc(93.8, 106, 7, 0, Math.PI * 2);
  g.fillStyle = PAL.white; g.fill(); g.lineWidth = 2 * k; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(67.2, 108, 3.5, 0, Math.PI * 2); g.arc(94.8, 108, 3.5, 0, Math.PI * 2); g.fill();
  g.lineWidth = 3.5 * k; g.stroke(path('M 73.6 114.4 Q 80 121.6 86.4 114.4'));
  plopSprout(g, colours, 89, 43, lw, 0.28, 1.25);
}

// Baked beans (GAME.md section 15), the food and its colours: the beans fat and pale apricot with a lighter shine,
// their sauce orange-red. The game's pickup, the goose's bite and the bean plop all use these.
export const BEANS = {
  bean: '#F2B06A', shine: '#FBD9A6', sauce: '#C8502A', sauceLight: '#E0703F',
  // the can they come in: tin, its shine and its shadowed ribs, and the label's cream oval
  tin: '#C9CED6', tinLight: '#EEF1F4', tinDark: '#9AA1AC', label: '#F6E6CF',
};

// A can of baked beans standing on its end, its bottom's middle at (cx, bottom): tin with a ribbed rim top and
// bottom, a sauce-red label with a lighter stripe and a cream oval showing three beans, a shine down its left, and a
// lid with a ring pull. Open, the lid's peeled back and standing up behind, and its mouth shows the tin inside with a
// smear of sauce (an empty can); full, a couple of beans peep over the rim. w and h are its size, lw its ink.
export function drawBeanCan(g, cx, bottom, { w = 60, h = 88, lw = 5, open = false, full = false } = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2, top = bottom - h, ry = w * 0.16;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  // the lid peeled back, hinged on the far side of the rim
  if (open) {
    g.save(); g.translate(cx + w * 0.06, top - ry - w * 0.2); g.rotate(-0.18);
    g.beginPath(); g.ellipse(0, 0, w * 0.47, w * 0.2, 0, 0, Math.PI * 2);
    g.fillStyle = BEANS.tinLight; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
    g.beginPath(); g.ellipse(0, 0, w * 0.32, w * 0.12, 0, 0, Math.PI * 2);
    g.strokeStyle = BEANS.tinDark; g.lineWidth = lw * 0.6; g.stroke();
    g.restore();
  }
  const body = new Path2D();
  body.moveTo(x0, top); body.lineTo(x0, bottom); body.ellipse(cx, bottom, w / 2, ry, 0, Math.PI, 0, true); body.lineTo(x1, top);
  body.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI, false); body.closePath();
  g.fillStyle = BEANS.tin; g.fill(body);
  g.save(); g.clip(body);
  // the label, its lighter stripe and the cream oval with its beans
  const labelTop = top + h * 0.2, labelBottom = bottom - h * 0.12;
  g.fillStyle = BEANS.sauce; g.fillRect(x0, labelTop, w, labelBottom - labelTop);
  g.fillStyle = BEANS.sauceLight; g.fillRect(x0, labelTop + 3, w, (labelBottom - labelTop) * 0.14);
  const ovalY = (labelTop + labelBottom) / 2 + 3;
  g.beginPath(); g.ellipse(cx, ovalY, w * 0.32, (labelBottom - labelTop) * 0.3, 0, 0, Math.PI * 2);
  g.fillStyle = BEANS.label; g.fill(); g.strokeStyle = INK; g.lineWidth = lw * 0.5; g.stroke();
  drawBean(g, cx - w * 0.1, ovalY + 2, 0.4, w / 110, lw * 0.6);
  drawBean(g, cx + w * 0.1, ovalY + 3, -0.3, w / 110, lw * 0.6);
  drawBean(g, cx, ovalY - 4, 0.1, w / 115, lw * 0.6);
  // ink along the label's edges, the ribs at each rim, and a shine down the left
  g.strokeStyle = INK; g.lineWidth = lw * 0.5;
  for (const y of [labelTop, labelBottom]) { g.beginPath(); g.ellipse(cx, y, w / 2, ry, 0, 0, Math.PI); g.stroke(); }
  g.strokeStyle = BEANS.tinDark; g.lineWidth = lw * 0.6;
  for (const y of [top + h * 0.08, bottom - h * 0.05]) { g.beginPath(); g.ellipse(cx, y, w / 2, ry, 0, 0.15, Math.PI - 0.15); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(x0 + w * 0.14, top, w * 0.1, h);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(body);
  // the top: the lid and its ring pull, or open, the tin inside
  g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI * 2);
  if (open) {
    g.fillStyle = BEANS.tinDark; g.fill(); g.stroke();
    g.save(); g.beginPath(); g.ellipse(cx, top, w / 2 - lw / 2, ry - lw / 2, 0, 0, Math.PI * 2); g.clip();
    g.fillStyle = BEANS.sauce; g.beginPath(); g.ellipse(cx - w * 0.12, top + ry * 0.45, w * 0.24, ry * 0.4, 0, 0, Math.PI * 2); g.fill();
    if (full) { drawBean(g, cx - w * 0.12, top + 1, 0.2, w / 120, lw * 0.5); drawBean(g, cx + w * 0.14, top + 2, -0.4, w / 120, lw * 0.5); }
    g.restore();
  } else {
    g.fillStyle = BEANS.tinLight; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx, top, w * 0.36, ry * 0.66, 0, 0, Math.PI * 2);
    g.strokeStyle = BEANS.tinDark; g.lineWidth = lw * 0.5; g.stroke();
    // the ring pull: a rivet and a loop lying towards the front
    g.strokeStyle = INK; g.lineWidth = lw * 0.6; g.fillStyle = BEANS.tin;
    g.beginPath(); g.ellipse(cx + w * 0.08, top + ry * 0.2, w * 0.14, ry * 0.42, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = BEANS.tinLight; g.beginPath(); g.ellipse(cx + w * 0.08, top + ry * 0.2, w * 0.06, ry * 0.18, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = INK; g.beginPath(); g.arc(cx - w * 0.06, top, lw * 0.45, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// One baked bean at (x, y): a fat oval, a little kidney-shaped, turned by rot, inked, with a shine. size scales it.
export function drawBean(g, x, y, rot = 0, size = 1, lw = 4) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(size, size);
  const p = new Path2D('M -14 -2 C -14 -10 -4 -11 2 -9 C 8 -11 15 -8 15 0 C 15 8 6 10 0 9 C -8 10 -14 6 -14 -2 Z');
  g.fillStyle = BEANS.bean; g.fill(p);
  g.strokeStyle = INK; g.lineWidth = lw / size; g.lineJoin = 'round'; g.stroke(p);
  g.fillStyle = BEANS.shine; g.beginPath(); g.ellipse(-3, -4, 6, 2.4, -0.15, 0, Math.PI * 2); g.fill();
  g.restore();
}

// Jelly (GAME.md section 23), the food and its colours: a raspberry-red jelly turned out of a castle mould, its
// fluted sides lighter, a white shine down its left, on a white paper plate with a crimped rim; the glacé cherry
// on a jelly plop's peak is a deeper crimson. The game's pickup, the goose's bite, the HUD and the plop use these.
export const JELLY = {
  body: '#E0505C', light: '#F28A8E', pale: '#FCE1DD', deep: '#B8303E', shine: '#FFF6F2',
  cherry: '#9A1832', cherryShine: '#F5B9BF', plate: '#FFFDF8', plateWell: '#F1E9DE', plateCrimp: '#D9CCBB',
};

// A white paper plate seen nearly edge on, its bottom's middle at (cx, bottom): a shallow oval with a crimped rim,
// the well inside it a shade darker. w is its width, lw its ink.
export function drawPaperPlate(g, cx, bottom, { w = 110, lw = 5 } = {}) {
  const rx = w / 2, ry = w * 0.11, cy = bottom - ry;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = JELLY.plate; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
  g.beginPath(); g.ellipse(cx, cy - ry * 0.12, rx * 0.68, ry * 0.55, 0, 0, Math.PI * 2);
  g.fillStyle = JELLY.plateWell; g.fill();
  // the crimps round its front edge
  g.strokeStyle = JELLY.plateCrimp; g.lineWidth = lw * 0.45;
  for (let i = 1; i < 12; i++) {
    const a = Math.PI * (i / 12);
    const x = cx - Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    g.beginPath(); g.moveTo(x, y - lw * 0.4); g.lineTo(cx - Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.7); g.stroke();
  }
  g.restore();
}

// A jelly turned out of a castle mould, standing with its bottom's middle at (cx, bottom): two rounded tiers
// stepping in to a domed top, three lighter flutes running up its front, a white shine down its left and a dot
// of shine on top, inked round. w and h are its size; wobble leans its top (a share of its width) as it quivers.
export function drawJelly(g, cx, bottom, { w = 78, h = 64, lw = 5, wobble = 0 } = {}) {
  const x0 = cx - w / 2, top = bottom - h, lean = wobble * w;
  // (u, v) are shares of its box, u across from the left and v down from the top; the top leans with the wobble
  const X = (u, v) => x0 + u * w + lean * (1 - v), Y = v => top + v * h;
  // its outline from the bottom left, up round the two tiers and the top and down the right: curves of (u, v) points
  const p = new Path2D(), pts = [
    [[0.02, 1]],
    [[-0.04, 0.82], [0.02, 0.62], [0.12, 0.6]], [[0.08, 0.5], [0.12, 0.34], [0.22, 0.3]],
    [[0.24, 0.06], [0.4, -0.02], [0.5, -0.02]], [[0.6, -0.02], [0.76, 0.06], [0.78, 0.3]],
    [[0.88, 0.34], [0.92, 0.5], [0.88, 0.6]], [[0.98, 0.62], [1.04, 0.82], [0.98, 1]],
  ];
  p.moveTo(X(...pts[0][0]), Y(pts[0][0][1]));
  for (const seg of pts.slice(1)) p.bezierCurveTo(...seg.flatMap(([u, v]) => [X(u, v), Y(v)]));
  p.closePath();
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = JELLY.body; g.fill(p);
  g.save(); g.clip(p);
  // the deeper red low on each tier, and the lighter flutes running up the front
  g.fillStyle = JELLY.deep;
  g.beginPath(); g.ellipse(X(0.5, 1), Y(1), w * 0.6, h * 0.14, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(X(0.5, 0.6), Y(0.62), w * 0.42, h * 0.08, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = JELLY.light;
  for (const u of [0.32, 0.5, 0.68]) {
    g.beginPath(); g.ellipse(X(u, 0.5), Y(0.52), w * 0.045, h * 0.42, (u - 0.5) * 0.5, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(p);
  // the shine down its left and a dot on its top
  g.fillStyle = JELLY.shine;
  g.beginPath(); g.ellipse(X(0.16, 0.72), Y(0.74), w * 0.04, h * 0.13, 0.15, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(X(0.36, 0.12), Y(0.12), w * 0.07, h * 0.04, -0.4, 0, Math.PI * 2); g.fill();
  g.restore();
}

// A lump of jelly on its own, its middle at (cx, cy), r across (half): a wobbly rounded blob, deeper red
// underneath, a shine on it. What's in the goose's stomach on the HUD.
export function drawJellyLump(g, cx, cy, { r = 34, lw = 5 } = {}) {
  const p = new Path2D(), n = 7;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2, k = 1 + 0.08 * Math.sin(i * 2.7);
    const x = cx + Math.cos(a) * r * k, y = cy + Math.sin(a) * r * 0.8 * k;
    if (i === 0) p.moveTo(x, y);
    else {
      const am = a - Math.PI / n, km = 1.12;
      p.quadraticCurveTo(cx + Math.cos(am) * r * km, cy + Math.sin(am) * r * 0.8 * km, x, y);
    }
  }
  p.closePath();
  g.save(); g.lineJoin = 'round';
  g.fillStyle = JELLY.body; g.fill(p);
  g.save(); g.clip(p);
  g.fillStyle = JELLY.deep; g.beginPath(); g.ellipse(cx + r * 0.1, cy + r * 0.62, r * 0.95, r * 0.36, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = JELLY.light; g.beginPath(); g.ellipse(cx - r * 0.12, cy - r * 0.22, r * 0.5, r * 0.3, -0.3, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(p);
  g.fillStyle = JELLY.shine; g.beginPath(); g.ellipse(cx - r * 0.38, cy - r * 0.28, r * 0.16, r * 0.09, -0.5, 0, Math.PI * 2); g.fill();
  g.restore();
}

// Blueberries (GAME.md section 23), the food and its colours: plump dusky blueberries (the blueberry scone's berry),
// each with a pale bloom shine and a little dark crown, growing on a bush of small leaves. The game's bush, the goose's
// beakful, the HUD's heap in his stomach and Bill's purple plops use these.
export const BLUEBERRIES = {
  berry: '#4E4C86', shine: '#8E8CC4', crown: '#2E2C5A', unripe: '#9FB7A0',
  leaf: '#7FA36E', leafDeep: '#5E8452', stem: '#7A5A44',
};

// One blueberry centred at (cx, cy), radius r: inked, its bloom shine up and to the left, and (crown) its little
// five-pointed crown showing as a dark star where it faces you.
export function drawBlueberry(g, cx, cy, r, { lw = 4, crown = true } = {}) {
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fillStyle = BLUEBERRIES.berry; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
  g.fillStyle = BLUEBERRIES.shine; g.beginPath(); g.ellipse(cx - r * 0.35, cy - r * 0.38, r * 0.34, r * 0.2, -0.5, 0, Math.PI * 2); g.fill();
  if (crown) {
    g.strokeStyle = BLUEBERRIES.crown; g.lineWidth = Math.max(2, r * 0.14);
    const sx = cx + r * 0.3, sy = cy + r * 0.2, k = r * 0.22;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a) * k, sy + Math.sin(a) * k); g.stroke();
    }
  }
  g.restore();
}

// A little heap of blueberries, its bottom's middle at (cx, bottom), about w across: what the HUD shows in his
// stomach after a beakful. Back row first, so the front berries overlap it.
export function drawBlueberryHeap(g, cx, bottom, { w = 80, lw = 4 } = {}) {
  const r = w * 0.19;
  const berries = [
    [-0.42, -2.15, 0.9], [0.05, -2.45, 1], [0.45, -2.1, 0.85],
    [-0.62, -1.05, 1], [-0.1, -1.15, 1.08], [0.4, -1.0, 1], [0.78, -0.95, 0.82],
  ];
  for (const [dx, dy, k] of berries) drawBlueberry(g, cx + dx * w * 0.5, bottom + dy * r, r * k, { lw, crown: k >= 1 });
}

// Porridge (GAME.md section 27), the food and its colours: thick oat porridge, creamy beige with paler swirls and oats
// showing in it, a drizzle of golden syrup on top, in a blue-and-white striped bowl cooling on a windowsill. The game's
// bowl, the goose's beakful, the HUD's dollop in his stomach and the porridge plop use these.
export const PORRIDGE = {
  body: '#D8C08E', light: '#E8D8B0', pale: '#FBF4E2', deep: '#B89A63', oat: '#A8884F',
  syrup: '#E8A73A', syrupLight: '#F6CB72',
  bowl: '#FFFDF8', bowlShade: '#E6E0D4', stripe: '#6F8FB8', spoon: '#C9CED6', spoonLight: '#EEF1F4',
};

// A few oats showing in porridge: little pale-brown flakes over a box, clipped by the caller.
function porridgeOats(g, spots, k = 1) {
  g.fillStyle = PORRIDGE.oat;
  for (const [x, y, rot] of spots) { g.beginPath(); g.ellipse(x, y, 6 * k, 3.4 * k, rot, 0, Math.PI * 2); g.fill(); }
}

// A dollop of porridge on its own, its middle at (cx, cy), r across (half): a lumpy heaped blob, deeper underneath,
// oats in it and a drizzle of syrup over its top. What's in the goose's stomach on the HUD, and on top of the bowl.
export function drawPorridgeDollop(g, cx, cy, { r = 34, lw = 5, syrup = true } = {}) {
  const p = new Path2D(), n = 6;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI, k = 1 + 0.1 * Math.sin(i * 2.3);
    const x = cx + Math.cos(a) * r * k, y = cy + Math.sin(a) * r * 0.75 * k;
    if (i === 0) p.moveTo(x, y);
    else { const am = a - Math.PI / (2 * n); p.quadraticCurveTo(cx + Math.cos(am) * r * 1.16, cy + Math.sin(am) * r * 0.86, x, y); }
  }
  p.quadraticCurveTo(cx + r * 0.9, cy + r * 0.5, cx, cy + r * 0.45);
  p.quadraticCurveTo(cx - r * 0.9, cy + r * 0.5, cx - r, cy);
  p.closePath();
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = PORRIDGE.body; g.fill(p);
  g.save(); g.clip(p);
  g.fillStyle = PORRIDGE.deep; g.beginPath(); g.ellipse(cx, cy + r * 0.5, r * 1.1, r * 0.3, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = PORRIDGE.light; g.beginPath(); g.ellipse(cx - r * 0.15, cy - r * 0.35, r * 0.55, r * 0.25, -0.2, 0, Math.PI * 2); g.fill();
  porridgeOats(g, [[cx - r * 0.5, cy + r * 0.05, 0.4], [cx + r * 0.3, cy + r * 0.15, -0.6], [cx + r * 0.05, cy - r * 0.15, 1.1], [cx - r * 0.1, cy + r * 0.3, -0.2]], r / 34);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(p);
  if (syrup) {
    const s = path(`M ${cx - r * 0.55} ${cy - r * 0.5} C ${cx - r * 0.2} ${cy - r * 0.78} ${cx + r * 0.3} ${cy - r * 0.76} ${cx + r * 0.6} ${cy - r * 0.48} ` +
      `C ${cx + r * 0.66} ${cy - r * 0.3} ${cx + r * 0.5} ${cy - r * 0.12} ${cx + r * 0.44} ${cy - r * 0.3} C ${cx + r * 0.1} ${cy - r * 0.42} ${cx - r * 0.3} ${cy - r * 0.36} ${cx - r * 0.55} ${cy - r * 0.5} Z`);
    g.fillStyle = PORRIDGE.syrup; g.fill(s); g.lineWidth = lw * 0.6; g.stroke(s);
    g.fillStyle = PORRIDGE.syrupLight; g.beginPath(); g.ellipse(cx, cy - r * 0.6, r * 0.22, r * 0.05, -0.05, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// A bowl of porridge standing with its bottom's middle at (cx, bottom), w across: a round white bowl with two blue
// stripes round it on a little foot, heaped with porridge (drawPorridgeDollop) and a spoon standing up in it. Empty,
// it's the bowl scraped clean, a smear left in it and the spoon lying across it.
export function drawPorridgeBowl(g, cx, bottom, { w = 110, lw = 5, empty = false } = {}) {
  const rx = w / 2, h = w * 0.46, top = bottom - h, foot = w * 0.2;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  // the spoon behind the heap
  if (!empty) {
    const handle = path(`M ${cx + rx * 0.2} ${top - w * 0.05} L ${cx + rx * 0.55} ${top - w * 0.62}`);
    g.strokeStyle = INK; g.lineWidth = w * 0.1 + lw; g.stroke(handle);
    g.strokeStyle = PORRIDGE.spoon; g.lineWidth = w * 0.1; g.stroke(handle);
    g.strokeStyle = PORRIDGE.spoonLight; g.lineWidth = w * 0.03; g.stroke(path(`M ${cx + rx * 0.28} ${top - w * 0.12} L ${cx + rx * 0.52} ${top - w * 0.54}`));
    drawPorridgeDollop(g, cx - rx * 0.05, top + w * 0.02, { r: rx * 0.78, lw });
  }
  const bowl = path(`M ${cx - rx} ${top} C ${cx - rx} ${top + h * 0.8} ${cx - rx * 0.45} ${bottom - foot * 0.4} ${cx - foot} ${bottom - foot * 0.35} ` +
    `L ${cx - foot * 1.1} ${bottom} L ${cx + foot * 1.1} ${bottom} L ${cx + foot} ${bottom - foot * 0.35} ` +
    `C ${cx + rx * 0.45} ${bottom - foot * 0.4} ${cx + rx} ${top + h * 0.8} ${cx + rx} ${top} Z`);
  g.fillStyle = PORRIDGE.bowl; g.fill(bowl);
  g.save(); g.clip(bowl);
  g.fillStyle = PORRIDGE.bowlShade; g.beginPath(); g.ellipse(cx + rx * 0.3, bottom, rx * 0.9, h * 0.45, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = PORRIDGE.stripe; g.lineWidth = w * 0.05;
  for (const v of [0.22, 0.4]) { g.beginPath(); g.moveTo(cx - rx, top + h * v); g.quadraticCurveTo(cx, top + h * (v + 0.14), cx + rx, top + h * v); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(bowl);
  // its rim, seen a little from above
  g.beginPath(); g.ellipse(cx, top, rx, w * 0.06, 0, 0, Math.PI * 2);
  g.fillStyle = empty ? PORRIDGE.bowlShade : PORRIDGE.body; g.fill(); g.stroke();
  if (empty) {
    g.fillStyle = PORRIDGE.light; g.beginPath(); g.ellipse(cx - rx * 0.2, top, rx * 0.4, w * 0.025, 0, 0, Math.PI * 2); g.fill();
    const spoon = path(`M ${cx - rx * 1.05} ${top - w * 0.06} L ${cx + rx * 0.9} ${top - w * 0.02}`);
    g.strokeStyle = INK; g.lineWidth = w * 0.08 + lw; g.stroke(spoon);
    g.strokeStyle = PORRIDGE.spoon; g.lineWidth = w * 0.08; g.stroke(spoon);
  }
  g.restore();
}

// The colours of each food's plops (GAME.md section 15): a new food is a new row here, and every frame below
// draws in it. Gold for the golden loaf, purple for blueberries. Their order is the game's PlopFood order.
export const PLOP_FOODS = {
  plain: PLOP,
  golden: { body: '#F0A43A', halo: '#FFC56B', cap: '#FFF3D6' },
  // Blueberries (GAME.md section 23): purple, and round as a blueberry, a ball with a blueberry's five-pointed crown on
  // top: it's the one that rolls, and it's shaped like it (drawPlopBall).
  blueberry: { body: '#7E5A9B', halo: '#B9A5BE', cap: '#F4F1E2', round: true, crown: true },
  // Seeds: a fresher, yellower olive than the plain plop, the sunflower seeds he ate showing in it, and a seedling
  // sprouting from its peak: told apart by its shape, not only its colour (DESIGN.md: every kind of plop has its own
  // shape), and it reads as "this one grows" at a glance.
  seed: { body: '#A6AB4F', halo: '#D0D2A0', cap: '#F4F1E2', seeds: '#4A3B2E', sprout: true },
  // Beans: a rusty orange-brown, the baked beans he ate showing in it (fat and pale), and a curly green tendril
  // springing from its peak, a bean plant's: it grows a beanstalk.
  bean: { body: '#B5552F', halo: '#D98B5F', cap: '#F6E6CF', beans: BEANS.bean, tendril: true },
  // Jelly (GAME.md section 23): a glossy raspberry red, a white shine on its shoulder, and a glacé cherry sitting on
  // its peak like a pudding's: it's the bouncy one (a trampoline), and the cherry says "pudding" at a glance.
  jelly: { body: JELLY.body, halo: JELLY.light, cap: JELLY.pale, gloss: true, cherry: true },
  // Porridge (GAME.md section 27): oat beige, oats showing in it and a drizzle of golden syrup over its peak; it's the
  // thick one, so its wall frame is its own: clinging to the side of a wall as a little shelf (drawPlopCling).
  porridge: { body: PORRIDGE.body, halo: PORRIDGE.light, cap: PORRIDGE.pale, oats: true, syrup: true, clings: true },
};

// Sunflower seeds showing in a plop whose colours have them (colours.seeds): little dark teardrops with a pale
// stripe, scattered over the plop's box (160 x 130) and clipped to its body by the caller. scale, dx and dy move
// the scatter onto something drawn elsewhere (goo is drawn about its middle).
const PLOP_SEED_SPOTS = [[46, 112, 0.4], [70, 98, -0.6], [100, 108, 0.9], [122, 114, -0.2], [86, 72, 0.3], [60, 82, 1.2],
  [112, 88, -1], [32, 104, -0.9], [138, 102, 0.6], [78, 120, 1.6], [96, 52, -0.3], [52, 64, 0.8]];
function plopSeeds(g, colours, scale = 1, dx = 0, dy = 0) {
  if (colours.beans) return plopBeans(g, colours, scale, dx, dy);
  if (colours.gloss) return plopGloss(g, scale, dx, dy);
  if (colours.oats) return plopOats(g, scale, dx, dy);
  if (!colours.seeds) return;
  g.save(); g.scale(scale, scale); g.translate(dx, dy);
  for (const [x, y, rot] of PLOP_SEED_SPOTS) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = colours.seeds; g.beginPath(); g.ellipse(0, 0, 6, 3.6, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = PAL.cream; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.stroke();
    g.restore();
  }
  g.restore();
}

// A seedling sprouting from a plop whose colours have one (colours.sprout): a short sage-deep stem from (x, y),
// curving up, and two sage leaves opening at its top, the right one a touch bigger, each inked. tilt leans it (rad),
// size scales it; drawn on top, after the plop's outline, so it reads by its shape at any size.
function plopSprout(g, colours, x, y, lw, tilt = 0, size = 1) {
  if (colours.tendril) return plopTendril(g, x, y, lw, tilt, size);
  if (colours.cherry) return plopCherry(g, x, y, lw, tilt, size);
  if (colours.syrup) return plopSyrup(g, x, y, lw, tilt, size);
  if (colours.crown) return plopCrown(g, x, y, lw, tilt, size);
  if (!colours.sprout) return;
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const stem = path('M 0 6 C -3 -4 3 -11 0 -21');
  g.strokeStyle = INK; g.lineWidth = 9; g.stroke(stem);
  g.strokeStyle = PAL.sageDeep; g.lineWidth = 4.5; g.stroke(stem);
  for (const leaf of ['M 0 -21 C -5 -33 -21 -36 -27 -28 C -19 -21 -9 -19 0 -21 Z', 'M 0 -21 C 6 -36 25 -40 30 -29 C 21 -21 10 -18 0 -21 Z']) {
    const p = path(leaf);
    g.fillStyle = PAL.sage; g.fill(p);
    g.lineWidth = Math.max(3, lw * 0.6); g.strokeStyle = INK; g.stroke(p);
  }
  g.restore();
}

// Beans showing in a bean plop (colours.beans): a few fat pale beans scattered over it, as the seeds are.
const PLOP_BEAN_SPOTS = [[50, 110, 0.3], [94, 104, -0.5], [124, 114, 0.8], [76, 80, -0.2], [104, 74, 0.6], [36, 100, -0.9], [64, 118, 1.3]];
function plopBeans(g, colours, scale = 1, dx = 0, dy = 0) {
  g.save(); g.scale(scale, scale); g.translate(dx, dy);
  for (const [x, y, rot] of PLOP_BEAN_SPOTS) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = colours.beans; g.beginPath(); g.ellipse(0, 0, 7.5, 4.6, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = BEANS.shine; g.beginPath(); g.ellipse(-2, -1.6, 3.2, 1.3, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  g.restore();
}

// A bean plant's curly tendril springing from a bean plop's peak (colours.tendril): a sage-deep stem curling round
// into a spiral, one little leaf off it, inked. Like the seedling, drawn on top, so it reads by its shape.
function plopTendril(g, x, y, lw, tilt = 0, size = 1) {
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const curl = path('M 0 6 C -2 -6 4 -16 2 -24 C 0 -34 -12 -38 -16 -30 C -19 -24 -12 -18 -7 -23');
  g.strokeStyle = INK; g.lineWidth = 9; g.stroke(curl);
  g.strokeStyle = PAL.sageDeep; g.lineWidth = 4.5; g.stroke(curl);
  const leaf = path('M 2 -12 C 8 -20 22 -22 26 -14 C 28 -8 22 -2 14 -4 C 10 -2 4 -6 2 -12 Z');
  g.fillStyle = PAL.sage; g.fill(leaf);
  g.lineWidth = Math.max(3, lw * 0.6); g.strokeStyle = INK; g.stroke(leaf);
  g.restore();
}

// Oats showing in a porridge plop (colours.oats), scattered as the seeds are, clipped to its body by the caller.
const PLOP_OAT_SPOTS = [[48, 112, 0.5], [96, 106, -0.6], [122, 116, 0.9], [74, 84, -0.2], [104, 80, 0.7], [36, 102, -1], [64, 120, 1.2], [88, 60, 0.2]];
function plopOats(g, scale = 1, dx = 0, dy = 0) {
  g.save(); g.scale(scale, scale); g.translate(dx, dy);
  porridgeOats(g, PLOP_OAT_SPOTS, 1.1);
  g.restore();
}

// Golden syrup drizzled over a porridge plop's peak (colours.syrup): a glossy amber pour over the tip and down one
// side in a drip, a shine on it, inked thinly. Like the seedling, drawn on top, so it reads by its shape.
function plopSyrup(g, x, y, lw, tilt = 0, size = 1) {
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const pour = path('M -16 8 C -14 -4 -4 -10 4 -10 C 14 -10 20 -2 18 8 C 17 16 19 26 14 30 C 9 33 7 26 8 18 C 2 16 -6 16 -12 14 C -16 13 -17 11 -16 8 Z');
  g.fillStyle = PORRIDGE.syrup; g.fill(pour);
  g.lineWidth = Math.max(2.5, lw * 0.45); g.strokeStyle = INK; g.stroke(pour);
  g.fillStyle = PORRIDGE.syrupLight; g.beginPath(); g.ellipse(-2, -4, 7, 2.4, -0.3, 0, Math.PI * 2); g.fill();
  g.restore();
}

// A porridge plop stuck to the side of a wall (its wall frame, colours.clings: GAME.md section 27), seen side on: the
// wall is on its left at x 80, and it sticks out to the right as a lumpy little shelf, its flat top at y 60 (a bird
// stands on it), sagging underneath in lobes with two drips hanging, oats in it, syrup on its top and its face looking
// out, a bit surprised to be there. Inked all round, its wall side too (the wall's its own cut-out).
function drawPlopCling(g, lw, colours) {
  const k = lw / 9;
  const body = path('M 80 56 L 80 108 C 88 112 96 106 100 100 C 108 108 120 106 124 96 C 136 96 146 86 144 74 C 150 66 146 56 136 56 Z');
  const drips = [path('M 92 104 L 92 118 C 92 126 102 126 102 118 L 102 102 Z'), path('M 128 92 L 128 100 C 128 106 135 106 135 100 L 135 90 Z')];
  g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = lw * 1.5;
  for (const p of [body, ...drips]) g.stroke(p);
  g.fillStyle = colours.body;
  for (const p of [body, ...drips]) g.fill(p);
  g.save(); g.clip(body);
  g.fillStyle = colours.halo; g.fill(path('M 80 56 L 140 56 C 144 66 138 76 124 78 C 110 80 94 76 80 80 Z'));
  g.fillStyle = colours.cap; g.fill(path('M 80 56 L 130 56 C 132 62 124 66 112 66 C 100 66 90 64 80 66 Z'));
  if (colours.oats) porridgeOats(g, [[96, 90, 0.4], [118, 84, -0.6], [132, 70, 1], [106, 98, -0.2]], 1.1);
  g.restore();
  // its top edge, flat where a bird stands, and the syrup run along it and over the end
  if (colours.syrup) {
    const s = path('M 84 56 C 100 52 122 52 138 56 C 146 60 146 70 140 74 C 136 78 134 70 134 64 C 118 62 100 62 86 62 C 80 62 80 58 84 56 Z');
    g.fillStyle = PORRIDGE.syrup; g.fill(s); g.lineWidth = Math.max(2.5, lw * 0.45); g.strokeStyle = INK; g.stroke(s);
    g.fillStyle = PORRIDGE.syrupLight; g.beginPath(); g.ellipse(108, 56, 12, 2, 0, 0, Math.PI * 2); g.fill();
  }
  plopFace(g, 114, 82, k, { spread: 10, eye: 6, look: [2, 0], mouth: 'o' });
}

// A jelly plop's gloss (colours.gloss): a white shine streaked down its left shoulder and a dot beside it, as on
// the jelly he ate, clipped to its body by the caller. Over the plop's box (160 x 130), moved as the seeds are.
function plopGloss(g, scale = 1, dx = 0, dy = 0) {
  g.save(); g.scale(scale, scale); g.translate(dx, dy);
  g.fillStyle = JELLY.shine;
  g.beginPath(); g.ellipse(48, 100, 12, 4.5, -0.75, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(38, 112, 3.2, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(72, 66, 7, 3, -1.1, 0, Math.PI * 2); g.fill();
  g.restore();
}

// A glacé cherry sitting on a jelly plop's peak (colours.cherry): a round deep-crimson cherry just above (x, y)
// with a shine, its short stem curving up off it, inked. Like the seedling, drawn on top, so it reads by its shape.
function plopCherry(g, x, y, lw, tilt = 0, size = 1) {
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const stem = path('M 1 -18 C 3 -28 9 -34 16 -36');
  g.strokeStyle = INK; g.lineWidth = 8; g.stroke(stem);
  g.strokeStyle = PAL.sageDeep; g.lineWidth = 3.5; g.stroke(stem);
  g.beginPath(); g.arc(0, -8, 12, 0, Math.PI * 2);
  g.fillStyle = JELLY.cherry; g.fill();
  g.lineWidth = Math.max(3, lw * 0.6); g.strokeStyle = INK; g.stroke();
  g.fillStyle = JELLY.cherryShine; g.beginPath(); g.ellipse(-4, -12, 3.6, 2.2, -0.6, 0, Math.PI * 2); g.fill();
  g.restore();
}


// A blueberry's crown on a round plop's top (colours.crown): five little pointed sepals round a dark hollow, like the
// top of a real blueberry, inked, in the plop's own purple a shade darker. Drawn on top, so it reads by its shape.
function plopCrown(g, x, y, lw, tilt = 0, size = 1) {
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const crown = new Path2D();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2, b = a + Math.PI / 5;
    const tip = [Math.cos(a) * 12, Math.sin(a) * 7 - 6], dip = [Math.cos(b) * 5, Math.sin(b) * 3 - 6];
    if (i === 0) crown.moveTo(...tip); else crown.lineTo(...tip);
    crown.lineTo(...dip);
  }
  crown.closePath();
  g.fillStyle = BLUEBERRIES.crown; g.fill(crown);
  g.lineWidth = Math.max(3, lw * 0.5); g.strokeStyle = INK; g.stroke(crown);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -6, 3, 2, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

// A round plop (colours.round: blueberry, GAME.md section 23), a ball 0.19 m round sitting on its bottom (y 124) in the
// plop's box, its middle 45.6 up (the game tumbles it round that point as it rolls). sx and sy squash or stretch it
// about its bottom. The pale cap is a shine on its upper left, blending in through the halo; the face on its middle;
// its crown on top. Its frames: sitting, falling (stretched tall), squashed landing and splashed flat, with drops.
const PLOP_BALL_R = 45.6;
function drawPlopBall(g, frame, lw, colours) {
  const k = lw / 9, r = PLOP_BALL_R;
  const shape = { rest: [1, 1], fall: [0.88, 1.14], squash: [1.3, 0.72], splash: [1.55, 0.5] }[frame];
  const [sx, sy] = shape, cx = 80, cy = 124 - r * sy;
  const body = new Path2D(); body.ellipse(cx, cy, r * sx, r * sy, 0, 0, Math.PI * 2);
  const halo = new Path2D(); halo.ellipse(cx - r * 0.28 * sx, cy - r * 0.32 * sy, r * 0.62 * sx, r * 0.5 * sy, -0.4, 0, Math.PI * 2);
  const cap = new Path2D(); cap.ellipse(cx - r * 0.36 * sx, cy - r * 0.42 * sy, r * 0.32 * sx, r * 0.22 * sy, -0.5, 0, Math.PI * 2);
  plopBody(g, lw, colours, body, halo, cap);
  if (frame === 'fall') plopDrops(g, lw, colours, [[64, 20, 5], [100, 28, 3.5]]);
  if (frame === 'splash') plopDrops(g, lw, colours, [[2, 92, 5], [36, 72, 4], [124, 70, 4.5], [158, 90, 4]]);
  const face = {
    rest: { look: [1, 2], mouth: 'smile' }, fall: { spread: 12, eye: 7.5, look: [0, 3], mouth: 'o' },
    squash: { spread: 15, mouth: 'squeeze' }, splash: { spread: 14, eye: 6.5, mouth: 'dazed' },
  }[frame];
  plopFace(g, cx, cy + r * 0.12 * sy, k, face);
  plopSprout(g, colours, cx, 124 - 2 * r * sy + 4, lw, 0, frame === 'splash' ? 0.8 : 1);
}

// A plop's frames, in the order the game's sheets hold them: sitting (drawPlop), falling, squashed as it
// lands, splashed out flat the instant after, splatted face on against a wall, and trodden flat by Bill (in front
// of his feet, so they look sunk in it). All share the sitting
// plop's box and ground (y 124, middle x 80) but spill out of it: the splash is wider and the fall taller.
// The wall splat is centred on PLOP_WALL_CENTRE, where it hit. Same rules as the sitting one: rounded lobes,
// the pale cap blending in through the halo where the plop is thickest, ink only round the outside.
// Then peeling up off the ground like a sticker as it goes (GAME.md section 15), a corner first (peel), then mostly
// over (peeled). Getting back up from the splash is a squash and stretch in the game's code, not a frame.
export const PLOP_FRAMES = ['rest', 'fall', 'squash', 'splash', 'wall', 'stepped', 'peel', 'peeled'];
export const PLOP_WALL_CENTRE = { x: 80, y: 64 };

// The back of a plop peeling up: plain paper, a shade darker where it bends over.
const PLOP_BACK = '#EFE8D4';

// A plop peeling up off the ground like a sticker: the sitting plop (the ball, for a round one), cut along the fold from a to b, the part on
// the far side of it (the side holding `from`) turned over onto the rest, showing its plain paper back, inked round,
// shaded where it bends and casting a soft shadow on the front.
function plopPeel(g, lw, colours, a, b, from) {
  const W = 240, H = 180, ox = 40, oy = 20;
  const canvas = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const front = canvas(), fg = front.getContext('2d');
  // a round plop (a blueberry's) peels as the ball it is, not the splat
  fg.translate(ox, oy);
  if (colours.round) drawPlopBall(fg, 'rest', lw, colours); else drawPlop(fg, lw, colours);
  const silhouette = colour => {
    const c = canvas(), x = c.getContext('2d');
    x.drawImage(front, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = colour; x.fillRect(0, 0, W, H);
    return c;
  };
  // the fold: its direction, and the normal pointing to the side that turns over
  let dx = b.x - a.x, dy = b.y - a.y; const len = Math.hypot(dx, dy); dx /= len; dy /= len;
  let nx = -dy, ny = dx;
  if ((from.x - a.x) * nx + (from.y - a.y) * ny < 0) { nx = -nx; ny = -ny; }
  const side = sign => {
    const p = new Path2D(), far = 2000;
    p.moveTo(a.x - dx * far, a.y - dy * far); p.lineTo(a.x + dx * far, a.y + dy * far);
    p.lineTo(a.x + dx * far + sign * nx * far, a.y + dy * far + sign * ny * far);
    p.lineTo(a.x - dx * far + sign * nx * far, a.y - dy * far + sign * ny * far); p.closePath();
    return p;
  };
  // the back: the plop's silhouette in plain paper, inked round, darker towards the fold
  const back = canvas(), bg = back.getContext('2d'), ink = silhouette(INK), r = lw * 0.45;
  for (let i = 0; i < 16; i++) { const t = (i / 16) * Math.PI * 2; bg.drawImage(ink, Math.cos(t) * r, Math.sin(t) * r); }
  bg.drawImage(silhouette(PLOP_BACK), 0, 0);
  bg.globalCompositeOperation = 'source-atop';
  const shade = bg.createLinearGradient(a.x + ox, a.y + oy, a.x + ox + nx * 45, a.y + oy + ny * 45);
  shade.addColorStop(0, 'rgba(120, 96, 60, 0.35)'); shade.addColorStop(1, 'rgba(120, 96, 60, 0)');
  bg.fillStyle = shade; bg.fillRect(0, 0, W, H);
  // the front, all but what's turned over
  g.save(); g.clip(side(-1)); g.drawImage(front, -ox, -oy); g.restore();
  // turned over across the fold: a reflection in it
  const angle = Math.atan2(dy, dx);
  const over = () => { g.translate(a.x, a.y); g.rotate(angle); g.scale(1, -1); g.rotate(-angle); g.translate(-a.x, -a.y); g.clip(side(1)); };
  g.save(); g.translate(3, 5); over(); g.globalAlpha = 0.18; g.drawImage(silhouette(INK), -ox, -oy); g.restore();
  g.save(); over(); g.drawImage(back, -ox, -oy); g.restore();
}

// The plop's face at (x, y): googly eyes `spread` either side, pupils pushed by `look`, cheeks, and a mouth:
// 'smile', 'o' (falling, delighted), 'squeeze' (eyes screwed shut as it lands), 'dazed' (crossed eyes, wobbly
// mouth) or 'oops' (a flat little line, looking down at its drips).
function plopFace(g, x, y, k, { spread = 13.8, eye = 7, look = [1, 2], mouth = 'smile' } = {}) {
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = '#F5B4A0'; g.beginPath();
  g.ellipse(x - spread * 2.07, y + 7.2, 7.5, 4.5, 0, 0, Math.PI * 2); g.ellipse(x + spread * 2.07, y + 7.2, 7.5, 4.5, 0, 0, Math.PI * 2);
  g.fill();
  if (mouth === 'squeeze') {
    g.lineWidth = 3 * k;
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(x + s * spread + s * 4, y - 4); g.lineTo(x + s * spread - s * 4, y); g.lineTo(x + s * spread + s * 4, y + 4); g.stroke();
    }
  } else {
    g.beginPath(); g.arc(x - spread, y, eye, 0, Math.PI * 2); g.moveTo(x + spread + eye, y); g.arc(x + spread, y, eye, 0, Math.PI * 2);
    g.fillStyle = PAL.white; g.fill(); g.lineWidth = 2 * k; g.stroke();
    const crossed = mouth === 'dazed', [lx, ly] = crossed ? [3, 0] : look;
    g.fillStyle = INK; g.beginPath();
    g.arc(x - spread + lx, y + ly, eye / 2, 0, Math.PI * 2); g.arc(x + spread + (crossed ? -lx : lx), y + ly, eye / 2, 0, Math.PI * 2);
    g.fill();
  }
  g.lineWidth = 3.5 * k; g.beginPath();
  if (mouth === 'smile') { g.moveTo(x - 6.4, y + 8.4); g.quadraticCurveTo(x, y + 15.6, x + 6.4, y + 8.4); g.stroke(); }
  else if (mouth === 'o') { g.ellipse(x, y + 12, 3.5, 4.5, 0, 0, Math.PI * 2); g.fillStyle = PAL.mouth; g.fill(); g.lineWidth = 2.5 * k; g.stroke(); }
  else if (mouth === 'squeeze') { g.moveTo(x - 7, y + 10); g.quadraticCurveTo(x, y + 17, x + 7, y + 10); g.stroke(); }
  else if (mouth === 'dazed') { g.moveTo(x - 8, y + 11); g.quadraticCurveTo(x - 4, y + 7, x, y + 11); g.quadraticCurveTo(x + 4, y + 15, x + 8, y + 11); g.stroke(); }
  else if (mouth === 'oops') { g.moveTo(x - 4.5, y + 11); g.lineTo(x + 4.5, y + 11); g.stroke(); }
}

// Fills a plop's body, with its halo and cap clipped inside it, and inks round the outside.
function plopBody(g, lw, colours, body, halo, cap) {
  g.fillStyle = colours.body; g.fill(body);
  g.save(); g.clip(body);
  g.fillStyle = colours.halo; g.fill(halo);
  g.fillStyle = colours.cap; g.fill(cap);
  plopSeeds(g, colours);
  g.restore();
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(body);
}
// Little flung droplets: [x, y, r] each.
function plopDrops(g, lw, colours, drops) {
  g.fillStyle = colours.body; g.strokeStyle = INK; g.lineWidth = lw * 0.6;
  for (const [x, y, r] of drops) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke(); }
}

// Draws one of PLOP_FRAMES.
export function drawPlopFrame(g, frame, lw = 9, colours = PLOP) {
  const k = lw / 9;
  if (colours.round && ['rest', 'fall', 'squash', 'splash'].includes(frame)) return drawPlopBall(g, frame, lw, colours);
  if (frame === 'rest') return drawPlop(g, lw, colours);
  if (frame === 'fall') {
    // a fat drop, round at the bottom, its peak streaming up behind it and flicked over, two drops trailing
    plopBody(g, lw, colours,
      path('M 80 124 C 58 124 47 111 48 94 C 49 78 62 66 71 52 C 77 43 80 33 88 20 C 87 31 89 42 94 52 C 102 66 113 78 112 94 C 111 111 102 124 80 124 Z'),
      path('M 58 90 C 62 72 76 56 82 30 C 88 52 102 70 103 90 C 94 86 88 94 80 90 C 72 86 66 94 58 90 Z'),
      path('M 66 80 C 70 66 80 54 84 38 C 88 54 96 68 96 80 C 90 78 86 84 80 81 C 74 78 70 84 66 80 Z'));
    plopDrops(g, lw, colours, [[70, 24, 5], [102, 30, 3.5]]);
    plopFace(g, 80, 100, k, { spread: 12, eye: 7.5, look: [0, 3], mouth: 'o' });
    plopSprout(g, colours, 88, 24, lw, 0.3, 1.2);
    return;
  }
  if (frame === 'squash') {
    // landed: squashed into a wide pancake of lobes, the peak pushed down to a nub
    plopBody(g, lw, colours,
      path('M 14 124 C 2 124 2 108 14 107 C 18 99 28 96 38 99 C 44 92 56 89 66 91 C 72 85 80 82 88 83 C 86 86 86 89 88 92 C 100 90 112 93 118 99 C 128 95 140 100 140 108 C 152 108 156 124 144 124 Z'),
      path('M 30 110 C 40 96 64 88 84 87 C 104 88 120 98 128 110 C 110 108 104 114 92 111 C 80 108 72 114 60 111 C 48 108 40 114 30 110 Z'),
      path('M 46 104 C 56 95 72 90 84 90 C 98 92 108 98 112 104 C 104 102 98 107 90 105 C 82 103 74 107 66 105 C 58 103 52 107 46 104 Z'));
    plopFace(g, 80, 108, k, { spread: 15, mouth: 'squeeze' });
    plopSprout(g, colours, 87, 86, lw, 0.15, 0.75);
    return;
  }
  if (frame === 'splash') {
    // the instant after: spread flat in a puddle, round-headed splashes thrown up out of it and drops flying off
    plopBody(g, lw, colours,
      path('M -4 124 C -15 124 -14 110 -2 111 C 4 105 12 104 18 107 C 16 98 18 88 26 88 C 34 88 34 98 34 106 C 42 101 50 100 56 101 C 54 90 58 76 68 76 C 78 76 78 90 76 100 C 84 98 90 98 96 100 C 94 90 98 82 106 82 C 114 82 116 92 112 102 C 120 102 128 104 132 108 C 132 100 136 94 142 94 C 148 94 150 102 146 111 C 156 109 168 113 164 124 Z'),
      path('M 22 116 C 40 104 66 99 82 100 C 100 100 122 105 140 116 C 120 120 44 120 22 116 Z'),
      path('M 44 112 C 56 105 70 103 82 103 C 96 103 110 106 120 112 C 102 115 62 115 44 112 Z'));
    plopDrops(g, lw, colours, [[8, 78, 5], [46, 64, 4], [90, 56, 3.5], [124, 58, 5], [160, 82, 4]]);
    plopFace(g, 80, 110, k, { spread: 14, eye: 6.5, mouth: 'dazed' });
    plopSprout(g, colours, 82, 103, lw, -0.2, 0.85);
    return;
  }
  if (frame === 'wall' && colours.clings) return drawPlopCling(g, lw, colours);
  if (frame === 'wall') {
    // face on, stuck where it hit: a ring of rounded lobes about its middle, two drips running down, the pale
    // cap where it hit hardest. The drips are joined to it (inked behind, filled over), so it's all one shape.
    const { x: cx, y: cy } = PLOP_WALL_CENTRE, valley = 33;
    const lobes = [[0, 44], [0.7, 50], [1.35, 40], [2.0, 48], [2.65, 42], [3.3, 50], [3.95, 44], [4.6, 40], [5.3, 49]];
    const at = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    const outline = new Path2D();
    lobes.forEach(([a0, reach], i) => {
      const a1 = i + 1 < lobes.length ? lobes[i + 1][0] : lobes[0][0] + Math.PI * 2;
      if (i === 0) outline.moveTo(...at(a0, valley));
      outline.bezierCurveTo(...at(a0 + (a1 - a0) * 0.1, reach * 1.18), ...at(a1 - (a1 - a0) * 0.1, reach * 1.18), ...at(a1, valley));
    });
    outline.closePath();
    const parts = [outline, path('M 61 96 L 61 112 C 61 122 73 122 73 112 L 73 96 Z'), path('M 94 94 L 94 104 C 94 111 102 111 102 104 L 102 94 Z')];
    g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = lw * 1.5;
    for (const p of parts) g.stroke(p);
    g.fillStyle = colours.body;
    for (const p of parts) g.fill(p);
    g.save(); g.clip(outline);
    g.fillStyle = colours.halo; g.beginPath(); g.ellipse(cx + 4, cy - 8, 30, 24, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = colours.cap; g.beginPath(); g.ellipse(cx + 6, cy - 11, 19, 14, -0.3, 0, Math.PI * 2); g.fill();
    plopSeeds(g, colours);
    g.restore();
    plopDrops(g, lw, colours, [[18, 40, 5], [146, 82, 4], [138, 22, 3.5]]);
    plopFace(g, cx, cy + 8, k, { spread: 13, look: [0, 3], mouth: 'oops' });
    plopSprout(g, colours, 86, 30, lw, 0.2, 1.2);
    return;
  }
  if (frame === 'stepped') {
    // stepped in (Bill): trodden out flat into a low puddle that rises round his feet, two lumps pushed up either
    // side of them, its face screwed shut
    plopBody(g, lw, colours,
      path('M -6 124 C -16 124 -15 109 -3 109 C 2 100 12 97 22 100 C 26 90 36 86 44 92 C 52 88 64 90 70 94 C 78 92 86 92 92 94 C 98 88 110 88 116 93 C 124 87 136 90 138 99 C 148 98 158 104 156 112 C 166 113 168 124 158 124 Z'),
      path('M 20 114 C 40 102 64 98 82 98 C 102 98 124 104 140 114 C 120 118 40 118 20 114 Z'),
      path('M 44 108 C 58 102 70 101 82 101 C 96 101 108 103 118 108 C 100 111 62 111 44 108 Z'));
    plopDrops(g, lw, colours, [[2, 88, 4.5], [156, 86, 4]]);
    plopFace(g, 80, 110, k, { spread: 15, mouth: 'squeeze' });
    plopSprout(g, colours, 82, 97, lw, -0.3, 0.75);
    return;
  }
  // a corner lifting first, from the left with its droplet, then the fold run right across and most of it over
  if (frame === 'peel') return plopPeel(g, lw, colours, { x: 8, y: 56 }, { x: 78, y: 134 }, { x: 0, y: 124 });
  if (frame === 'peeled') return plopPeel(g, lw, colours, { x: 62, y: 0 }, { x: 80, y: 140 }, { x: 0, y: 124 });
  throw new Error(`no plop frame '${frame}'`);
}

/**
 * Goo off a plop, stuck on something (Bill, splatted or stepped in one), in the plop's colours: blobs, each
 * { x, y, r, squash, rot, drips: [[dx, length], ...], face } (a ring of rounded lobes, as the wall splat, squashed
 * to squash of its height and turned by rot, drips running down from it, and the plop's face on it if face gives
 * plopFace's options), and drops flung off, [x, y, r] each. Ink only round the outside, as the plop.
 */
export function drawGoo(g, { blobs = [], drops = [] }, lw = 9, colours = PLOP) {
  const k = lw / 9;
  for (const { x, y, r, squash = 1, rot = 0, drips = [], face } of blobs) {
    g.save(); g.translate(x, y); g.rotate(rot);
    const lobes = 9, valley = r * 0.78, outline = new Path2D();
    const at = (a, d) => [Math.cos(a) * d, Math.sin(a) * d * squash];
    for (let i = 0; i < lobes; i++) {
      const a0 = (i / lobes) * Math.PI * 2 + 0.2, a1 = ((i + 1) / lobes) * Math.PI * 2 + 0.2, reach = r * (1.12 + 0.12 * Math.sin(i * 2.3));
      if (i === 0) outline.moveTo(...at(a0, valley));
      outline.bezierCurveTo(...at(a0 + (a1 - a0) * 0.1, reach), ...at(a1 - (a1 - a0) * 0.1, reach), ...at(a1, valley));
    }
    outline.closePath();
    const w = r * 0.13;
    const parts = [outline, ...drips.map(([dx, len]) =>
      path(`M ${dx - w} 0 L ${dx - w} ${len} C ${dx - w} ${len + w * 1.6} ${dx + w} ${len + w * 1.6} ${dx + w} ${len} L ${dx + w} 0 Z`))];
    g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = lw * 1.5;
    for (const p of parts) g.stroke(p);
    g.fillStyle = colours.body;
    for (const p of parts) g.fill(p);
    g.save(); g.clip(outline);
    g.fillStyle = colours.halo; g.beginPath(); g.ellipse(-r * 0.15, -r * 0.3 * squash, r * 0.6, r * 0.45 * squash, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = colours.cap; g.beginPath(); g.ellipse(-r * 0.12, -r * 0.36 * squash, r * 0.36, r * 0.26 * squash, -0.3, 0, Math.PI * 2); g.fill();
    plopSeeds(g, colours, r / 40, -80, -64);
    g.restore();
    if (face) plopFace(g, 0, r * squash * 0.05, k, face);
    plopSprout(g, colours, r * 0.1, -r * squash * 0.95, lw, 0.2, r / 34);
    g.restore();
  }
  plopDrops(g, lw, colours, drops);
}

// Bread's colours, shared with the chunk in the goose's bill (source/goose/goose-head-34.svg).
export const BREAD = { crust: '#D9964F', crumb: '#FBEBC8', pore: '#EDD3A2' };

// Breadcrumbs: torn chunks with crust on an edge or two, like the chunk in his bill when he bites. Several
// shapes, so a row of them never looks stamped out: a corner, a strip of the crust's edge, a round nugget and
// a wedge torn across. Each sits on y 104, its middle at x 64, in a 128 x 124 box.
export const BREADCRUMB_SHAPES = [
  { // a corner, crust along the top and right
    outline: 'M 24 40 L 86 28 C 102 26 110 36 108 52 L 102 100 L 90 94 L 80 102 L 66 95 L 54 103 L 42 96 L 28 100 L 31 86 L 21 76 L 29 64 L 19 52 Z',
    crust: 'M 24 40 L 86 28 C 102 26 110 36 108 52 L 102 100 L 90 94 L 95 54 C 96 45 92 41 84 42 L 26 54 Z',
    pores: [[50, 66, 5, 3], [72, 60, 4, 3], [62, 82, 6, 4], [40, 84, 4, 3]], shine: [44, 36, 64, 30, 82, 30],
  },
  { // a long strip off the crust's edge
    outline: 'M 12 60 L 102 50 C 114 49 120 58 116 68 L 112 98 L 100 91 L 88 100 L 74 93 L 60 101 L 46 94 L 32 101 L 20 93 L 10 99 L 14 84 L 8 72 Z',
    crust: 'M 12 60 L 102 50 C 114 49 120 58 116 68 L 113 80 L 104 74 C 104 67 101 64 95 64 L 11 74 Z',
    pores: [[34, 84, 5, 3], [62, 80, 6, 4], [90, 84, 4, 3]], shine: [26, 56, 52, 52, 82, 50],
  },
  { // a round nugget, crust capping its top
    outline: 'M 40 46 C 58 34 84 36 94 50 C 104 62 100 80 96 98 L 84 91 L 72 101 L 60 93 L 46 101 L 36 91 C 26 80 26 58 40 46 Z',
    crust: 'M 40 46 C 58 34 84 36 94 50 C 98 56 99 62 98 68 C 90 56 70 50 46 58 C 40 60 34 64 32 70 C 32 60 34 52 40 46 Z',
    pores: [[56, 76, 5, 3], [78, 72, 4, 3], [66, 88, 4, 3]], shine: [50, 46, 62, 40, 78, 41],
  },
  { // a wedge torn across from corner to corner, crust along the top and right
    outline: 'M 18 46 L 94 34 C 106 33 110 42 108 52 L 104 100 L 92 95 L 84 100 L 78 88 L 66 87 L 60 76 L 46 73 L 40 63 L 26 62 L 22 54 Z',
    crust: 'M 18 46 L 94 34 C 106 33 110 42 108 52 L 104 100 L 92 95 L 96 58 C 97 51 93 48 87 49 L 22 58 Z',
    pores: [[60, 64, 5, 3], [80, 70, 5, 3], [86, 86, 4, 3]], shine: [36, 42, 60, 36, 80, 36],
  },
];
export function drawBreadcrumb(g, shape, lw = 9) {
  const outline = path(shape.outline);
  g.fillStyle = BREAD.crumb; g.fill(outline);
  g.fillStyle = BREAD.crust; g.fill(path(shape.crust));
  g.fillStyle = BREAD.pore;
  for (const [x, y, rx, ry] of shape.pores) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); }
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(outline);
  const [x0, y0, cx, cy, x1, y1] = shape.shine;
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
}

// A whole slice of bread from a loaf: a puffy top, square sides, a flat bottom (y 190) and crust all round,
// its middle at x 100, in a 200 x 210 box. The goose's bread in the story (in the game Bill tosses scones).
export function drawSlice(g, lw = 9) {
  fillStroke(g, path('M 40 190 L 40 84 C 10 74 10 24 50 22 C 70 10 130 10 150 22 C 190 24 190 74 160 84 L 160 190 Z'), BREAD.crust, lw);
  g.fillStyle = BREAD.crumb; g.fill(path('M 56 176 L 56 74 C 32 66 32 36 60 35 C 78 25 122 25 140 35 C 168 36 168 66 144 74 L 144 176 Z'));
  // air holes in the crumb, and a little shine on the crust
  g.fillStyle = BREAD.pore;
  for (const [x, y, rx, ry] of [[80, 70, 6, 4], [118, 58, 5, 3], [100, 104, 7, 4], [74, 132, 5, 4], [124, 140, 6, 4], [96, 158, 4, 3], [130, 96, 4, 3]]) {
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(64, 27); g.quadraticCurveTo(82, 20, 104, 20); g.stroke();
}

// A blueberry scone, which Bill tosses (Bread Toss) in the game: round and rough all over, sitting a little squat,
// freckled and cracked, blueberries baked in and bursting out of it. No face: food in the game has none. Its bottom
// on y 186, its middle at x 100, in the slice's 200 x 210 box, so it sits where a slice did.
export const SCONE = { bake: '#E2A55C', deep: '#C98543', light: '#F3CF8E', berry: '#4E4C86', berryShine: '#8E8CC4' };
export function drawScone(g, lw = 9) {
  let seed = 77;
  const rand = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const blob = (x, y, rx, ry, rot, fill) => { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); };
  // its outline: points round a squat circle, wobbled, the corners rounded off so it looks baked, not cut
  const pts = [];
  for (let i = 0; i < 22; i++) { const a = Math.PI * 2 * i / 22, r = 1 + (rand() - 0.5) * 0.12; pts.push([100 + Math.cos(a) * 80 * r, Math.min(112 + Math.sin(a) * 74 * r, 186)]); }
  const wobbled = pts.map(([x, y]) => [x + (rand() - 0.5) * 4, y + (rand() - 0.5) * 4]), n = wobbled.length;
  const mid = i => { const a = wobbled[i % n], b = wobbled[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const outline = new Path2D(); outline.moveTo(...mid(0));
  for (let i = 1; i <= n; i++) { const [cx, cy] = wobbled[i % n], [x, y] = mid(i); outline.quadraticCurveTo(cx, cy, x, y); }
  outline.closePath();
  g.fillStyle = SCONE.bake; g.fill(outline);
  clipFill(g, outline, () => {
    blob(100, 200, 90, 30, 0, SCONE.deep);          // the bottom, baked darker on the tray
    blob(84, 82, 50, 34, -0.3, SCONE.light);        // the top, catching the light
    g.fillStyle = SCONE.deep;                       // freckles
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(20 + rand() * 160, 40 + rand() * 150, 1.5 + rand() * 2.5, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = SCONE.deep; g.lineWidth = 3; g.lineCap = 'round';   // a few craggy cracks
    for (const [x, y, dx, dy] of [[60, 120, 18, 6], [118, 70, 16, -6], [132, 140, -14, 8], [90, 166, 20, -2]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx / 2, y + dy + 5, x + dx, y + dy); g.stroke(); }
  });
  // the blueberries: round, inked, each with the little star of its crown and a shine
  for (const [x, y, r] of [[66, 70, 11], [140, 78, 12], [104, 116, 10], [52, 132, 12], [150, 140, 11], [96, 166, 9], [124, 48, 8]]) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = SCONE.berry; g.fill();
    g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    g.lineWidth = 2.5;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; g.beginPath(); g.moveTo(x + 2 - Math.cos(a) * 3.5, y - 2 - Math.sin(a) * 3.5); g.lineTo(x + 2 + Math.cos(a) * 3.5, y - 2 + Math.sin(a) * 3.5); g.stroke(); }
    blob(x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.14, -0.6, SCONE.berryShine);
  }
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(outline);
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(54, 88); g.quadraticCurveTo(62, 66, 84, 56); g.stroke();
}

// The golden loaf, the game's prize: a whole tin loaf in sunny gold (gold means "a prize", never "use this"),
// sitting on y 234, its middle at x 160, in a 320 x 260 box. shimmer 0 is the plain loaf; 1 to steps is a band
// of light sweeping across it, left to right.
export const GOLD = { gold: '#FFC56B', deep: '#F0A43A' };
export function drawGoldenLoaf(g, shimmer = 0, steps = 6, lw = 9) {
  const outline = path('M 44 222 L 44 140 C 44 82 96 58 160 58 C 224 58 276 82 276 140 L 276 222 Q 276 234 264 234 L 56 234 Q 44 234 44 222 Z');
  g.fillStyle = GOLD.gold; g.fill(outline);
  // the domed top crust, baked darker
  g.fillStyle = GOLD.deep; g.fill(path('M 44 140 C 44 82 96 58 160 58 C 224 58 276 82 276 140 C 214 124 106 124 44 140 Z'));
  if (shimmer > 0) {
    // the band of light, slanted, clipped to the loaf
    const x = shimmer * 300 / (steps + 1) + 10;
    g.save(); g.clip(outline);
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.fill(path(`M ${x + 30} 40 L ${x + 76} 40 L ${x - 6} 250 L ${x - 52} 250 Z`));
    g.restore();
  }
  // the baker's scores, a shine on the dome and down the side, and the ink outline over it all
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round';
  for (const [x, y] of [[104, 86], [152, 76], [200, 82]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y + 28); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 8;
  g.beginPath(); g.moveTo(68, 116); g.quadraticCurveTo(82, 82, 120, 70); g.stroke();
  g.beginPath(); g.moveTo(66, 156); g.lineTo(66, 208); g.stroke();
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(outline);
}

// A four-pointed glint that twinkles around the golden loaf, its middle at (40, 40) in an 80 x 80 box.
export function drawGlint(g) {
  fillStroke(g, path('M 40 10 Q 40 40 70 40 Q 40 40 40 70 Q 40 40 10 40 Q 40 40 40 10 Z'), PAL.white, 5);
  g.fillStyle = GOLD.gold; g.beginPath(); g.arc(40, 40, 5, 0, Math.PI * 2); g.fill();
}

// ---------- clouds (shared with the game) ----------
// A puffy white cloud with a soft grey belly, sitting on y 214, its middle at x 240, in a 480 x 240 box. The
// site hangs them in the sky; the game's honkable cloud (props.html) and its sky are this drawing too. Given a time
// of day's look (GOLDEN_AFTERNOON below), its belly takes the low sun: warm, edged in orange along the bottom.
export function drawCloud(g, lw = 11, look = null) {
  const c = path('M 70 190 C 20 190 20 120 70 116 C 70 60 150 40 190 80 C 220 30 320 30 340 90 C 400 70 450 120 420 170 C 440 200 400 214 370 200 Z');
  fillStroke(g, c, look ? look.cloud : PAL.white, lw);
  clipFill(g, c, () => {
    g.fillStyle = look ? look.cloudBelly : '#EEF1EE'; g.beginPath(); g.ellipse(240, 230, 220, 50, 0, 0, Math.PI * 2); g.fill();
    if (look) { g.fillStyle = look.cloudEdge; g.beginPath(); g.ellipse(240, 222, 240, 44, 0, 0, Math.PI * 2); g.fill(); }
  });
  g.lineWidth = lw; g.strokeStyle = INK; g.stroke(c);
}

// ---------- times of day (shared with the game) ----------
// The golden afternoon (the game's GAME.md section 12; DESIGN.md "Times of day"): The Pond's last level. The backdrop
// paper turns warm peach, clouds hang edged in orange under a low, deeper sun, and every cut-out is washed a touch
// warm (tint, multiplied over the art), the birds and the HUD included.
export const GOLDEN_AFTERNOON = {
  backdrop: '#F7DCC4', cloud: '#FFF8EE', cloudBelly: '#FFD3A6', cloudEdge: '#FF9F55', sun: '#FFB347', tint: '#FFF0DF',
};

// ---------- Bill's backpack (shared with the game) ----------
// One backpack between the two birds (GAME.md section 6): it's Bill's, a sensible canvas rucksack in sage with
// wood-brown straps and sunny buckles. Whoever's carrying the other bird wears it, the rider poking its head out
// of the open top; with nobody in it (Bill wearing it), its flap's buckled shut on a crust of bread poking out:
// it's where Bill's slices come from. Seen from the near side, worn on the back of a bird facing right: the bag
// stands behind the bird's back, and its straps cross in front, over the near shoulder to a buckle on the chest.
export const BACKPACK = { canvas: '#AFC8A1', deep: '#8FAE80', inside: '#5E7A55', strap: '#9A6A4A', buckle: '#FFC56B' };
// In its 280 x 240 box: where a rider's neck sits in the open top (its head drawn upwards from here, between the
// bag's back and front), and the region a rider shows within (lower, it's inside the bag). The bag's bottom middle
// is at BACKPACK_BOTTOM.
export const BACKPACK_RIDER = { x: 94, y: 82 };
export const BACKPACK_RIDER_CLIP = { x: 30, y: -200, w: 128, h: 292 };
export const BACKPACK_BOTTOM = { x: 94, y: 226 };
// Its box's units in metres (it's about 0.42 m tall), and where it's worn on each bird: metres from the bird's
// feet to BACKPACK_BOTTOM, facing right.
export const BACKPACK_M_PER_UNIT = 0.84 / 300;
export const BACKPACK_WORN = { goose: [-0.3, 0.64], bill: [-0.34, 0.45] };
// The strap on each carrier, in the box: from the top of the bag, low over the near shoulder and down the side of
// the chest (the goose's long neck and tall chest take it further down), and where its buckle sits along it.
// On Bill it crosses high over his shoulder joint, buckled there, and runs down just in front of his upper arm;
// the game lays his arm below the shoulder over it (bill-arm.png). Standing about with his wings crossed, it
// comes straight down his chest at the back, by the shoulder nearest the backpack ('bill-standing'), so his
// crossed arms lie over it and its end shows below them.
const STRAPS = {
  goose: { path: 'M 140 151 C 185 152 220 166 245 196 C 275 232 272 288 244 319', buckle: [267, 240] },
  bill: { path: 'M 144 130 C 175 140 195 150 215 152 C 250 154 282 150 296 172 C 308 192 306 236 300 269', buckle: [242, 155] },
  'bill-standing': { path: 'M 144 130 C 180 138 214 146 226 162 C 234 174 233 240 232 288', buckle: [196, 145] },
};

const BAG_BODY = 'M 46 76 C 34 120 30 176 38 214 C 46 230 142 230 150 214 C 158 176 154 120 142 76 C 124 90 64 90 46 76 Z';

/** The back of the bag: the dark inside of its open top and, open, its flap thrown back down its far side. */
export function drawBackpackBack(g, { open = true } = {}, lw = 9) {
  const B = BACKPACK;
  g.lineJoin = 'round'; g.lineCap = 'round';
  if (!open) return;
  fillStroke(g, path('M 50 72 C 30 76 20 102 24 128 C 26 144 42 148 50 138 L 54 80 Z'), B.deep, lw);
  fillStroke(g, path('M 24 124 C 26 136 34 142 42 140 L 42 128 C 34 130 28 128 24 124 Z'), B.buckle, lw * 0.6);
  fillStroke(g, path('M 44 74 C 60 58 128 58 144 74 C 128 90 60 90 44 74 Z'), B.inside, lw);
}

/**
 * The front of the bag, over any rider: its body (shaded down its near side), a front pocket with its own flap
 * and buckle, and the rolled rim of its open top, or shut, the flap buckled down over it on a crust of bread.
 */
export function drawBackpackFront(g, { open = true } = {}, lw = 9) {
  const B = BACKPACK, body = path(BAG_BODY);
  g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = B.canvas; g.fill(body);
  g.save(); g.clip(body);
  g.fillStyle = B.deep; g.fill(path('M 118 70 C 140 110 146 170 138 240 L 200 240 L 200 70 Z'));
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw; g.stroke(body);
  fillStroke(g, path('M 62 132 C 60 160 62 186 70 198 C 86 204 108 204 122 198 C 130 186 132 160 130 132 Z'), B.deep, lw * 0.8);
  g.lineWidth = lw * 0.35; g.setLineDash([6, 7]);
  g.stroke(path('M 69 140 C 68 162 70 182 75 190 C 89 195 105 195 117 190 C 122 182 124 162 123 140'));
  g.setLineDash([]);
  fillStroke(g, path('M 58 124 C 78 118 112 118 134 124 L 132 146 C 112 154 78 154 60 146 Z'), B.canvas, lw * 0.8);
  fillStroke(g, path('M 87 142 C 87 136 105 136 105 142 L 105 158 C 105 164 87 164 87 158 Z'), B.buckle, lw * 0.6);
  if (open) {
    fillStroke(g, path('M 44 72 C 64 90 124 90 144 72 C 148 78 148 86 144 90 C 124 108 64 108 44 90 C 40 86 40 78 44 72 Z'), B.deep, lw);
    return;
  }
  // shut: a crust poking out of the near corner, then the flap over the top, strapped down to the pocket
  g.save(); g.translate(138, 62); g.rotate(-0.6);
  fillStroke(g, path('M -20 10 C -24 -10 -8 -22 8 -18 C 24 -14 28 4 20 16 Z'), BREAD.crust, lw * 0.9);
  g.fillStyle = BREAD.crumb; g.beginPath(); g.ellipse(2, -3, 8, 5, 0.3, 0, Math.PI * 2); g.fill();
  g.restore();
  fillStroke(g, path('M 40 84 C 36 58 60 44 94 44 C 128 44 152 58 148 84 C 140 104 126 114 110 118 L 78 118 C 62 114 48 104 40 84 Z'), B.deep, lw);
  g.strokeStyle = INK; g.lineWidth = 12 + lw; g.stroke(path('M 94 108 L 94 128'));
  g.strokeStyle = B.strap; g.lineWidth = 12; g.stroke(path('M 94 108 L 94 128'));
}

/** A strap's path (in the bag's box) and buckle, and how wide it's drawn with its outline, in the box's units. */
export function backpackStrap(bird = 'bill', lw = 9) {
  return { ...STRAPS[bird], width: 18 + lw * 1.4 };
}

/**
 * The strap, in front of the bird wearing it (goose or Bill): a band from the top of the bag, low over the near
 * shoulder and down the side of the chest, buckled on the way. It reaches below the bag's box.
 */
export function drawBackpackStraps(g, bird = 'bill', lw = 9) {
  const B = BACKPACK, { path: d, buckle: [bx, by] } = STRAPS[bird];
  const straps = path(d);
  g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 18 + lw * 1.4; g.stroke(straps);
  g.strokeStyle = B.strap; g.lineWidth = 18; g.stroke(straps);
  g.strokeStyle = INK; g.lineWidth = lw * 0.35; g.setLineDash([6, 7]); g.stroke(straps); g.setLineDash([]);
  fillStroke(g, path(`M ${bx - 12} ${by - 12} L ${bx + 12} ${by - 12} L ${bx + 12} ${by + 12} L ${bx - 12} ${by + 12} Z`), B.buckle, lw * 0.6);
}
