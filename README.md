# Skoenix Global website: alternative redesign

**This branch is not live.** The live site is on `main`, and the owner chose to keep it. Do not merge this branch into `main` without the owner's approval. See `HANDOVER.md` on `main` for the full guide.

- Edit the words in `src/content.js` and `src/extra.js`, the look in `src/style.css` and the page layouts in `src/build.js`.
- Rebuild with `node src/build.js build`, then copy the contents of `build/` over the site files in this folder. Never build straight into this folder, because the build empties its output folder first.
- Pages are plain HTML. There are no cookies, no analytics and no outside scripts.
