// Poopy Goose's vector rig: puts the goose together from the SVG art in this folder for any view and face.
// Used by tools/goose-model-sheet.html and by the game's frame exporter. All coordinates are logo px.
//
// Views: 'front' (traced from the logo), 'half' (the front turned 15°, made by bending the front's face
// round his head), '34' (turned 30°) and 'side' (profile). All face right. Faces: open eyes, blink, honk,
// in front only the logo's wink and scared (wide eyes, worried brows, a bead of sweat), and in 3/4 only eating (eat: 'gape', 'bite', 'bite-seeds' (a beakful of seeds), 'bite-scone' (a chunk of blueberry scone), 'bite-jelly' (a quivering lump of jelly), 'bite-berries' (a beakful of blueberries), 'bite-porridge' (a dripping dollop of porridge), 'bite-can' (cracking open a can of beans), 'hold-can' (holding it open), 'chew-a' or 'chew-b';
// chug: 1-3, his head tipped back chugging the can, eyes shut, a gulp going down his neck;
// gulp: 1-3, the lump on its way down his neck; lunge: 0.5 or 1, his neck bent down to reach bread; peck,
// his neck stretched up and forward to pop a bubble with his bill). Legs aren't here: site/paper-art.js
// draws them.

// the logo's goose box, widened on the right for the side view's bill, the honk's reach and the lunge, and
// raised for the honk's neck
export const VIEWBOX = { x: 600, y: 340, w: 1060, h: 940 };
export const VIEWS = ['front', 'half', '34', 'side'];
const NECK_Y = 795;                      // the drawn heads replace everything above this
const FACE_X = 1027;                     // the front's bill centre line, for mirroring an eye
const HEAD = { cx: 1025, r: 180, billR: 132, billAhead: 128 };   // the head as a sphere, the bill ahead of it
const HALF_TURN = 15;
// Eating bread (3/4 view): the gape, the bite and two chews (goose-head-34.svg), then a gulp: a lump going
// down the front of his neck, at each of these points on its outline in turn (logo px).
const EAT_FACES = ['gape', 'bite', 'bite-seeds', 'bite-scone', 'bite-jelly', 'bite-berries', 'bite-porridge', 'bite-can', 'hold-can', 'chew-a', 'chew-b'];
const GULP = [[1100, 838], [1114, 876], [1129, 914]];
// Reaching for bread where it sits (lunge: 0.5 on the way, 1 there), his neck stretches and bends up, over
// and down like a swan's, ending in a curl so his head tips forward rather than upside down:
// [stretch, how far it bends over (°), the head's tilt at the end (°)]. The bread in his bill sits at
// BITE_POINT (the bite face's chunk, logo px), so the game knows where his bill reaches.
const LUNGE = { 0.5: [1.7, 60, 28], 1: [2.3, 125, 48] };
// Chugging a can of beans, his neck leans back a little and his head tips right back, the can in his bill upended
// over it: [stretch, bend (°, back), the head's tilt (°, back)]. CAN_MIDDLE is the can's middle on the head (logo px).
const CHUG = [1.4, -16, -62];
const CAN_MIDDLE = [1290, 700];
const SHOULDER = [1029, 915];
const BITE_POINT = [1255, 695];
// Honking, his neck stretches: the head moves up and towards where he's pointing [dx, up] (logo px), far
// forward when he's turned, his eyes widen and his brows lift. The neck stretches between NECK_BASE (his
// shoulders stay put) and NECK_Y, easing into a curve.
const HONK_STRETCH = { front: [0, 46], half: [16, 46], '34': [84, 38], side: [96, 32] };
const HONK_EYES = 1.3, HONK_BROWS = 10;
const NECK_BASE = 915;
// Pecking (3/4: popping a co-op bubble with the tip of his bill), his neck stretches up and forward like the
// honk's, [dx, up] (logo px), his bill shut and his eyes wide on what he's aiming at.
const PECK_STRETCH = [150, 95];
// Crouching (GAME.md section 26), his neck squashes down the other way, his head drawn in towards his shoulders [dx, up].
const CROUCH_STRETCH = { front: [0, -100], half: [8, -100], '34': [28, -100], side: [32, -92] };
// Glancing (keeping an eye out, crouched: glance -1 back, 1 ahead), his eyes slide this far (logo px), 3/4 and side.
const GLANCE = 13;

const FILES = { front: 'goose-front.svg', extras: 'goose-front-extras.svg', '34': 'goose-head-34.svg', side: 'goose-head-side.svg' };

/** Loads the art. base: the URL of this folder (defaults to where this module lives). */
export async function loadGooseRig(base = new URL('./', import.meta.url), { coat = false, wet = false, uniform = false } = {}) {
  const docs = {};
  for (const [key, file] of Object.entries(FILES)) {
    const text = await (await fetch(new URL(`${file}?${Date.now()}`, base))).text();
    docs[key] = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
  }
  const group = (doc, id) => doc.querySelector(`g#${id}`);
  const html = el => (el ? el.outerHTML : '');

  // Front face pieces, as path markup that can be mirrored or bent.
  const frontPiece = id => group(docs.front, id) ?? group(docs.extras, id);
  const mapGroup = (el, fx) => {
    if (!el) return '';
    const copy = el.cloneNode(true);
    copy.removeAttribute('display');
    for (const p of copy.querySelectorAll('path')) p.setAttribute('d', mapPath(p.getAttribute('d'), fx));
    return copy.outerHTML;
  };
  const mirror = x => 2 * FACE_X - x;
  const same = x => x;

  // The front's face for one expression: brows, eyes, then the bill (and its honk) on top. Turned, the
  // eyes and brows bend round the head and the bill round its own front.
  // The logo winks with its far eye: open eyes mirror the near one across the bill, and a blink puts the
  // wink on both.
  function frontFace({ blink, honk, wink, scared }, turn = 0) {
    const eyeFx = turn ? bendEye(turn) : same, billFx = turn ? bendBill(turn) : same;
    const open = frontPiece('eye-near'), winking = frontPiece('eye-far');
    const near = blink ? mapGroup(winking, x => eyeFx(mirror(x))) : mapGroup(open, eyeFx);
    const far = blink || wink && !scared ? mapGroup(winking, eyeFx) : mapGroup(open, x => eyeFx(mirror(x)));
    const browNear = mapGroup(frontPiece('brow-near'), eyeFx), browFar = mapGroup(frontPiece('brow-far'), eyeFx);
    const brows = browNear + browFar;
    const [ex, ey] = FRONT_EYE;
    const wideEyes = `<g transform="${widen(eyeFx(ex), ey)}">${near}</g><g transform="${widen(eyeFx(mirror(ex)), ey)}">${far}</g>`;
    if (scared) {
      // Scared: shocked eyes (white, ringed in ink, with small pupils), the brows lifted and tipped steeply up at
      // their inner ends (worried), and a bead of sweat on the side of his head. His bill stays shut.
      const [bx, by] = SCARED_BROW, [fx, fy] = [mirror(bx), by];
      return [
        `<g transform="translate(0 ${-SCARED_BROWS}) rotate(${-SCARED_TILT} ${eyeFx(bx)} ${by})">${browNear}</g>`,
        `<g transform="translate(0 ${-SCARED_BROWS}) rotate(${SCARED_TILT} ${eyeFx(fx)} ${fy})">${browFar}</g>`,
        shockedEye(eyeFx(ex), ey) + shockedEye(eyeFx(mirror(ex)), ey),
        mapGroup(frontPiece('bill'), billFx),
        SWEAT_DROP,
      ].join('\n');
    }
    return [
      honk ? `<g transform="translate(0 ${-HONK_BROWS})">${brows}</g>` : brows,
      honk ? wideEyes : near + far,
      mapGroup(frontPiece('bill'), billFx),
      honk ? mapGroup(frontPiece('bill-honk'), billFx) : '',
    ].join('\n');
  }

  // A drawn head (3/4 or side) with its layers switched for the expression. Eating (3/4 only) swaps the
  // bill for the gape, bite or a chew, and chewing puffs his cheek; the gape, the bite and a gulp in
  // progress widen his eyes like a honk.
  function drawnHead(doc, view, { blink, honk, eat, gulp, peck, glance }) {
    const copy = doc.cloneNode(true);
    const get = id => copy.querySelector(`g#${id}`);
    const show = (id, on) => { const g = get(id); if (!g) return; if (on) g.removeAttribute('display'); else g.remove(); };
    show('eye-near', !blink); show('eye-far', !blink); show('eye-near-shut', blink); show('eye-far-shut', blink);
    show('bill-lower', !honk && !eat); show('bill-upper', !honk && !eat); show('bill-honk', honk);
    for (const id of EAT_FACES) show(`bill-${id}`, eat === id);
    show('cheek-puff', eat === 'chew-a' || eat === 'chew-b');
    const wide = !blink && (honk || peck || eat === 'gape' || eat?.startsWith('bite') || eat === 'hold-can' || gulp > 0);
    if (wide) {
      for (const [id, [cx, cy]] of Object.entries(DRAWN_EYES[view])) get(id)?.setAttribute('transform', widen(cx, cy));
      for (const id of ['brow-near', 'brow-far']) get(id)?.setAttribute('transform', `translate(0 ${-HONK_BROWS})`);
    }
    if (glance) {
      for (const id of ['eye-near', 'eye-far', 'eye-near-shut', 'eye-far-shut']) {
        const g = get(id);
        g?.setAttribute('transform', `translate(${glance * GLANCE} 0) ${g.getAttribute('transform') ?? ''}`);
      }
    }
    return [...copy.children].map(html).join('\n');
  }

  // In the rain (GAME.md section 24): in his raincoat, his body below the neck is the coat (his own body's shapes
  // in the coat's yellows, so it fits every pose) and his wing its sleeve, with a sou'wester on his head; out in it
  // without, his head's feathers are plastered into drippy tufts.
  const plainBody = html(group(docs.front, 'body')), plainWing = html(group(docs.front, 'wing'));
  // In a keeper's uniform (GAME.md section 26), the same way: his body below the neck the green jacket, his wing its
  // sleeve, and a keeper's peaked cap on his head.
  const bodyGroup = coat ? plainBody + raincoat(plainBody) : uniform ? plainBody + jacket(plainBody) : plainBody;
  const wingGroup = coat ? recolour(plainWing, COAT_COLOURS) : uniform ? recolour(plainWing, UNIFORM_COLOURS) : plainWing;
  const headExtras = view => (coat ? souwester(view) : uniform ? keeperCap(view) : wet ? wetTufts(view) : '');
  const clipped = (id, y, h, markup) =>
    `<defs><clipPath id="${id}"><rect x="${VIEWBOX.x}" y="${y}" width="${VIEWBOX.w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${markup}</g>`;

  // Stretches his neck: everything above NECK_Y moves by (dx, -up) and his shoulders stay. The points of
  // every path between are eased from one to the other, so the neck's outlines and shading bend in one
  // smooth curve and keep their thickness. The face's eyes, brows and trumpet (anything transformed or
  // drawn as an ellipse) sit above the neck and just move.
  function stretchNeck(markup, dx, up) {
    const ease = t => t * t * (3 - 2 * t);
    const warp = (x, y) => {
      const t = ease(Math.max(0, Math.min(1, (NECK_BASE - y) / (NECK_BASE - NECK_Y))));
      return [x + dx * t, y - up * t];
    };
    return warpMarkup(markup, warp, `translate(${dx} ${-up})`);
  }

  // Moves every path point of markup with warp, and gives anything drawn rigidly (transformed, or an
  // ellipse, circle or rect: parts of the face) the transform rigid instead.
  function warpMarkup(markup, warp, rigid) {
    const root = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml').documentElement;
    const isRigid = el => el.hasAttribute('transform') || el.querySelector('[transform], ellipse, circle, rect');
    const visit = el => {
      for (const child of el.children) {
        const tag = child.tagName;
        if (tag !== 'defs' && tag !== 'clipPath' && isRigid(child)) child.setAttribute('transform', `${rigid} ${child.getAttribute('transform') ?? ''}`);
        else if (tag === 'path') child.setAttribute('d', mapPathPoints(child.getAttribute('d'), warp));
        else visit(child);
      }
    };
    visit(root);
    return [...root.children].map(html).join('\n');
  }

  // Reaching for bread (3/4): the body below his neck, with the neck bent (neckBend) and its top cut off
  // where his head joins, and the head carried to the end of the neck.
  function lunge(head, amount) {
    return bent(head, neckBend(...LUNGE[amount]));
  }

  // The body with its neck bent (a neckBend) and the head carried to the end of it, and anything extra on top (a
  // gulp going down the bent neck).
  function bent(head, bend, extra = '') {
    // the body's neck band, a little wider than the neck where it meets his shoulders, cut off at its top
    const [cx] = SHOULDER, band = [];
    for (let y = NECK_BASE; y >= NECK_Y; y -= 4) band.push([cx - 130 + 38 * (NECK_BASE - y) / (NECK_BASE - NECK_Y), y]);
    for (let x = cx - 92; x <= cx + 92; x += 8) band.push([x, NECK_Y]);
    for (let y = NECK_Y; y <= NECK_BASE; y += 4) band.push([cx + 92 + 40 * (y - NECK_Y) / (NECK_BASE - NECK_Y), y]);
    const right = VIEWBOX.x + VIEWBOX.w, bottom = VIEWBOX.y + VIEWBOX.h;
    const outline = [[VIEWBOX.x, bottom], [VIEWBOX.x, NECK_BASE], ...band.map(([x, y]) => bend.warp(x, y)), [right, NECK_BASE], [right, bottom]];
    const d = 'M' + outline.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
    return `<defs><clipPath id="rig-lunge-neck"><path d="${d}"/></clipPath></defs>` +
      `<g clip-path="url(#rig-lunge-neck)">${warpMarkup(bodyGroup, bend.warp, bend.matrix)}</g>` +
      `<g transform="${bend.matrix}">${head}</g>` + extra;
  }

  return {
    /** Markup for his body and head in a view, with a face: { blink, honk, wink, scared, eat, gulp, lunge, peck, chug }. */
    figure(view, face = {}) {
      const front = view === 'front' || view === 'half';
      const peck = face.peck && view === '34';
      const [dx, up] = face.honk ? HONK_STRETCH[view] : peck ? PECK_STRETCH : face.crouch ? CROUCH_STRETCH[view] : [0, 0];
      const stretch = markup => (face.honk || peck || face.crouch ? stretchNeck(markup, dx, up) : markup);
      const headOnly = view === 'front' ? frontFace(face)
        : view === 'half' ? frontFace({ ...face, wink: false }, HALF_TURN)
        : drawnHead(docs[view], view, face);
      const head = headOnly + headExtras(view);
      // chugging a can: the head tipped back, eyes shut on it, the can upended in his bill, a gulp going down
      if (view === '34' && face.chug) {
        const bend = neckBend(...CHUG);
        const chugHead = drawnHead(docs[view], view, { blink: true, eat: 'hold-can' }) + headExtras(view);
        return bent(chugHead, bend, gulpLump(...bend.warp(...GULP[face.chug - 1])));
      }
      if (view === '34' && face.lunge) return lunge(head, face.lunge);
      // a drawn head replaces the traced one above the neck (whose line rises with the stretch)
      const body = front ? stretch(bodyGroup) : clipped('rig-below-neck', NECK_Y - up, VIEWBOX.h, stretch(bodyGroup));
      return body + stretch(head) + (view === '34' && face.gulp ? gulpLump(...GULP[face.gulp - 1]) : '');
    },
    wing: () => wingGroup,
    /** Where the bread in his bill is (logo px) when he's reached for it (lunge 0.5 or 1). */
    bitePoint: amount => neckBend(...LUNGE[amount]).rigid(...BITE_POINT),
    /** Where the middle of the can in his bill is (logo px) while he chugs it. */
    chugCan: () => neckBend(...CHUG).rigid(...CAN_MIDDLE),
    /** Where the tip of his bill is (logo px) pecking: the shut bill's furthest point, carried by the stretch. */
    peckTip() {
      let tip = [-Infinity, 0];
      for (const p of docs['34'].querySelectorAll('g#bill-upper path')) {
        mapPathPoints(p.getAttribute('d'), (x, y) => { if (x > tip[0]) tip = [x, y]; return [x, y]; });
      }
      return [tip[0] + PECK_STRETCH[0], tip[1] - PECK_STRETCH[1]];
    },
    /** The whole goose (no legs) as one SVG document. */
    svg(view, face = {}, viewBox = VIEWBOX) {
      return svgDoc(this.figure(view, face) + this.wing(), viewBox);
    },
  };
}

// His neck bent for a lunge. Its centre line runs from his shoulders (SHOULDER, the bottom of the neck)
// stretch times as long as the neck, turning steadily clockwise to `over` degrees, then curling back to
// `tilt` at the top, where the head joins at that tilt. warp moves a point of the body's neck along it
// (keeping its distance from the centre line, so outlines keep their thickness); points above the neck
// move rigidly with the head (rigid, or the SVG transform matrix).
function neckBend(stretch, over, tilt) {
  const neck = SHOULDER[1] - NECK_Y, length = neck * stretch, steps = 80, rad = Math.PI / 180;
  const smooth = t => t * t * (3 - 2 * t);
  const angle = s => (s < 0.7 ? over * s / 0.7 : over + (tilt - over) * smooth((s - 0.7) / 0.3)) * rad;
  const centre = [[...SHOULDER]];
  for (let i = 0; i < steps; i++) {
    const a = angle((i + 0.5) / steps), [x, y] = centre[i];
    centre.push([x + Math.sin(a) * length / steps, y - Math.cos(a) * length / steps]);
  }
  const along = s => {
    const f = s * steps, i = Math.min(steps - 1, Math.floor(f)), k = f - i;
    return [centre[i][0] + (centre[i + 1][0] - centre[i][0]) * k, centre[i][1] + (centre[i + 1][1] - centre[i][1]) * k];
  };
  const [ex, ey] = centre[steps], cos = Math.cos(tilt * rad), sin = Math.sin(tilt * rad);
  const [jx, jy] = [SHOULDER[0], NECK_Y];
  const rigid = (x, y) => [ex + (x - jx) * cos - (y - jy) * sin, ey + (x - jx) * sin + (y - jy) * cos];
  const warp = (x, y) => {
    if (y >= SHOULDER[1]) return [x, y];
    if (y <= NECK_Y) return rigid(x, y);
    const s = (SHOULDER[1] - y) / neck, a = angle(s), [cx, cy] = along(s), u = x - SHOULDER[0];
    return [cx + u * Math.cos(a), cy + u * Math.sin(a)];
  };
  const r = n => Math.round(n * 1e4) / 1e4;
  const matrix = `matrix(${r(cos)} ${r(sin)} ${r(-sin)} ${r(cos)} ${r(ex - jx * cos + jy * sin)} ${r(ey - jx * sin - jy * cos)})`;
  return { warp, rigid, matrix };
}

// A swallowed mouthful bulging the front of his neck at (x, y), a point on its outline: skin over the
// outline there, and a rounder outline bulging out round it, like an Adam's apple.
function gulpLump(x, y) {
  const r = 34, cx = x + 12, a = 1.95;  // the arc runs from just above to just below, round the front
  const [x0, y0, x1, y1] = [cx + r * Math.cos(-a), y + r * Math.sin(-a), cx + r * Math.cos(a), y + r * Math.sin(a)];
  return `<circle fill="${SKIN}" cx="${x}" cy="${y}" r="${r - 3}"/>
    <path fill="${SKIN}" stroke="${INK}" stroke-width="16" stroke-linecap="round"
      d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 1 1 ${x1.toFixed(1)} ${y1.toFixed(1)}"/>`;
}
const INK = '#462418', SKIN = '#f4f5f4';

/** Wraps markup in an SVG document over the given box (logo px). */
export function svgDoc(markup, { x, y, w, h } = VIEWBOX) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${markup}</svg>`;
}

/** Loads SVG markup as an image (for drawing onto a canvas, where it stays sharp at any scale). */
export async function svgImage(svg) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  return img;
}

// eye centres, for widening them about their middles
const FRONT_EYE = [939, 578];            // the near eye; the far one is its mirror
// Scared (dying, in the game): the brows lift this far (logo px) and tip this many degrees about the near
// brow's middle (the far one's is its mirror); his eyes are drawn shocked; a bead of sweat sits on his head.
const SCARED_BROW = [938, 525], SCARED_BROWS = 22, SCARED_TILT = 24;
const shockedEye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="28" fill="#FFFFFF" stroke="#472418" stroke-width="8"/>` +
  `<circle cx="${x}" cy="${y + 4}" r="7" fill="#472418"/>`;
const SWEAT_DROP = '<path d="M 866 490 C 856 512 846 527 846 539 C 846 552 855 561 866 561 C 877 561 886 552 886 539 C 886 527 876 512 866 490 Z" fill="#A9D3D8" stroke="#472418" stroke-width="8" stroke-linejoin="round"/>' +
  '<path d="M 857 538 Q 857 526 864 516" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>';
const DRAWN_EYES = { '34': { 'eye-near': [1018, 577], 'eye-far': [1180, 572] }, side: { 'eye-near': [1076, 572] } };
const widen = (cx, cy) => `translate(${cx} ${cy}) scale(${HONK_EYES}) translate(${-cx} ${-cy})`;

// ---- bending the front face round his head ----
const clampU = u => Math.max(-1, Math.min(1, u));
// eyes and brows sit on the head's sphere
function bendEye(deg) {
  const t = deg * Math.PI / 180;
  return x => HEAD.cx + HEAD.r * Math.sin(Math.min(Math.PI / 2, Math.asin(clampU((x - HEAD.cx) / HEAD.r)) + t));
}
// the bill wraps round its own rounded front, set ahead of the face
function bendBill(deg) {
  const t = deg * Math.PI / 180;
  return x => HEAD.cx + HEAD.billAhead * Math.sin(t) + HEAD.billR * Math.sin(Math.min(Math.PI / 2, Math.asin(clampU((x - HEAD.cx) / HEAD.billR)) + t));
}

/** Maps the x of every point in path data made of absolute M, L, Q, C and Z commands. */
export function mapPath(d, fx) {
  return mapPathPoints(d, (x, y) => [fx(x), y]);
}

/** Maps every point (x, y) => [x, y] in path data made of absolute M, L, Q, C and Z commands. */
export function mapPathPoints(d, fxy) {
  const out = [];
  const tokens = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  let cmd = null, nums = [];
  const round = v => Math.round(v * 10) / 10;
  const flush = () => {
    if (!cmd) return;
    const mapped = [];
    for (let i = 0; i < nums.length; i += 2) mapped.push(...fxy(nums[i], nums[i + 1]).map(round));
    out.push(cmd + mapped.join(' '));
    nums = [];
  };
  for (const t of tokens) {
    if (/[MLQCZ]/i.test(t)) { flush(); cmd = t.toUpperCase(); if (cmd === 'Z') { out.push('Z'); cmd = null; } }
    else nums.push(parseFloat(t));
  }
  flush();
  return out.join('');
}

// ---- The rain (GAME.md section 24) ----

// The raincoat's yellows (a fisherman's oilskin, sunnier than the logo's orange), and what each of his own colours
// becomes on the coat: white to the coat, his grey-green shading to its shade, his sage belly to a deeper shade.
const COAT = '#FFD04A', COAT_SHADE = '#EDB52E', COAT_DEEP = '#D99A1E';
const COAT_COLOURS = { '#f4f5f4': COAT, '#f4f5f3': COAT, '#c4c7b5': COAT_SHADE, '#c2cab6': COAT_SHADE, '#afc29d': COAT_DEEP };
// The coat's collar runs across his shoulders here (logo px), just below where his neck bends: below it he's in the coat.
const COLLAR = 'M600 934Q1030 950 1660 922';
const WET = '#BFDDEB', WET_SHINE = '#F2FAFD';

/** Markup with its fills swapped by a map of colours (lower case hex). */
function recolour(markup, colours) {
  return markup.replace(/fill="(#[0-9a-fA-F]{6})"/g, (all, c) => (colours[c.toLowerCase()] ? `fill="${colours[c.toLowerCase()]}"` : all));
}

// His raincoat over his body: his body again in the coat's colours below the collar, the collar's edge inked across his
// neck (inside his outline), and three toggles down his front. All paths, so a stretched neck bends it with him.
function raincoat(body) {
  const base = body.match(/class="base"[^>]* d="([^"]*)"/)?.[1] ?? '';
  const below = `${COLLAR}L1660 1300L600 1300Z`;
  const toggle = (x, y) => `<path fill="${COAT_DEEP}" stroke="${INK}" stroke-width="10" d="M${x - 22} ${y - 9}L${x + 22} ${y - 9}Q${x + 30} ${y} ${x + 22} ${y + 9}L${x - 22} ${y + 9}Q${x - 30} ${y} ${x - 22} ${y - 9}Z"/>`;
  return `<defs><clipPath id="rig-coat"><path d="${below}"/></clipPath><clipPath id="rig-coat-body"><path d="${base}"/></clipPath></defs>` +
    `<g clip-path="url(#rig-coat)">${recolour(body, COAT_COLOURS)}</g>` +
    `<g clip-path="url(#rig-coat-body)"><path fill="none" stroke="${INK}" stroke-width="18" d="${COLLAR}"/>` +
    `<path fill="none" stroke="${COAT_DEEP}" stroke-width="10" d="M1060 950L1050 1180"/></g>` +
    toggle(1104, 960) + toggle(1098, 1040) + toggle(1090, 1120);
}

// The sou'wester on his head, its crown over the top of his head and its brim, wide and drooping at the back, over his
// brows: his face peeps out under it. Face on (and half turned) it sits square; turned, it's turned with his head.
export function souwester(view) {
  const turned = view === '34' || view === 'side';
  const brim = turned
    ? 'M796 566Q842 476 1040 480Q1208 484 1254 532Q1264 556 1236 556Q1044 528 852 604Q796 618 796 566Z'
    : 'M804 548Q1022 470 1240 548Q1258 578 1226 582Q1022 540 818 582Q786 578 804 548Z';
  const crown = turned
    ? 'M916 532C912 452 980 412 1042 412C1106 412 1166 452 1164 528Z'
    : 'M902 530C898 452 960 416 1022 416C1084 416 1146 452 1142 530Z';
  const seam = turned ? 'M924 500Q1040 482 1158 498' : 'M908 500Q1022 482 1136 500';
  return `<path fill="${COAT}" stroke="${INK}" stroke-width="16" stroke-linejoin="round" d="${crown}"/>` +
    `<path fill="none" stroke="${COAT_DEEP}" stroke-width="10" d="${seam}"/>` +
    `<path fill="${COAT}" stroke="${INK}" stroke-width="16" stroke-linejoin="round" d="${brim}"/>` +
    `<path fill="${COAT_SHADE}" d="${turned ? 'M860 584Q1040 530 1226 548Q1040 536 860 596Z' : 'M830 570Q1022 534 1214 570Q1022 548 830 578Z'}"/>`;
}

// ---- The keepers' uniform (GAME.md section 26) ----

// The park keepers' green (the game's keepers, Tools/ArtExport/props.html), and what each of his own colours becomes on
// the jacket, as for the raincoat; the cap's navy, its black band and the brass of its badge and the jacket's buttons.
const UNIFORM = '#4F6B4A', UNIFORM_SHADE = '#435D3F', UNIFORM_DEEP = '#384F35';
const UNIFORM_COLOURS = { '#f4f5f4': UNIFORM, '#f4f5f3': UNIFORM, '#c4c7b5': UNIFORM_SHADE, '#c2cab6': UNIFORM_SHADE, '#afc29d': UNIFORM_DEEP };
const CAP = '#26394E', CAP_BAND = '#3A3F44', BRASS = '#FFC56B';
// Both outfits' colours, for Bill's rig to dress him in the same: the main colour, its shade and its deepest.
export const OUTFITS = { coat: [COAT, COAT_SHADE, COAT_DEEP], uniform: [UNIFORM, UNIFORM_SHADE, UNIFORM_DEEP] };
export const BRASS_BUTTON = BRASS;

// His keeper's jacket over his body: his body again in the green below the collar, the collar's edge inked across his
// neck with a little V of white at his throat where it's open, and brass buttons down his front.
function jacket(body) {
  const base = body.match(/class="base"[^>]* d="([^"]*)"/)?.[1] ?? '';
  const below = `${COLLAR}L1660 1300L600 1300Z`;
  const button = (x, y) => `<circle fill="${BRASS}" stroke="${INK}" stroke-width="8" cx="${x}" cy="${y}" r="17"/>`;
  return `<defs><clipPath id="rig-jacket"><path d="${below}"/></clipPath><clipPath id="rig-jacket-body"><path d="${base}"/></clipPath></defs>` +
    `<g clip-path="url(#rig-jacket)">${recolour(body, UNIFORM_COLOURS)}</g>` +
    `<g clip-path="url(#rig-jacket-body)"><path fill="${SKIN}" stroke="${INK}" stroke-width="10" stroke-linejoin="round" d="M1040 938L1104 1004L1166 934Z"/>` +
    `<path fill="none" stroke="${INK}" stroke-width="18" d="${COLLAR}"/>` +
    `<path fill="none" stroke="${UNIFORM_DEEP}" stroke-width="10" d="M1104 1004L1090 1200"/></g>` +
    button(1100, 1040) + button(1096, 1110) + button(1092, 1180);
}

// A keeper's peaked cap on his head: a navy crown, flat on top and a little wider than its band, the black band with a
// brass badge on its front, and the shiny black peak over his brows. Face on (and half turned) it sits square; turned,
// it's turned with his head, its peak out over his bill.
export function keeperCap(view) {
  const turned = view === '34' || view === 'side';
  const crown = turned
    ? 'M924 524L906 458Q1036 404 1178 450L1160 524Z'
    : 'M912 526L892 460Q1022 410 1152 460L1132 526Z';
  const band = turned ? 'M920 494L1164 494L1160 530L924 530Z' : 'M908 496L1136 496L1132 532L912 532Z';
  const peak = turned
    ? 'M1046 524Q1182 520 1250 552Q1248 570 1220 568Q1130 554 1040 556Z'
    : 'M918 526Q1022 516 1126 526Q1140 560 1022 570Q904 560 918 526Z';
  const [bx, by] = turned ? [1100, 470] : [1022, 470];
  return `<path fill="${CAP}" stroke="${INK}" stroke-width="16" stroke-linejoin="round" d="${crown}"/>` +
    `<path fill="${CAP_BAND}" stroke="${INK}" stroke-width="12" stroke-linejoin="round" d="${band}"/>` +
    `<path fill="${BRASS}" stroke="${INK}" stroke-width="8" d="${roundPath(bx, by, 20)}"/>` +
    `<path fill="${CAP_BAND}" stroke="${INK}" stroke-width="14" stroke-linejoin="round" d="${peak}"/>` +
    `<path fill="none" stroke="#6E747A" stroke-width="8" stroke-linecap="round" d="${turned ? 'M1100 538Q1160 540 1206 552' : 'M960 540Q1022 534 1084 540'}"/>`;
}

// Out in the rain without the coat, the feathers on his head are plastered flat: one wet lock flopped down over his
// brow (curling at its end, a drop hanging off it), the rest slicked down in a couple of fine strands either side, a
// wet shine on the lock and a drop off the side of his head. Drawn on him, not as a cap on top.
function wetTufts(view) {
  const turned = view === '34' || view === 'side';
  const [cx, top] = turned ? [1032, 414] : [1022, 431];
  const lock = `M${cx - 36} ${top + 6}` +
    `Q${cx - 34} ${top + 50} ${cx - 2} ${top + 74}Q${cx + 22} ${top + 90} ${cx + 34} ${top + 66}` +
    `Q${cx + 22} ${top + 70} ${cx + 14} ${top + 54}Q${cx + 22} ${top + 30} ${cx + 32} ${top + 6}` +
    `Q${cx - 2} ${top - 2} ${cx - 36} ${top + 6}Z`;
  const drop = (x, y, s) =>
    `<path fill="${WET}" stroke="${INK}" stroke-width="7" d="M${x} ${y}Q${x + 15 * s} ${y + 26 * s} ${x} ${y + 34 * s}Q${x - 15 * s} ${y + 26 * s} ${x} ${y}Z"/>`;
  return `<path fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" d="` +
      `M${cx - 62} ${top + 18}Q${cx - 78} ${top + 42} ${cx - 86} ${top + 70}` +
      `M${cx + 58} ${top + 16}Q${cx + 74} ${top + 38} ${cx + 84} ${top + 64}"/>` +
    `<path fill="${SKIN}" stroke="${INK}" stroke-width="9" stroke-linejoin="round" d="${lock}"/>` +
    `<path fill="${WET_SHINE}" d="M${cx - 22} ${top + 14}Q${cx - 20} ${top + 40} ${cx - 2} ${top + 56}Q${cx - 14} ${top + 36} ${cx - 12} ${top + 14}Z"/>` +
    drop(cx + 30, top + 84, 0.8) + drop(cx - 90, top + 80, 0.7);
}

// A circle as a path of four curves (absolute, so mapPathPoints can warp it with the neck).
function roundPath(cx, cy, r) {
  const k = 0.5523 * r;
  return `M${cx + r} ${cy}C${cx + r} ${cy + k} ${cx + k} ${cy + r} ${cx} ${cy + r}C${cx - k} ${cy + r} ${cx - r} ${cy + k} ${cx - r} ${cy}` +
    `C${cx - r} ${cy - k} ${cx - k} ${cy - r} ${cx} ${cy - r}C${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy}Z`;
}
