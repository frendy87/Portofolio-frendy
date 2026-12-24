# Frendy Portfolio

A responsive portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To create a production build, run
`npm run build`.

## Update the portfolio

Edit the portfolio content in `src/data.js`.

The CV is `public/cv.pdf`, linked from the two "Download CV" buttons. Replace
that file to update it.

### Hero photo

The hero uses edited versions of `public/foto/frendy.jpeg` with the wall painted
red: `hero-wide.webp` on desktop and `hero-tall.webp` on phones and tablets.
`wall.webp` is the same wall without the figure, used behind the contact section.
To change the portrait, replace both hero files and keep the figure in the same
position, because the name is laid out around it.

### Add project photos

Place project photos in `public/foto/proyek/`. The project cards already use the
filenames below. Until a photo exists, the card shows the illustration from
`src/components/art/`; once the file is there, the photo replaces it.

| Project | Filename |
| --- | --- |
| 1/10 Scale RC Drift Car Engineering | `rc-drift-car.jpg` |
| Spectra-Navi | `spectra-navi.jpg` |
| Hybrid Monitoring System | `hybrid-monitoring.jpg` |
| IoT Gas & Fire Detection | `gas-fire-detection.jpg` |
| BLDC Motor Controller | `bldc-motor-controller.jpg` |
| GPS Tracker | `gps-tracker.jpg` |

JPG/JPEG or WebP is recommended. PNG is also supported. For the default setup,
use the filenames above with the `.jpg` extension. If you use another format,
update the corresponding `img` value in `src/data.js`. Use your own landscape
photos, ideally with an aspect ratio close to 16:9.

Example file path: `public/foto/proyek/rc-drift-car.jpg`. In the browser, it is
served from `/foto/proyek/rc-drift-car.jpg`. Do not put photos in `src/` or use
local computer paths.

Update project descriptions in `src/data.js` and use results, photos, and links
that you are able to share publicly.

## VS Code extensions

Recommended extensions are listed in `.vscode/extensions.json`. Open the
Extensions view in VS Code to install Tailwind CSS IntelliSense, Prettier, and
React snippets.

## Deploy to Vercel

Push the repository to GitHub and import it into Vercel. Use `npm run build` as
the Build Command and `dist` as the Output Directory.
