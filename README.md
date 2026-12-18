# كوزينة — Kouzina

An Arabic-first platform for cooking courses. Eight courses with instructors,
prices and lesson lists, a course page that enrols learners into a real
Express + Mongoose API, testimonials, and a partner strip. Arabic RTL is the
default; an English switch flips the whole site to LTR.

Live: https://omarabdelaziz2.github.io/kouzina/

## What is in here

```
index.html            home: hero with the 3D course deck, partners, why, courses, instructors, quotes, stats, newsletter
courses.html          full catalogue with category filters, search and sort
course.html           course detail + enrolment form (writes to the API)
teachers.html         the four instructors
about.html            story, values, stats, contact form
404.html
favicon.svg           the mark, standalone for the tab
assets/css/app.css    the whole design system (tokens, layout, motion, RTL, breakpoints)
assets/css/fonts.css  self-hosted @font-face declarations
assets/fonts/*.woff2  Tajawal + IBM Plex Sans Arabic, Arabic and Latin subsets
assets/js/data.js     content: courses, instructors, testimonials, partners, stats (ar + en)
assets/js/i18n.js     interface strings, language switch, Arabic number and plural helpers
assets/js/api.js      data layer: API_BASE switch, fetch calls, local fallback
assets/js/app.js      rendering, filters, reveal/3D motion, forms
assets/img/*.svg      the mark and the seven dish illustrations
assets/img/og.png     social preview (1200x630)
server/               Express + Mongoose API (see server/README.md)
```

## Run it locally

```
python3 -m http.server 8080      # from this folder
```

Everything works with no server: content comes from `assets/js/data.js` and
enrolments are kept in the browser. That is what the GitHub Pages build does.

## Point it at the API

`assets/js/api.js` starts with `window.API_BASE = window.API_BASE || ""`.

- Empty: content from `data.js`, enrolments in `localStorage`.
- Set to the service origin, e.g. `https://api.example.com`: every call goes to
  `${API_BASE}/api/kouzina/...` and enrolments, messages and newsletter signups
  are written to MongoDB.

**The API base this site expects:** the origin of the shared Node service, with
the router mounted at `/api/kouzina`. Set it either by editing the default in
`assets/js/api.js` or by setting `window.API_BASE` in a script tag before
`api.js` loads. Nothing else in the front end changes.

## Back end

`server/` is self-contained and mounts on the shared Node service at
`/api/kouzina`. Read `server/README.md` for the endpoint table, the env vars and
the exact mount snippet.

```
cd server
npm install
MONGODB_URI=... npm run seed     # loads server/content.json (same content as data.js)
MONGODB_URI=... npm start        # standalone on :4010
```

`server/content.json` is generated from `assets/js/data.js`, so the API and the
static build always show the same courses.

## Design notes

- **No stock photography.** Every dish and the logo are SVG drawn for this site,
  so the whole page is about 120 KB of markup, CSS and JS plus fonts, and nothing
  blurs on a retina screen. It also keeps the first paint quick on a mid-range
  Android.
- **The 3D element** is the hero course deck: a stack of cards in real CSS 3D
  (`perspective` + `translateZ`), tilting with the pointer and floating on a
  slow loop. It is the product itself, not decoration.
- **Motion** is scroll reveals through `IntersectionObserver`, a marquee, hover
  lifts and counting stats. Everything is disabled under
  `prefers-reduced-motion: reduce`.
- **Arabic typography**: Tajawal for headings, IBM Plex Sans Arabic for text,
  both self-hosted (no request to Google at runtime). Layout uses logical
  properties, so RTL and LTR come from one stylesheet.
- **Mobile**: checked at 360, 390 and 768 CSS px in both directions with zero
  horizontal overflow, and every card is a full-width tap target.

## Placeholders to replace before this goes public

- `hello@kouzina.app` and the Cairo address are placeholders; there is no live
  inbox behind them.
- Partner names (أكاديمية الطهي العربي، مطاحن النيل، سفرة، زيتونة، بيت الحلويات،
  محمصة الصفا) are illustrative, not real partners.
- Instructors, testimonials and prices are demo content; photos are replaced by
  monogram medallions on purpose.
- Payments are not connected. The enrolment form records a booking request; the
  price is stored with it and nothing is charged.

## Fonts

IBM Plex Sans Arabic and Tajawal, both under the SIL Open Font License, served
from `assets/fonts/`.
