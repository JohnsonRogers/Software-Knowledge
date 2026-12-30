// Shared helpers: saved progress, language, safe text.
const BOOKS = [];
// Each chapter lives in its own file and joins its book with chapter('book-id', {...})
const chapter = (id, ch) => BOOKS.find(b => b.id === id).chapters.push(ch);

// ---------- saved progress (this browser only) ----------
// done: lessons passed. cards: flash-card boxes. days: points earned per day. last: last lesson opened, per book.
const D = { lang: null, look: 'dark', done: {}, cards: {}, days: {}, last: {} };
const save = () => { try { localStorage.setItem('bookshelf-v1', JSON.stringify(D)); } catch {} };
try { Object.assign(D, JSON.parse(localStorage.getItem('bookshelf-v1')) || {}); } catch {}
D.lang ||= (navigator.language || 'en').startsWith('fr') ? 'fr' : 'en';

const day = (plus = 0) => {
  const d = new Date(); d.setDate(d.getDate() + plus);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const earn = n => { D.days[day()] = (D.days[day()] || 0) + n; save(); header(); };
const points = () => Object.values(D.days).reduce((a, b) => a + b, 0);
const LEVEL = 500; // points per level
// Days in a row with some work done. Today still counts as open until midnight.
const streak = () => { let n = 0, i = D.days[day()] ? 0 : -1; while (D.days[day(i)]) { n++; i--; } return n; };

// ---------- words of the interface: [English, French] ----------
const UI = {
  learn: ['Learn', 'Apprendre'], review: ['Revision', 'Révision'],
  otherLang: ['FR', 'EN'], otherLangLong: ['Passer en français', 'Switch to English'],
  lightLook: ['Light', 'Clair'], darkLook: ['Dark', 'Sombre'],
  streak: ['{0}-day streak', 'Série de {0} j'], level: ['Level {0}', 'Niveau {0}'],
  toNext: ['{0} points to level {1}', '{0} points avant le niveau {1}'],
  thisWeek: ['Your last 7 days', 'Vos 7 derniers jours'], due: ['Cards to revise', 'Cartes à réviser'],
  revise: ['Revise', 'Réviser'], nothingDue: ['Nothing due today', 'Rien à revoir aujourd’hui'],
  emptyTitle: ['Your shelf is empty', 'Votre étagère est vide'],
  emptyText: ['Each book you choose will appear here as a course.', 'Chaque livre choisi apparaîtra ici sous forme de cours.'],
  welcome: ['Pick up where you left off', 'Reprenez où vous en étiez'], begin: ['Ready to start?', 'Prêt à commencer ?'],
  start: ['Start', 'Commencer'], resume: ['Continue', 'Continuer'], finished: ['Book finished', 'Livre terminé'],
  books: ['Your books', 'Vos livres'],
  lessonsDone: ['{0} of {1} lessons', '{0} sur {1} leçons'],
  lessons: ['Lessons', 'Leçons'], chapterN: ['Chapter {0}', 'Chapitre {0}'], partN: ['Part {0}', 'Partie {0}'],
  chapterMap: ['Chapter map', 'Carte du chapitre'],
  mainMap: ['Mind map', 'Carte mentale'], cases: ['Case studies', 'Études de cas'], isCase: ['Case study', 'Étude de cas'],
  terms: ['Words to know', 'Les mots à connaître'], glossary: ['Glossary', 'Glossaire'],
  findTerm: ['Find a word', 'Chercher un mot'], noTerm: ['No word matches', 'Aucun mot trouvé'],
  whatIs: ['What does “{0}” mean?', 'Que veut dire « {0} » ?'],
  page: ['p. {0} (PDF page {1})', 'p. {0} (page {1} du PDF)'],
  site: ['The book’s website', 'Le site du livre'],
  mapHelp: ['Tap a card to read its key idea. Tap **+** to unfold its branches.', 'Touchez une carte pour lire son idée clé. Touchez **+** pour déplier ses branches.'],
  recallHelp: ['Read the words on each line, guess the card behind the **?**, then tap to check.', 'Lisez les mots sur chaque ligne, devinez la carte cachée derrière le **?**, puis touchez pour vérifier.'],
  open: ['Open', 'Ouvrir'], unfold: ['Unfold', 'Déplier'], mapDepth: ['How much to show', 'Que montrer'],
  vParts: ['Parts', 'Parties'], vChapters: ['Chapters', 'Chapitres'], vConcepts: ['Concepts', 'Concepts'],
  vBranches: ['Branches', 'Branches'], vIdeas: ['Ideas', 'Idées'], vAll: ['Everything', 'Tout'],
  read: ['View', 'Voir'], recall: ['Recall', 'Se souvenir'],
  comesFrom: ['Comes from', 'Vient de'], leadsTo: ['Leads to', 'Mène à'],
  steps: [['Like I’m 5', 'The ideas', 'Check', 'The book'], ['Comme à 5 ans', 'Les idées', 'Test', 'Le livre']],
  stepsCase: [['The story', 'The lessons', 'Check', 'The book'], ['L’histoire', 'Les leçons', 'Test', 'Le livre']],
  gist: ['In 10 seconds', 'En 10 secondes'],
  story: ['This picture is ours, made to help you remember. It is not in the book.', 'Cette image est de nous, pour vous aider à retenir. Elle n’est pas dans le livre.'],
  proof: ['Where the book says it', 'Où le livre le dit'],
  ours: ['Our translation', 'Notre traduction'], original: ['Original wording', 'Texte original'],
  fullText: ['For the author’s full explanation, open the book here:', 'Pour l’explication complète de l’auteur, ouvrez le livre ici :'],
  passages: ['The passages behind this lesson', 'Les passages derrière cette leçon'],
  right: ['Correct.', 'Correct.'], wrong: ['Not quite. Try again.', 'Pas tout à fait. Essayez encore.'],
  gained: ['+{0} points', '+{0} points'], already: ['Lesson already passed', 'Leçon déjà réussie'],
  back: ['Back', 'Retour'], nextIs: ['Next: {0}', 'Suite : {0}'], nextLesson: ['Next lesson', 'Leçon suivante'],
  endChapter: ['Revise this chapter', 'Réviser ce chapitre'],
  noCards: ['No cards yet', 'Aucune carte pour l’instant'],
  noCardsText: ['Every book on your shelf brings its own flash cards here.', 'Chaque livre de votre étagère apporte ses cartes mémoire ici.'],
  allBooks: ['All books', 'Tous les livres'], allChapters: ['All chapters', 'Tous les chapitres'],
  allKinds: ['Questions and words', 'Questions et mots'], onlyIdeas: ['Questions only', 'Questions seulement'], onlyTerms: ['Words only', 'Mots seulement'],
  left: ['{0} to go', 'Encore {0}'], flip: ['Show the answer', 'Voir la réponse'],
  again: ['Not yet', 'Pas encore'], good: ['I knew it', 'Je savais'],
  allDone: ['All caught up', 'Tout est à jour'], nextDue: ['Next cards on {0}.', 'Prochaines cartes le {0}.'],
  practice: ['Practise them all anyway', 'Tout revoir quand même'],
  more: ['Another round', 'Une autre série'], roundDone: ['Round finished', 'Série terminée'],
  seeConcept: ['See the lesson', 'Voir la leçon'], seeWords: ['See the chapter', 'Voir le chapitre'],
  step: ['Next step', 'Étape suivante'], restart: ['Start again', 'Recommencer'],
  missing: ['That page does not exist', 'Cette page n’existe pas'],
};
const L = () => (D.lang === 'fr' ? 1 : 0);
const t = (k, ...a) => a.reduce((s, v, i) => s.replace(`{${i}}`, v), glue(UI[k][L()]));
// French keeps ? ! : ; » and « on the same line as their word
const glue = x => (D.lang !== 'fr' ? x : Array.isArray(x) ? x.map(glue)
  : typeof x === 'string' ? x.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : x);
// Book text is written as {en, fr}
const tr = v => glue((v && typeof v === 'object' && !Array.isArray(v) ? v[D.lang] : v) ?? '');

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Tiny inline format for book text: **bold** and `code`
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const paras = v => [].concat(tr(v)).map(p => `<p>${rich(p)}</p>`).join('');
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- finding things in a book ----------
const main = document.getElementById('main');
const $ = q => main.querySelector(q);
const link = (b, c) => `#book-${b.id}${c ? '--' + c.id : ''}`;
const all = b => b.chapters.flatMap(ch => ch.concepts);
const chapterOf = (b, c) => b.chapters.find(ch => ch.concepts.includes(c));
const termsOf = b => b.chapters.flatMap(ch => ch.terms.map(w => ({ ...w, ch })));
const isDone = (b, c) => !!D.done[`${b.id}/${c.id}`];
const countDone = (b, list) => list.filter(c => isDone(b, c)).length;
// The lesson to go on with: the last one opened, or the first one after it that is not passed yet
const nextUp = b => {
  const list = all(b), from = Math.max(0, list.findIndex(c => c.id === D.last[b.id]));
  return [...list.slice(from), ...list].find(c => !isDone(b, c));
};
// Pages are the printed numbers: 12, or [12, 14] for a range
const pages = (b, ch, p) => {
  const [x, y] = [].concat(p), span = n => (y && y !== x ? `${x + n}–${y + n}` : x + n);
  return `${t('chapterN', ch.n)}, ${t('page', span(0), span(b.pdfOffset))}`;
};
const bar = (n, of) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${of}" aria-valuenow="${n}"><i style="width:${of ? (100 * n) / of : 0}%"></i></div>`;
// Work happens in English, so the French page keeps the English word beside the French one
const word = w => esc(tr(w.name)) + (D.lang === 'fr' && w.name.fr !== w.name.en ? ` <span lang="en">(${esc(w.name.en)})</span>` : '');
const wordList = (b, list) => `<dl>${list.map(w => `<div><dt>${word(w)}</dt>
  <dd>${rich(tr(w.def))} <span class="small">${pages(b, w.ch, w.p)}</span></dd></div>`).join('')}</dl>`;
