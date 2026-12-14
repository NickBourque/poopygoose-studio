# Poopy Goose Software

The landing page for [poopygoose.studio](https://poopygoose.studio): a cozy-chaos game about a very cute
goose with a very bad habit. The page is a static site (HTML, CSS and JavaScript, no build step). Its
hero is a small paper diorama, made with [three.js](https://threejs.org), where Poopy Goose waddles about
as a flat sticker, Paper Mario style.

The look, motion and voice (for the site and the game) are written down in [DESIGN.md](DESIGN.md).

## Run it locally

The site needs a web server; opening `index.html` straight from disk won't load its scripts. From the
repo root on Windows:

```
powershell -ExecutionPolicy Bypass -File tools\serve.ps1
```

then open <http://localhost:8765/site/>. Any static server pointed at the repo root works for the site
itself, but the dev pages in `tools/` save their output through `serve.ps1`.

## What's where

| Path | What it is |
| --- | --- |
| `site/` | The website. Deploy this folder. |
| `site/paper-art.js` | The paper art: the goose (head and body cut from the logo, plus drawn walking legs) and the scenery. |
| `site/paper-diorama.js` | The 3D paper world: island, pond, camera, and the goose's walking, turning, honking and flapping. |
| `site/assets/goose-sprite.png` | The goose sprite, generated from `source/logo.jpg` (see below). |
| `site/assets/bill-sprite.png` | Bill for his character file: the game's exported frames of him (standing about, and the Bread Toss), wearing the backpack, laid out by `tools/make-bill-sprite.html`. It reads the game repo, checked out next door, through `serve.ps1`'s `/game/`; re-export Bill and the backpack there first, then run it again. |
| `site/main.js` | Sign-up form, the move clips, the press kit's Copy buttons, footer year, header shadow. |
| `site/robots.txt`, `site/sitemap.xml`, `site/llms.txt` | For search engines and AI assistants (see "Search and AI"). |
| `site/devlog/` | The dev diary: its list (`index.html`), one folder per diary, their stickers (`img/`) and the RSS feed, which also holds each diary's email (`feed.xml`). |
| `site/press/` | The press kit: its page, `fact-sheet.txt` (the same words, for the zip), the stills and clips (`media/`) and the zip of everything, made by `tools/make-press-kit.ps1` (see "Press kit"). |
| `site/worlds/` | The worlds page: each world, its levels and its paper trick, in the main nav. Its screenshots are the press kit's (`press/media/`) and its sticker strips (`img/`) are the game's map stickers (`Map/stickers.png`, `stickers-park.png`). Like diary #002, it shows The Picnic Park only up to its first two levels, and names no world past it until one is announced; when a level or world is built, add it here. |
| `site/about/` | The about page: who makes the game (Nick, part-time around a full-time job; tools beyond Unity stay unnamed), what the studio cares about (GAME.md's pillars, in the site's voice), why paper, and where to follow along. Linked from every page's footer. Its pictures are the press kit's. |
| `site/404.html` | The page-not-found page, which GitHub Pages serves for any address that isn't a page. Every link in it starts at the site root (`/`), since it's shown at whatever address was asked for; so through the local server its styles don't load: check it on the live site. Not in the sitemap (it's `noindex`). |
| `site/papercraft/` | The papercraft: its page, the two-sheet PDFs (A4 and US Letter) and the sheets' previews, made by `tools/make-papercraft.html` (see "Papercraft"). |
| `source/` | The original artwork: logo (`logo.jpg`, the goose tracing master) and the brand logo (`logo-software.webp`), 3D render, turnaround video. |
| `tools/` | Dev pages for building and checking the art (open them through the local server). |
| `assets-3d/`, `image-to-3d/`, `explorations/` | The earlier 3D-goose experiments, kept for reference. |

## Rebuilding the goose

The goose's head and body come straight from the logo's pixels, so they match it exactly. If the logo
or the cut changes, with the local server running:

1. `tools/make-goose-sprite.html`: cuts the goose from `source/logo.jpg` and saves `site/assets/goose-sprite.png`.
2. `tools/make-paper-assets.html`: rebuilds the still images (`site/assets/goose-paper.png` and `site/og-image.jpg`).
3. `tools/paper-compare.html`: checks the goose against the logo, pixel by pixel.

`tools/paper-art-preview.html` shows every frame of the goose and every piece of scenery.

## Shared with the game

The game ([poopygoose-game](https://github.com/NickBourque/poopygoose-game)) is checked out next to this
repo, and its art export pages (`Tools/ArtExport/` there) read this repo straight off disk through its
local server (served at `/studio/`). So this repo is **upstream** for everything both of them draw, and a
change here reaches the game the next time its art is exported.

| Lives here (the game reads it) | Lives in the game (documented here) |
| --- | --- |
| `DESIGN.md`: how everything looks, moves and sounds, the site and the game | `GAME.md`: how the game plays (moves, rules, numbers, story) |
| `site/paper-art.js`: the ink, the palettes, the sticker border, the goose's legs, wing and walk cycle; the plop and the bread (breadcrumbs, the story's slice, Bill's blueberry scone, the golden loaf and its glints) and the cloud, which its props use; and the scenery (trees, bush, reeds, flowers, sun), which The Pond exports as it is | The other props' drawings (`Tools/ArtExport/props.html`), The Pond's own scenery and the heron (`scenery.html`), giving up's crumple, Phil D. Bin and his bin (`giving-up.html`), the results card, the plop HUD and the button glyphs |
| `source/goose/`, `source/bill/`: both characters' vector art and rigs | The exported sheets in `Assets/Art/`, and everything Unity |

Keeping them in step:

- **A change to the look goes into DESIGN.md**, wherever the work happens. A game feature with a look
  (a prop, a HUD, a character pose, a sound direction) is written up here in the same piece of work, and so
  is motion the game does in its own code with nothing to change here (the neck wobble, the tail shake,
  Bill's fidgets): its rule and numbers belong in DESIGN.md.
- **Change shared art here, then re-export it in the game** (its README lists each export page), and
  commit both repos together, with matching messages. A new pose or face in a rig is a new frame in the
  game's sheet, with its frame number set there too.
- **`site/paper-art.js` draws the site and the game alike**: a change to the goose's legs, feet or wing
  changes both. Undoing an experiment undoes it in both repos, the game's re-exported sheets included.
- **Draw a thing once.** Something the site and the game both show is drawn here and imported by both.
  The game's names are the canon: breadcrumbs (a level's bread), a scone (Bill's, a blueberry one), the golden loaf,
  plops.
- **The site's copy follows the game's facts**: the character file, the moves and the loop
  (Honk ✦ Waddle ✦ Plop ✦ Repeat) shouldn't promise anything GAME.md doesn't.

## Game clips

The home page's "What we're making" section has a card for each of three moves, and each plays a short muted
loop from the game. They live in `site/assets/clips/` as `<name>.webm`, `<name>.mp4` and a poster,
`<name>.jpg`. Until a clip is there, its card shows its icon instead, so they can go up one at a time.

| Clip | What to record |
| --- | --- |
| `honk` | The goose walks up to a shut paper gate, honks, it flips open, and he waddles through. |
| `drop` | The goose jumps, leaves a plop in mid-air, and it hops him up onto a ledge he couldn't reach. |
| `stare` | Bill stares at moving planks until they stop, and the goose (or Bill) crosses on them. Co-op shows both birds best. |

What makes a good one: 4 to 8 seconds, one idea, no menus, nothing on screen the game hasn't announced
(and nothing GAME.md doesn't back up). If you can, end where it started so the loop is seamless. Record at
16:9, 1080p or bigger.

1. Record the game: Xbox Game Bar's Record (Win+Alt+R) records the window in front, or use OBS. A build
   or a maximised Game view at 16:9 both work.
2. Install ffmpeg once (`winget install Gyan.FFmpeg`), then cut the clip, say 6 seconds from 12.5s in:

   ```
   powershell -ExecutionPolicy Bypass -File tools\make-clip.ps1 -In recording.mp4 -Name honk -Start 12.5 -Length 6
   ```

   It makes all three files at 960×540, 30fps, with no sound. `-Crop w:h:x:y` cuts a piece out first. The
   cards are small, and the game's camera is wide, so crop a 1280×720 piece of a 1080p recording around
   the action: the birds come out half as big again, and the HUD falls outside it. The clips up now were
   cut from `_scratch/clips-raw/` like this:

   | Clip | `-Start` | `-Length` | `-Crop` |
   | --- | --- | --- | --- |
   | `honk` (The Pond, level 1) | 1.5 | 6.5 | `1280:720:600:200` |
   | `drop` (The Pond) | 1.5 | 5 | `1280:720:560:140` |
   | `stare` (The Pond, level 3's planks) | 2 | 7.5 | `1280:720:380:220` |
3. Check the card on the local server, then commit the clips with the page.

## Press kit

<https://poopygoose.studio/press/> is for anyone writing about the game: the fact sheet, a one-line and a
few-paragraph description (each with a Copy button), the features, nine screenshots, three clips, the logo
and both birds, and a zip of all of it. It is linked from every page's footer. Its words follow the same rule as the
rest of the site (nothing GAME.md doesn't back up, platforms and date "to be honked"), and
`site/press/index.html` and `site/press/fact-sheet.txt` say the same things: change them together.

What's in `site/press/media/`, and where it comes from:

- `screens/poopy-goose-<shot>.png`: the screenshots, 1920 x 1080, captured in the game by the game's agent
  (the originals and two not used, `park-jelly` and `scone-toss`, are in `_scratch/press-raw/`, gitignored).
  Keep to what the site has already shown: nothing of giving up, nor of The Picnic Park past its first two levels.
- `goose.png`, `bill.png`, `birds.png`: the birds about 1500 px tall on transparent backgrounds, exported
  from the game's art.
- `poopy-goose-<move>.mp4` and `.jpg`: the clips (1280 x 720, no sound) and their thumbnails, cut from the
  same recordings and crops as the home page's move clips ("Game clips").
- `thumbs/`: the page's WebP thumbnails of the screenshots and birds.

The zip holds the screenshots, clips, birds, `assets/logo.png` and the fact sheet. After adding or changing
any of them, build it all again:

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-press-kit.ps1
```

It recuts the clips from `_scratch/clips-raw/` (or `-Raw <folder>`; `-ZipOnly` keeps the ones there), then
makes the thumbnails and the zip. A new screenshot also needs its `<figure>` on the page. If the zip's size
changes, change it on the page's "Download everything" button too.

## Papercraft

<https://poopygoose.studio/papercraft/> is a free print-and-fold papercraft, linked from every page's footer:
two sheets, the goose with a plop and the "Honk at paper." sign, and Bill with a scone and the swan statue.
Each piece is a fold-over stand-up like the game's cut-outs: the front above a strip of grass and the back
below it, upside down. The birds', the plop's and the scone's backs are their fronts mirrored (a cut-out's
back), while the sign and the statue are turned round so their words read from behind, and they show their
other sides: the sign honked ("POND →") and the statue improved. Fold in the middle of the grass, glue, snip
the fold, and the two grass flaps bend out as feet.

It's drawn by `tools/make-papercraft.html` (open it through the local server) from the game's own art: the
birds from `site/press/media/` and the props from the game repo through `/game/` (`plop.png`, `scone.png`,
`sign.png`, `statue.png` and `statue-goo.png`). It saves the PDFs (one 300 dpi JPEG a page, the same
190 x 257 mm layout centred on A4 and on Letter) and the previews into `site/papercraft/`. Run it again when
that art changes. Its steps are on sheet 1 and on the page: change both together. Print a sheet and make one
after any change to the layout: the screen can't tell you if it stands up.

## Publishing

The site is hosted on GitHub Pages at <https://poopygoose.studio>. Any push to `main` that changes `site/`
publishes it again (`.github/workflows/pages.yml`); it's live a minute or two later. The domain's DNS,
at Squarespace, points to GitHub Pages.

## Sign-ups

The "Join the flock" form adds people to the mailing list on [Kit](https://kit.com). It posts to the Kit form
whose ID is `KIT_FORM_ID` in `site/main.js` (the number in the form's embed code). Kit sends the
confirmation email and keeps the list. While the ID is empty, the form opens an email to
hello@poopygoose.studio instead.

Company mail (hello@poopygoose.studio) is on Google Workspace. The domain's DNS is managed at Squarespace.

## Dev diary

The dev diary lives at <https://poopygoose.studio/devlog/>, and each one is also emailed to the flock as a
Kit broadcast, sent by hand. (Kit's RSS-to-email automation would send them by itself, but it needs a paid
Kit plan.) `site/devlog/feed.xml` is the diary's RSS feed, for feed readers, and it also holds each diary's
email version.

To add one:

1. Copy a diary's folder (say `site/devlog/two-birds-one-backpack/`) to a new short slug, and write the new
   one in it: its title, description, canonical and `og:` links, number and date. Game art goes in
   `site/devlog/img/`, cut from the game's exported sheets.
2. Add a card for it at the top of the list in `site/devlog/index.html` (newest first).
3. Add an `<item>` for it at the top of `site/devlog/feed.xml`, and bump `lastBuildDate`. Its
   `<content:encoded>` is the email: the same words as the page, in plain HTML, with full
   `https://poopygoose.studio/...` links and image URLs and each image's `width` and `height` set. Its
   `<guid>` is the diary's URL and must never change, or feed readers show it as new again.
4. Add it to search and AI (see "Search and AI" below): a `<url>` in `site/sitemap.xml`, its `@id` in the
   Blog's `blogPost` list in `site/devlog/index.html`, a line under "Dev diaries" in `site/llms.txt`, and its
   own BlogPosting data (copied from the last diary's `<head>`, with its URL, headline, dates and image changed).
5. Push to `main`, and wait the minute or two until the diary is live (the email's images load from the site).
6. Open `tools/devlog-email.html` through the local server and pick the diary. In Kit, start a new
   broadcast, then copy the subject, the preview text and the email across with its buttons. Send a test
   to yourself before sending it to the flock.

What the diary says follows the same rule as the rest of the site: nothing GAME.md doesn't back up.

## Search and AI

The site is written to be found by search engines and to be quoted correctly by AI answers (Google's AI
Overviews, ChatGPT, Claude, Perplexity). Plain, well-ranked HTML is still the base of it; on top of that:

| Where | What it does |
| --- | --- |
| `site/robots.txt` | Lets every crawler in, naming the AI ones (search, answer and training bots) so it's plain they're welcome, and points to the sitemap. To keep a bot out, give it its own group with `Disallow: /`. |
| `site/sitemap.xml` | Every page, with when its words last changed. |
| `site/llms.txt` | The facts in Markdown for language models: what the game is, the characters, the FAQ and every page and diary. |
| JSON-LD in each page's `<head>` | Says who's who, linked by `@id`: the studio (`/#studio`), Nick (`/#nick`), the game (`/#game`, a VideoGame), the site, the FAQ, the diary (`/devlog/#blog`) and each diary (a BlogPosting), with breadcrumbs. |
| The FAQ on the home page | Questions as headings, each answered in one paragraph of 40 to 60 words that makes sense on its own, so answer boxes and AI can lift it whole. |

Keeping it true:

- **The FAQ's words live in three places**: the FAQ section, the FAQPage data in the home page's `<head>` and
  `site/llms.txt`. Change all three together (search engines check the data against the page). Like the rest
  of the site, nothing there that GAME.md doesn't back up, and platforms and dates stay "to be honked" until
  they're announced.
- **When a fact changes** (a platform's announced, a store page goes up, a new character), change it in the FAQ,
  the VideoGame data and `llms.txt`, and bump the page's `lastmod` in the sitemap.
- **Profiles corroborate who we are.** When the studio gets a Steam page, social accounts, a press kit or a
  Wikidata entry, add their URLs to the studio's `sameAs` in the home page's data (and the game's store page
  to the VideoGame's `sameAs` and `url`s), and link them from the footer.
- After a big change, check the pages with Google's Rich Results Test, and resubmit the sitemap in Google
  Search Console and Bing Webmaster Tools (Bing's index feeds ChatGPT's and Copilot's search).

## Large files

`image-to-3d/generated/` (raw models from the image-to-3D tool, about 68 MB) is left out of the repo.
`image-to-3d/README.md` explains how to make them again.
