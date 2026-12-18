# Image manifest

Every photograph on the site, where it came from, who took it and under what
licence. Files live in `assets/img/photos/`, generated from the originals with
sharp into AVIF, WebP and JPEG at two widths each.

**Licence for all of them: the [Pexels License](https://www.pexels.com/license/)** —
free to use, including commercially, no attribution required, no permission
needed. We credit the photographers here and in the repo anyway. Nothing is
hotlinked: every file is downloaded and served from this repository.

| file | used for | photographer | source page | licence | widths |
| --- | --- | --- | --- | --- | --- |
| `hero-chef` | hero | RDNE Stock project | https://www.pexels.com/photo/5737830/ | Pexels License | 360px, 720px |
| `hero-dish` | hero | MADEINEGYPT.CA | https://www.pexels.com/photo/10445962/ | Pexels License | 400px, 800px |
| `course-knife` | course:kitchen-basics-knife | Mateusz Feliksik | https://www.pexels.com/photo/13422410/ | Pexels License | 420px, 840px |
| `course-bread` | course:baladi-bread | Anhelina Vasylyk | https://www.pexels.com/photo/33593100/ | Pexels License | 420px, 840px |
| `course-egyptian` | course:egyptian-everyday | Omar Elsharawy | https://www.pexels.com/photo/9133003/ | Pexels License | 420px, 840px |
| `course-sweets` | course:oriental-sweets | Anthony Rahayel | https://www.pexels.com/photo/37871273/ | Pexels License | 420px, 840px |
| `course-salad` | course:mediterranean-healthy | Shameel mukkath | https://www.pexels.com/photo/5191825/ | Pexels License | 420px, 840px |
| `course-grill` | course:grill-mastery | Caio Niceas | https://www.pexels.com/photo/37017244/ | Pexels License | 420px, 840px |
| `course-cake` | course:celebration-cakes | Rafael Barros | https://www.pexels.com/photo/22673943/ | Pexels License | 420px, 840px |
| `course-coffee` | course:specialty-coffee | Usman AbdulrasheedGambo | https://www.pexels.com/photo/29323231/ | Pexels License | 420px, 840px |
| `teacher-mona` | instructor:mona-abdelrahman | Lucretius Mooka | https://www.pexels.com/photo/33615818/ | Pexels License | 200px, 400px |
| `teacher-karim` | instructor:karim-fathy | Kuiyibo Campos | https://www.pexels.com/photo/27676439/ | Pexels License | 200px, 400px |
| `teacher-salma` | instructor:salma-elhag | Arina Krasnikova | https://www.pexels.com/photo/6653633/ | Pexels License | 200px, 400px |
| `teacher-youssef` | instructor:youssef-shaker | Willians Huerta | https://www.pexels.com/photo/36430023/ | Pexels License | 200px, 400px |
| `about-kitchen` | about | Antonius Ferret | https://www.pexels.com/photo/6223140/ | Pexels License | 520px, 1040px |
| `learner-heba` | testimonial:0 | Tuğçe Açıkyürek | https://www.pexels.com/photo/15162040/ | Pexels License | 96px, 192px |
| `learner-ahmed` | testimonial:1 | Ernest Flowers | https://www.pexels.com/photo/38677835/ | Pexels License | 96px, 192px |
| `learner-nour` | testimonial:2 | Fernando Capetillo | https://www.pexels.com/photo/29847694/ | Pexels License | 96px, 192px |

## How they are served

- `<picture>` with AVIF first, then WebP, then JPEG, each with a 1x and 2x
  width and a `sizes` attribute that matches the layout, so a 360px phone
  downloads the 420px course card, not the 840px one.
- Every `<img>` carries `width` and `height` from the file itself, so the space
  is reserved before the bytes arrive (measured CLS on every page: 0.0000).
- Everything below the fold is `loading="lazy"`; the hero portrait is
  `fetchpriority="high"`.
- Alt text is Arabic by default and switches to English with the rest of the
  interface; the words are in `assets/js/photos.js`.

## Replacing one

Drop the original in `assets/img/photos/originals/`, add an entry to
`scripts/images.js` (id, name, widths, ratio, alt), and run
`node scripts/images.js`. It rewrites the derivatives and
`assets/img/photos/manifest.json`, then regenerate `assets/js/photos.js` from
that manifest.
