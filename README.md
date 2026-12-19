# Interactive Scrapbook Portfolio

Website Link - https://tannnuuu-portfolio-1rx5-seven.vercel.app/

A React + Vite site styled as a handmade scrapbook. Visitors see a closed book
on a desk, click it open, and turn through pages that are generated from
plain data arrays — not hardcoded layouts.

## Run it

```bash
npm install
npm run dev
```

Then open the printed localhost URL. `npm run build` produces a static
`dist/` folder you can deploy anywhere (Vercel, Netlify, GitHub Pages).

## How the page system works

`src/utils/paginate.js` flattens all your data into single pages, then pairs
them into left/right spreads. On mobile it shows one page at a time instead.
This means:

- Adding an experience, project, achievement, tech item, or extracurricular
  entry to the arrays in `src/data/` automatically creates new cards **and**,
  once a page fills up, new pages/spreads — no layout code to touch.
- Projects each get a full two-page spread (image side + details side)
  automatically.

## Editing content

All content lives in `src/data/`:

| File | Controls |
|---|---|
| `profile.js` | name, tagline, bio, education, contact links, music track |
| `experiences.js` | work experience cards |
| `techStack.js` | tech stickers (grouped by `category`) |
| `projects.js` | project spreads (supports optional `image`, `gallery`, `github`, `live`, `notes`, etc. — missing fields are just hidden) |
| `achievements.js` | achievement/certificate cards |
| `extracurriculars.js` | stamp-style interest cards |

Just add a new object to any array — no other file needs to change.

## Adding your photo / project images

Drop image files into `src/assets/images/` and reference them, e.g.:

```js
// profile.js
photo: '/src/assets/images/tannu.jpg',
```

Until you do, the site shows a clean placeholder frame instead of breaking.

## Adding music

Drop an mp3 into `src/assets/audio/` and update:

```js
// profile.js
music: { title: 'Your track name', src: '/src/assets/audio/your-track.mp3' },
```

Music never autoplays — the jukebox on the desk is click-to-play.

## Contact links

Update the placeholder URLs in `profile.js` → `contact` once you have your
real LinkedIn / GitHub / Codolio links.

## Structure

```
src/
  components/   Sticker, Doodle, Polaroid, PaperCard, Jukebox, BookCover, Navigation, Book
  pages/        one file per page "type" + PageRenderer (the switchboard)
  data/         all editable content
  utils/        paginate.js — the auto-pagination engine
```
