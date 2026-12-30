// node tools/check.js
// Fails if any book is incomplete in English or French, or if a quote is not
// word for word in the source text. Source texts live in sources/<book>/<concept>.<lang>.txt
// and stay on your machine (git ignores them), since most books may not be republished.
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const errors = [], BOOKS = [];
const bad = (where, msg) => errors.push(`${where}: ${msg}`);
const dir = path.join(root, 'books');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const f of files) {
  new Function('BOOKS', fs.readFileSync(path.join(dir, f), 'utf8'))(BOOKS);
  if (!page.includes(`src="books/${f}"`)) bad(f, 'not listed in index.html');
}
const both = (where, o, keys) => keys.forEach(k => ['en', 'fr'].forEach(l => {
  if (!o[k]?.[l]?.length) bad(where, `${k}.${l} is missing`);
}));
const flat = s => s.normalize('NFC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[*`]/g, '').replace(/\s+/g, ' ');
const unique = (where, list) => { if (new Set(list).size < list.length) bad(where, 'duplicate id'); };
let quotes = 0;
unique('books', BOOKS.map(b => b.id));
for (const b of BOOKS) {
  both(b.id, b, ['title', 'line', 'story']);
  if (!b.author || !b.url || !b.color) bad(b.id, 'author, url and color are required');
  if (!b.editions?.length) { bad(b.id, 'editions is required, original language first'); continue; }
  unique(b.id, b.concepts.map(c => c.id));
  for (const c of b.concepts) {
    const w = `${b.id}/${c.id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) bad(w, 'id must be lowercase words joined by single hyphens');
    both(w, c, ['title', 'line', 'story', 'ref', 'url']);
    both(`${w} quiz`, c.quiz, ['q', 'why']);
    c.quiz.options.forEach((o, i) => both(`${w} quiz option ${i}`, { o }, ['o']));
    if (!c.quiz.options[c.quiz.answer]) bad(w, 'quiz answer does not exist');
    unique(`${w} cards`, c.cards.map(k => k.id));
    c.cards.forEach(k => both(`${w} card ${k.id}`, k, ['q', 'a']));
    c.ideas.forEach((i, n) => both(`${w} idea ${n}`, i, ['group', 'label', 'text', 'quote', 'ref']));
    for (const l of b.editions) {
      const f = path.join(root, 'sources', b.id, `${c.id}.${l}.txt`);
      if (!fs.existsSync(f)) { bad(w, `no source text to check against (${path.relative(root, f)})`); continue; }
      const text = flat(fs.readFileSync(f, 'utf8'));
      c.ideas.forEach((i, n) => { quotes++; if (!text.includes(flat(i.quote?.[l] || '\0'))) bad(`${w} idea ${n}`, `${l} quote is not in the source`); });
    }
  }
}
errors.forEach(e => console.error('✗ ' + e));
console.log(`${BOOKS.length} books, ${quotes} quotes checked, ${errors.length} problems`);
process.exit(errors.length ? 1 : 0);
