# Abhinay Gangwar: portfolio

A 3D auditorium built with React, Vite, Tailwind CSS, Framer Motion and Three.js.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173.

## Edit it

Everything you would want to change is in **`src/content.js`**: text, events, hosting, photos, videos, links, testimonials.
Put media in `public/media` and write the path as `media/file-name.webp` (no slash in front).

| To do | Where in `content.js` |
| --- | --- |
| Links and phone number | `person` (WhatsApp is digits with country code) |
| Hosting photo and clip | `hosting.feature`, or `hosting.shows[].photo` for one show |
| Put an event photo on the LED wall | `events[].photo` (landscape, 1600 px wide) |
| Add a video | `videos[]`: set `src` (mp4), `youtube` (video ID) or `link` (Instagram) |
| Instagram screenshots | `accounts[].shots`, up to 9 |
| Testimonials | `testimonials[]`, real quotes only |

Keep photos under about 300 KB (WebP, https://squoosh.app) and video files under about 10 MB. Put longer videos on YouTube.

## Contact form

Without setup, the form opens the visitor's email app with the message filled in.
To receive messages directly: get a free key at https://web3forms.com, copy `.env.example` to `.env.local`, and set `VITE_WEB3FORMS_KEY`. For the live site, add the same name under the repository's Settings, Secrets and variables, Actions.

## How it goes online

Live address: https://gangwarabhinay97.github.io/Projects-/

Every change pushed to this folder on the `main` branch is built and published by itself in a few minutes (see `.github/workflows/portfolio.yml` at the top of the repository). The finished site is kept on the `gh-pages` branch; do not edit that branch by hand.

**Your own domain:** buy one, then add it in the repository under Settings, Pages, Custom domain, and create the DNS records GitHub shows you. Also add a file `public/CNAME` containing only the domain name, and replace the github.io address in `index.html` with your domain in all three places.

## How it is built

- `src/stage/createStage.js`: the auditorium, lights, audience and LED wall
- `src/stage/looks.js`: camera and lighting for each scroll stop
- `src/stage/wallArt.js`: the poster artwork for each event
- `src/components/`: one file per page section
- `src/lib/`: the show control and the sound, which is generated in the browser

The 3D pauses when a solid section covers it, lowers its resolution on slow devices, and is replaced by flat posters where WebGL is unavailable. Visitors who prefer reduced motion skip the intro.
