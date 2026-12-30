// Shared helpers: language, saved progress, safe text.
const BOOKS = [];
// Each chapter lives in its own file and joins its book with chapter('book-id', {...})
const chapter = (id, ch) => BOOKS.find(b => b.id === id).chapters.push(ch);

const store = {
  key: 'bookshelf-v1',
  data: { lang: null, level: 1, done: {}, cards: {} },
  load() {
    try { Object.assign(this.data, JSON.parse(localStorage.getItem(this.key)) || {}); } catch {}
    this.data.lang ||= (navigator.language || 'en').startsWith('fr') ? 'fr' : 'en';
  },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch {} },
};
store.load();

const UI = {
  shelf: ['My shelf', 'Mon étagère'],
  review: ['Revision', 'Révision'],
  otherLang: ['Français', 'English'],
  emptyTitle: ['Your shelf is ready', 'Votre étagère est prête'],
  emptyText: ['No books yet. Each book you choose will appear here as a spine you can open.',
    'Aucun livre pour l’instant. Chaque livre que vous choisirez apparaîtra ici, prêt à être ouvert.'],
  homeTitle: ['Which book today?', 'Quel livre aujourd’hui ?'],
  chaptersDone: ['{0} of {1} understood', '{0} sur {1} compris'],
  bigPicture: ['The big picture', 'Vue d’ensemble'],
  mainMap: ['Main mind map', 'La grande carte mentale'],
  mainMapText: ['The whole book as one tree. Follow the words on the lines to see how one idea leads to the next.',
    'Tout le livre en un seul arbre. Suivez les mots sur les lignes pour voir comment une idée mène à la suivante.'],
  mapHelp: ['Tap a card to read its key idea. Tap **+** to unfold its branches.', 'Touchez une carte pour lire son idée clé. Touchez **+** pour déplier ses branches.'],
  recallHelp: ['Read the words on each line, guess the card behind the **?**, then tap to check.', 'Lisez les mots sur chaque ligne, devinez la carte cachée derrière le **?**, puis touchez pour vérifier.'],
  open: ['Open', 'Ouvrir'], unfold: ['Unfold', 'Déplier'], mapDepth: ['How much to show', 'Que montrer'],
  vParts: ['Parts', 'Parties'], vChapters: ['Chapters', 'Chapitres'], vConcepts: ['Concepts', 'Concepts'],
  vBranches: ['Branches', 'Branches'], vIdeas: ['Ideas', 'Idées'], vAll: ['Everything', 'Tout'],
  comesFrom: ['Comes from', 'Vient de'], leadsTo: ['Leads to', 'Mène à'],
  read: ['View', 'Voir'], recall: ['Recall', 'Se souvenir'],
  chapters: ['Chapters', 'Chapitres'],
  chapterN: ['Chapter {0}', 'Chapitre {0}'],
  path: ['Take it one concept at a time', 'Avancez un concept à la fois'],
  cases: ['Case studies', 'Études de cas'],
  isCase: ['Case study', 'Étude de cas'],
  terms: ['Words to know', 'Les mots à connaître'],
  allTerms: ['Open the glossary ({0} words)', 'Ouvrir le glossaire ({0} mots)'],
  findTerm: ['Find a word', 'Chercher un mot'],
  noTerm: ['No word matches', 'Aucun mot trouvé'],
  whatIs: ['What does “{0}” mean?', 'Que veut dire « {0} » ?'],
  page: ['p. {0} (PDF page {1})', 'p. {0} (page {1} du PDF)'],
  depth: ['How deep?', 'Quelle profondeur ?'],
  levels: [['10 seconds', 'Like I’m 5', 'The ideas', 'The book'], ['10 secondes', 'Comme à 5 ans', 'Les idées', 'Le livre']],
  levelsCase: [['10 seconds', 'The story', 'The lessons', 'The book'], ['10 secondes', 'L’histoire', 'Les leçons', 'Le livre']],
  story: ['This picture is ours, made to help you remember. It is not in the book.', 'Cette image est de nous, pour vous aider à retenir. Elle n’est pas dans le livre.'],
  proof: ['Where the book says it', 'Où le livre le dit'],
  ours: ['Our translation', 'Notre traduction'],
  original: ['Original wording', 'Texte original'],
  site: ['The book’s website', 'Le site du livre'],
  fullText: ['For the author’s full explanation, open the book here:', 'Pour l’explication complète de l’auteur, ouvrez le livre ici :'],
  passages: ['The passages behind this page', 'Les passages derrière cette page'],
  check: ['Quick check', 'Petit test'],
  right: ['Yes.', 'Oui.'], wrong: ['Not quite.', 'Pas tout à fait.'],
  next: ['Next concept', 'Concept suivant'], back: ['Back to the book', 'Retour au livre'],
  noCards: ['No cards yet', 'Aucune carte pour l’instant'],
  noCardsText: ['Every book added to your shelf brings its own flash cards here.', 'Chaque livre ajouté à l’étagère apporte ses cartes mémoire ici.'],
  allBooks: ['All books', 'Tous les livres'],
  left: ['{0} to go', 'Encore {0}'],
  flip: ['Show the answer', 'Voir la réponse'],
  again: ['Not yet', 'Pas encore'], good: ['I knew it', 'Je savais'],
  allDone: ['All caught up', 'Tout est à jour'],
  nextDue: ['Next cards on {0}.', 'Prochaines cartes le {0}.'],
  practice: ['Practise them all anyway', 'Tout revoir quand même'],
  seeConcept: ['See the concept', 'Voir le concept'],
  allKinds: ['Questions and words', 'Questions et mots'], onlyIdeas: ['Questions only', 'Questions seulement'], onlyTerms: ['Words only', 'Mots seulement'],
  allChapters: ['All chapters', 'Tous les chapitres'],
  more: ['Another round', 'Une autre série'],
  roundDone: ['Round finished', 'Série terminée'],
  step: ['Next', 'Suivant'], restart: ['Start again', 'Recommencer'],
  missing: ['That page does not exist', 'Cette page n’existe pas'],
};
const L = () => (store.data.lang === 'fr' ? 1 : 0);
const t = (k, ...a) => a.reduce((s, v, i) => s.replace(`{${i}}`, v), UI[k][L()]);
// French keeps ? ! : ; » and « on the same line as their word
const glue = x => (Array.isArray(x) ? x.map(glue) : typeof x === 'string' ? x.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : x);
// Book text is written as {en, fr}
const tr = v => {
  const x = (v && typeof v === 'object' && !Array.isArray(v) ? v[store.data.lang] : v) ?? '';
  return store.data.lang === 'fr' ? glue(x) : x;
};

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Tiny inline format for book text: **bold** and `code`
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const paras = v => [].concat(tr(v)).map(p => `<p>${rich(p)}</p>`).join('');
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
