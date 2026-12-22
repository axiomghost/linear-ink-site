# Linjär Ink

An Astro sketchbook based on oumro’s K2 contour prototype. The home page draws the field and other game scenes on Canvas. The pencil test is a separate Krita study.

## Local publishing rehearsal

Use Node 24, npm and Google Chrome. Run `npm ci` once. With the studio project in a sibling folder, run `npm run rehearse` and then `npm run read`. If needed, supply the studio path with `npm run rehearse -- "path/to/artist-studio"`.

The rehearsal copies the AI test post and three sketches to an ignored preview folder. Astro builds into `test-output/site`. The test opens Chrome at 1440 and 375 pixels, checks navigation and compares all three served files on disk against the staged originals. Screenshots go to `test-output`.

The read command serves the preview on localhost. Follow the URL it prints. The article path under the site is `stories/test-post/`.

## Release check

Run `npm run build` and `npm test`. The release build uses `dist` and excludes preview entries. Released studies belong in `src/entries/published/<slug>/index.md` alongside the images, with `published: true`. The directory and home page use the same post list. Keep drafts and unpublished assets out of version control.

Every push to main runs the Pages checks and deploys to https://linjarink.se/ on success. Only push when publishing is intended. Rehearsals use /linear-ink-site/ on localhost and prefer a draft over a released post with the same slug.
