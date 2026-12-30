# Software Knowledge

A bookshelf for learning software concepts, in English and French. Plain HTML, CSS and JavaScript: no build step, no server, no external requests. Double-click `index.html`, or host the folder anywhere.

Books are added only when chosen by the owner. On the shelf: *Designing Data-Intensive Applications* (Martin Kleppmann, O’Reilly, 2017).

## How it works

Each book is a course: parts, chapters, then short lessons in the book's order.

- **A lesson has four steps**: the story told simply, the ideas, a check, and the book (exact pages, printed and PDF). An animated drawing or a mind map sits beside the text. Every idea opens the passage behind it.
- **A mind map** of the whole book, as a tree. Words on the lines say how one concept leads to the next. A Recall mode hides the cards. Each chapter has its own tree too.
- **Case studies** told step by step, with a page that lists them all.
- **A glossary** you can search, in both languages.
- **Flash cards** in rounds of 15, which come back after 1, 3, 7, 14 then 30 days.
- **Points, levels and a daily streak**, so long reading stays motivating. A check passed first time gives 50 points, a later try 30, a card you knew 5.

Colours are muted for long sessions: dark by default, with a light look in the top bar.

Progress is saved in the browser you use, so it does not follow you between devices.

## Staying true to the book

Every idea carries a short quote and its page. `node tools/check.js` fails if a quote is not word for word on that page, if it is over 30 words, or if anything is missing in either language. Analogies are labelled in the app as ours, and so are quotes we translated.
The check proves that quotes are real. Whether a simplified sentence matches its quote still needs a reader.

The site holds rewritten explanations, short quotes and page references, never the book's text. Page texts used for checking stay on your machine.

## Put it online with GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.

## Add a book

1. Extract each printed page to `sources/<book>/pNNN.txt` (for example with `pdftotext -f N -l N`). Git ignores this folder.
2. Create `books/<book>/book.js` and one `chNN.js` per chapter, and list them in `index.html` under `<!-- BOOKS -->`. `books/ddia/ch01.js` is the model; the drawing helpers are described at the top of `js/scene.js`.
3. Run `node tools/check.js`.

Fonts: Atkinson Hyperlegible Next and Mono, SIL Open Font License (`fonts/LICENSE`).
