# One More Beautiful Year

An interactive New Year surprise website.

## Change the personal parts
Edit `public/personalize.js` (names, letter, memories, star and gift messages, captions, music). Photos go in `public/photos`, music in `public/music`. On Vercel, every push to `main` updates the live site.

## Deploy on Vercel
Import this repository and press Deploy. `vercel.json` already has every setting: it copies `public/` into the prebuilt `site/` folder and serves that, so nothing has to be installed.

## Work on the code
    npm install
    npm run dev
    npm run build     # output in dist/

`site/app.js` and `site/style.css` are the built version of `src/`. After changing anything in `src/`, either rebuild them or switch `vercel.json` to `"framework": "vite"`, `"installCommand": "npm install"`, `"buildCommand": "npm run build"`, `"outputDirectory": "dist"`.

## Photos
This repository is public, so the pictures are stored encrypted in `locked/photos.enc` and are only opened during the Vercel build, using a key kept outside the repository. `.gitignore` stops the originals from being committed.
