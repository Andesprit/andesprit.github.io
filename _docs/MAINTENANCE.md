# Looking after the site

A push to `main` publishes the site. Nothing else does.

## When a product gets its new version
1. Publish the product first and open it yourself.
2. A new product (Whisper Pal, Jupyter Improver, La Cuadra) first needs its address in `url`. The build stops if it is empty.
3. In `data/live.json`, set its `newVersionOnline` to `true`. That swaps in the new sentence, and in some cases the new piece and link.
4. Run `npm run build`, `npm test` and `npm run lint`. Look at the page. Then publish the site.

The build prints which products still show the old version. Never switch one on early: the page must not promise something a visitor cannot use.

## Where things are
- `data/live.json`: order, sentences, links and switch of each product.
- `data/projects.json`: the reviewed catalog. It also feeds the portfolio and the GitHub profiles. A product that is not published there disappears from the page.
- `scripts/words.mjs`: every other text, in English and Spanish.
- `scripts/pieces.mjs` and `live.js`: the still picture and the behaviour of each live piece.
- `answer.js`: the words that connect a visitor's sentence with a product or service, and the reason shown. It only names what is on the page today. A reason must be true for both switch positions.
- `scripts/requests.json`: the 40 invented requests that test it. When a real visitor writes something it did not understand, add the sentence there and the word in `answer.js`.
- `site.css`, `site.js`: the look, the day and night switch, the language, the contact form.
- The HTML pages are written by the build. Do not edit them by hand. `youtube-uploader/` is the exception: it is written by hand, an outside company checks it, and a test fails if it changes. It still uses `styles.css` and `theme.js`.
- `og.png` is the picture people see when they share the link. It has no number in it, so it stays right when a product is added.
- `assets/agents-*.jpg`, `assets/web-*.jpg`, `assets/andesprit-*.jpg`: pictures of the page before December 2026. No page uses them; they stay because other places may still show them.
- `_docs/` and `_config.yml`: notes for us, and the list of what GitHub Pages must not publish.

## A new product
Add it to `data/projects.json` and `data/live.json`, draw its piece in `scripts/pieces.mjs`, give it behaviour in `live.js`, add its words to `answer.js` and that is all: the headline and the mountains count by themselves, from 13 to 20 products. If the piece shows no invented names, prices or foods, add it to `notExamples`.
A product without `now` stays off the page until its switch is on.

## Checks
- `npm test`: switches, both languages, numbers in the pieces, page size, fewer than 900 words, "An example" on invented pieces, the YouTube pages.
- `npm run lint`: links, anchors, repeated ids, files from outside.
- `scripts/browser.mjs`: presses every piece in a real browser, in both switch positions, and tries the contact form with a pretend receiver. It needs a local server and Playwright, which this repo does not install:
  `python3 -m http.server 4872`, then `PLAYWRIGHT=/path/to/playwright-core URL=http://localhost:4872 BROWSER=chromium node scripts/browser.mjs` (also `webkit` and `firefox`).

Never send the real contact form from a preview. The browser check blocks it.

## Profiles and portfolio
`node scripts/sync-presence.mjs --portfolio ../portfolio --personal ../personal-profile --organization ../organization-profile` updates local copies of those repos.
Only published entries qualify. Private-source projects need a public webpage. A repository with downloads is not open source. A license label needs evidence. Keep uncertain claims out until the owner confirms them. Support packages for Atelier and forks stay out. The illustrations in `assets/illustrations/` are used there, not on this site; they are drawings, not screenshots.
