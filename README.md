# Software Knowledge

A bookshelf for learning software concepts, in English and French. Plain HTML, CSS and JavaScript: no build step, no server, no external requests. Double-click `index.html`, or host the folder anywhere.

The shelf starts empty. Books are added only when chosen by the owner.

## What each book gets

- **Its own page**: the big picture, an unfolding mind map, and a path through the concepts.
- **Four depths per concept**: 10 seconds, like I'm 5, the ideas (mind map, each idea with the passage behind it), and the book (exact chapter, page or link).
- **An animated scene** you can operate, where a concept or case study benefits.
- **A quick check** and **flash cards**, which come back after 1, 3, 7, 14 then 30 days.

Progress is saved in the browser you use, so it does not follow you between devices.

## Staying true to the book

Every idea carries a quote and a reference. `node tools/check.js` fails if a quote is not word for word in the source, or if anything is missing in either language. Analogies are labelled in the app as ours, and so are quotes we translated.
The check proves that quotes are real. Whether a simplified sentence matches its quote still needs a reader.

## Put it online with GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. On a free GitHub plan the repository must be public. A Pages site is normally public even when its repository is private.

## Add a book

1. Put the source text in `sources/<book>/<concept>.<lang>.txt`. Git ignores this folder.
2. Create `books/<book>.js` and list it in `index.html` under `<!-- BOOKS -->`.
3. Run `node tools/check.js`.

```js
BOOKS.push({
  id, color, author, url,
  editions: ['en'],            // published languages we quote from, original first
  title: {en, fr}, line: {en, fr}, story: {en: [], fr: []},
  concepts: [{
    id, title: {en, fr},
    line: {en, fr},            // 10 seconds
    story: {en: [], fr: []},   // like I'm 5
    ideas: [{ group: {en, fr}, label: {en, fr}, text: {en, fr}, quote: {en, fr}, ref: {en, fr}, url: {en, fr} }], // url optional
    ref: {en, fr}, url: {en, fr},
    source: {en: [], fr: []},  // optional full text, only if its licence allows it
    scene: { title: {en, fr}, setup(s) {} },  // optional, see js/scene.js
    quiz: { q: {en, fr}, options: [{en, fr}], answer: 0, why: {en, fr} },
    cards: [{ id, q: {en, fr}, a: {en, fr} }],
  }],
});
```

Fonts: Atkinson Hyperlegible Next and Mono, SIL Open Font License (`fonts/LICENSE`).
