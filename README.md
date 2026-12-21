# Yassine Jemmali, personal website

[![Live site](https://img.shields.io/badge/live-yassinejemmali.me-84cbdc)](https://yassinejemmali.me)
[![GitHub stars](https://img.shields.io/github/stars/Yassinecoder06/Portfolio?style=social)](https://github.com/Yassinecoder06/Portfolio)

The source code of my portfolio, live at **https://yassinejemmali.me**.
If you like it, a star on [this repository](https://github.com/Yassinecoder06/Portfolio) is welcome.

[![The first screen of the website](docs/preview.jpg)](https://yassinejemmali.me)

## About

I'm a software engineering student at INSAT in Tunis. The site shows my projects in AI, computer vision, software and DevOps, my hackathons, my competitive programming contests, and my whole path in order.

- **A pond behind the page.** The background is a small wave simulation in plain WebGL2 ([`pond.js`](src/scripts/pond.js)). Move or click, and the water answers.
- **Made for weak devices too.** The water lowers its quality on a slow graphics card, then turns itself off. A pause button stops all motion.
- **A contact form without a server.** Pick a subject, and it prepares the email in your own mail app.
- **How SignePourMoi was built.** A [full page](https://yassinejemmali.me/projects/signepourmoi/) on turning French into French Sign Language, with the five attempts that failed.

## Built with

[Astro](https://astro.build), TypeScript, plain CSS and WebGL2. Hosted on Vercel.

## Run it

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local site with live reload
npm run build    # static site in dist/
npm test         # checks links, alt texts and private data in dist/
```

Projects are in `src/data/projects.ts`, the path and contests in `src/data/journey.ts`, and pictures in `src/assets`.

## Credits

- Photo of INSAT: Rais67, Wikimedia Commons, public domain
- Background art: made with Gemini
- Fonts: Geist and IBM Plex Mono
- Icons: [Simple Icons](https://simpleicons.org)
