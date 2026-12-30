// node tools/check.js [file.js]
// Fails if anything is missing in English or French, or if a quote is not word for word
// on the page it cites. Page texts live in sources/<book>/pNNN.txt (printed page numbers)
// and stay on your machine: git ignores them, since most books may not be republished.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), only = process.argv[2] && path.basename(process.argv[2]);
const errors = [], BOOKS = [];
const bad = (where, msg) => errors.push(`${where}: ${msg}`);
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const from = new Map();
const chapter = (id, ch) => { BOOKS.find(b => b.id === id).chapters.push(ch); from.set(ch, chapter.file); };
for (const dir of fs.readdirSync(path.join(root, 'books'))) {
  const files = fs.readdirSync(path.join(root, 'books', dir)).filter(f => f.endsWith('.js'));
  for (const f of ['book.js', ...files.filter(f => f !== 'book.js').sort()]) {
    chapter.file = f;
    new Function('BOOKS', 'chapter', fs.readFileSync(path.join(root, 'books', dir, f), 'utf8'))(BOOKS, chapter);
    if (!only && !page.includes(`src="books/${dir}/${f}"`)) bad(f, 'not listed in index.html');
  }
}
const both = (where, o, keys) => keys.forEach(k => ['en', 'fr'].forEach(l => {
  if (!o?.[k]?.[l]?.length) bad(where, `${k}.${l} is missing`);
}));
// Line breaks split words and hyphens, so both are ignored when comparing
const flat = s => s.normalize('NFKC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[*`\s\u2010\u2011-]/g, '');
const cache = {};
const text = (b, p) => cache[b.id + p] ??= (() => {
  const f = path.join(root, 'sources', b.id, `p${String(p).padStart(3, '0')}.txt`);
  return fs.existsSync(f) ? flat(fs.readFileSync(f, 'utf8')) : null;
})();
const unique = (where, list) => list.forEach((x, i) => { if (list.indexOf(x) < i) bad(where, `duplicate id "${x}"`); });
const slug = (w, id) => { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) bad(w, 'id must be lowercase words joined by single hyphens'); };
const inChapter = (w, ch, p) => { if (![].concat(p).every(n => n >= ch.p[0] && n <= ch.p[1])) bad(w, `page ${p} is outside the chapter`); };
let quotes = 0, words = 0;
for (const b of BOOKS) {
  both(b.id, b, ['title', 'line', 'story']);
  if (!b.author || !b.url || !b.color || !b.editions?.length) bad(b.id, 'author, url, color and editions are required');
  unique(b.id, b.chapters.flatMap(ch => [ch.id, ...ch.concepts.map(c => c.id)]));
  const terms = b.chapters.flatMap(ch => ch.terms.map(w => w.id));
  unique(`${b.id} terms`, terms);
  if (!only) b.parts.forEach((x, i) => both(`${b.id} part ${i}`, x, ['title', 'line', 'link']));
  for (const ch of b.chapters) {
    const f = b.flow[ch.id], where = `${b.id} main map ${ch.id}`;
    if (!f || !b.parts.some(x => x.chapters.includes(ch.id))) bad(where, 'is missing');
    else { both(where, f, ['q', 'a']); inChapter(where, ch, f.p); if (f.next) both(where, f, ['next']); }
    if (only && from.get(ch) !== only) continue;
    both(ch.id, ch, ['title', 'line', 'story']);
    ch.terms.forEach(w => { slug(w.id, w.id); both(`term ${w.id}`, w, ['name', 'def']); inChapter(`term ${w.id}`, ch, w.p); });
    for (const c of ch.concepts) {
      const w = `${ch.id}/${c.id}`;
      slug(w, c.id);
      both(w, c, ['title', 'line', 'story']);
      inChapter(w, ch, c.p);
      both(w, c, ['link']);
      if (c.parent && !ch.concepts.slice(0, ch.concepts.indexOf(c)).some(x => x.id === c.parent)) bad(w, `parent "${c.parent}" must be an earlier concept of the chapter`);
      c.terms.forEach(x => { if (!terms.includes(x) && !only) bad(w, `unknown term "${x}"`); });
      both(`${w} quiz`, c.quiz, ['q', 'why']);
      c.quiz.options.forEach((o, i) => both(`${w} quiz option ${i}`, { o }, ['o']));
      if (!c.quiz.options[c.quiz.answer]) bad(w, 'quiz answer does not exist');
      unique(`${w} cards`, c.cards.map(k => k.id));
      c.cards.forEach(k => both(`${w} card ${k.id}`, k, ['q', 'a']));
      if (c.scene) both(`${w} scene`, c.scene, ['title']);
      c.ideas.forEach((i, n) => {
        const at = `${w} idea ${n}`;
        both(at, i, ['group', 'label', 'text', 'quote']);
        inChapter(at, ch, i.p);
        for (const l of b.editions) {
          const q = i.quote?.[l] || '', pages = [].concat(i.p).map(p => text(b, p));
          quotes++; words += q.split(/\s+/).length;
          if (q.split(/\s+/).length > 30) bad(at, 'quote is over 30 words; keep quotes short');
          if (pages.includes(null)) bad(at, `no source text for page ${i.p}`);
          else if (!q || !pages.join('').includes(flat(q))) bad(at, `quote is not on page ${i.p}: "${q.slice(0, 60)}"`);
        }
      });
    }
  }
}
errors.forEach(e => console.error('✗ ' + e));
console.log(`${BOOKS.length} books, ${quotes} quotes checked (${words} words), ${errors.length} problems`);
process.exit(errors.length ? 1 : 0);
