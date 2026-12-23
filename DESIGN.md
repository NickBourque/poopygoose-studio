# Poopy Goose design system

The look, feel and voice of Poopy Goose: the studio site (poopygoose.studio) and the game. This file is
the source of truth. The landing page in `site/` is its reference implementation, and the game (built in
Unity) carries it forward. When the game adds something new (a character, a UI pattern, a colour), add
it here too, so the site and the game stay one world.

In one line: **a cozy little world made of paper and stickers, drawn in thick chocolate-brown ink, starring
a sweet goose with no manners.**

---

## 1. Principles

1. **Everything is paper.** Characters, props and scenery are flat cut-outs of card, standing in a small
   3D diorama (think Paper Mario). Things are flat and turn like sheets of card; they never become
   rounded 3D models.
2. **Stickers with ink outlines.** Every cut-out has a thick dark-brown outline and a white sticker
   border around its silhouette, like the logo.
3. **The logo is the master.** Colours were sampled from the logo, and the goose is cut from the logo's
   own pixels. When in doubt, match the logo.
4. **Cozy first, chaos second.** Soft cream backgrounds, rounded shapes, gentle motion. The mischief is
   in what the goose does, not in harsh visuals.
5. **Bouncy, tactile interaction.** Buttons press down like card on a table, things pop in with a little
   overshoot, sheets flip with a hop.
6. **Cheeky but clean.** Poop humour stays cute and implied ("The Drop", a plop with googly eyes),
   never gross.

---

## 2. Colour

All values are sRGB hex. The UI palette and the art palette are the same family; a few art colours are
a touch different because they were tuned against the logo's pixels.

### UI palette (site CSS variables)

| Token | Hex | Use |
| --- | --- | --- |
| `cream` | `#F6F1E7` | Page background, the "table" everything sits on |
| `cream-deep` | `#ECE5D8` | Meter tracks, recessed areas |
| `paper` | `#FFFDF8` | Cards, inputs, ghost buttons (white card stock) |
| `ink` | `#482319` | Text, outlines, borders, hard shadows, dark bands (the logo's drippy brown) |
| `ink-soft` | `#6E4A3E` | Secondary text |
| `navy` | `#26394E` | Small labels, "SOFTWARE", accents (from the logo's "SOFTWARE") |
| `orange` | `#FE8920` | Primary buttons, highlights, focus ring (beak and feet) |
| `orange-deep` | `#E06F0B` | Eyebrow labels, orange on cream when it must be readable |
| `sage` | `#B7C7AB` | Sign-up band, blobs, grass (the belly splotch) |
| `sage-soft` | `#DCE6D3` | Soft circles behind sage areas |

Orange hover: `#FF9A3D`. Placeholder text: `#A08A80`.

### Art palette (paper world)

| Name | Hex | Use |
| --- | --- | --- |
| Ink | `#4A2418` | Outlines on all art (legs and feet use `#452319`, the logo's own outline) |
| White | `#FFFFFF` | Sticker borders, goose body, clouds, pond rim, flowers |
| Shade | `#E1E6DC` | Shading on white |
| Sage | `#AFC8A1` / deep `#8FAE80` | Goose belly splotch and similar |
| Orange | `#FE8920`, dark `#E06A10`, light `#FFC08A` | Beak, feet, orange details |
| Feet | near `#F68C28`, far `#E2741E`, lit top `#FCB25C` | Legs and feet (far leg darker) |
| Mouth / tongue | `#B83A2E` / `#F07C70` | Open bill |
| Grass | `#B7C7AB`, deep `#98B08A` | Island top, canopies, bushes, reeds |
| Trunk / wood | `#9A6A4A` | Tree trunks, sign posts, reed heads |
| Water | `#A9D3D8` → deep `#86BFC6` | Pond (radial gradient, light in the middle) |
| Card edge | `#F2E4CC` | Sides of the island (the thickness of the card) |
| Sunny yellow | `#FFC56B` | Sun, flower centres, yellow flowers |
| Sign board | `#E9C79A` | Wooden sign face |
| Bread crust / crumb | `#D9964F` / `#FBEBC8` | Breadcrumbs, the story's slice of bread (the site's picnic too), the chunk in his bill (Bill's blueberry scone has its own colours, with the bread below) |
| Gold / deep gold (game) | `#FFC56B` / `#F0A43A` | The golden loaf and the HUD's infinity sign: a prize, never "use this" |
| Stone (game) | `#C9C4BA`, lit `#E2DED5`, shade `#ADA79C` | Statues (section 7): grey card, with gilt (the gold) for anything pompous |
| Tummy pink (game) | `#F5B4A0` / `#E99A86`, tube `#F9CDBE`, pouch inside `#FCE3D8` | The goose's stomach, intestine and bowel on the plop HUD, and the plop's cheeks; only there |
| Plop | Body `#7F9A5A`, halo `#B9C59E`, cap `#F4F1E2` | The poop: goose-poop olive with an off-white cap, the logo's chest splash grown up, the halo halfway between so the cap blends in with no line (always with white googly eyes, pink cheeks and a little smile). Kept a deeper green than the grass so it never sinks into it. Other foods (game) swap all three: a body, a halo halfway to the cap, and a pale cap; the golden loaf's are deep gold `#F0A43A`, gold `#FFC56B` and `#FFF3D6`. Seed plops (game) are a fresher, yellower olive (`#A6AB4F`, halo `#D0D2A0`, the plain cap) with the sunflower seeds he ate showing in them (little dark teardrops, `#4A3B2E`, with a cream stripe) and a **seedling sprouting from the peak**: a short sage-deep stem and two inked sage leaves, on every frame and on its goo. Bean plops (game) are a rusty orange-brown (`#B5552F`, halo `#D98B5F`, cap `#F6E6CF`) with fat pale beans showing in them and a **curly tendril** springing from the peak (a sage-deep stem curling into a spiral, one little inked sage leaf off it). **Every kind of plop differs in shape, not only colour** (game): at HUD size, and for colour-blind players, colour alone doesn't tell two greens apart, so each food that changes what a plop does gets a mark of its own on its silhouette (seeds: the sprout; beans: the tendril; jelly: the cherry; blueberry: round, a crown on top). Jelly plops (game) are a glossy raspberry red (`#E0505C`, halo `#F28A8E`, cap `#FCE1DD`) with a white shine streaked down the left shoulder and a **glacé cherry** sitting on the peak (deep crimson `#9A1832`, a pink shine `#F5B9BF`, a short sage-deep stem curving up off it, inked). Blueberry plops (game) are purple (`#7E5A9B`, halo `#B9A5BE`, the plain cap) and **round as a blueberry** (`drawPlopBall`): a ball 0.19 m round instead of a splat, the pale cap a shine on its upper left, the googly face on its middle, and **a blueberry's five-pointed crown on top** (`#2E2C5A`, inked, a dark hollow in it), on its goo too; falling it stretches tall, landing it squashes and splashes flat; peeling away it peels as the round sticker it is (Nick, 2026-12-03), and only trodden flat is it the usual splat. They roll, and they're shaped like it. Rolling, it tumbles round its middle as a ball does, and stopped it rocks back upright |
| Gingham | `#FFF6EA` + orange at 45% | Picnic blanket, with an ink border |
| Shadow | `rgba(60,40,25, .32–.40)` | Soft blob shadows on the ground |

**Ratios to keep:** cream and white dominate; ink for structure; orange is the one loud accent (use it
for the thing to click or look at); sage is the calm secondary; navy only in small doses.

---

## 3. Typography

| Role | Font | Weight | Notes |
| --- | --- | --- | --- |
| Display (headings, big words, signs, "HONK!") | **Baloo 2** | 800 (700 for small headings) | line-height 1.02, tracking -0.01em |
| Body and UI | **Nunito** | 400 body, 700–800 for labels and buttons | line-height 1.6 |

Both are free Google Fonts (SIL Open Font License), so they can ship in the game.

- **Sizes on the site:** hero h1 2.9–5.4rem; h2 2.1–3.2rem; h3 1.55rem; body 1.075rem.
- **Eyebrow label:** Nunito 800, 0.8rem, uppercase, tracking 0.14em, `orange-deep`.
- **Small caps labels** (fact titles, "SOFTWARE"): Nunito 800, uppercase, tracking 0.12–0.28em, `navy`.
- **Squiggle emphasis:** a wavy orange underline under one key word ("Zero *manners.*").
- **Marquee and shouty words:** Baloo 2 800, uppercase, with an orange ✦ between words.

---

## 4. Shape, depth and texture

- **Rounded everything.** Buttons and inputs are full pills. Cards have a 28px radius, small tiles
  16px. Organic blobs (wobbly circles) instead of rectangles for decoration.
- **Hard ink shadows for things you press.** Buttons and cards cast a solid ink shadow straight down
  with no blur (buttons 5px, small buttons 3px, cards 8px), with a 3px ink border (2.5px on small
  buttons). They read as card sitting on the table.
- **Soft shadows for things that float.** Feature tiles and art use a soft brown drop shadow:
  `0 2px 0 rgba(72,35,25,.08), 0 18px 40px -18px rgba(72,35,25,.35)`.
- **Slight tilts.** Siblings tilt ±1° (feature tiles), the logo sits at -3°, like stickers placed by hand.
- **Drippy bands.** Dark ink bands have a gentle wave along the top edge and chocolate drips
  hanging off the bottom (uneven lengths, round drip ends, a stray droplet or two).

---

## 5. UI components (site reference)

| Component | Recipe |
| --- | --- |
| Primary button | Orange pill, ink text (Nunito 800), 3px ink border, hard ink shadow 5px. Hover: lifts 2px, shadow 7px, `#FF9A3D`. Press: drops 4px, shadow 1px. 0.12s transitions. |
| Ghost button | Same, `paper` background. |
| Small button / move button | Paper pill, 2.5–3px border, 3px shadow; hover lift 2px, press 3px. |
| Card | Paper, 3px ink border, 28px radius, hard 8px ink shadow. |
| Info tile | Cream, 16px radius; small uppercase navy label over a bold value. |
| Stat meter | Pill track in `cream-deep` with 2px ink border, orange fill. An unknown stat ("Aim ???") is an animated sage/cream diagonal stripe. |
| Badge pill | Paper pill, faint navy border, pulsing orange dot ("A game in the nest"). |
| Text input | Paper pill, 3px ink border, Nunito 700. |
| Nav | Cream, slightly see-through with a blur; a faint ink hairline appears once scrolled. Links get an orange 3px underline that grows on hover. |
| Brand mark | Goose-head sticker + "Poopy Goose" (Baloo 2) over "SOFTWARE" (Nunito, tracked, navy). On hover the head tips -10° and grows 8%, with a bounce. |
| FAQ | "You asked. / We *honked.*" under a "Good questions" eyebrow: question cards in two columns (one on phones), the questions in Baloo 2, each answered in one `ink-soft` paragraph of 40 to 60 words, plain then a wink, that makes sense lifted out on its own (search and AI answers quote it whole). The first question (what the game is) is a bordered card across the top, tilted -0.4°, the rest soft-shadowed paper tilted ±0.6°, flat on phones. Links underlined 3px in orange. |
| Move cards | Under "What we're making", one feature tile per move (Honk at paper, The Drop, Bill's Stare), soft-shadowed paper tilted ±1°, each topped by a muted 16:9 loop from the game: a 3px ink border, 16px radius, `cream-deep` behind it, nudged out to the card's edges like a photo stuck on. It plays while on screen and has a small paper Pause / Play pill in its corner; with reduced motion it waits for Play. A card without its clip shows its line icon instead (a star, a plop, Bill's eye). |
| Press kit | `/press/`, for writers: the diary's page head (eyebrow, squiggled two-line headline, lede) with the "Download everything" orange pill and a ghost pill for the email. Then the fact sheet as a paper card tilted -0.6° holding the character files' cream fact tiles, beside the descriptions as quotes with an orange 4px rule down their left and a small ghost Copy pill under each. Screenshots sit three across (the clips under them, smaller) with the move clips' 3px ink border and 16px radius and a hard 6px ink shadow; the logo, each bird and the two together stand in paper cards tilted ±1°, four across (two under 1000px), the art 180px tall. One column under 860px. |
| Papercraft | `/papercraft/`, on the press kit's layout: the page head with an orange "Download (A4, PDF)" pill and a ghost "US Letter" one, the two sheets side by side as white pages (3px ink border, 16px radius, hard 8px ink shadow, tilted ∓1°), then the steps beside a "Show us" card. The printed sheets are white, with the game's own art: each piece a fold-over stand-up, its front above a strip of `grass` (`grassDeep` blade ticks), its back upside down below, cut round on a thin grey line 1.6 mm out; fold lines are ink dashes (long in the middle of the grass, short at the feet). Each sheet is headed by a small orange caps eyebrow ("POOPY GOOSE PAPERCRAFT · SHEET 1 OF 2") over a Baloo 2 title, the words in Nunito. |
| Worlds | `/worlds/`, "Worlds" in the main nav: the page head, the map screenshot, then one section a world, its words beside a big screenshot (3px ink border, 16px radius, hard 6px ink shadow, tilted ±1°): a "World 1" eyebrow, the name in Baloo 2, a status pill (sage when built, `orange-light` while hatching), its place and its paper trick; under them its round level stickers in a row with the levels numbered in orange, and a pair of smaller screenshots. It ends on a tilted paper card, "Further on / Hatching.", like the fingerpost at the end of the park's board. One column under 860px. |
| About | `/about/`, "About" in every footer, on the press kit's layout: the page head, then "Who's making it" beside a tilted card of both birds, the five pillars as numbered cards (an orange disc with the ink numeral; three across then two, tilted ∓0.8°, one column on phones), "Why paper" beside a tilted screenshot, and "Waddle along" beside a "Say hello" card. |
| Page not found | `404.html`: the nav, then the goose (the press kit's art, tilted -4°) with a white "HONK?" speech bubble (3px ink border, tilted 8°, a little pop every few seconds, still for reduced motion) beside the eyebrow "404 · Page not found", a Baloo 2 headline with the squiggle ("This page / waddled off."), an orange "Back to the pond" button and a ghost "Read the dev diary" one, and small links to the other pages. One column, centred, on phones. |
| Dev diary | The site's nav and footer around a 760px column. The head: tracked navy caps with the diary's number in `orange-deep` ("DEV DIARY #001 · 17 NOVEMBER 2026"), a two-line Baloo 2 headline with the squiggle under its last word, an `ink-soft` lede. The body: Nunito at 1.12rem, Baloo 2 subheads, links underlined 3px in orange. Game art sits in the text as stickers, floated and tilted ±3° (alternating sides) with the soft drop shadow and a caption in Nunito 800 `ink-soft`; on phones they centre. It ends on a "What's next" card (tilted -1°), the loop in Baloo 2 caps, and the Join the flock band. The list of diaries is cards, newest first, tilted ±0.6°, the latest's sticker beside it. |
| Focus | 3px orange outline, 3px offset. Always visible for keyboard use. |
| Decorative blob | Sage at ~55%, wobbling shape and slow 12° rotation over 12s. |
| Results card (game) | A card held in front of the camera, tilted -2°, popping in like a cut-out: a Baloo 2 headline with a squiggle under its last word ("Made *it.*"), two info tiles (TIME, MISHAPS) with their values in Baloo 2 ink, a line in Nunito 800 `ink-soft`, and the primary button's orange pill ("On we go.", to the map), after the glyph of the button that does it, with a plain `paper` pill under it ("Go again.") after its own. With the level's statue improved, a line in navy under the quip counts them: "Statues improved: 3 of 17.". At the end of a world its headline is the world's ("That's The *Pond.*", shrunk to fit) and its pill "Nap time.". No sticker border: it's UI, not a cut-out in the world. |
| Menu (game) | The site's pills at a 1080p screen's size: 84px tall with a 5px ink border over a hard ink shadow 5px straight down, words in Nunito 800 ink (36px). The one thing to press is orange, the rest `paper`. The picked-out option lifts 2px (shadow 7px) inside the orange focus ring (4px thick, 4px out) and gets the choose button's glyph in front of its words ("[A] Carry on."); choosing presses it down 4px (shadow 1px); 0.12s. An option not on yet is faded to 45%. Pause is a card like the results card (tilted -2°, popping in): "Hold *on.*" in Baloo 2 with the squiggle, over its options stacked, with a 45% cream wash over the frozen world. The title screen's options sit in a row along the bottom of the live diorama. Drawn by the game repo's `Tools/ArtExport/interface.html` (9-sliced). |
| Map card (game) | Over the map while the birds stand on a sticker: a paper card at the top of the screen (tilted -1°, popping in), the level's label in tracked navy over its name in Baloo 2 and its bests in Nunito 800, two slots on the right for its statue and golden loaf (dashed outlines, `#B9A68F`, until they're got), and the orange "Waddle in." pill hanging off its bottom edge. The world's tally is on the badge pill in the top right corner (tilted 2°): a loaf and "2 of 4", a statue and "3 of 4". |
| Start afresh (game) | Under "Done." on the title screen's Settings, a plain pill. It asks first, on a card of its own (tilted -1.5°): "Forget everything?" over "The goose won't.", with "Keep it." the orange one and picked out first, and "Forget it.". |
| Settings card (game) | A card like pause (tilted 1.5°, popping in): "*Settings.*" in Baloo 2 with the squiggle, over its volumes and an orange "Done.". From pause it swaps places with the pause card; on the title screen it brings its own 45% cream wash. A volume is its name in Nunito 800 ink on the card, then a slider. |
| Slider (game) | A `paper` menu pill, 440px wide, filling from the left with an orange pill (never narrower than it is tall, so it stays a pill), with the goose-head sticker (104px) riding the end of the orange. Ten steps, each sliding 0.12s. At the bottom step the orange's gone and the goose sits at the left end. It lifts and gets the focus ring like any option, and the waddle glyph goes in front of its name; the name doesn't lift. |
| Join tag (game) | The badge pill in the bottom right corner, tilted 2°: its pulsing orange dot (±18% over 2s), jump's glyphs and "Join." in Nunito 800. Pops in and out like a cut-out. |
| Level name card (game) | A card at the top of the screen, tilted -1.5°: the world in tracked navy Nunito 800 caps ("THE POND · 1") over the level's name in Baloo 2 ink ("Left Behind"). Pops in, holds about 2s, then turns away edge-on like the paper flip (a quarter turn in 0.34s, smoothstep, darkening up to 28%). |
| Paper fold (game) | Between scenes: a cream sheet (`#F6F1E7`, faint white and `cream-deep` fibres) folds shut over the screen in two halves hinged at its top and bottom edges, like closing a greeting card (0.4s, smoothstep; each half covers cos(angle) of its half of the screen and darkens up to 28% edge-on; the bottom flap a shade darker), with a faint ink crease where they meet. Shut, the goose-head sticker (his front face from the model sheet, the logo's wink, cut round) pops in on the crease and rocks ±4° while the next scene loads, then pops away and the halves fold open. |
| Button glyph (game) | Printed on signs and cards, no sticker border, with the press-me look: a 7px ink border at prop scale and a hard ink shadow straight down. Xbox face buttons are round, the letter in Baloo 2 (white with an ink outline; ink on the Y), on muted A green `#6FA350`, B red `#D45A48`, X blue `#4F86C2`, Y yellow `#E9B83E`; PlayStation face buttons are round `paper` stickers with their shapes in muted colour and an ink outline: cross blue `#4F86C2`, circle red `#D45A48`, square pink `#D97FA8`, triangle green `#6FA350`. Both pads' other buttons are `cream-deep`, the D-pad's arm to press in orange, and the stick pushed sideways (for waddling) has an orange arrow either side. Triggers (LT / RT, L2 / R2) are taller than the bumpers, their tops rounded right over like the trigger itself, in `cream-deep` with their name in Baloo 2. Keys are `paper` keycaps, a letter in Baloo 2 or a word in Nunito 800. Two players' glyphs that won't fit where they're printed (1.4 m on a sign's board, half that on each column of a two-column sign) are all printed smaller to fit, never cut off or run off the edge. **On a sign, whose controls they are shows beside its words** (Nick): a little round portrait (a `cream` disc with an ink ring, about 0.22 m) of the goose's face, Bill's grumpy one, or both side by side when the move is both of theirs ("[goose][Bill] Jump.", "[Bill] Toss scone."); a two-column sign has a smaller pair beside each column's word. |

**Layout:** content 1080–1240px wide; side gutters 16–48px; sections breathe (48–104px vertical);
two-column sections stack below 900px; buttons go full width below 560px.

---

## 6. Motion

| What | Timing |
| --- | --- |
| Press feedback | 0.12s ease |
| Playful pop (hover on stickers, tiles) | 0.25s `cubic-bezier(.3, 1.6, .5, 1)` (overshoots) |
| Pop-in of a cut-out (bubble, plop) | scale 0 → 1.1 over 0.15s (smoothstep), then settle to 1 |
| Ambient sway of standing cut-outs | rotate ±0.015 rad (~1°) at ~1.3 rad/s; reeds and flowers ±0.03–0.04 |
| Clouds | drift slowly side to side; the sun rocks ±0.08 rad |
| Marquee | 52s per loop, linear, seamless |
| Pulses and blobs | 2s pulse; 12s wobble |
| A cut-out sprouting out of the ground (game: level 1's swap sign, solo again) | 0.6s from its foot, like a seedling fast-forwarded: up first as a thin shoot (a quarter of its width in the first 0.09s), then filling out, each easing out past 1 and back (`easeOutBack`), swaying 6° either way 1.5 times as it settles. Shrinking back into the ground is the same backwards, in 0.3s. Off screen it's just there or gone |

Respect reduced-motion settings: stop ambient loops and the goose's automatic turning, keep only
direct responses to the player.

---

## 7. The paper world

The two little "windows into the world" on the site (the island in the hero, and the close-up in Meet
Poopy Goose) are the template for the game's look.

### Building blocks

- **Cut-outs (standees):** flat sheets with the art on them, standing upright on the ground with their
  bottom edge at ground level. **Unlit**: they show the art's true colours whatever the lighting. Alpha
  cut-out at 0.4 (crisp paper edges, no soft fringes). Two-sided: from behind you see the same drawing,
  mirrored.
- **Ground:** a flat island of card. Top: grass `#B7C7AB` with soft paper fibres (faint white flecks)
  and scattered little three-stroke grass marks in ink at ~28% opacity. Sides: cream card `#F2E4CC`,
  the only lit surface, with a small rounded bevel. Wobbly blob outline, not a rectangle.
- **Flat decals on the ground:** pond (ink outline ring → white paper rim → water with a light centre
  and white ripple arcs), picnic blanket (orange gingham with an ink border), plops.
- **Shadows:** soft brown radial blobs under each standee, not real cast shadows. The goose's shadow
  shrinks as he hops.
- **Sky:** clouds and a sun are cut-outs hanging behind the island, not a painted sky. The background
  is the page's cream (in the game: cream or a paper backdrop).
- **Lighting:** a soft warm hemisphere light (white sky, `#D8C8AE` ground) plus a warm key light
  (`#FFF6E8`) from upper left. Only the card edges really show it.
- **Framing:** the edges of the stage fade out softly rather than cutting off hard.
- **Paper that flips (game):** the goose's honk turns props over with the same paper flip he turns with
  (half a turn in 0.34s, a small hop, darkening edge-on), rippling out from him, nearest first. A prop
  with a back drawing (a gate shut and open, a sign with a hint on its back) swaps it in as the sheet
  passes edge-on, so neither side is ever seen mirrored. A prop with nothing on the back turns edge-on
  instead, stopping at about 80° so a darkened sliver still shows where it is. Hinged things (a gate)
  swing about their hinge without the hop, and only the moving part turns: posts and fences stay put.
  Something that blocks the path stands across it at an angle (a gate at about 60°), so the goose
  visibly bumps into it, and opens flat against the scenery behind. Props are drawn at the goose's
  density (300 px a metre in the game), so their outlines match his.
- **Things a switch works (game):** they look mechanical, so they don't read as honkable. A door a
  pressure plate opens is a plank door banded with iron, standing across the path at the same angle as
  a gate between two tall posts, and it lifts straight up on a pulley (0.6s) and drops back (0.5s): a
  beam across the post tops carries two pulley wheels that turn as the rope runs, and a "1 TON"
  counterweight sinks as the door rises. A pinwheel the toot blows round is a switch too: four sails
  curling the same way (orange, sunny, sage and water, each fold in shade) pinned with a sunny pin to a
  white stick with an orange stripe twisting up it, a metre to the hub. It spins up as the stink reaches it
  and winds down over about three seconds. Clouds and other things to stand on are one-way: jump up
  through them, land on top, drop down through them.
- **Water (game):** a pond in the stage is a dip filled like a toy theatre's sea: a flat water-blue top,
  with rows of paper waves standing across it, each bobbing round a small loop out of step with the
  others. The waves are flat water-blue (light for the back row, deep for the rows in front), with
  scalloped crests outlined in ink, a soft white highlight under the crest and a few white ripple arcs;
  only the crest line gets a sticker border, so the strips tile seamlessly. The birds float between the
  rows, their lower halves hidden, and rock gently as they paddle. Things landing in the water throw up a
  splash: a crown of water with white droplets, popping up and shrinking away. For about 3 seconds after
  leaving the water a bird leaves **wet prints**: webbed footprints lying flat on the ground, one per step,
  turned the way it's going and widened 1.5 times across the lane so they read from the low camera. They're
  stains, not cut-outs, so no outline or sticker border: a flat, crisp-edged foot in `#5F9FA9` (the deep
  water, darker to show on grass) at up to 70%, half that from a nearly dry bird. Each holds for 2 s and
  fades over 2 s. Bill, after stepping in a plop, leaves the same prints from his sticky foot in the plop's body
  colour, three steps, each fainter.
- **The koi (game):** the pond's critter is a fat orange koi from the side, with cream patches, a darker
  orange fin and belly fin, a few orange scale arcs, whiskers in ink and a goofy gaping mouth (a round red
  "O") with a big round eye; after a gulp, its mouth shuts with a crumb of Bill's scone and a blueberry at its lips (it eats
  what he tosses: never bread) and its eye squeezes
  smug. Under the water it shows only as its shadow lying on the surface: the koi seen from above in a
  darker water-blue, with no ink and no sticker border (it's in the water, not on it). Before it leaps the
  shadow swells and white ripple rings spread over the spot. It turns with the paper flip like the birds,
  tilting nose-first along its leap.
- **The opening storybook (game).** The story is told as a picture book open on the table: an orange cover with
  an ink edge and a hard ink shadow straight down, paper pages, one illustration across each spread, the
  fold down its middle a crisp thin crease (ink at 62%, 2.5 px across a 1800 px spread) with a catch of white light on
  the right page's edge and only a light, narrow shade (13% at the crease, gone within 56 px either side), so it never
  smears over the picture. Pictures are in the world's own style (paper sky, inked pond and
  grass, the site's scenery), with poses drawn for the story from the birds' rigs. They move a little, like a
  moving storybook, never a cartoon: cut-outs rock, bob, slide and swap between a few drawn poses; faces swap on
  held beats. Sound words ("nnngh!", "thud.") are Baloo 2 800 ink with a thick white sticker edge, popping in with
  the playful overshoot. A time is a caption tag on the top left corner, a paper pill with a hard ink shadow.
  The story's own words are Nunito 800 in ink, about 48px on a 1100px page, with a soft paper halo so they
  stay clear over the picture, set left-aligned on plain paper sky on one page (never across the spine), a line or
  two at a time. **Never over the picture's busy parts** (Nick, 2026-12-04): trees, reeds, grass, signs, or anything
  that moves through the sky while the words are up (a flock, a gust, a cartwheeling deckchair). Where they'd meet,
  the scenery or its path moves, or the line moves or wraps narrower; a world's trees stand at the spread's edges. Each fades in (0.5s, rising a touch) when its moment in the picture comes.
  The sky is left clear for them: no clouds, the sun tucked small in the top corner. The words are in the
  game's voice: plain, then a wink ("Bill sighed, and followed along. After all, he had nothing better to do.").
  In the game the book is drawn at 86% of its picture's size on a 1080 screen, the table (`#ECE5D8`) round it;
  the pictures play as videos, the words set over them in TextMeshPro (Nunito ExtraBold, a paper outline for the
  halo). The words of a spread come in once the page turning onto it has landed, and go as the next page lifts.
  The book's canvas is drawn just in front of the game camera, in its perspective, so the turning page really
  rises off the book towards us (its free edge half a page's width nearer at the top of its swing), darkens up to
  30% edge-on and casts a soft ink shadow (45% at its darkest, 200px wide) on the page under it; a turn takes 1.1s.
  Pages turn only on a button: once a spread has played, the site's badge pill pops in at the bottom right like
  the join tag, its orange dot pulsing: "[A] Turn the page." ("[A] Off we go." on the last).
  At the end the book drops away (0.6s, easing in, tipping 6°) as the table fades, and it's the level.
  Effort is drawn with comic shorthand in ink: curved strain strokes over a head, dashes at a bill, dust puffs,
  a flicked drop of sweat, turf piled at dug-in feet; a dazed bird gets circling yellow stars. A page turn lifts
  the right page and curls it over the spine (0.75s in the browser preview, 1.1s in the game; smoothstep), shading as it turns edge-on and casting
  a shadow on the page under it, the next spread already playing beneath. Played by the game repo's
  `Tools/ArtExport/storybook.html`.
- **A world's storybook (game; The Picnic Park's passed by Nick).** The same book, words, page turns and rules as
  the opening's, four spreads, no cover, set in that world (`storybook-park.js`, `storybook.html?book=park`), played
  over the world's board the first time there, then dropping away onto it.
  The park's spreads stand in a midday park: paper sky, the sun small in the top corner, round and tall trees over a
  long clipped hedge (`#7FA36E`, ink-edged, its top a row of soft bumps, darker `#5E8452` leaf curls on it), the lawn
  in front. The wind shows as the game's own swooshes blowing left to right, the windsock out straight and things
  cartwheeling past (a deckchair). The game's prop sheets stand in it as drawn (the keeper's signs, the kite, the
  blueberry bush, the flock's steam). The flock's splats there are purple: the three splats in the blueberry plop's
  colours. **The park keeper is only ever half seen,** until he's designed: a bottle-green peaked cap (`#2F5A45`, a
  darker band `#22443A`, a small gold badge, an ink peak) over two wide glaring eyes, brows down hard, peeking over a
  hedge, and a bottle-green sleeve with a darker cuff and a pale fist (`#F2C9A8`), curled fingers inked.
- **The flock (game): Canada geese,** not copies of the goose, so he's the odd one out of his own flock: a black
  head and neck (`#2F2A27`) with a white chinstrap round the cheek and throat, a black bill and feet, a brown body
  (`#8C6E55`, lighter `#B39A80` below) with a darker folded wing (`#6F5643`) scalloped in the light brown, a pale
  breast (`#E9DFCF`), a black tail with white under it; a small white eye with an ink pupil. In flight the neck
  stretches straight out, the feet tuck in and the wings beat brown with black flight feathers. They fly in a
  proper V (a ">" heading the way they go: the leader in front, two arms trailing back). They're organised where
  he isn't: one carries the flock's list, a leaf, in its bill.
- **Dying and coming back (game):** things that hurt are prickly, never gory: brambles are wood-brown
  arching canes with ink thorns, sage leaves and berries (ink when ripe, red when not), standing just
  behind the path. A bird that dies shrinks away like a cut-out leaving and spins back in at the last
  checkpoint. Dying, the goose first freezes for a beat (0.35s) with a scared face: face on, eyes wide and
  white on small pupils, his brows tipped up at the middle, and a bead of sweat (water blue, ink-outlined)
  on the side of his head. A checkpoint is a flag on a wooden pole set back from the path: a plain paper pennant
  hanging limp until a bird passes, when it paper-flips over to its back, an orange pennant flying out
  with a paper stripe. In co-op a bird waits in a bubble: a ring of water blue between ink outlines,
  with a white shine at the top left and see-through in the middle, so the bird shows inside. It pops in
  and pops in like any cut-out. Its partner pops it with an aggressive peck: jumping into it, they crane
  their neck far up and forward (the goose's bill shut and eyes wide; Bill's green neck lengthening, still
  grumpy) and jab, lunging forward 14° and stretching 10%. The pop hits hard: everything holds still for
  0.07s, the bubble swells 25% and bursts, and a "POP!" sticker (a jagged white burst, the word in orange
  Baloo 2 with an ink outline, tilted a little) pops up where it was.
- **The end of a level (game):** a twig nest, reading as a nest at a glance from its silhouette: a thick
  ring of crisscrossed sticks in four wood browns (`#9A6A4A`, `#B9824F`, `#7E5538`, `#A87650`, each outlined
  in ink) over a darker body (`#8A5E40`), their ends poking out all round; a dark hollow (`#5E3E2A`); and
  puffs of white goose down (overlapping blobs with one ink outline and a little shade) round the hollow's
  edge, the touch that says it's a goose's. An orange bow on its front is the touch of orange that says
  "this is where you're going". It's two cut-outs sharing one pivot, its back behind the birds and its
  front in front, kept lined up from wherever the camera is, so they're seen standing in it. Reaching it,
  the goose honks and Bill stares, and the results card pops up (section 5). Level 3's nest (game) sits on the
  last jetty in front of a **lifebuoy** stood on its edge, about 3.3 m across, leaning on the jetty's mooring post and
  tied to it: red (`#E35D4B`) and cream quarters, rope wrapped round it at each quarter, a shine on its top, inked
  like everything else. Red, not orange: it isn't a thing to use, the bow still is. It's one cut-out behind the
  nest, so the nest reads as sat in the bottom of its ring.
- **The golden loaf (game):** one a level, the optional prize. A whole tin loaf, its dome scored three
  times, in sunny gold (`#FFC56B`, its top crust `#F0A43A`) with a bright shine. **Gold means "a prize"**,
  kept apart from orange ("use this"). It **shimmers, sparkles and glows**: every 1.8s a slanted band of
  white light sweeps across it (0.3s, drawn as frames of its sheet); three white four-pointed glints with
  gold middles twinkle around it in turn, each popping up turning and shrinking away in 0.45s somewhere new
  each time; and a soft gold halo (`#FFD978`, about half opaque) breathes behind it. The glow is the one
  soft-edged thing in the paper world besides blob shadows, so keep it mild. It hangs in the air bobbing
  and swaying a little, with no shadow; taken, it shrinks to 55% and trails behind the bird's head,
  still sparkling, until it's kept, then pops away. On the results card it's a sticker slapped on the top right
  corner, tilted and hanging over the edge.
- **Statues (game):** one a level, pompous, there to be improved with a plop (GAME.md section 15). Stone is
  grey card (`#C9C4BA`, lit `#E2DED5`, shade `#ADA79C`), inked and stickered like everything else, with a
  carved panel on the plinth whose words are cut into it (Baloo 2 ink over a Nunito navy line). The pompous bit
  is a touch of gilt (the gold, `#FFC56B` / `#E9A94A`), never orange: the statue isn't a thing to use, it's a
  target. The Pond's is **a stone swan** about 2.9 m tall: a plinth 1.2 m tall (a chipped cap, a crack down the
  column, moss at its foot, "THE SWAN / Better than you.") and on it a swan, chest out, wing raised a little,
  a gilt crown, beak in the air, lids half down, looking down its beak at whoever's coming from the left.
  Improved, it's **aghast**: eye popped wide, a brow shot up, beak dropped open, and the plop sits splatted on its
  crown in its food's colours, drips running down the front of its face and the back of its head, its googly
  face pleased with itself. The splat never covers the statue's face: the joke is the face. It's slapped on in
  0.12s, landing 30% too big and squashing down about the head. It's the plop's goo (`drawGoo` in
  `paper-art.js`), so a new food's colours come with it. On the results card the improved statue is a sticker on
  the top left corner, tilted the other way from the loaf's (9°), slapped on just before it, at the same size
  whichever statue it is. Level 2's is **a bronze heron** on the same stone plinth ("THE HERON / Taller than
  you."), 4 m to its crown: the sleeping heron's own pose awake, but standing on one leg with the other tucked up,
  cast in bronze (`#C99257`, lit `#E2B47C`, shaded `#9C6B3D`) with verdigris streaks (`#8FC1AA`) where the rain
  runs down its body and a short cast plume drooping off the back of its head. Its beak is bronze too: a statue
  isn't a thing to use, so no orange. Smug, a flat lid over its eye; improved, eye popped and beak dropped open, the
  goo on top of its head. Level 3's is **a marble koi** leaping on the plinth ("THE KOI / Fed better than you."),
  the koi's own drawing stood on end and balanced on the tip of its tail, facing left down at the goose, its
  mouth gaping at the sky about 3.3 m up: white marble (`#EEEAE3`, shaded `#D3CDC3`) with grey veins (`#B5AEA3`),
  its fins gilt (the swan's `#FFC56B` and `#E9A94A`), its scales carved. Smug, a flat lid over its eye; improved,
  eye popped and a carved brow shot up, and the goo lands **right in its open mouth**. Level 4's is **a gilt goose
  in flight** ("THE FLOCK / Gone south. Unlike some."), the one thing in The Pond that flies: all gilt (`#FFC56B`, its
  far wing and belly `#E9A94A`, its near wing lit `#FFE3A3`), wings raised, neck stretched out ahead and beak
  pointing south, feet tucked, borne up on a gilt rod from a gilt cloud on the plinth's cap, its head about 3.6 m
  up, facing left. Its beak is gilt too, not orange. Smug, lids half down; improved, eye popped, brow up and beak
  dropped open, the goo on top of its head. Each level's statue is someone new to be rude about (drawn with its world).
- **The flock's splats (game):** by each level's nest, proof the flock stopped there on the way south (GAME.md
  section 15). One big plop (twice the goose's) with two smaller ones beside it, in the plain plop's colours and
  faces, one sticker round them all, standing a little behind the birds. Off the big one curls **steam**: three wavy
  white lines with a thin ink outline, a cut-out of their own that sways (4°) and breathes (7%). The first bird by
  gets **printed narration**, "Still warm.", like the storybook's words: Nunito in ink (48 px at 1080p) with a soft
  `paper` halo, low in the middle of the screen, fading in as it rises 8 px (0.5s), holding 2.4s and fading away.
  Nobody says it, so Bill's bubble keeps its "…"; he raises a brow, or rolls his eyes from the backpack.
- **Seeds and the sunflower (game):** the first food after bread (GAME.md section 15). Seeds are a little heap of
  sunflower seeds where a breadcrumb would hang: striped teardrops, dark (`#4A3B2E`) with cream stripes, each inked.
  The flower a seed plop grows is a **sunflower turned up to the sky**, seen side on, so its head is a wide dish of
  petals to land on: sunny-yellow petals (`#FFC56B`, the ones behind in `#E9A94A`) round a wood-brown disc with
  darker seeds spiralling in it (`#7E5538`) and a soft shine, on a sage-deep stem with two sage leaves (ink-veined).
  It grows in three cut-out frames, each popping in like a sticker: a seedling (two little leaves), a bud on a tall
  stem with yellow just showing at its tip (0.25s), then open (0.55s). The dish is about 1.4 m across its petals and
  1.8 m up. It stands a little behind the birds, like the scenery, and lasts.
- **Beans and the beanstalk (game):** a food that grows, for taller climbs (GAME.md section 15). Baked beans
  (`BEANS`, `drawBean` in `site/paper-art.js`): fat oval beans, a little kidney-shaped, pale apricot (`#F2B06A`) with
  a lighter shine (`#FBD9A6`), each inked, in their orange-red sauce (`#C8502A`, lighter `#E0703F`). In the game they
  come in a **can** (`drawBeanCan`) standing where a breadcrumb would hang: tin (`#C9CED6`, a shine `#EEF1F4`, ribs
  `#9AA1AC`) with a ribbed rim top and bottom, a sauce-red label with a lighter stripe and a cream oval (`#F6E6CF`)
  showing three beans, a white shine down its left and a lid with a ring pull. Empty (tossed away once chugged) its
  lid's peeled back over it and its mouth shows the tin inside with a smear of sauce. On the HUD, in his stomach, the
  beans are a little heap in a puddle of sauce, a drip running down its front. The
  beanstalk a bean plop grows is a thick **twisting stalk**, two strands wound round each other (`#6E9F4E`, the second
  strand a darker band `#4F7D3A` crossing from side to side), inked along its sides only, built of **1.5 m segments**
  stacked so they join seamlessly (no border across the stalk, a white border along its sides). Each segment holds out
  one **broad bean leaf** flat to one side (`#86BA5F`, its underside `#5E9443`, an inked midrib and veins), 1.2 m up it,
  the sides taking turns up the stalk, with a curly tendril off the other side; the base sits in a mound of earth
  (`#8A5A3C`) with a few beans in it, and the top tapers into a tight curl with one little leaf. It pops up a segment
  at a time like stickers, quick spurts from the bottom, and lasts.
- **Jelly (game):** a bouncy food (GAME.md section 23), its plop a little trampoline. A raspberry-red jelly turned out
  of a castle mould (`JELLY`, `drawJelly` in `site/paper-art.js`: body `#E0505C`, deeper `#B8303E` low on each tier,
  three lighter flutes `#F28A8E` running up its front, a white shine `#FFF6F2` down its left and a dot on its domed
  top), standing on a white **paper plate** seen nearly edge on (`drawPaperPlate`: `#FFFDF8`, its well `#F1E9DE`,
  crimps `#D9CCBB` round its front rim). Eaten, the plate stays where it stood with a smear of red on it. On the
  HUD, in his stomach, it's a wobbly lump of jelly (`drawJellyLump`). Bounced on, a jelly plop **squashes flat and
  quivers back up**: flat to 40% of its height for 0.06s, then wobbling back past sitting and down to it (16 rad/s,
  dying away over 0.8s), slower and longer than a plop settling, so it reads as jelly; a jumped bounce squashes it
  flatter (to 20%).
- **Porridge (game):** The Village's food (GAME.md section 27), thick, its plop the one that sticks. (`PORRIDGE`,
  `drawPorridgeBowl` in `site/paper-art.js`: oat grey-beige `#C9B89C`, lighter `#E0D3BC`, deeper `#A8957A`, pale oats
  `#F6EFE0`.) It comes in a white bowl with two blue stripes (`#6E93B5`), in one of four states told apart by shape: **just
  right**, a soft peak and one curl of steam; **too hot**, bubbling over the brim under three; **too cold**, sunk, its
  wrinkled skin slid over the rim; and scraped **empty**. In his stomach on the HUD it's a lump (`drawPorridgeLump`). Its
  plop is the same beige, flecked with oats, with **a wooden spoon stood up in it** (`#B98A5A`): its shape mark. Stuck to a
  wall it's drawn side on, **a thick shelf** flat on top, smeared up the wall and running down it. Its time nearly up it
  sags, tipping away from the wall over 0.75 s, then drops off, turning. Too hot, a red **"!"** on a round cream card pops
  up over him.
- **Blueberries (game):** The Picnic Park's food that makes purple plops (GAME.md section 23), which roll (the Plop
  row above; a scone's plops are plain). A blueberry bush about 1.1 m across (`BLUEBERRIES` in
  `site/paper-art.js`): a mound of small leaves, `#5E8452` underneath and `#7FA36E` over it, one ink outline round
  it all and a few pointed leaves with a vein on top, hung with clusters of three ripe blueberries (`drawBlueberry`:
  `#4E4C86`, the scone's berry, a pale bloom shine `#8E8CC4` and a dark five-pointed crown `#2E2C5A`). Picked, it
  stays, with only a few small pale unripe berries (`#9FB7A0`) left. On the HUD, in his stomach, it's a little heap of
  blueberries (`drawBlueberryHeap`). The keeper's sign by it: "PLEASE DO NOT PICK THE BLUEBERRIES.", its back "They're
  for the ducks."
- **The plop HUD (game):** the game's one always-on piece of HUD, at the bottom of the screen in the middle (Nick, 2026-12-09; it was the top left corner), the panel and its on-deck badge centred together: the goose's
  insides as a cute diagram, never gross (no colours of real insides beyond a soft pink, nothing wet). A
  paper panel drawn like the site's cards (paper `#FFFDF8`, 7px ink border at 600 px a metre, round
  corners, a hard ink shadow straight down), with no words on it. From the left: his gullet comes down from
  the top edge into his stomach, a fat pink bean (`#F5B4A0`, deeper `#E99A86` inside its curl, a white
  shine on its belly); an intestine (a pink tube `#F9CDBE`, 26px wide with a 5px ink edge and a dashed
  white shine) wiggles across, two waves; and at its end is the plop bay, his big bowel: a fat pouchy tube in the
  stomach's pink, ink-edged, bunched into a round pouch for each plop he can carry (4), an ink crease at each
  pinch, a shine on each pouch and a pale pink slot (`#FCE3D8`) ringed in dashed ink-soft in each. The things on it
  are the world's own cut-outs, shrunk: the bread he's digesting sits in his stomach, rocking (8°) as the
  stomach churns (4%), and dissolves as it turns into plops (a crumb in 1s, a scone a quarter at a time
  over 4s). Each plop squeezes out from behind the stomach, slides down the intestine wiggling (12°) as it's
  digested and squeezes into the bay, then pops into its slot, each plop in its own kind's colours (the plop's own
  frames, sitting), grouped by kind with the kind on deck last. A dropped plop pops out of its slot. A heap of seeds
  in the stomach is the seeds' own cut-out. **The on-deck badge** hangs off the bay's end: a round `paper` sticker
  drawn like a site button (a 7px ink border, a hard ink shadow straight down) with a cream well, ringed in orange
  like the menus' focus ring (it's the one that's picked). The plop on deck sits big in the well, and a little paper
  pill tag on its corner prints how many of that kind he has (the results card's digits), or the gold infinity sign
  (Baloo 2, gold fading to its deep gold, an ink outline and a sticker border) for gold. Cycling, it flips over like
  a card (narrowing to edge-on and back, 0.24s), the new plop on its other side; with nothing to drop it pops away.
  With the golden loaf got, the loaf sits swaying in the stomach for the rest of the level, and while gold is on deck
  with nothing to digest a gold plop slides down every 1.2s.
  With beans in him (bean toots, called Super Toots, GAME.md section 15) little heaps of beans fizz up through the stomach, fewer as they
  wear off, and **the bean timer** stands on the panel's top edge over the stomach (it hung under it while the panel was at the top): a little paper kitchen timer
  drawn like the badge (a `paper` dial, a 7px ink border, a hard ink shadow straight down), ringed in bean sauce
  (`#C8502A`) with a sauce knob on top and a cream face ticked round like a clock (every third tick long). On the face
  a wedge of sauce (a lighter `#E0703F` shine along its rim, ink-edged) runs clockwise from twelve and winds back to
  twelve as the time runs out, 24 steps; a paper hub in the middle prints the seconds left (the results card's
  digits). Each second it ticks over, leaning 5° and settling, its number popping; for the last 5 seconds it rattles
  like a timer about to ring, then dings and pops away. More beans while it's up fill it again with a bump.
  Beside the dial, tucked under its edge and held still while it rattles, a paper pill tag (drawn like the count
  tag) says **"Super Toots!"** in Baloo 2, bean sauce outlined in ink: the one word on the HUD, because a countdown
  needs to say what it counts.
- **The Pond (game):** level 1's world, the site's diorama grown into a side-scroller, on the same bright
  morning: a cream sky with the site's sun and clouds hanging in it, the site's round and tall trees and bushes
  behind the lane, its reeds (with cattails) and white and yellow flowers along it. Those are the site's own
  drawings, exported as they are, so the game's pond is the site's pond. Its own pieces, drawn to match:
  **rocks** in a warm pale grey (`#D4CCBF`, shaded `#B9AFA0`) with a crack or two and a sage tuft of moss,
  in three sizes (a pebble, a step to hop, a wall to jump); a plank **jetty** on wood-brown posts, its boards'
  seams in ink; **lily pads** in sage with a notch and ink-soft veins, some with a white water lily round a
  sunny middle; the **mossy stump** the first nest sits on (bark in wood brown with grain strokes, a pale cut
  top with its rings, moss draped over the rim); and an **overhanging branch** with leafy clumps in the
  trees' "v"-tufted style (drawn, but out of level 1: on its own it read as a branch hanging in mid-air; a branch
  needs a trunk it visibly grows from). Ground and banks are the usual card with grass tops.
- **The sleeping heron (game):** The Pond's critter to honk, a tall heron in pale blue-grey (`#CBD4DA`, its
  wing `#9EAEB9`) with a white neck and head, a black crest stripe trailing a plume, and an orange beak and
  legs (orange: you can use it). Facing left. Asleep it's a hunched lump on one leg, head tucked down on its
  chest, eyes shut in a curve, two ink-soft Baloo 2 "z"s floating up. Honked, it paper-flips to awake: bolt
  upright on both legs, neck straight up, beak in the air, a flat lid over a pale yellow eye (offended, never
  angry), about 3 m tall. In its last second awake it shows its drowsy frame (lids nearly shut, beak sunk
  level) and wobbles, then flips back to asleep. A plop falling on it asleep wakes it the same way.
- **The pigeons (game):** The Picnic Park's flock (GAME.md section 23), plump park pigeons about 0.55 m tall
  (big enough to read beside the goose), from the side facing right: a pale grey body (`#B6BCC7`), a darker
  folded wing (`#9AA2B0`) with two black-grey bars and a dark tail tip (`#565C69`), a grey head (`#9097A6`), and
  a neck with a sheen running green (`#5FA88A`) into purple (`#8C66AE`), the one shiny thing about them. An orange
  eye (`#F29A3A`), a small dark bill with its white cere, and pink feet (`#D9707C`). Smug, never sinister. Frames:
  strutting head up, the strut's bob (head thrust forward), pecking (head down at the grass), and flying with
  wings up and down (feet tucked); they move by flipping between them with no tweening, so the head-bob is a
  quick pop forward and back, as a real pigeon's is. Mobbing a scone they're a jostling heap, pecking out of step
  with each other, one or two flapping; honked, they all go up at once in a clatter of wing frames. A mobbed scone
  leaves **crumbs** on the grass (the scone's bake `#E2A55C`, and one blueberry), which pop away after a few
  seconds.
- **The sailboat (game):** The Picnic Park's boat on the boating lake (GAME.md section 23): a newspaper folded into
  a paper boat, seen side on, 3.7 m point to point, in newsprint (`#EFEADD`) with grey print lines (`#B8B1A3`), the
  classic boat's middle triangle creased into its side, and a headline running down into the water ("BLUSTERY" and
  "WEEKEND", the park's own weather). Its deck is flat between its two folded points, 0.6 m over the water. A
  lolly-stick mast (`#E9C79A`) carries a cream card sail with an orange band and an orange pennant: slack, the card
  hangs flat and the pennant droops; full, it bellies out and the pennant streams (turned round on the mast to fill
  the other way). It bobs gently. Under a low bridge the mast folds flat along the deck round its foot, quickly (0.3
  s), a paper boat's way. The footbridge is wooden plank ends with a white railing, seen end on. It's moored by a
  twisted tan rope (`#D9B98C`, its twists `#A8875A`), never stretched (short pieces laid end to end, its twists
  travelling with it), to a **reel** on the jetty: a wooden wheel with spokes and the
  rope wound round it, a red-knobbed crank, on a brown trestle; the wheel turns as the rope pays out and winds in.
- **The fishing boat and piranhas (game):** a later world's (GAME.md section 23), built in the sandbox on the
  sailboat's hull for now. A **bamboo fishing rod** (`#E4CB7E`, its joints `#B3964A`) with a cork handle, a navy reel
  and white guide rings; the line is the kite string's thin ink line. **Held**, the rod's in the bird's **far wing,
  behind him**: no extra arm, its handle hidden behind his body and the rod coming out from his front, the goose's just
  over his near wing, Bill's on the move from behind his chest (a separate drawn wing tip read as a stray arm, Nick
  2026-12-08). Bill standing about with his wings crossed has it stuck down between his folded arms: the rod in front
  of his body, his folded arms (cut from his own drawing along their outlines, `bill-arms-folded.png`) laid over it.
  Done with, a rod's tossed back over the shoulder, turning end over end, and lies where it lands. A
  round **bobber**, red (`#D9533F`) over white
  with a little white stick. **Piranhas**, 0.7 m nose to tail so they read leaping: a deep round silver-grey body
  (`#8E9AA6`) speckled darker, a fiery red-orange belly (`#E2553A`), a dark slate tail and dorsal fin (`#566270`), a
  yellow eye under a heavy angry brow, and a jutting underbite of white teeth; shut, or chomping wide. They leap in
  arcs, nose up going out and down coming in, chomping at the top.
- **"Jelly on a Plate"'s things (game):** The Picnic Park's level 2 (GAME.md section 23), drawn in props.html.
  **Neptune** is the level's statue, on the statues' plinth ("NEPTUNE / On loan from the sea."), in the heron's tall
  cell: a bearded sea god in **sea-green bronze** (`#9CC7B4`, shaded `#77A592`, his beard and highlights `#C6E2D5`),
  as if the sea had him first, with a gilt three-pointed crown, a robe from the waist in folds, a fist on his hip and
  his gilt trident held up behind him; he faces left and frowns down at the goose coming, and improved his eyes pop
  and his mouth drops open in his beard. He stands on **his fountain**, a stone basin 7 m across in the middle of the
  boating lake (the statue stone, a moulded lip, blocks, moss in the joints), little water jets arcing off its rim
  either side of him, and **a pigeon** on his crown, which flies off as the boat comes in. **The boathouse** at the
  back of the stage: green clapboard (`#86AE8F`) with white trim, a red pitched roof (`#C96A5A`), its big doors open
  on the dark inside and a hire boat's bow, "BOATS FOR HIRE / By the hour." on a board, a lifebuoy in the gable.
  **The nest** sits on **an upturned copper jelly mould** (`#D98A4E`, its flutes in `#F2B27A` and `#B0663A`), left
  behind by a picnic. **The man flying a very serious kite** stands at the back of the stage, upwind of it: a navy
  anorak, a grey flat cap, braced on his heels, both hands on the winder, eyes on his kite; **his box kite** is red
  (`#E2564B`) cloth in two bands on a frame of four sticks, 1.6 m long, flown flat (a top to land on). **Picnic
  blankets** are the hamper's gingham in red (`#E2564B` over cream) spread on the lawn, their upwind corner lifting
  in a gust and blowing up and over as soft cloth, not card (Nick, 2026-12-14): it creases up off the lawn (the grass
  showing where it was), its plain underside (`#F1E3CF`, the gingham faint through it, `#E2CFB4` shading the crease and
  a fold) billowing up in curves to a crest, and its gingham top rolled over the crest and hanging down the far side. It
  moves like cloth too (Nick, 2026-12-14): three frames peel it up as the gust is told, then while it blows it flaps
  through a loop of twelve frames at twelve a second (one flap a second), billowed high, blown over, sagging with its
  corner flopped, then caught and lifted again, its corner following the crest a beat late so it flicks over. Its **keeper's signs**: "NO GEESE."
  ("Ducks welcome."), "PLEASE DO NOT BOUNCE ON THE JELLY." ("It's a pudding, not a trampoline."), "NO KITE FLYING NEAR
  THE TREES." ("Tell him.") and "KITES ONLY." ("You're not a kite.").
- **The shower and the guard dog (game):** The Picnic Park's level 3 (GAME.md section 21), drawn in props.html, first
  in the sandbox. **The shower** is the park's cloud shape at 2.6 times the size, 3.7 m across, in **dark grey card**
  (`#A3AAB1`, its belly `#868E97`, edged `#737B84`), hung on the kite's string laid end to end up out of sight, sliding
  to and fro. **Its rain** is **falling paper drops** (Nick's pick, over teardrops on threads and paper streaks; the
  first try, threads and blue tissue strips, read as a cage): little cut-out teardrops (`#BFDDEB`, a highlight
  `#F2FAFD`, each with its own white border and ink outline) in two sizes, each drop its own cut-out (`raindrop.png`:
  big and small, a tenth smaller than the first try), about 38 under a cloud, scattered in five lanes, some mirrored.
  They fall **smoothly** (Nick, 2026-12-07: the stop-motion first try was too choppy), the big ones 5 m a second and
  the small ones 2.5, each from behind the cloud down to behind the ground and round again. **Wet paper** is washed a darker blue-grey
  (`#B3C2DB`, multiplied over the art, on top of any Stare frost) and fades back to dry in its last 0.75 s.
  **The guard dog** is big, soft and shaggy, never scary: cream fur (`#EFDDBE`, the far legs `#D6B98E`, his muzzle
  `#FAF0DE`) with a **tufty scalloped outline**, floppy brown ears (`#A87A52`), a round ink nose, a red collar
  (`#E2564B`) with a sunny tag (`#FFC56B`), and his pink tongue out whenever he's up. Facing right, 1.1 m sitting:
  asleep curled with his head on his paws (eyes shut arcs), sitting up (ears lifted, a brow over a round shiny eye),
  bounding stretched out (ears flying back) and gathered, eating with his head down at the ground and his tail up,
  and drowsy (head up, eyes half shut). Turning is a paper flip like the birds'.
- **"Keep Off the Grass" (game):** The Picnic Park's level 3 (GAME.md section 24), drawn in props.html at 300 px a
  metre. **The terrier**, the guard dog's mate, is the same hand and frames in a Jack Russell's colours (white
  `#F8F4EC`, far legs `#E2D6C4`, tan ears `#B98250`, a blue collar `#4F7FB8`), drawn 0.9 m tall to his 1.47. **The
  keeper's potting shed**: creosoted planks (`#A47552`, lines `#86593C`), a corrugated tin roof (`#B9C1C7`, ribs
  `#98A2AA`) 5.5 m up that's stood on, a window with potted plants on the sill, and a green door (`#6E9A78`, the
  park's bin green) with his plate, "GROUNDSKEEPER / Knock.". **His water butt**: a green barrel (`#5E8F5A`) with ink hoops and
  a brass tap on a brick stand (`#C46A4E`, cream mortar). **Biscuit's kennel**: pale wood planks, a red roof (`#C96A5A`,
  the boathouse's), a dark round door, his name on a board and a blue bowl; out its front a porch, a shingled lean-to in
  the same red tucked under its gable, on two plank posts over a little deck and his blue blanket (`#8FA6C7`), dry in
  the rain. **The gate out**: a clipped hedge
  (`#7FA06F`, darker leaf marks `#6A8C5C`) with a scalloped top and an arch cut through it, an iron gate swung back and
  propped on a brick, and a "TO THE HILL" board. **Rex**, the statue: a stone dog sitting up very straight on the
  plinth, ears pricked, a collar with a gilt tag, "REX / Good boy."; improved, his eye pops and his mouth drops open.
  **The nest** is the keeper's green wellington boot (`#4E8B57`, a dark sole) fallen on its side, a few raindrops on
  it. **The yard**: terracotta flowerpots (`#D9825B`, rims `#B9623F`) stacked upside down, and his red wheelbarrow with
  soil in it. **The keeper** is only ever seen far off, from behind (until level 4, on watch close up, below): peaked navy cap, green jacket; in the rain
  (level 3) walking away under a big green umbrella (`#3A5A44`, its ribs `#2C4535`, a wooden crook), the rain running
  off its edge.
  Four new keeper's signs: "NO GEESE. THIS MEANS YOU." (back: "And the duck."), "DECKCHAIRS 50p. PER HOUR." ("Wet ones
  free."), "BEWARE OF THE DOG." ("He's a sweetheart.") and "NO CLIMBING THE TREES." ("It started it."). On the park's
  board its sticker is the grey rain cloud.
  **It rains all level** (Nick, 2026-12-07): the same paper drops, in three layers that keep to the camera, two behind
  the birds' lane and one in front (never in it, so no roof is rained through), falling slanted with a gust, which is
  the gust's tell now that wet windsocks hang limp. **Cover**, drawn just behind the lane: **the bus shelter**, its
  park-green posts and roof (`#5E8F6A`, the roof `#46704F`), a glass back (`#DCEBEE`) with slanting highlights, a
  bench, a hook, and a timetable, "BUSES / SUNDAYS: / NONE." (the NONE in the boathouse red); **the gazebo**, white
  posts with fretwork brackets and back railings under a peaked green shingled roof (the shed door's green, a gilt
  finial), its eaves 4.5 m up; and **café umbrellas**, card, open (a scalloped canopy 2.4 m across in cream and coral
  stripes `#E9776A`, a gilt finial, its top 2.8 m up) or shut (furled, a coral tie), on a grey weighted foot.
  **Puddles** are flat decals lying on the grass, 2 m across, laid end to end for a long one: clear (rain-grey water
  `#A7C3CC`, ripple rings `#86A9B4`, a white sky glint) or muddy (`#9A7452`, darker splodges `#7E5C3F`), laid along a
  slope for a muddy one. **The drain cover** is a slate iron grate (`#5C666E`, bars `#454D54`), standing up on its hinge
  over a dark mouth when open, lying flat when shut. **The plug's ring** is a gilt ring on a cork float, a bit of chain
  under it. **The keeper's tool rack**: a board on two posts in the shed's planks, gilt pegs, his spade and fork, and
  his fishing rod (the boat's) hung on it.
  **The raincoat and soggy birds** (rig changes, in `source/goose/rig.js` and `source/bill/rig.js`; the game exports
  each look as its own sheet with `?look=coat` or `?look=wet`). **The raincoat** is the goose's own body recoloured
  below an inked collar (so it fits every pose): yellow `#FFD04A`, shaded `#EDB52E`, deep `#D99A1E` for the toggles
  and brim, a seam down the front and three toggles; his wing is the same yellow. **The sou'wester** sits on his head
  (crown, wide brim sloping down at the back, a seam), turned with it. On the hook it hangs as one cut-out, the hat
  over the coat; honked, the hook is left empty with a couple of drops on the glass. **Soggy**, a bird's head
  feathers are plastered down: the goose's into one wet lock flopped from his crown over his brow, curling at its end
  with a drop hanging off it and a shine on it, the rest slicked down in a couple of fine ink strands either side and a
  drop off the side of his head (Nick, 2026-12-08: not spiky, and not a cap sitting on his head); Bill's into three drippy
  tufts in his green; the drops pale blue `#BFDDEB`, and a blue-grey wash (multiplied, up to 70% of the way to `#C2D1EB`) comes
  over him as he gets wetter; a small paper raindrop falls off his bill now and then. (Since 2026-12-09, GAME.md section
  26: there are two coats, and Bill gets his own, below in Above the Clouds; what follows is how it was.) Bill never gets a coat: he turns
  to the goose and glares (his stare frame), a "…" over him.
  **The café kiosk**: a little cream kiosk (`#F2E4CC`, its side `#E2CFAF`) shut for the rain, a coral cornice and skirting
  (the umbrellas' `#E9776A`), "CAFÉ" in coral on a paper fascia, a grey roller shutter down over the hatch with a gilt
  padlock, a chalkboard ("TEA 80p / SCONES: SOLD OUT"), and a scalloped coral-and-cream awning out past its side on a
  grey pole. **Park Road's bridge** over the underpass: stone blocks (`#B8B3A9`, lines `#97918A`), a pale coping and an ink
  railing on top, the opening dark inside (`#4D545A`) with a faint high-water line, a stone fascia hanging into it, and a
  "PARK RD." plate. **The shed's broken downpipe**: grey-green (`#7E9A88`, joints `#5E7A68`), snapped at a joint, a paper
  stream of rain (`#BFDDEB`) gushing out to a splash, its white streaks a step further down in its second frame so it pours; and its runoff, a ribbon of rain-grey water (`#A7C3CC`) inked along both edges with white ripple chevrons, flat pieces laid end to end along the floor to the drain, running by turning over between two frames. **The paper rainbow** at the nest: six card bands, coral, orange,
  sunny, sage, water and lavender (`#A99BC9`), its feet in two white clouds, hung on strings. A new keeper's sign,
  "SUNKEN GARDEN. / KEEP TO THE PATH." (back: "It's a pond now."). **The sunken garden's stone**: a retaining wall
  of grey stone courses (the statues' stone, `#C9C4BA`, light `#E2DED5`, joints `#ADA79C`) under a pale coping inked
  along its edges, wet streaks down from the top and patches of moss spreading from the joints, the coping's edge and
  the foot: soft cushions of all sizes huddled unevenly in a deep green (`#7C9A68`) under one ink outline, their tops
  lighter (`#9DB38A`, highlights `#BCD0A0`), a stray bit or two beside each, every patch its own shape; 2 m pieces laid end to end
  with no sticker border, so their courses run on unbroken, along the garden's back and across the rim's end, and its
  steps a stone block in the same courses, inked all round. The garden's far side is **the shed's left side**: its
  planks at the same heights as its front, so they meet at the corner the downpipe comes down, under the tin roof's
  edge, a little darker towards the back. **Café tables**, shut for the rain: a round green bistro
  table (the shelter's `#5E8F6A`) with a coral folding chair either side, rain beaded on its top. The sky's backdrop
  is rain-grey, `#CBD8DC`.
- **Above the Clouds (game, The Picnic Park's level 4; GAME.md section 25; built in the sandbox first, for Nick to
  judge):** **the afternoon comes on along the level**: from the hill's foot to over the top the backdrop goes from
  midday's pale blue to the golden afternoon's peach (`#F7DCC4`), the cut-outs warm to its tint (`#FFF0DF`) a step at a
  time, and midday's small high sun sinks to halfway, where the golden afternoon's deeper, lower sun takes over.
  **Clouds to stand on** are the honkable cloud's drawing (`drawCloud`) as big as the rain cloud (3.7 m across), card,
  solid on top: white at midday, and past halfway along the afternoon the golden afternoon's look (cream `#FFF8EE`,
  a peach belly `#FFD3A6` edged in orange `#FF9F55` underneath). (The park far below, hazy
  strips hung under the tops, was taken out, Nick, 2026-12-14: seen side-on it floated in the background.) **The keeper close up**
  for the first time, on his bench at the top of the hill, facing us: stout, round glasses, a stern grey moustache
  (`#9A9590`), his peaked navy cap with a sunny badge (`#FFC56B`), green jacket (`#4F6B4A`) with gilt buttons, navy
  trousers, dark boots; the bench's slats warm wood (`#B9855A`) on park-green iron ends (`#46704F`). Four poses:
  binoculars up (dark `#3A3F44`, blue-grey lenses with a glint, elbows out), resting (binoculars down on their strap,
  knuckling an eye), wiping his glasses in his hanky (eyes squeezed shut, a brown dab on one lens) and whistling
  (cheeks out round a silver whistle, one hand holding it to his mouth, the other on his knee). **No pose holds an arm out straight and raised** (Nick, 2026-12-09: it reads as a salute); a gesture stays bent and close, a hand to the face, the hip or the knee. **Where he's looking** is a binoculars' view laid flat on the grass,
  two rounds side by side in warm pale light (`#FFF1C4`, brighter in the middle `#FFF8E2`), a dashed gold ring
  (`#E9B85C`) inside each: it sweeps the summit while he watches and is gone while he rests.
  **Two keepers on watch, the rope and the scuffle** (Nick, 2026-12-09; GAME.md section 26; drawn in
  `Tools/ArtExport/props.html`, `?preview` shows them without saving): **two keepers share the bench**, each cut into a
  body (watching, resting, wiping, whistling) and **a head on his neck as its own cut-out** that turns as he sweeps:
  looking left, ahead or right (his face, binoculars and the hands on them slid ±18 px that way, the far ear hidden),
  resting (a hand knuckling his eye), wiping (squinting, no glasses) and whistling. **His line of sight is two dashed
  ink lines** from his binoculars to the edges of his patch on the grass (not a see-through beam), stopping at anything
  in the way, the patch cut short there. **The rope's sign** is a keeper's enamel sign, "ROPE." (back: "Not for restraint of
  groundskeepers."), its rope the coil drawn flat and tilted 45° on the board's top right corner, resting
  over it, a third of it over the board (Nick: not hung from the corner, not round it); the coil is its own cut-out.
  The rope is pale hemp (`#D2AE78`) inked on both edges with a dashed twist (`#B08A57`). **The scuffle** is a big
  lumpy cartoon dust cloud (cream `#F1E8D8`, a darker belly `#DCCDB3`, swirls `#C7B699`), stars popping off it, a
  keeper's boot and a goose's webbed foot poking out, three frames bulging differently and swapped fast so it shakes;
  plops, toot puffs (four pale sage `#C8D7A5` blobs, inked) and once a keeper's cap, spinning, fly out of it in arcs,
  shrinking away in the air, never landing (`scuffle-bits.png`, one to a cell; in the game one every 0.16 s, each gone
  in 0.8 s, over the 2.5 s the cloud shakes).
  **Tied up after**, the two keepers sit on the bench in their underwear: bald with a grey fringe, a shine on the pate,
  glasses, glaring; string vests (`#FFFDF8`, mesh dots `#E4DDD0`), striped boxers (`#9CC3CF` and white), bare shins,
  socks (`#ECE5D8`) on suspenders, their shoes; three bands of rope round them both and the bench's back, a bow in the
  middle; a second frame struggling (leaning apart, a cross squiggle over them). **Each has a plop on his bald head**
  (Nick, 2026-12-14): the plop's goo with its face, pleased with itself, a little of its goo run down onto the middle
  of his forehead. **Goo drips** (Nick, 2026-12-14; `goo-drip.png`, three frames a food: a bead, stretched long on a
  thin neck, and the drop, a teardrop, no sticker border), all one with the goo while it hangs (no ink across its
  top, its sides the goo's drip's own carried on down) until the drop lets go, play now and then where a drip of goo ends: between the
  groundskeepers' eyes, taking turns, the drop gone at their vests; and off every improved statue's goo onto its
  plinth, in the colours of the plop that improved it.
  **On signs they're "groundskeepers"** (Nick, 2026-12-14): the rope's sign's back is "Not for restraint of
  groundskeepers.", the shed's plate "GROUNDSKEEPER / Knock.", the statue "THE HEAD GROUNDSKEEPER".
  **The birds' outfits** (rig changes in `source/goose/rig.js` and `source/bill/rig.js`, `{ coat }` or `{ uniform }`;
  `Tools/ArtExport/outfits.html` shows them): **both birds wear either**, each outfit his own body's shapes recoloured
  below an inked collar, so it fits every pose and face, his wing its sleeve. **The keeper's uniform**: the jacket
  green `#4F6B4A`, shaded `#435D3F`, deep `#384F35`; on the goose a little white V at his throat and three brass buttons
  (`#FFC56B`) down his front; **the peaked cap**, a navy crown (`#26394E`) a little wider than its black band
  (`#3A3F44`), a brass badge, and a shiny black peak, square face on and turned with his head, its peak out over his
  bill. **Bill's raincoat and uniform** are the goose's colours and hats made to him (the hats 1.15 times the goose's,
  on his head): his greys and belly the main colour, their shades and his speckles its shade, his maroon chest its
  deepest; his grey neck ring still shows above the collar; moving, toggles or brass buttons down his front. **A
  rider keeps his outfit on**: his hat shows on his head poking out of the backpack, just its top over the rim when
  he ducks (`backpack.html?look=…`).
  **The level's own** (2026-12-09, drawn in props.html at 300 px a metre): **the Head Keeper**, the statue, in bronze
  (`#C99257`, light `#E2B47C`, shade `#9C6B3D`) on the plinth, "THE HEAD GROUNDSKEEPER / Forty years. Not one goose.": a stout
  keeper from long ago in the same peaked cap (its badge gilt), a long coat belted and buttoned over his belly, a bushy
  moustache, his whistle to his lips in his near hand and **one finger raised beside his shoulder** (the elbow down and
  bent: wait right there, not a raised arm), stern, facing left; improved, his eyes pop and his brows shoot up. His
  cap's top about 3.3 m up. **The nest** is the keepers' spare binoculars' case, brown leather (`#8A5A3B`, deep
  `#6E4530`) with cream stitching and a brass clasp, its lid flopped open behind, lined in soft green felt (`#6E9A6E`),
  empty, its strap trailing on the grass. **Gorse** is the hill's brambles: dark spiny mounds (`#5E7D4E`, spines
  `#4A6640`) dotted with little yellow flowers (`#FFD04A`), the size of a rose bed. **The south gate**: two brick piers
  (the shed's brick `#C46A4E`, mortar lines) with stone caps and stone balls, the iron gates swung open flat against the
  clipped hedge either side (as level 3's arch), and a wrought-iron arch between the piers with "SOUTH GATE" on a wood
  board. Behind its hedge, far back, **The Village**: cottage walls (`#EED9BE`) with lit windows (`#FFD991`), roofs in
  terracotta (`#C9785A`) and slate (`#7C8696`), brick chimneys with their pots, a stone church tower with a clock and
  a slate spire, round warm trees, all under a warm haze. **A fingerpost** like the park's own: "THE VILLAGE" on, "PICNIC
  PARK" back. Four new keeper's signs: "TOP OF THE HILL. 300 yds." (back: "Further for geese."), "NO PLANTING." ("Too
  late."), "How." ("No, really. How.") and "MIND THE STEP." ("It's quite a big step."). **The end of the world's card**:
  "That's The Picnic Park." with "Nap time.". On the park's board its sticker is the binoculars' case on peach
  (`#F6D9B8`), and the far end's fingerpost now leads on to The Village. The Village stands on **fields running back to it** from
  the park's lawn (Nick, 2026-12-14: it floated behind the lawn's edge), a few trees dotted along them.
  **The bag on the HUD** (`Tools/ArtExport/bag.html` exports it; `bag-preview.html` is the mock-up): each player has a
  card in a top corner (player 1 left, player 2 right), the whole drawn at 0.8: the site's card in little (180 px at
  1080p before that, tipped 1.5° outward), "Player 1" or "Player 2" in Baloo 2 on a badge pill overlapping its bottom
  edge under its outer half, and in it a headshot of the
  bird they're playing, head and shoulders 3/4 on a soft sage ground (`#DCE6D3`) and facing in toward the middle, in
  whatever outfit it wears. Choosing an outfit, the card is the carousel: the other outfits' player cards (at 72%, 45%
  opacity) peek out either side behind it, like turning through a deck. While choosing what's out, "nothing" shows a
  muted grey (`#B9B2A8`) no-entry sign on the tag; with nothing out after, there's no tag at all. The tag is drawn at
  65% (98 px) over the card's inner top corner. what a bird has out
  sits on a paper tag (150 px square at 1080p, 26 px corners, a thick ink edge, a hard ink shadow straight down, tipped
  2.3°), on the inner top corner of the player's card, the thing drawn small on it: **the rod** (its
  red bobber hanging), **a coil of the rope**, **the raincoat** (yellow `#FFD04A`, buttoned, under its sou'wester),
  **the uniform** (the rig's own peaked cap), **the binoculars** (`#3A3F44`, pale blue lenses `#8FB6C2`) and **the
  whistle** (brass `#FFC56B` with a deeper chamber, a dark slot, its cord looping up). No count: both birds share everything. Choosing (and
  for 1.2 s after), the carousel opens: the neighbours slide out from behind the card, 45% opacity, and each step the
  cards glide a place along (eased, about 0.1 s), growing as they come to the middle and fading out past the edges; then
  they slide back in and the chosen tag settles to 80% of its size. Changed while it's shut, it pops in instead. In the
  bottom corner on that player's side (where the join hint is), their hints on the site's badge pill, tipped 2° like it,
  the button's glyph before each word: "Tie up" by the keepers; in
  co-op "Ride along" and "Leave", a rider's only "Hop out".
  **Crouching** (Nick, 2026-12-09; Down held, never a toggle; rigs: the goose's `figure(view, { crouch, glance })`,
  Bill's `figure('free', face, { crouch })`; previews in `Tools/ArtExport/crouch.html`, frames in both birds' sheets):
  **legs tucked up inside the body**, which comes down onto the ground (the goose 98 logo px, Bill 100 of his), and
  **the neck squashed down** like a shortened neck, the head drawn in onto the shoulders (the peck's neck warp run the
  other way: the goose's head down 100, 28 forward at 3/4; Bill's down 96, 18 forward), hats and all coming with it.
  **Eyes keep a lookout**: they dart back, ahead and forward, each look held a moment, with a little jolt to each side
  (the goose's pupils slide 13 logo px; Bill uses his glance faces). **Sneaking**, he shuffles at half his waddle, low,
  his body bobbing 7 px and just his feet peeking out under it, paddling in short steps.
- **The feeding spot (game):** level 2's park at The Pond's far end, where people feed the ducks (GAME.md
  section 16), drawn at the goose's 300 px a metre to match the rocks and jetty: a **park bench** (wood slats
  `#E9C79A` on dark navy iron, a little brass plaque, crumbs left on the seat); a green **litter bin** (`#6E9A78`)
  on its post, a paper bag poking out; the **paper bag** the bread came in (`#D9B98C`), on its side and spilling
  crumbs; a **bird feeder** on a navy shepherd's crook, its clear seed tube capped in orange (the seeds under it
  are to eat) tipped and dropping seeds; and an **upturned red canoe** (`#D9533F`, shaded `#B13F31`), 4.6 m long,
  longer than the nest, its pointed ends down to the ground and a wooden gunwale arcing between them, a wooden keel
  strip, its name painted on **upside down** like the canoe ("S. S. Tiddlywinks"), and a plop's splat on its right
  end, smiling, dripping down its side; the second nest sits on its keel. Level 2's
  signs are The Pond's signs, the same board and post, the "PLEASE DO NOT FEED THE DUCKS." notice too (honked:
  "Geese: help yourselves.").
- **Along the pond (game):** level 3 (GAME.md section 18) is The Pond's own scenery again (jetties, lily pads,
  reeds), with the canoe and bench at its start (the bread bag gone). Its signs are the same board and post:
  "Toss scone." and "Stare." over Bill's glyphs, the "NO FISHING." notice in one big line (honked: "Fish exempt."), and
  "DEEP WATER. / Mind the fish." by the golden loaf (honked: "Look up. Then down. / Then at the fish.").
- **The golden afternoon (game):** level 4, "Full of Beans" (GAME.md section 19), The Pond's last, and the game's
  first time of day after morning (GAME.md section 12). Its look is `GOLDEN_AFTERNOON` in `paper-art.js`: the
  backdrop paper turns **warm peach** (`#F7DCC4`); the sun hangs low and deeper (`#FFB347`); the sky's clouds are a
  warmer white (`#FFF8EE`) with a peach belly (`#FFD3A6`) **edged in orange** (`#FF9F55`) along the bottom, where the
  low sun catches them (`drawCloud` and `scenery.cloud` take the look); and **every cut-out is washed a touch warm**,
  `#FFF0DF` multiplied over its art, the birds and the HUD too, so everything sits in the same light. The ground's
  banks, the water and the results card keep their colours. Lit things, when there are any, would stay at full
  brightness: none yet.
- **The Pond's far end (game):** level 4's pieces, drawn at the goose's 300 px a metre unless said. **Old willows**,
  drawn at half that density as they're 10.4 m tall and 12 m wide (ink and border halved to match): a gnarled
  wood-brown trunk (darker grain `#7E5538`) splitting into boughs, and a crown in grass green with a **broad flat top**
  (it's a platform, 9 m up) and green fronds hanging down from it in ragged strands, deeper green (`#98B08A`) in its
  depths and strand lines, the trunk showing between, the site's "v" leaf tufts along the top; a wide crown (10 m) and
  a narrow one (7 m). Someone's **bag of shopping** fallen on its side under the bench: a cream canvas tote with sky
  blue stripes (`#F6F1E7`, `#8DB4D2`) and navy handles flopped over, a carrot and a red apple rolled out of it (the
  cans of beans by it are the game's own, `drawBeanCan`). A **fingerpost** by the gate out, 2.5 m: a wood-brown post,
  one arm pointing on, "PICNIC PARK" in Baloo 2 ink, and one pointing back, "THE POND" in Nunito navy. The last
  stopover's nest sits in a **lost straw sun hat** upturned on the ground, 3.9 m across its brim: straw
  (`#EBCB84`) woven in rings of darker straw (`#D2AE62`), a sage ribbon round its band with its tails over the brim,
  and a white daisy tucked in at the side; one cut-out behind the nest, like level 3's lifebuoy. Level 4's signs are
  the same board and post: "THE POND / Thank you for visiting." (honked: "Geese especially."), "Herons sleep /
  standing up." (honked: "In pairs, / apparently."), "Beans." and "Super Toots." over the goose's glyphs (Eat and
  Toot; honked: "Contents may cause / altitude." and "Bill has asked us to / apologise in advance."), and "MIND THE
  GAP." by the golden loaf (honked: "Further than it looks. / Ask your tail.").

- **Midday (game):** The Picnic Park (GAME.md sections 21 and 22). The backdrop paper is a **pale clean sky blue**
  (`#DCEBEE`), the sun **small and high** (the morning's sun at 0.7 the size, hung near the top of the view), the sky's
  clouds the morning's white, and the cut-outs exactly as drawn, with no wash: the crispest light in the game.
- **The Picnic Park's things (game):** GAME.md section 22. **Rose beds** are the park's brambles: a clipped box edging
  (`#7FA06F`) in front of rose bushes (`sageDeep`) with red (`#E2564B`), pink (`#F29BB0`) and orange roses, each a
  spiral of petals, and thorny stems poking up. **The park keeper's signs** are green enamel (`#3F6B4C`) on a grey
  metal post (`#7B868E`), white lettering in Baloo 2, a thin white line round the edge with a rivet in each corner;
  their backs have a paper label stuck on with his reply in navy Nunito, as if in marker. **Bollards** are black with a white band; **stone planters** (`STONE`, a paler rim) are 1.1 m
  wide with a box of pansies on top (lilac, white and sunny). **A picnic hamper** opens with the paper flip when honked:
  its lid thrown back behind it, the gingham pulled out over the rim, a baguette, a can of beans and an apple poking out,
  and its food arcs out of the top to land around it. **The
  bandstand** is white iron: six columns, a railing round a stage on a lattice skirt (`#EDE3D0`, its lattice
  `#B9A68F`), and a flat roof whose fascia is scalloped and striped green (`#5E8A63`) and white, a little green cupola
  with a gilt finial on top. **Alderman Pickering** is a stone bust on the statues' plinth: bald on top, huge mutton-chop
  whiskers, a high collar and cravat, frowning down his nose; improved, his eyes pop and his mouth falls into an O.
- **The Picnic Park's wind (game):** GAME.md section 21. Wind shows on what it blows, and (Nick, 2026-11-27, so it's always plain when it's
  blowing and which way) as **paper swooshes in the air**: a picture book's wind, cut out, each a long wavy line ending in
  a curl, white with an ink outline and a sticker border, 2 m long. They stream across behind the birds' lane the way it
  blows (9 m/s, popping in and shrinking away), up from a thermal; in a gust's tell a few small ones start. A
  **windsock** (orange and white bands on a white pole, 2.5 m) and **streamers** (an orange and a sage ribbon on a
  wooden stake) hang limp in the calm, lift as a gust is told (0.75 s ahead) and stand out, fluttering, while it blows;
  behind something that shelters them they stay limp. A **sapling** is a skinny young tree (a bark-brown trunk,
  `#8C5E3F`, in two jointed pieces with no sticker border, so it bends rather than tips, and a leafy sage crown with
  deeper green patches and leaf ticks) on a wooden stake with a black rubber tie: it bends right over downwind in a
  gust and whips back up with a wobble. A striped **deckchair** (its canvas striped along its length, orange and white,
  on a wooden frame) folds flat with the paper flip. **Newspaper** is newsprint (`#EFEADD`) with grey columns and a
  masthead in Baloo 2, "GEESE FLY SOUTH"; on a bird's face it's a crumpled ball with a corner flapping, and it comes off
  in a tumble. On a bird's face it's **shaped to his head**: his own silhouette above the neck (head and bill) in
  newsprint, creased, a corner flapping off the back of his head. It comes from a street **newspaper box**: blue
  (`#3D6A9E`) on a grey post, "NEWS" in white Baloo 2, today's front page in its window, its lid sprung with pages poking out. A **kite** is six-sided and flat along its top (orange with a sunny panel, its spars in ink, three sage
  bows on its tail), on a thin ink string pegged in the ground. A wicker **hamper** with gingham under its lid, and a
  round **barbecue** with three wobbles of heat in `orangeLight` rising off it (its warm air lifts a glide). Drawn by
  the game repo's `Tools/ArtExport/props.html`; for now only in the sandbox.
- **Giving up (game):** GAME.md section 5. Holding give up (about a second), a bird **scrunches himself into a ball of
  paper**, eyes squeezed shut, in three steps: a third of the way (his own drawing pulled in towards the ball,
  twisting a little, crinkled and creased), two thirds (mostly wrapped up in the ball already, only his head and feet
  poking out) and the ball, each with a squash (8%, 0.18 s); letting go smooths him back out 2.5 times as fast. The
  **ball** is **just a ball of crumpled paper** (Nick): lumpy, about 0.7 m across, whites and pale greys broken into
  facets, a couple of small facets in his colours, creases (thin `inkSoft` lines with a white highlight beside each),
  his ink outline round it, and nothing of him poking out. Climbing out of the bin he's still
  **creased**: crease lines over him, only where he's drawn, fading over 1.8 s. **The bin** at the flag is a park
  litter bin in `sageDeep` slats under a navy rim, open at the top (seen a little from above, dark inside), a `sunny`
  plate on its front (a ball of paper and an arrow down), 1.06 m to its rim; it **pops up** out of the ground like a
  pop-up page, swinging up from lying flat with an overshoot (0.38 s), and rocks as the ball lands in it. Once Phil's
  gone, the bird **peeks out of it**, mischievously: just his eyes over the rim (0.55 s), his head up (0.35 s), a look
  to our left and to our right (0.45 s each; the goose's 3/4 head, Bill's eyes darting), up again (0.25 s), then he
  springs up out of the top, from the rim (never drawn down inside it, where he'd show past its sides), 1 m up
  and down to the flag in 0.55 s. In co-op the bin pops up near the bird still playing and he rises up out of it in his
  bubble instead. The bin folds back down flat (0.3 s) once he's out. Drawn by the game repo's
  `Tools/ArtExport/giving-up.html`; Phil D. Bin, who does the binning, is in section 8.
- **The Village's pop-up folds and its night (game, GAME.md section 27; built in the sandbox's Village Lane first, for
  Nick to judge):** the village is **built like a pop-up book**. **A pull tab** is orange card (`#FE8920`, its underside
  `#E06A10`): orange is "you can use this", and in the dark it's what you look for. Its end is rounded, "PULL" in white
  Baloo 2 and a white arrow the way it pulls; a plain orange strip (inked along its edges only, stretched to fit) runs
  back to its slit, cut 0.12 m up in a little cream card block (`#F6F1E7`) on the ground, printed with **the tab's
  symbol** (a star, circle, diamond or heart). The fold it works carries the same symbol, so it's plain which tab works
  which. **A fold** lies back flat on its page (the ground, or a ditch's bottom), turned away from us, and stands up as
  its tab comes out; the creases where its card folds are **dashed in faint ink** (`rgba(72,35,25,0.45)`, dashes 18 on 14),
  so it reads as a pop-up standing or lying. Folds so far: **fold-out stairs** (three coursed stone steps, `#E2DED5` with
  paler treads `#F1EEE8`, rising to the left), **a pop-up cottage front** (a flat-topped terraced cottage: cream walls
  `#EED9BE`, brick chimney stacks with terracotta pots, a green door `#5E8A68` with a fanlight, blue-grey panes `#9FB3C2`
  in white frames, and a brown window box of geraniums under one upstairs window), **a footbridge** rising out of a
  ditch (a 13 m stone arch, its voussoirs drawn round it, a low coped wall along its deck) and **a shop's awning** that
  slides out of its wall (red `#D9534A` and cream stripes, a scalloped valance). **Dusk and night come on along the
  lane** as the afternoon did on the hill: from the golden afternoon the backdrop goes lilac (`#C7B3D4`) with the
  cut-outs dimmer and a little purple (tint `#DBC9E6`) and the golden sun setting, then deep navy (`#21304A`) with the
  cut-outs blue-grey at about two-thirds bright (tint `#99A6CC`); the card sides of the ground dim with the light and
  the grass with the tint. **Lit things keep their full brightness** at dusk and night, drawn as frames of their own
  laid over their owner: a cottage's panes glowing butter yellow (`#FFE6A0`, deeper `#FFC861` at their foot), a
  **streetlamp**'s glass (a black iron post `#3E4650`, 3.2 m, its lantern's glass glowing with a pale heart
  `#FFF7DC`) and **its light on the lane**, a warm pale oval laid flat (`#FFF1C4`, `#FFF8E2` in the middle), as the
  keeper's sight was. Once night's half come on, **the moon** (a butter crescent `#FFF2B8` with a few faint craters)
  and **punched-out paper stars** (`#FFF6CF`) hang far back, each on an ink thread that runs off the top of the screen.
  **They never just appear: they drop in from above** (the moon in 0.8 s, then the stars in 0.6 s each, one after
  another), are caught by their threads with a small bounce, and swing in from alternate sides (7 to 10°), settling over
  about 4 s to a slight sway. As it gets light they're whisked back up. Drawn in the game repo's
  `Tools/ArtExport/props.html`. Not drawn yet: the birds holding a tab (they walk with it for now).
- **The Village's people and the uniform (game, GAME.md section 27; built in the sandbox and the Preview first, for Nick
  to judge):** the people are drawn as the park's keepers are (ink outline, small dot eyes, a plain round nose), 2.4 m
  tall, turned 3/4 the way they walk. **Villagers:** a man in a moss flat cap (`#7F8B6A`), a long tan coat (`#B08A5E`) and
  a rust scarf (`#C46A4E`), with a grey moustache; a woman in a spotted mustard headscarf (`#E3A94F`) and a plum coat
  (`#8E6C8A`). Their looks: two steps of a stroll, standing, a nod with the eyes shut, suspicious (leaning in, squinting,
  a hand to the chin), shooing (both hands flapping low, elbows bent: **no arm held out straight and raised**) and guilty
  (bolt upright, eyes wide, hands behind the back, a bead of sweat). What they say pops up in a white bubble ("Evening.",
  "Shoo!"), and suspicion is **a "?" on a stick**, a round cream card; all kept at full brightness at night. **Light on the
  ground is what people see by**, as the keeper's sight was: `#FFF1C4` with `#FFF8E2` in the middle and a dashed
  `#E9B85C` line just inside its edge. A torch's is a 4 m wedge along the lane; a window's is a pool widening towards us.
  **The curtain-twitcher** is only ever **a soft amber shadow behind lace** (`#C08F4F` on the window's `#FFE6A0`), in clean
  profile: smooth hair in a bun with a needle through it, a small nose, one thin glint of her spectacles. Never a dark
  face, and no eyes. Her lace twitches (fingers round its edge), she leans in, she raps on the glass; steamed up, the
  window goes pale grey-white with drips. Her **notes** are cream card in plain Nunito, propped in the next window.
  Out of the bag, **the binoculars** hang on a strap at a bird's chest and come up to its eyes, lenses to us; **the
  whistle** (brass, `#E3B04B`) hangs on a cord and is blown at the bill, its noise three or four ink strokes. Drawn in the
  game repo's `Tools/ArtExport/props.html`. Not drawn yet: the birds' wings holding them.
- **The Village's porridge and cat (game, GAME.md section 27; built in the sandbox and the Preview first, for Nick to
  judge):** **the cat** is big, long and ginger (`#E8944A`, stripes `#C96F2C`), with a white muzzle, paws and tail tip,
  pink ears and green eyes (`#9CC25B`), his head turned to us. He's drawn to be bored, never fierce: **no claws, no teeth, no
  hiss**. Asleep he lies along his wall, his back flat enough to stand on, tail and one paw hanging down it. His tell is
  the tail flicking from side to side, five times a second, with **one eye half open**. The swipe is one long lazy arm down
  over the edge, pink pads showing, his eyes half shut, very pleased with himself. Something rolling and his eyes go huge:
  a wiggle with his bottom up, a run in two frames (stretched, gathered), and then on his back with all four paws in the
  air. Walked on, he gives 8%. **The wool** is a red ball (`#D9534A`) out of a wicker knitting basket with blue-topped
  needles; it turns as it rolls, shrinks by a quarter as it unwinds, and leaves a red strand along the lane. **The garden
  wall** is grey stone blocks (`#AFA79B`, so a ginger cat shows up on it) under pale flat coping, mossy, with ivy. **The
  cottage kitchens** are cream render under thatch (`#D9B36C`), a low wide window, lit, over a deep stone sill. Drawn in
  the game repo's `Tools/ArtExport/props.html`.
- **Washing day and the lamps (game, GAME.md section 28; built in the sandbox and the Preview first, for Nick to judge):**
  the washing hangs between two wooden props (`#B98A5A`) on cream rope (`#EFE4CC`): a big cream sheet with a blue stripe
  down each side, brick-red buttoned long johns (`#D9705E`) and two odd socks (`#E3A94F`, `#8E6C8A`), on wooden dolly pegs
  (`#E3B878`). It hangs straight in the calm, leans for the tell, and blows out along the line in a gust. **The peg bag** is
  a fat bag striped cream and blue (`#7FA8C9`), pegs poking out of its mouth, on a flat wooden hanger 1.4 m wide with a brass
  wheel (`#E3B04B`) that runs along a sloping line. **The greengrocer's crates**, two high, show red and green apples
  between their slats. **A streetlamp comes on** with a stutter: a blink, dark again for a moment, then on, its pool of light
  popping out over the lane. **A lamp's light never gets a bird seen, and has a plain ink edge**; light that people see by
  (a torch, the curtain-twitcher's window) has the dashed one. Drawn in the game repo's `Tools/ArtExport/props.html`.
- **"Lighting-Up Time" laid out (game, GAME.md section 28):** The Village's level 1. **The parish council's signs** are cream card
  (`#FFF6E2`) with near-black lettering (`#2B2622`) and a thin black line round the edge, on a white post, always polite;
  the back's what the council thinks. **The town crier**, its statue, is the Head Keeper's bronze on the usual plinth: a
  round man in a tricorn braided in gilt, a long coat and buckled shoes, facing left, head back, eyes shut with the
  effort and mouth wide open to the sky, a gilt bell held low. The goo goes **in his mouth**, and his eyes pop. **Buildings
  you climb over** are a front laid flat on the block's near side, edge to edge with no sticker border: the greengrocer's
  in blush with white quoins and a green board ("A. SPROUT & DAUGHTERS"), a row of baker, cobbler and post office in
  butter, sage and pink, a plain cream house, and a brick garden wall with ivy. Shut shops hang a CLOSED card. **Buildings
  to look at** stand back from the lane: three cottages (tile, slate and thatch, roses by the door), and far off the
  village roofs and church, cut out with no haze so a dark sky shows round them. Every building's lit panes are a drawing
  of their own over it (`#FFE6A0`, `#FFC861` below), and only some are lit. **A pillar box** (`#C93B33`) says NEXT Tuesday.
  **The nest** is among geraniums (`#E0533F`, `#F08A96`) in a wooden window box, under a gable ("Mon repos") with green
  shutters and a lit window, whose curtain twitches at the end. Drawn in the game repo's `Tools/ArtExport/props.html`.
- **The map (game):** GAME.md section 20: each world is a **paper board game** lying flat, seen from 40° down (the one
  place the camera isn't at 18°), on thick card like a level's banks. The Pond's is 26 x 14 m: a `paper` margin, an ink
  frame with round corners, sage printed with paler mown patches and tufts, and the pond **seen from above** (a
  card-edge rim, water with a deeper middle, the island, the jetty, lily pads, reeds), its name in Baloo 2 on a paper
  label. **Level stickers** are 2 m discs stuck flat on it: a white border, an ink rim, a flat colour and the level's
  thing (the heron, a crumb, a scone, a can of beans), its number on an orange disc over the rim. Not reached, one
  lies face down, card-edge hatched in `#E3D0AE` inside a dashed ring. The path is **webbed footprints**, a faint green
  (`#9FB295`) until they ink in one by one (0.09 s each). A sticker turns over like a honked sign, rolling on its side with a
  hop. A few small cut-outs stand up off it like pop-up pieces, leaning back 20° so they aren't squashed from so high, and the birds are its playing pieces. **The Picnic Park's
  board** is the same card: its lawns mown in stripes (sage and `#DCE6D3`), round rose beds in clipped box edging, the
  bandstand seen from above (a green and white hexagonal roof with a sunny finial, on a round of gravel `#EDE3D0`),
  gingham picnic blankets, a clipped hedge along its far side, and the boating lake (a stone edge, water with a deeper
  middle, two paper boats, Neptune's round fountain in the middle). Its stickers are Blustery's kite on sky blue and
  Jelly on a Plate's jelly on pink. Each board ends in a fingerpost: The Pond's leads on to the park's, and the park's
  starts at one back to The Pond. **The Village's board** is the same card at **dusk**: blue-grey (`#8C93A6`) with a pale lilac
  margin, on a lilac table. A mauve lane (`#C3B5BE`) crosses a stream at a ford and runs past hipped rooftops seen from above,
  their dormers lit (`#FFE6A0`), into dark woods (`#56607C`). Light on the ground is a flat warm oval with a plain edge. Its
  footprints are **cream** (`#FFF6DC`; mauve until they're walked). The board, stickers and footprints keep their own colours;
  what stands on it takes the game's dusk tint, but for its lit windows: the church on its green, the shops, street lamps,
  firs, and Grandma's thatched cottage deep in the woods, a red hood at the window. Its stickers are a lit street lamp on
  lilac, a bowl of porridge on pink, a loaf on blue and two pairs of yellow eyes on navy. Its fingerposts say THE VILLAGE and
  THE BIG SHOW. Drawn by the game repo's `Tools/ArtExport/map.html`.

### Drawing new art (characters, props, scenery)

- Simple, chunky shapes with **thick ink outlines** with round caps and joins (about 2% of the
  object's width; the goose is ~13px on a 600px frame, small props 6–12px).
- **Flat fills** from the art palette, plus at most one soft highlight (white at ~35%) or one shade
  shape. No gradients except water.
- A **white sticker border** around the whole silhouette: about 2.5% of the frame width (16px on the
  600px goose frame, 10–14px on props), smooth and rounded, following the outline.
- Details are drawn as short ink strokes: leaf tufts as little "v" marks, bread scores as slashes,
  toe lines on feet.
- Signs and speech bubbles use the site fonts (Baloo 2 800 for the big word, Nunito 800 navy for
  small text). Speech bubbles are white with an ink outline and a tail; "HONK!" is the standard. In the game,
  leaving Bill waiting (Stay) the goose says "Stay. Good boy!" (two lines of Baloo 2 800 in ink, the bubble 1.5 m
  across, its tail pointing down at his head); Bill's side is his "..." bubble from The Stare. A speech bubble pops
  in like any cut-out, holds 1.3 s and shrinks away.
- Things the player can interact with get a touch of orange.

### Camera

- Perspective, narrow field of view (28° vertical for the wide shot, 24° for close-ups), looking slightly
  down (about 18°) at the diorama, like peering into a shoebox stage.
- Follows the goose sideways, lagging and covering only about 60% of his movement, within limits.
- Leans a little towards the pointer so the depth reads.

---

## 8. Poopy Goose (character rules)

These rules are fixed. Changing them needs the creator's sign-off.

- **He is drawn to his model sheet, and the logo is its master.** His vector art lives in
  `source/goose/`: the front view is traced from the logo (`tools/trace-goose.html`), so it matches it
  exactly; the 3/4 and side heads are drawn to match it (same outline weight, colours and shading). New
  views, faces and poses are drawn to the sheet (`tools/goose-model-sheet.html`) and checked against the
  front. Don't restyle him or drift from the logo: when unsure, match the front view. The site still
  uses the pixel cut-out (`site/assets/goose-sprite.png`, from `tools/make-goose-sprite.html`).
- **Views and faces.** Front (face on), half turn (15°, the front's face bent round his head), 3/4 (30°)
  and side, all facing right. Each has eyes open, blink and honk; the front also has the logo's wink and
  scared (dying, in the game),
  and the 3/4 view has the eating faces (gape, bite, two chews and a gulp) and the peck (neck craned far
  up and forward, bill shut, eyes wide).
  His everyday face has both eyes open; the wink is an expression.
- **Head turn (game).** Standing he faces us. On the move his head turns to the 3/4 view, passing
  through the half turn for a moment as he sets off and stops (about 0.12s each way).
- **Legs and feet are the exception.** They are drawn in the logo's style (thick outline, orange, lighter
  top, toe lines, the far leg a shade darker) so he can walk. They should match in style, not exactly.
- **He is a flat paper sticker.** He never becomes a 3D model.
- **Turning is a paper flip.** The sheet spins half a turn around his body's centre in 0.34s with a
  smooth ease and a small hop (about 9% of his height). It darkens slightly as it goes edge-on (up to
  28%), like card catching the light. Facing left shows the reverse of the sheet.
- **He only walks the way he faces. No moonwalking, ever.** At an edge or obstacle he flips round and
  carries on the other way.
- **Walk cycle:** 8 frames per stride. Each leg is planted and slides back while the other swings
  forward with a lift; the heel peels up at the end of the push. His body bobs up as each leg passes
  under him and rocks slightly foot to foot. Move him at the speed his feet travel, so planted feet
  don't slide (about 0.34 of his height per second at the site's stroll; in the game the legs cycle
  faster as he speeds up, still at the ground's pace).
- **Run (game):** a cartoon scamper in the same 8-frame cycle: long reaching strides (each foot travels
  180 logo px either side of its hip) with high knees (lifting 86), toes pointing down as a foot pushes
  off and lifting as it reaches forward, and a hop between steps where both feet are off the ground
  (each foot is planted for 40% of a stride). His body rides up on his toes (lifted 24 px), lowest as a
  foot lands and highest in the hop (bobbing just 8: more reads as jumpy at a run's pace). His near wing
  swings like an arm against his near leg, hanging a little down from the shoulder and swinging about
  18° either way: back as that foot lands in front, forward as it pushes off. The game plays the run at
  16 poses a stride (the 8 frames and an in-between halfway between each), so it stays smooth at speed.
  On top of the frames he leans into the run (about 6°), squashes about 1.5% as each foot lands and
  stretches in the hop: lively, but calm enough to read as a run, not a jitter.
  Holding a direction, he waddles off and breaks into a run after about 0.4s, with a cartoon scramble:
  his legs churn at 6 strides a second, far ahead of how fast he's going, and settle to the ground's
  pace over 0.5s. After that it's paced to the ground like the walk.
- **Neck wobble (game):** always, standing about or on the move, his neck wobbles gently like a tall
  jelly on a plate slid from side to side. Its base leads and each bit higher up lags behind (the top
  0.3 of a sway behind the base), so the sway travels up his neck as a wave; his head is carried along
  as one piece, fixed to the top of his neck, and tips about its middle back against the pull (2.5°).
  It sways about 2 cm either way, one back and forth every 3.3s, and settles while he eats or pecks.
  It's done live, by bending his paper across his neck, not drawn into the frames, so it stays smooth.
- **Tail shake (game):** standing about facing us, every 4–9s he gives his pointed tail (behind his
  wing's tip) a quick little shake: three flicks up and down about its base in 0.45s, swelling and
  settling, up to 4°. Bent live across his paper like the neck wobble. Doing anything else, it waits.
- **Skid (game):** let go of a run, or push the other way, and he skids briefly to a stop before turning:
  still facing forwards, body sunk, both feet braced out in front with the toes up, the wing out, and the
  sheet leaning back about 8°. Never a moonwalk: he only turns once stopped.
- **Jump (game):** a snappy arc: about 0.4s up to the top, quicker down, with a moment's hang at the
  top while jump is held. He stretches 8% as he takes off with one wingbeat. Rising, his legs trail
  back from the push-off with the toes pointed and the wing a little up; from near the top he falls
  with his legs dangling and reaching forward, toes up, the wing half up. Landing, he squashes (up to
  14%, less for small drops) and springs straight back.
- **Idle:** blinks for 0.14s every 2–5 seconds. Pauses at the ends of a walk (0.8–2.2s), sometimes honks.
- **Honk:** bill open for 0.65s with a slight squash-and-stretch (6%) and a "HONK!" speech bubble that
  pops in above his head on the side he faces, holds, then folds away (1.1s total). In the game it's
  bigger: his neck stretches up (face on) or bends forward in a curve towards where he's pointing (turned,
  his head reaching well past his chest), his eyes widen (30%) and his brows
  lift, his bill stretches out into a trumpet (face on, a round open bell; turned, a long narrow pipe with
  a flare into a bell, reaching about twice the bill's length), and the sheet stretches up
  6% rather than squashing.
- **The Drop (plop):** on the site, tap him and he honks and leaves a plop behind him (opposite the way he faces). In the game
  he leaves it without a honk or the honk face.
  Plops pop in, stay a few seconds, then shrink away. Few on screen at once (the site keeps 6). A plop
  (`drawPlop` in `site/paper-art.js`) is a low splat, not a swirl: rounded lobes stepping down to each side
  (no spikes), its dome pulled up into a single peak flicked over to the right, and one round droplet flung off
  to the left. The peak is the pale cap, fading down into the olive body through the halo with no ink between
  them; the ink goes round the outside only. White googly eyes ringed in thin ink, glancing down, tummy-pink
  cheeks and a small ink smile on the splat. It's pleased with itself. Its other frames (`drawPlopFrame`,
  `PLOP_FRAMES`) keep the same rules, each with its own face: **falling**, a fat drop with the peak streaming up
  behind it, wide eyes looking down and a little "o"; **squashed** on landing, a wide pancake of lobes with
  the peak pushed down to a nub, eyes screwed shut (> <); **splashed** the instant after, flat in a puddle
  with round-headed splashes (never spikes) and drops flying off, eyes crossed and a wobbly mouth;
  **splatted on a wall**, face on, a ring of rounded lobes with two drips running down, eyes on its drips and
  a flat mouth; and **trodden flat** (Bill stepped in it), a low puddle risen round his feet with two lumps
  pushed up either side, eyes screwed shut. Then **peeling** off the ground like a sticker as it goes, instead
  of shrinking (Nick, 2026-11-20): a corner lifting first (the droplet's side), then the fold run right across
  with most of it over. Its back is plain paper (`#EFE8D4`), inked round, shaded darker where it bends and
  casting a soft shadow on the front; once off the ground it flutters up, turning over and tilting, and pops
  away. Getting back up from the splash has no frame of its own: in the game it squashes and stretches back up
  to sitting, springing up from flat past it and wobbling down. Every frame takes a food's three colours (`PLOP_FOODS`: plain, golden, blueberry); a new
  food is a new row there. In the
  game a plop is a standing cut-out (about 0.4 m tall) just behind his lane: it pops in at his tail, falls
  to the ground, and stays 6 seconds (a small step to land on, a weight sitting on a switch; the birds
  walk straight past it) before peeling off like a sticker. Up to 3 are out at once. With nothing in him (game) he
  toots instead: eyes squeezed shut, tail up, and green stink (`#B5C26A`, shade `#9DAE52`, lines between its
  billows `#7F8F3C`) shoots straight back from his tail in a narrow jet and balloons into a little mushroom
  cloud lying on its side, its cap rolling over on itself, rising and bending its stem up, before it pinches
  off, spreads and fades (about 2.6s). It's drawn as one cut-out with the usual ink and sticker border, and
  it's the one cut-out that fades: it's a cloud. Still cute, never gross: no stink lines, no brown.
- **Eating bread (game):** the bread lying about a level is **breadcrumbs**, torn chunks (crumb `#FBEBC8`
  with a few air holes, crust `#D9964F` along an edge or two, jagged where they tore) hanging a little off
  the ground, drawn like the chunk in his bill when he bites. They come in **four shapes**: a corner (crust
  along the top and one side), a long strip off the crust's edge, a round nugget capped with crust and a
  wedge torn across from corner to corner. Each is mirrored or not and tilted up to 12°, and no crumb
  matches the one beside it, so a row never looks stamped out. Bill tosses a **blueberry scone** (`drawScone`;
  it was a slice of bread, which the story keeps): round and rough all over, sitting a little squat, bake
  `#E2A55C` shaded `#C98543` round its bottom with a light top `#F3CF8E`, freckled and cracked in the shade colour,
  and studded with inked blueberries `#4E4C86`, each with a little star of a crown and a shine `#8E8CC4`. No face:
  food in the game has none. Facing bread and pressing Eat, he stops and turns his head to it
  (3/4) and gapes
  comically wide, jaws thrown open on a mouthful of big, square, shiny white human teeth, the dark of
  his mouth held between the jaws, eyes wide, shuffling to just the right spot
  (0.3s). His neck shoots out and down like a swan's, stretching up, over and down so his head tips
  forward onto the bread where it sits, leaning in (0.17s); he bites it there, a chunk in his bill and
  crumbs flying (0.2s); and pulls back upright holding it (0.1s, then 0.3s held up). He chews twice with
  his cheek puffed out, the second chew baring his teeth (0.72s), then gulps: a lump bulges down the
  front of his neck in three steps, eyes shutting, satisfied, at the end (0.54s). About 2.4s in all.
  A crumb he bolts down: a quicker gape (0.2s) and hold (0.15s), no chews, then the gulp, about 1.4s. A heap of
  seeds he bolts down the same way, his bill clamped on a beakful of sunflower seeds (dark, a cream stripe each,
  sticking out where the chunk would) with a couple flying off, never a chunk of bread. A jelly (game) he slurps down
  the same way, his bill clamped on a quivering lump of raspberry-red jelly (`#E0505C`, deeper underneath `#B8303E`, a
  lighter flute `#F28A8E`, a white shine `#FFF6F2`) bulging out above and below it, wobble lines beside it and two red
  droplets flying off; the plate stays behind on the ground. A beakful of blueberries (game) he munches like a
  scone, his bill clamped on five plump blueberries bulging out of it (each with its bloom shine and crown) and two
  flying off, then chews; the bush stays behind, picked. Porridge (game) he takes in two big gulps, a thick beige dollop
  clamped in his bill and drooping off it in two fat drips; the bowl stays behind, empty. From a bowl that's too hot he
  comes straight back out with his bill wide open; one that's too cold he pokes, and leaves. Bill's blueberry scone
  (game) is eaten like the slice was, but what he bites off is a craggy chunk of scone (scone bake `#E2A55C`, a
  paler torn end `#F6DDAA`, a blueberry or two in it) with scone crumbs and a blueberry flying off. A can of beans
  (game) he grabs by its top end, the can sticking straight out of his bill along it; biting it he **cracks it open**
  (burst lines off his bill, a spurt of sauce, the ring pull flying off), pulls back holding it open (a drip of sauce
  down his bill), then **chugs it**: his neck leans back a little and his head tips right back (62°), eyes shut, the
  can upended over him, a gulp going down his neck each frame, three rounds of three (0.13s a frame). Done, he tosses
  the empty can over his shoulder, spinning, and it clatters down and pops away. **Every food
  gets its own bite:** he's never drawn holding bread while eating something else.
  Gaping he stretches up, biting he squashes. With nothing in reach he snaps at the air.
- **A page in the face (game):** GAME.md section 21. A newspaper page blown into his face wraps round his head, a
  crumpled ball of newsprint with a corner flapping, and he stands stopped under it, turned, struggling (swaying) for
  0.55s. Then he **raises his near wing to his cheek** to grab it and flings it back over his shoulder with the wing
  up behind him (his flap's frame), 0.3s in all, and it tumbles away on the wind. Bill grabs his with his fist (his
  cough's frame) and flings his arm up.
- **Flap:** the near wing lifts from the shoulder (about 26°) with little hops, for 0.9s. In the game
  it's a full wingbeat, five a second: up (about 51°), middle, down (about 18° below, with the body
  pushed up a little), middle. A jump gets one beat, the mid-air flap three, and holding on after the
  flap keeps the wingbeat going as he glides down.
- **Personality:** sweet face, zero manners. Round of belly, means well. Mostly.

### Character file (canon)

| | |
| --- | --- |
| Class | Agent of chaos |
| Home | The pond (allegedly) |
| Likes | Bread, puddles, picnics |
| Signature move | The Drop |
| Stats | Honk 9 · Waddle 4 · Charm 10 · Aim ??? |

### Bill (character rules)

The goose's partner in co-op: a deadpan mallard, the straight man who has seen it all and is unimpressed by
every bit of it, the goose most of all. These rules are fixed; changing them needs the creator's sign-off.

- **He is traced from the creator's drawing, and it is his master.** `source/bill/bill-sketch.jpg` is to
  Bill what the logo is to the goose: `tools/trace-bill.html` traces it into `source/bill/bill-34.svg`
  exactly, and everything else is drawn to match it (`source/bill/rig.js`, `tools/bill-model-sheet.html`).
  When unsure, match the drawing.
- **The look.** A green mallard head (`#2B6241`, darker `#174533` on its far side and under the chin,
  lighter `#4C865E` sheen on top) with a small tuft; a long grey-brown neck and body (`#92877E`, wing
  shading `#6E6262`); a pale speckled belly (`#C6C6C6`, shade `#A6A4A7`); a dark maroon patch on his back
  (`#50282A`); green tail curls; a flat orange bill (`#A96226`) and big orange webbed feet (`#D8792D`).
  The goose's ink and outline weight, and his sticker border.
- **The grump.** Thick, flat lids pulled low over half-round pupils, a flat bill with a frown at the corner
  of the mouth, and, standing about, his wings crossed over his chest like folded arms. He never smiles.
- **Head turn (game), like the goose's.** Standing about he faces us: his head keeps exactly its shape from
  his master, and only his features turn to face us: his lids low and scowling (tipped down at their inner
  ends) over half-round pupils either side, his bill seen end on between them (his own bill turned to face us:
  a round dome where it meets his face, flaring out and down to a wide round end, the groove along its top,
  two slanted nostrils, a lip of his lower bill under its
  mouth's line, set in a frown), a darker green under his chin. On the move his head turns to his
  master's 3/4, passing through a halfway frame (his eyes and bill slid towards the way he's turning).
  Coughing and tossing a scone he keeps his head turned aside. The paper flip still turns him round. His body
  stays as traced.
- **Poses.** Wings crossed (standing about) and wings folded at his sides (moving: a torso drawn to match
  the master under its head, neck, tail and feet). Walking, running and skidding, his near wing is an arm
  like any bloke's out for a jog: his crossed pose's hefty bicep, hung from high on his chest right under his
  neck (melting into it, no seam), bent at the elbow to a thick feathered forearm and a mitten fist (feather
  tips curled under as knuckles, a thumb feather over the top).
- **Faces.** Grumpy (the master's), blink (the lids come down), The Stare (lids up, eyes open flat and wide
  on pinprick pupils), rolling his eyes (whites showing, pupils rolled up under the lids, for the Bread
  Toss), scared (game: dying and in a co-op bubble, face on: his tuft standing on end in three spikes, his lids
  shot right up and tipped worried, his eyes popped round on pinprick pupils, a wobbly line along his bill: not
  the goose's sweat, his own), coughing (lids shot up, eyes popped wide and round on small pupils, his bill dropped open on his
  mouth `#B83A2E`, tongue and uvula `#F07C70`), shifty glances left and right (face on: his pupils slid to one
  side under his scowl, his face turned partway after them), brows up, cross (both lids lifted and scowling
  harder over open round eyes) and chewing (for the opening storybook; the master's 3/4 look, deadpan: his bill
  dropped open 13° on a lump of bread `#F6D999` with a crust edge `#C98A3E`, then shut with a crumb or two at its
  corner).
- **Motion (game).** He walks and runs the goose's gaits (the same strides, lift and bounce) on his own
  short legs and big feet, pumping his arm against his near leg from the shoulder (it hangs from a little below
  the base of his neck, leaving room for the backpack's strap over his shoulder. Walking it swings about 13°
  either way; running it pumps harder back, 29°, but forward only to where it hangs at rest, so his upper arm
  never rides up against the strap; skidding to a stop he throws it forward about 13° for balance. In the air he flaps his real arm, not a
  wing: the same arm held straight (the rig's `flapArm`, forearm in line with his upper arm to the fist, its
  feather tips trailing), always pointing back behind him and beating up and down a little: from about 55° on
  the downstroke to about 100° (a little past level) on the upstroke, held out behind rising and a little
  higher falling. For the Bread Toss he rolls his eyes, reaches back over his shoulder, arm straight, his fist
  down in the top of the backpack where the rider's head pokes out, brings a scone up out of its top in his
  fist (held from underneath, at 0.6 of the size it lands) and flings his arm, straight, forward as it goes. He blinks only standing about. Caught in the goose's
  stink he coughs like a very proper duck: standing, his arm comes up from his shoulder (his running arm,
  raised, upper arm out in front) to a fist a short way in front of his open bill, and his uvula swings back at each hack and forward again. Standing about facing us, every 5–11s
  he either looks about, paranoid (a darting glance one way, then the other, each held a moment, his body
  jolting about 2° after each), or puts his brows up, cross, for 1.3s; never both at once. Stepping in a
  plop, he treads it flat round his feet (the plop drawn in front of them, so they look sunk in it) and stands
  stuck a beat, wide-eyed (the cough's popped eyes, bill shut). Then, brows up and cross, he flings it off his
  foot: kicked out in front at us, the foot turned sole on (the web fanned out, toes spread, bigger for being
  nearer), snapped one way and the other about 7 times a second with a swish mark either side, his body
  jerking about 2.5° with each snap, for 0.6s. For three steps after he walks at about half pace, flinging that
  foot the same way each time it rises, and it leaves prints in the plop's colour. A plop landing on him
  splats over his head (a lobed lump with the plop's dazed face on it, dripping down the back of his head and
  between his eyes) and a few spots on his body. He squashes under it, wide-eyed, his arm flung up and back, for 0.4s; gags twice
  over 0.6s, hunched forward, eyes screwed shut (> <), bill dropped open on his tongue, fist up as when he
  coughs; then shakes it off like a duck drying off for 0.7s, eyes screwed shut, his arm thrown out behind him and flailing up and down, his whole body
  thrown one way and the other (frames tilted 6–10°, plus a 7° sway five times over), swish marks either side
  and the goo flying off him in drops and one last lump (still wearing its face). All goo on him is drawn with
  `drawGoo` in the plop's colours, on its own sheet a food laid over his frames, so it matches what the goose
  ate. **A bean toot** (game, GAME.md section 15) gets him worse than stink: he throws up in his mouth for 0.55s,
  hunched forward (7°), eyes popped wide and round and watering (a pale blue line under each, `#9FD3E6`, a tear welling
  at its outer corner), his cheek puffed out in a round green ball behind his bill and his lower bill bulging, shut tight,
  a bead of sweat, his fist up at his bill; swallows it back down for 0.3s, eyes screwed shut (> <), a round lump going
  down his neck with three little lines by it; then gives the goose a long flat glare for 0.65s, his wings down, lids
  dropped low over slivers of pupil and scowling hard, a crease under each eye. He stands still for all of it. In the
  backpack he retches (the same face, 0.85s), then glares on with his grumpy look.
  ate. The game's frames are exported from
  his rig by the game repo's `Tools/ArtExport/bill-frames.html`.
- **Bill's backpack** (`drawBackpackBack`, `drawBackpackFront`, `drawBackpackStraps`): one backpack between the
  two birds. Solo, the bird the player isn't playing rides in it on the other's back; whoever's carrying wears
  it, and with nobody in it Bill does: it's his, and where his scones come from. A sensible canvas rucksack,
  about 0.42 m tall: sage `#AFC8A1` shaded `#8FAE80` down its near side, the dark inside of its top `#5E7A55`,
  wood-brown straps `#9A6A4A` with dashed stitching and sunny `#FFC56B` buckles; a front pocket with its own
  flap and buckle. Open, its top is a rolled rim with the flap thrown back down its far side; shut, the flap's
  strapped down over it on a crust of bread poking out of the near corner. It's worn resting on the
  bird's back, snug against the back of its neck with its top by the back of its head and its bottom tucked
  behind the wing, and only its strap crosses in front: one band from the bag, low over the base of the neck
  (in front of the shoulder, never arching up over the back) and down the side of the chest to the belly,
  buckled on the way. Each bird has its own strap and spot (`STRAPS` and `BACKPACK_WORN` in paper-art.js), and
  it rides on the bird's back, bouncing with its body as it walks and runs (each bird's bounce a frame is
  exported as `goose-bounce.json` and `bill-bounce.json`). Standing about, the birds' heads turn to face us
  but their bodies stay side-on, so it's worn the same way then too. On Bill, the strap sits high over the top of his shoulder (buckle and all), covering
  the joint, and runs down his chest a little in front of his upper arm, clear of it however he swings. His
  shoulder joint never shows in front of the strap, but his forearm and fist swing over it as he pumps his arm
  (his arm exported alone, with the round of his shoulder about the joint cut away, as `bill-arm.png`, to lay
  over the strap; where that round's edge ever crosses the strap it's inked, so the strap tucks under his
  arm's outline rather than seeming to slice through his shoulder). Standing about with his wings crossed he
  wears a second strap ('bill-standing') that comes straight down his chest at the back, by the shoulder
  nearest the backpack: his crossed arms lie over it, it going behind them at the top of his forearm's outline
  and its end showing below them. Which strap each of his frames wears is exported as `bill-straps.json`. With
  his arm raised (flapping, coughing, the Bread Toss) it hangs from about 6 cm lower on his chest, so his
  shoulder isn't up by his neck, and his whole arm is in front of the forward
  strap, his upper arm's outline inked all round where it crosses it. In the game the bag stands a hair behind the wearer and the strap
  (then Bill's arm) a hair in front, turning with it. The rider pokes only its
  head out of the open top, drawn from its own rig at about half size (the goose's head about 0.31 m, Bill's
  about 0.27 m), between the bag's back and front: the goose looking about, blinking, glancing back behind him (his 3/4 head
  turned round), up (tipped 16°) or at us (his front, raised to sit as high), or delighted (his front with his eyes
  squeezed into the logo's happy arcs); Bill grumpy, blinking,
  rolling his eyes, coughing or retching (a bean toot); either ducked down so only the top of its head and eyes show (in the game, landing
  hard, or under anything low over its head). Exported by the
  game repo's `Tools/ArtExport/backpack.html`. Stay (game): the rider hops out of the top in a 0.45 m arc over
  0.35 s, landing up to 1.1 m behind its carrier, and the bag (now shut, on Bill) pops onto Bill's back halfway if it
  wasn't there already; picked back up, the waiting bird hops into the top of the bag in a 0.5 m arc over 0.3 s,
  following it, and the bag pops on with it in. Co-op works the same way: a player joining has their bird hop out of
  the top and land behind, and one leaving has theirs hop into it, from further off covering 9 m a second in a
  longer, higher arc.

| | |
| --- | --- |
| Class | The straight man |
| Home | The pond (he was here first) |
| Likes | Quiet. Order. Not being honked at |
| Signature move | The Stare |
| Stats | Stare 10 · Patience 3 · Charm 2 · Smiles 0 (Proposed by Claude, 2026-12-05, for the site's character file) |

On the site (`#bill`, under the goose's file and mirroring it), he stands about on his own grass disc wearing his
backpack, shut, as in the game with nobody in it. His frames are the game's own (`bill-frames.png`, `bill-arm.png` and
the backpack's sheet), laid out the way the game wears the bag (the bag behind him, his frame, the strap, his arm on
top) into `site/assets/bill-sprite.png` by `tools/make-bill-sprite.html`, so re-export them in the game first when
his art changes. He blinks, and every 5–11s looks about or puts his brows up, as in the game. His buttons are Stare
(his Stare face for 1.6s under his "…" bubble; tapping him does it too), Flip, Look about and Toss: the Bread Toss
as the game plays it, at 1.5 times as long so it reads on a page (reaching back into the bag 0.18s, pulling a
blueberry scone out until 0.36s, then the throw frame for 0.53s, swinging forward 10° and back over 0.38s). The
scone (`drawScone`, a little bigger than the one in his fist) leaves his fist spinning, in a 0.55s arc onto the grass
the way he faces, with a little squash as it lands; it sits 6s, then pops away, four at most.

### Phil D. Bin (character rules)

The park worker who bins a bird that gives up (GAME.md section 5: crumple and bin), and the game's first person seen
up close. The same Phil turns up in every world, which is the joke. Drawn by the game repo's
`Tools/ArtExport/giving-up.html`, at the props' 300 px a metre.

- **Look:** big, round and unhurried, about 2.5 m tall in the game (a goose comes up to his hip). A hi-vis vest in
  the goose's `orange` with two `cream` reflective stripes, open at the neck on a navy (`#26394E`) shirt; a navy cap
  with its peak out over his eyes and a `sunny` badge; olive work trousers (`#6B7A5A`), brown boots (`#7A5040`). A
  big round face (`#F0C29A`, nose and ear `#E3A27E`), a bushy brown moustache (`#7A5040`), a pink cheek, and
  **heavy lids**: he's seen it all. A pencil stub in his vest pocket.
- **Two ways round.** **Leaning in** (for the ball): his upper body from the waist, **face on** to us, a white
  **name tag** on his chest, his full name "Phil D. Bin" in navy Baloo 2; his reaching arm is left off the drawing (one frame reaching on
  our right, one on our left), the other hanging at his side. **Standing** (at the flag): side on, turned towards the
  way he walks (right; the game flips him with the paper flip). Either way his reaching arm is a piece of its own,
  held straight out from his shoulder with his fist round the picker's `sunny` grip, so the game can turn it about
  his shoulder to aim.
- **The litter picker:** a silver shaft (`#C9D1D6`, its underside `#A7B2B9`) with orange rubber tips on its jaws. Its
  shaft is a piece cut square at both ends, stretched as it **telescopes**, up to 6 m.
- **Motion:** leaning in, he slides in from the side of the screen nearer the ball (0.4 s, overshooting a little),
  6.5 m in front of the camera with his waist at the screen's edge low down, **tipped in 24°**, so he's big and close;
  the picker reaches into the scene along the camera's line of sight to the ball (0.4 s), so on screen its jaws close
  on it, snaps shut, draws back (0.4 s), and he slides back out with the ball (0.35 s, easing out). At the flag he's
  already standing there at the cut (in co-op, by a bin near the bird still playing, he pops up like any cut-out); tossing, his arm swings up in 0.22 s and the ball flies in a spinning arc for
  0.55 s; then he turns his back and, after a beat (0.25 s), shrinks away where he stands like a
  cut-out leaving: he never walks, so never through the level. Standing, he blinks every 1.6-3.5 s.
- **Voice:** none. He just does his job.

| | |
| --- | --- |
| Name | Phil D. Bin |
| Job | Keeping the park tidy. Birds included |
| Likes | A clean path. A good throw |
| Signature move | The toss |

---

## 9. Voice and copy

**Tone:** warm, playful, a little deadpan. Short sentences. Goose puns are welcome when they're
light; one per line at most. Cozy chaos, never mean, never gross.

**Patterns to reuse:**
- Goose words replace everyday ones: *to be honked* (announced), *the flock* (the community or mailing
  list), *hatching* / *in the nest* (in development), *waddle along* (follow along), *honks* (updates).
- A plain statement, then a wink: "Poopy Goose means well. Mostly." / "absolutely not to be trusted near
  a freshly washed car."
- The rhythm loop: **Honk ✦ Waddle ✦ Plop ✦ Repeat**.
- Headline shape: two short lines, the second with the twist: "One goose. / Zero manners."
- Buttons are eager and short: "Count me in", "Join the flock", "Meet the goose", "Honk", "Flip",
  "Waddle", "Flap".
- Friendly states: loading "Honking…", success "You're in the flock!", input error "That email looks a
  bit scrambled. Try again?", failure "Something went sideways." followed by what to do next, a check
  "to make sure you're not a robot goose."
- Footer-style asides: "Made with bread crumbs and questionable decisions." "No spam, just goose."
- In the game, deaths are **mishaps**, counted proudly, never as a scolding. The results card's line
  under them is a deadpan aside that gets drier as they pile up: "Not a feather out of place." (none),
  "Only a little worse for wear.", "Bill has notes.", "Means well. Mostly." (lots).
- Button prompts in the game put the glyph first and never say "press", "click" or "tap", so they read right
  on any device: "[X] Honk at paper.", "[A] to jump".
- **Signs in the game** are deadpan, with a dash of sarcasm or goofiness: a plain statement, then a
  sideways look. "Nothing here. What were you expecting?" They can tease the player a little, the way a
  friend would; never mean, never scolding.

**Avoid:** crude words for poop (it's "the Drop", "a plop", "leave your mark"), sarcasm with a sting (a
sign's light tease is fine; mocking the player for failing isn't), long paragraphs, exclamation marks on
everything (one big one: "HONK!").

---

## 10. Assets

| File | What |
| --- | --- |
| `source/logo.jpg` | The master logo; the goose's model sheet is traced from it |
| `source/goose/` | The goose's vector art: front (traced), 3/4 and side heads, front extras, and `rig.js`, which puts him together for any view and face |
| `source/bill/` | Bill's master drawing (`bill-sketch.jpg`), its trace (`bill-34.svg`) and `rig.js`, which puts him together for a pose and face |
| `site/assets/goose-sprite.png` | The goose cut-out plus his moving pieces (wing, blink, open bill) |
| `site/assets/goose-head-sticker.png` | Head sticker, used as the brand mark and favicon |
| `source/logo-software.webp` | The brand logo, "Poopy Goose / SOFTWARE" (the company's registered name; "Studio" is reserved in Nova Scotia), cut out with its white sticker border. Redrawn by Gemini from the original, so its goose differs a little from `source/logo.jpg`, which stays the tracing master and still reads STUDIO |
| `site/assets/logo-*.png/.webp` | The brand logo at web sizes, and the share image `site/og-image.jpg`; `tools/make-logo.html` makes them all from `source/logo-software.webp` |
| `site/assets/goose-paper.png` | A still of the paper goose |
| `site/paper-art.js` | Palette, goose drawing (legs, walk cycle, sticker border), all scenery art |
| `site/paper-diorama.js` | The paper world: island, pond, standees, camera, goose behaviour and timings |
| `site/styles.css` | UI tokens and components |

---

## 11. Carrying it into Unity

The game is built in Unity. How the pieces above map across:

- **Colour:** enter the hex values as-is in Unity's colour pickers (they are sRGB; Unity converts them
  when the project uses Linear colour space). Import art textures as sRGB.
- **Cut-outs:** sprites or quads with an **unlit** shader (URP `Unlit` or `Sprite-Unlit-Default`), alpha
  clipping at 0.4, rendered on both sides (Render Face: Both). Set each sprite's pivot at the bottom
  centre where it touches the ground. For the goose frame (600×780), the feet are at y 746 from the top,
  so the pivot is (0.5, 0.044).
- **Outlines and sticker borders are baked into the textures**, as on the site, not added by a shader.
  This keeps them exactly like the logo. Export new art with its border already on.
- **The flip:** rotate the goose's Y by 180° over 0.34s with smoothstep, add the hop
  (sin(π·t) × 0.088 × his height), and multiply the material colour by 1 − 0.28·|sin(Y rotation)|.
  A two-sided sprite shows the mirrored drawing from behind, which is exactly the facing-left look.
- **Frames:** the game exports the goose's frames with its own page (`Tools/ArtExport/goose-frames.html`
  in the game repo): the vector art from `source/goose/rig.js` on the legs from `site/paper-art.js`, with
  the sticker border added. Idle, blink, honk and flap face on; the walk and run cycles (each also
  honking), the skid, and idle, flap and honk for moving through the air in the 3/4 view; idle and honk
  in the half turn. Then animate them with the timings in section 8. Keep the rule: he only moves in the
  direction he faces.
- **Ground:** an extruded blob mesh: unlit grass texture on top, a simple lit material (`#F2E4CC`) on
  the bevelled sides. Ground decals (pond, blanket) are flat unlit quads just above it. Plops stand up
  as cut-outs, since the birds can stand on them.
- **Shadows:** blob-shadow decals (soft radial brown, 32–40% opacity), not real-time shadows.
- **Lighting:** a warm ambient (sky white, ground `#D8C8AE`) and one warm directional light from upper left.
- **Camera:** perspective, FOV 28 (close-ups 24), pitched about 18° down, following the goose
  sideways at ~60% with smoothing.
- **Fonts:** Baloo 2 (800) and Nunito (400, 800) as dynamic TextMeshPro font assets (both are OFL), with
  the button glyph sheet as a TextMeshPro sprite asset, so menus print glyphs inside their words.
- **UI:** pill buttons with ink borders and hard ink drop shadows (9-sliced sprites drawn at twice a 1080p
  screen's size), the press and hover offsets from section 5, cream and paper panels, orange for the
  primary action, on overlay canvases laid out for 1920 × 1080 and scaled to the screen's height (section 5:
  Menu, Settings card, Slider, Join tag, Level name card, Paper fold). The title screen is the diorama itself, live.

---

## 12. Sound

The world is made of paper, and it sounds like it. Nick sources the game's sounds and music; the list of
everything needed, with where each came from, is `AUDIO.md` in the game repo.

- **Music: plucky and acoustic.** A small, warm ensemble: ukulele, acoustic guitar, pizzicato strings,
  glockenspiel or celesta, a woodwind or two, and hand percussion (woodblock, shaker). Bouncy, never
  frantic, with room for a comic beat. Cozy chaos with grown-up wit: it could be a clever indie film's
  score, not a toddler's TV show.
- **Sound effects are paper or a real honk.** Everything physical is card and paper: footsteps are soft
  paper pats, turning is a card swish, flips are crisp card flips, landings are pats, menus are paper
  ticks and page turns. The one exception is the honk: a real goose, cleaned up and comic.
- **Cute and implied:** the plop is a soft "plop" and the toot short and squeaky, never gross (section 1).
- **Bill is deadpan in sound too:** dry and minimal, a flat "hmm" at most. His cough is three proper
  little hacks.
- **Warnings cut through:** a sound a player relies on (the koi's tell, a frozen thing about to thaw) is
  clear over the music, and always has a visual tell as well, so the game plays with the sound off. In the
  game the music and ambience dip to 55% under one, and it's never cut off to make room for another sound.
- **The storybook has its own score:** a gentle, plucky piece under every page of the picture book, crossfading
  briefly into the level's theme as the book drops away.
- **Night and weather** keep the same instruments, softer and sparser.
- **The world is flat, and so is its sound.** Nothing is placed in 3D: a thing pans with where it is on screen
  (up to 60% to a side) and fades out by half a screen beyond the edge.
- **Repeats vary:** a sound heard often has a few takes and is pitched a little differently each time (up to
  10-12% for footsteps, 4% for the honk, so he stays himself). A big sheet of paper flips lower than a small one.
- **Pausing is quiet:** the world's sound and the music stop where they are, and only the interface sounds. The
  exception is the Settings card, opened from pause: the music and ambience play under it, so a change can be
  judged, then pause again when it closes.
- **The player's volumes** are music, ambience and sound effects (interface sounds go with sound effects), in ten
  steps, each playing at its share of full volume squared. A step of sound effects is heard as a honk; a step of
  the others as a paper tick, over the music or ambience it just changed.
