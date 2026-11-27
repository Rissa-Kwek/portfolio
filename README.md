# Rissa Kwek, photography portfolio

A Next.js (App Router) website. Home page with cover image and name, a "Selected work" carousel, six categories (Concerts, Events, National Day Parade, Street, Sports, Dance), each with its own carousel and event pages, a Content creation section, and an About page.

You never edit page code to add photos. Drop images into folders and edit one text file.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Stop the server with `Ctrl+C`.
To test the real production build: `npm run build` then `npm start`.

---

## 2. Put it online (GitHub, then Vercel)

1. Create an empty repository on [github.com](https://github.com/new).
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "First version of portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com), sign in with GitHub and click **Add New, Project**.
4. Pick the repository and click **Deploy**. No settings need changing; Vercel detects Next.js.
5. Every time you push to `main`, the site rebuilds and updates by itself (about a minute).

To use your own domain (for example `rissakwek.com`): Vercel project, **Settings, Domains**.

---

## 3. Where things live

```
src/data/site.js        <- ALL text: name, email, About, categories, events, content links
public/images/          <- ALL photos (folders below)
src/app/globals.css     <- colours, fonts, spacing
```

### Photo folders

```
public/images/
  cover.jpg                      Home page cover image (any file starting with "cover")
  about.jpg                      About page portrait (any file starting with "about")
  featured/                      Home page "Selected work" carousel
  content/                       Thumbnails for the Content creation section
  concerts/
    cover.jpg                    (optional) thumbnail for the Concerts row on the home page
    featured/                    Carousel at the top of the Concerts page
    event-1/                     Photos of one event (this becomes a gallery page)
    event-2/
  events/ ...
  national-day-parade/ ...
  street/ ...
  sports/ ...
  dance/ ...
```

Rules that keep it working:

- Folder and file names: **lowercase, no spaces** (use dashes). `my-first-concert`, not `My First Concert`. Vercel is case-sensitive.
- Photos are shown in **file name order**. Name them `01-opening.jpg`, `02-crowd.jpg`, and so on.
- The first photo in an event folder is its thumbnail. To choose another, name one `cover.jpg`.
- Accepted types: `.jpg .jpeg .png .webp .avif .gif`.
- Until a folder has photos, the site shows grey-blue placeholder tiles, so nothing looks broken.
- If a category has no `featured/` photos, its carousel uses the event thumbnails instead.

### Photo size tips

Export at about **2000 px on the long edge**, JPEG quality 80 to 85. Aim for under 1 MB each. The site resizes them for phones and desktops automatically. Avoid pushing hundreds of full-size originals to GitHub (the repository gets slow past about 1 GB).

---

## 4. How to edit things

All of these are in `src/data/site.js`. Save, then (if the site is live) commit and push.

### Name, contact, home page headings
Edit the `site` block at the top: `name`, `role`, `email`, `instagram`, `instagramHandle`, and the section titles.

### About page
Edit `about.paragraphs`. Each line of text in quotes is one paragraph. The portrait comes from `public/images/about.jpg`.

The text provided is a starting draft. Replace it with Rissa's own words, awards, clients and history.

### Add an event (for example a new concert)
1. Make a folder: `public/images/concerts/my-new-concert/` and put the photos in it.
2. In `src/data/site.js`, find the `concerts` category and add a line to `events`:
   ```js
   { slug: "my-new-concert", title: "My New Concert", date: "March 2026", location: "Esplanade", description: "One or two lines about the show." },
   ```
   `slug` must match the folder name exactly.

To remove an event, delete its line (and optionally its folder). To reorder, move the lines.

### Rename the sample events
Categories other than National Day Parade still use placeholder folders called `event-1` and `event-2`. Rename the folder and change the `slug` and `title` to match.

National Day Parade already has two events set up: `gun-salute` and `stands-and-fireworks`. Add dates in `site.js` (the `date` field) once you confirm them.

### Add or remove a whole category
Copy one block in `categories`, change `slug`, `title`, `blurb` and `events`, then create `public/images/<slug>/featured/`. Delete a block to remove the category.

### Content creation
In `src/data/site.js`, edit the `content` list:
```js
{ title: "Concert recap reel", platform: "Instagram", url: "https://www.instagram.com/reel/...", image: "concert-recap.jpg", blurb: "Highlights from the night." },
```
Put the thumbnail in `public/images/content/` and use its exact file name for `image`. The link opens the video on the original platform. Change the intro text in `contentIntro`.

### Carousel photo shapes
Carousel photos are shown at their natural shape: landscape photos are wide, vertical photos are narrow, and nothing is cropped. Mix them freely.

### Colours and fonts
Colours are at the top of `src/app/globals.css` (`--paper`, `--ink`, `--red`, `--film`). Fonts are set in `src/app/layout.js` (Anybody for headings, Hanken Grotesk for body text), from Google Fonts via `next/font`.

---

## 5. Troubleshooting

| Problem | Fix |
| --- | --- |
| Photo works locally but not on Vercel | A name differs in capitals or spaces. Rename to lowercase with dashes. |
| New photos do not appear | Make sure they are committed and pushed (`git add . && git commit -m "Add photos" && git push`). |
| Event page 404s | The `slug` in `site.js` must be added to `events`; the folder alone does not create a page. |
| Grey placeholder still showing | The folder is empty, misspelled, or holds an unsupported file type. |
| `npm run build` fails on a missing page | Check for a missing comma or quote in `site.js`. |

---

## 6. Project structure

```
src/
  app/
    layout.js                         Fonts, header, footer, page titles
    page.js                           Home
    about/page.js                     About
    content-creation/page.js          Content creation
    work/[category]/page.js           Category page (carousel + event choices)
    work/[category]/[event]/page.js   Event gallery with full-screen viewer
  components/                         Carousel, Gallery, cards, header, footer
  data/site.js                        Everything you edit
  lib/images.js                       Reads photo folders at build time
public/images/                        Your photos
```
