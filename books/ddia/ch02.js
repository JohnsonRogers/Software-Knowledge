chapter('ddia', {
  id: 'ch2', n: 2, p: [27, 68],
  title: { en: 'Data models and query languages', fr: 'Modèles de données et langages de requête' },
  line: {
    en: 'The shape you give your data decides what will be easy, what will be hard, and even how you think about the problem.',
    fr: 'La forme que vous donnez à vos données décide de ce qui sera facile, de ce qui sera difficile, et même de votre façon de penser le problème.',
  },
  story: {
    en: ['The same life story can be a page in a folder, a few rows in several tables, or a web of dots and arrows. All three are true. They are not equally handy for every question.',
      'This chapter compares three shapes: the **document**, the **table** and the **graph**. Then it looks at how you ask questions, and why saying **what** you want often beats saying **how** to get it.'],
    fr: ['La même histoire de vie peut être une page dans un dossier, quelques lignes dans plusieurs tables, ou une toile de points et de flèches. Les trois sont vraies. Elles ne sont pas aussi pratiques pour toutes les questions.',
      'Ce chapitre compare trois formes : le **document**, la **table** et le **graphe**. Puis il regarde comment on pose les questions, et pourquoi dire **ce que** l’on veut vaut souvent mieux que dire **comment** l’obtenir.'],
  },
  terms: [
    { id: 'data-model', p: [27, 28], name: { en: 'data model', fr: 'modèle de données' }, def: {
      en: 'The shape in which data is represented for whoever uses it: objects, documents, tables, a graph. It carries assumptions about how the data will be used.',
      fr: 'La forme sous laquelle les données sont présentées à qui les utilise : objets, documents, tables, graphe. Elle suppose une certaine façon de s’en servir.' } },
    { id: 'relational-model', p: 28, name: { en: 'relational model', fr: 'modèle relationnel' }, def: {
      en: 'Data organised in relations (tables), each an unordered collection of tuples (rows). Proposed by Edgar Codd in 1970.',
      fr: 'Des données organisées en relations (tables), chacune étant une collection non ordonnée de tuples (lignes). Proposé par Edgar Codd en 1970.' } },
    { id: 'nosql', p: 29, name: { en: 'NoSQL', fr: 'NoSQL' }, def: {
      en: 'A loose name for many nonrelational databases. It began as a Twitter hashtag for a meetup and was later reread as “Not Only SQL”.',
      fr: 'Un nom assez vague pour de nombreuses bases non relationnelles. C’était au départ un hashtag Twitter pour une rencontre, relu plus tard comme « Not Only SQL ».' } },
    { id: 'polyglot-persistence', p: 29, name: { en: 'polyglot persistence', fr: 'persistance polyglotte' }, def: {
      en: 'Using relational databases side by side with various nonrelational ones, each where it fits.',
      fr: 'Utiliser des bases relationnelles aux côtés de diverses bases non relationnelles, chacune là où elle convient.' } },
    { id: 'impedance-mismatch', p: [29, 30], name: { en: 'impedance mismatch', fr: 'décalage objet-relationnel' }, def: {
      en: 'The awkward gap between objects in your code and tables, rows and columns in the database.',
      fr: 'Le fossé gênant entre les objets de votre code et les tables, lignes et colonnes de la base.' } },
    { id: 'orm', p: 30, name: { en: 'ORM (object-relational mapping)', fr: 'ORM (mapping objet-relationnel)' }, def: {
      en: 'A framework, such as ActiveRecord or Hibernate, that cuts down the code needed to translate between objects and tables.',
      fr: 'Un framework, comme ActiveRecord ou Hibernate, qui réduit le code nécessaire pour traduire entre objets et tables.' } },
    { id: 'one-to-many', p: [30, 32], name: { en: 'one-to-many relationship', fr: 'relation un-à-plusieurs' }, def: {
      en: 'One thing has several others, as one person has several jobs. Drawn out, it makes a tree.',
      fr: 'Une chose en possède plusieurs autres, comme une personne a plusieurs emplois. Dessinée, elle forme un arbre.' } },
    { id: 'many-to-many', p: [34, 35], name: { en: 'many-to-one and many-to-many', fr: 'plusieurs-à-un et plusieurs-à-plusieurs' }, def: {
      en: 'Many-to-one: many people live in one region. Many-to-many: a person links to several organizations, and each organization to several people.',
      fr: 'Plusieurs-à-un : beaucoup de gens vivent dans une région. Plusieurs-à-plusieurs : une personne est liée à plusieurs organisations, et chaque organisation à plusieurs personnes.' } },
    { id: 'normalization', p: 33, name: { en: 'normalization', fr: 'normalisation' }, def: {
      en: 'Removing duplication: a value that could live in just one place does live in just one place, and everything else points to it.',
      fr: 'Supprimer les doublons : une valeur qui peut n’exister qu’à un seul endroit n’existe qu’à cet endroit, et tout le reste pointe vers elle.' } },
    { id: 'join', p: 34, name: { en: 'join', fr: 'jointure' }, def: {
      en: 'Bringing together records that refer to each other, such as a profile and the region its ID points to.',
      fr: 'Réunir des enregistrements qui se réfèrent l’un à l’autre, comme un profil et la région désignée par son identifiant.' } },
    { id: 'foreign-key', p: 38, name: { en: 'foreign key, document reference', fr: 'clé étrangère, référence de document' }, def: {
      en: 'A unique identifier stored in one record to point at another. The first name is used in the relational model, the second in the document model.',
      fr: 'Un identifiant unique rangé dans un enregistrement pour en désigner un autre. Le premier nom vient du modèle relationnel, le second du modèle document.' } },
    { id: 'hierarchical-model', p: 36, name: { en: 'hierarchical model', fr: 'modèle hiérarchique' }, def: {
      en: 'All data as one tree of records nested in records, each with exactly one parent. Used by IBM’s IMS.',
      fr: 'Toutes les données dans un arbre d’enregistrements imbriqués, chacun ayant exactement un parent. Utilisé par IMS d’IBM.' } },
    { id: 'network-model', p: [36, 37], name: { en: 'network model (CODASYL)', fr: 'modèle réseau (CODASYL)' }, def: {
      en: 'Like the hierarchical model, but a record may have several parents. Programs reach records by following stored links.',
      fr: 'Comme le modèle hiérarchique, mais un enregistrement peut avoir plusieurs parents. Les programmes atteignent les données en suivant des liens enregistrés.' } },
    { id: 'access-path', p: 37, name: { en: 'access path', fr: 'chemin d’accès' }, def: {
      en: 'The chain of links followed from a root record to reach the one you want.',
      fr: 'La chaîne de liens suivie depuis un enregistrement racine pour atteindre celui que l’on cherche.' } },
    { id: 'query-optimizer', p: [37, 38], name: { en: 'query optimizer', fr: 'optimiseur de requêtes' }, def: {
      en: 'The part of a database that decides by itself in which order to run a query and which indexes to use.',
      fr: 'La partie d’une base qui décide seule dans quel ordre exécuter une requête et quels index utiliser.' } },
    { id: 'locality', p: 41, name: { en: 'storage locality', fr: 'localité du stockage' }, def: {
      en: 'Keeping together on disk the pieces of data that are needed together.',
      fr: 'Garder ensemble sur le disque les données dont on a besoin en même temps.' } },
    { id: 'schema-on-read', p: 39, name: { en: 'schema-on-read', fr: 'schéma à la lecture' }, def: {
      en: 'The structure is implicit. Only the code that reads the data interprets it; the database does not enforce it.',
      fr: 'La structure est implicite. Seul le code qui lit les données l’interprète ; la base ne l’impose pas.' } },
    { id: 'schema-on-write', p: [39, 40], name: { en: 'schema-on-write', fr: 'schéma à l’écriture' }, def: {
      en: 'The structure is explicit, and the database makes sure everything written follows it.',
      fr: 'La structure est explicite, et la base vérifie que tout ce qui est écrit la respecte.' } },
    { id: 'declarative-imperative', p: 43, name: { en: 'declarative and imperative', fr: 'déclaratif et impératif' }, def: {
      en: 'Declarative: you describe the result you want. Imperative: you give the operations to perform, in order.',
      fr: 'Déclaratif : vous décrivez le résultat voulu. Impératif : vous donnez les opérations à exécuter, dans l’ordre.' } },
    { id: 'mapreduce-model', p: 46, name: { en: 'MapReduce', fr: 'MapReduce' }, def: {
      en: 'A way to process large amounts of data across many machines with two small functions: map picks out keys and values, reduce combines the values that share a key.',
      fr: 'Une façon de traiter de gros volumes sur de nombreuses machines avec deux petites fonctions : map extrait des clés et des valeurs, reduce combine les valeurs d’une même clé.' } },
    { id: 'vertex-edge', p: 49, name: { en: 'graph, vertex, edge', fr: 'graphe, sommet, arête' }, def: {
      en: 'A graph is made of vertices (the things, also called nodes) and edges (the links between them).',
      fr: 'Un graphe est fait de sommets (les choses, aussi appelées nœuds) et d’arêtes (les liens entre elles).' } },
    { id: 'property-graph', p: [50, 51], name: { en: 'property graph', fr: 'graphe de propriétés' }, def: {
      en: 'A graph where vertices and edges carry key-value properties, and each edge has a label naming the relationship.',
      fr: 'Un graphe dont les sommets et les arêtes portent des propriétés clé-valeur, et où chaque arête a une étiquette qui nomme la relation.' } },
    { id: 'triple-store', p: 55, name: { en: 'triple-store', fr: 'triple-store' }, def: {
      en: 'A database where every fact is a tiny three-part sentence: subject, predicate, object. Example: Jim, likes, bananas.',
      fr: 'Une base où chaque fait est une mini-phrase en trois parties : sujet, prédicat, objet. Exemple : Jim, aime, les bananes.' } },
    { id: 'rdf', p: 57, name: { en: 'RDF', fr: 'RDF' }, def: {
      en: 'Resource Description Framework: a format meant to let websites publish data that can be combined automatically with data from other sites.',
      fr: 'Resource Description Framework : un format pensé pour que des sites publient des données combinables automatiquement avec celles d’autres sites.' } },
    { id: 'graph-query-languages', p: [52, 60], name: { en: 'Cypher, SPARQL, Datalog', fr: 'Cypher, SPARQL, Datalog' }, def: {
      en: 'Three declarative languages for graphs. Cypher was made for Neo4j, SPARQL queries RDF triples, and Datalog is the older foundation that later languages build on.',
      fr: 'Trois langages déclaratifs pour les graphes. Cypher a été créé pour Neo4j, SPARQL interroge des triplets RDF, et Datalog est le socle plus ancien sur lequel les suivants s’appuient.' } },
  ],
  concepts: [
    {
      id: 'model-layers', p: [27, 29],
      link: { en: 'first, the shape decides', fr: 'd’abord, la forme décide' },
      title: { en: 'Choose the shape of your data with care', fr: 'Choisissez avec soin la forme de vos données' },
      line: {
        en: 'Software is a stack of data models. The one you pick decides what the code above it can and cannot do.',
        fr: 'Un logiciel est un empilement de modèles de données. Celui que vous choisissez décide de ce que le code au-dessus pourra faire ou non.',
      },
      story: {
        en: ['Think of a toy box. You can sort by colour, by size, or throw everything in. If you sorted by colour, “find me something red” takes a second. “Find me all the cars” takes all afternoon.',
          'You did not lose any toy. You chose a **shape**, and the shape chose which questions are easy.',
          'Databases are toy boxes too. For decades one way of sorting ruled them all. Then new ones came along.'],
        fr: ['Pensez à un coffre à jouets. Vous pouvez trier par couleur, par taille, ou tout jeter dedans. Si vous avez trié par couleur, « trouve-moi du rouge » prend une seconde. « Trouve-moi toutes les voitures » prend l’après-midi.',
          'Vous n’avez perdu aucun jouet. Vous avez choisi une **forme**, et la forme a choisi les questions faciles.',
          'Les bases de données sont aussi des coffres à jouets. Pendant des décennies, une façon de ranger a dominé. Puis de nouvelles sont arrivées.'],
      },
      terms: ['data-model', 'relational-model', 'nosql', 'polyglot-persistence', 'abstraction'],
      ideas: [
        { group: { en: 'Layers', fr: 'Des couches' }, p: 27,
          label: { en: 'Each layer hides the one below', fr: 'Chaque couche cache celle du dessous' },
          text: { en: 'Your objects become documents or tables. The database turns those into bytes. The hardware turns bytes into currents or light. Each group of people can work on its own layer.', fr: 'Vos objets deviennent des documents ou des tables. La base les transforme en octets. Le matériel transforme les octets en courants ou en lumière. Chaque équipe peut travailler sur sa couche.' },
          quote: { en: 'each layer hides the complexity of the layers below it by providing a clean data model', fr: 'chaque couche cache la complexité des couches inférieures en offrant un modèle de données propre' } },
        { group: { en: 'Layers', fr: 'Des couches' }, p: 28,
          label: { en: 'Every model has a favourite use', fr: 'Chaque modèle a son usage préféré' },
          text: { en: 'With a given model, some operations are fast and natural, others are slow, awkward or unsupported. So match the model to the application.', fr: 'Avec un modèle donné, certaines opérations sont rapides et naturelles, d’autres lentes, malcommodes ou impossibles. Accordez donc le modèle à l’application.' },
          quote: { en: 'every data model embodies assumptions about how it is going to be used', fr: 'chaque modèle de données porte en lui des hypothèses sur la façon dont il sera utilisé' } },
        { group: { en: 'The long reign of tables', fr: 'Le long règne des tables' }, p: 28,
          label: { en: 'Tables hid the messy insides', fr: 'Les tables ont caché les détails internes' },
          text: { en: 'Older databases made developers think a lot about how data was laid out inside. The relational model put a cleaner interface in front. By the mid-1980s it was the tool of choice for most people with regularly structured data.', fr: 'Les bases plus anciennes obligeaient les développeurs à beaucoup penser à l’organisation interne des données. Le modèle relationnel a posé devant une interface plus propre. Au milieu des années 1980, c’était l’outil préféré de la plupart de ceux qui avaient des données à structure régulière.' },
          quote: { en: 'The goal of the relational model was to hide that implementation detail behind a cleaner interface.', fr: 'Le but du modèle relationnel était de cacher ce détail d’implémentation derrière une interface plus propre.' } },
        { group: { en: 'The long reign of tables', fr: 'Le long règne des tables' }, p: 29,
          label: { en: 'Built for business, used for everything', fr: 'Faites pour la gestion, utilisées pour tout' },
          text: { en: 'Relational databases grew up on sales, bookings and payrolls. They turned out to suit much more: publishing, social networks, shops, games.', fr: 'Les bases relationnelles sont nées des ventes, des réservations et de la paie. Elles se sont révélées bonnes pour bien plus : édition, réseaux sociaux, boutiques, jeux.' },
          quote: { en: 'relational databases turned out to generalize very well, beyond their original scope of business data processing', fr: 'les bases relationnelles se sont révélées très généralisables, au-delà de leur domaine d’origine, l’informatique de gestion' } },
        { group: { en: 'NoSQL arrives', fr: 'L’arrivée de NoSQL' }, p: 29,
          label: { en: 'Four reasons people looked elsewhere', fr: 'Quatre raisons d’aller voir ailleurs' },
          text: { en: 'More scale than relational databases easily reach, a liking for free and open source software, special queries, and frustration with strict schemas.', fr: 'Plus d’échelle que ce que les bases relationnelles atteignent facilement, le goût du logiciel libre, des requêtes spéciales et l’agacement face aux schémas stricts.' },
          quote: { en: 'Frustration with the restrictiveness of relational schemas, and a desire for a more dynamic and expressive data model', fr: 'La frustration face à la rigidité des schémas relationnels, et l’envie d’un modèle de données plus dynamique et plus expressif' } },
        { group: { en: 'NoSQL arrives', fr: 'L’arrivée de NoSQL' }, p: 29,
          label: { en: 'Expect to use several', fr: 'Attendez-vous à en utiliser plusieurs' },
          text: { en: 'One use case may call for a different tool than the next. The likely future is relational and nonrelational databases living side by side.', fr: 'Un cas d’usage peut demander un autre outil que le suivant. L’avenir probable : des bases relationnelles et non relationnelles côte à côte.' },
          quote: { en: 'the best choice of technology for one use case may well be different from the best choice for another use case', fr: 'le meilleur choix technologique pour un cas d’usage peut très bien différer du meilleur choix pour un autre' } },
      ],
      scene: {
        title: { en: 'A piece of data goes down through four layers', fr: 'Une donnée descend à travers quatre couches' },
        setup(s) {
          const names = [{ en: 'Your code: objects, APIs', fr: 'Votre code : objets, API' }, { en: 'Data model: JSON, tables, graph', fr: 'Modèle : JSON, tables, graphe' },
            { en: 'Database engine: bytes', fr: 'Moteur de la base : octets' }, { en: 'Hardware: currents, light', fr: 'Matériel : courants, lumière' }];
          const l = names.map((n, i) => s.box(96, 10 + i * 58, 254, 42, n));
          const lane = l.map((_, i) => ({ x: 48, y: 31 + i * 58 }));
          const say = [
            { en: 'You think in people, jobs and orders.', fr: 'Vous pensez en personnes, emplois, commandes.' },
            { en: 'To store it, you pick a general shape: this is the choice this chapter is about.', fr: 'Pour l’enregistrer, vous choisissez une forme générale : c’est le choix dont parle ce chapitre.' },
            { en: 'The database engineers decided how that shape becomes bytes. That is chapter 3.', fr: 'Les ingénieurs de la base ont décidé comment cette forme devient des octets. C’est le chapitre 3.' },
            { en: 'And hardware engineers decided how bytes become currents, light or magnetic fields.', fr: 'Et les ingénieurs du matériel ont décidé comment les octets deviennent courants, lumière ou champs magnétiques.' }];
          const as = ['user', '{ json }', '0110', '~~~'];
          let at = 0;
          const chip = s.box(12, 19, 72, 24, as[0], 'parcel');
          const show = () => { l.forEach((b, i) => b.cls('on', i === at).cls('off', i > at)); chip.say(as[at]); s.say(say[at]); };
          show();
          s.button({ en: 'One layer down', fr: 'Une couche plus bas' }, async () => {
            if (at === 3) return s.say({ en: 'This is the bottom. Your code never had to know about it.', fr: 'C’est le fond. Votre code n’a jamais eu besoin de le savoir.' });
            at++; await chip.move(lane[at].x, lane[at].y, 600); show();
          });
          s.button({ en: 'Back to your code', fr: 'Retour à votre code' }, async () => {
            at = 0; await chip.move(lane[0].x, lane[0].y, 900); show();
            s.say({ en: 'Going up, each layer hands back a clean shape and keeps its own mess hidden.', fr: 'En remontant, chaque couche rend une forme propre et garde son désordre caché.' });
          });
        },
      },
      quiz: {
        q: { en: 'What does the name “NoSQL” tell you about a database?', fr: 'Que vous apprend le nom « NoSQL » sur une base de données ?' },
        options: [{ en: 'It stores JSON documents', fr: 'Elle enregistre des documents JSON' }, { en: 'It is always faster than a relational one', fr: 'Elle est toujours plus rapide qu’une base relationnelle' }, { en: 'Very little: it names no particular technology', fr: 'Très peu de choses : il ne désigne aucune technologie précise' }],
        answer: 2,
        why: { en: 'It was a catchy hashtag for a 2009 meetup. Many different systems now sit under it.', fr: 'C’était un hashtag accrocheur pour une rencontre en 2009. Beaucoup de systèmes différents s’y rangent aujourd’hui.' },
      },
      cards: [
        { id: 'layer-job', q: { en: 'In a stack of data models, what does each layer do for the one above?', fr: 'Dans un empilement de modèles de données, que fait chaque couche pour celle du dessus ?' }, a: { en: 'It hides its own complexity behind a clean data model.', fr: 'Elle cache sa propre complexité derrière un modèle de données propre.' } },
        { id: 'why-nosql', q: { en: 'Name two forces that pushed people towards NoSQL.', fr: 'Citez deux raisons qui ont poussé vers NoSQL.' }, a: { en: 'Any two of: greater scale, free and open source software, special queries, less rigid schemas.', fr: 'Deux parmi : plus d’échelle, logiciel libre, requêtes spéciales, schémas moins rigides.' } },
        { id: 'polyglot', q: { en: 'What is polyglot persistence?', fr: 'Qu’est-ce que la persistance polyglotte ?' }, a: { en: 'Relational and nonrelational databases used side by side, each for what suits it.', fr: 'Des bases relationnelles et non relationnelles utilisées côte à côte, chacune pour ce qui lui convient.' } },
      ],
    },
    {
      id: 'gates-resume', kind: 'case', p: [29, 32],
      parent: 'model-layers', link: { en: 'for example, one résumé', fr: 'par exemple, un CV' },
      title: { en: 'Bill Gates’s résumé: four tables or one document?', fr: 'Le CV de Bill Gates : quatre tables ou un document ?' },
      line: {
        en: 'The same LinkedIn profile, stored in two ways. One is scattered over several tables, the other comes back in one read.',
        fr: 'Le même profil LinkedIn, enregistré de deux façons. L’une l’éparpille dans plusieurs tables, l’autre le rend en une lecture.',
      },
      story: {
        en: ['The book takes a public profile as its example: Bill Gates on LinkedIn. One first name, one last name, but **several** jobs, **several** schools, several ways to be contacted.',
          '**In tables.** The name goes in a `users` table. Jobs, schools and contact details each get their own table, and every row there points back to user 251. To show the page, you query each table, or write a messy join.',
          '**In a document.** Everything sits in one JSON document. The jobs are a list inside it. One query is enough.',
          'A résumé is mostly a self-contained page, so here the document fits well. MongoDB, RethinkDB, CouchDB and Espresso work this way.'],
        fr: ['Le livre prend un profil public comme exemple : Bill Gates sur LinkedIn. Un prénom, un nom, mais **plusieurs** emplois, **plusieurs** écoles, plusieurs moyens de contact.',
          '**En tables.** Le nom va dans une table `users`. Emplois, écoles et contacts ont chacun leur table, et chaque ligne y renvoie à l’utilisateur 251. Pour afficher la page, on interroge chaque table, ou on écrit une jointure pénible.',
          '**En document.** Tout tient dans un seul document JSON. Les emplois y forment une liste. Une seule requête suffit.',
          'Un CV est surtout une page qui se suffit à elle-même : ici, le document convient bien. MongoDB, RethinkDB, CouchDB et Espresso fonctionnent ainsi.'],
      },
      terms: ['impedance-mismatch', 'orm', 'one-to-many', 'locality', 'foreign-key'],
      ideas: [
        { group: { en: 'The gap', fr: 'Le fossé' }, p: [29, 30],
          label: { en: 'Objects do not look like tables', fr: 'Les objets ne ressemblent pas aux tables' },
          text: { en: 'Your code handles objects, the database handles rows. Something must translate, and that is the common complaint about the SQL model.', fr: 'Votre code manipule des objets, la base manipule des lignes. Il faut traduire, et c’est le reproche courant fait au modèle SQL.' },
          quote: { en: 'an awkward translation layer is required between the objects', fr: 'une couche de traduction malcommode est nécessaire entre les objets' } },
        { group: { en: 'The gap', fr: 'Le fossé' }, p: 30,
          label: { en: 'ORMs help, but not fully', fr: 'Les ORM aident, sans tout résoudre' },
          text: { en: 'Tools like ActiveRecord and Hibernate write much of the translation for you. The two models remain different underneath.', fr: 'Des outils comme ActiveRecord et Hibernate écrivent une bonne partie de la traduction. En dessous, les deux modèles restent différents.' },
          quote: { en: 'they can’t completely hide the differences between the two models', fr: 'ils ne peuvent pas cacher complètement les différences entre les deux modèles' } },
        { group: { en: 'Three ways to store the lists', fr: 'Trois façons de ranger les listes' }, p: 30,
          label: { en: 'Separate tables', fr: 'Des tables séparées' },
          text: { en: 'The traditional way: jobs, schools and contacts each in their own table, linked by a foreign key.', fr: 'La façon traditionnelle : emplois, écoles et contacts dans leur propre table, reliés par une clé étrangère.' },
          quote: { en: 'put positions, education, and contact information in separate tables, with a foreign key reference to the users table', fr: 'mettre emplois, formation et coordonnées dans des tables séparées, avec une clé étrangère vers la table users' } },
        { group: { en: 'Three ways to store the lists', fr: 'Trois façons de ranger les listes' }, p: 30,
          label: { en: 'JSON or XML inside a row', fr: 'Du JSON ou du XML dans une ligne' },
          text: { en: 'Many relational databases now have a JSON or XML type you can search inside. If you put the JSON in a plain text column instead, the database typically cannot look into it.', fr: 'Beaucoup de bases relationnelles ont un type JSON ou XML dans lequel on peut chercher. Si vous mettez le JSON dans une simple colonne de texte, la base ne peut en général pas regarder dedans.' },
          quote: { en: 'you typically cannot use the database to query for values inside that encoded column', fr: 'on ne peut en général pas demander à la base de chercher des valeurs dans cette colonne encodée' } },
        { group: { en: 'What the document wins', fr: 'Ce que gagne le document' }, p: 32,
          label: { en: 'One place, one query', fr: 'Un seul endroit, une seule requête' },
          text: { en: 'All the pieces of the profile live together, so a page load does not have to gather them.', fr: 'Toutes les parties du profil vivent ensemble : afficher la page ne demande pas de les rassembler.' },
          quote: { en: 'all the relevant information is in one place, and one query is sufficient', fr: 'toutes les informations utiles sont au même endroit, et une seule requête suffit' } },
        { group: { en: 'What the document wins', fr: 'Ce que gagne le document' }, p: 32,
          label: { en: 'The data is a tree, and it shows', fr: 'Les données forment un arbre, et cela se voit' },
          text: { en: 'One user, many jobs, many schools: that is a tree. JSON lets you write it as a tree.', fr: 'Un utilisateur, plusieurs emplois, plusieurs écoles : c’est un arbre. JSON permet de l’écrire comme un arbre.' },
          quote: { en: 'the JSON representation makes this tree structure explicit', fr: 'la représentation JSON rend cette structure en arbre explicite' } },
      ],
      scene: {
        title: { en: 'Reading one profile from four tables, then from one document', fr: 'Lire un profil dans quatre tables, puis dans un document' },
        setup(s) {
          const page = s.box(12, 84, 84, 72, { en: 'Profile\npage', fr: 'Page du\nprofil' });
          const names = ['users', 'positions', 'education', 'contact_info'];
          const t = names.map((n, i) => s.box(228, 10 + i * 57, 118, 44, n));
          let wires = t.map(x => s.line(page, x)), doc;
          s.steps([
            { say: { en: 'In tables, the profile is cut up. The name lives in `users`, the lists live in three other tables.', fr: 'En tables, le profil est découpé. Le nom est dans `users`, les listes dans trois autres tables.' }, run: () => { t[0].cls('on'); } },
            { say: { en: 'Each row says which person it belongs to: user **251**.', fr: 'Chaque ligne dit à qui elle appartient : l’utilisateur **251**.' }, run: () => t.forEach((x, i) => { x.cls('on'); x.say(`${names[i]}\n251`); }) },
            { say: { en: 'Show the page: ask each table for 251, then put the pieces back together. Four questions.', fr: 'Afficher la page : demander 251 à chaque table, puis recoller les morceaux. Quatre questions.' },
              run: async () => { for (const x of t) { await s.fly(page, x, '251 ?', 380); await s.fly(x, page, names[t.indexOf(x)].slice(0, 7), 380); } page.cls('good'); } },
            { say: { en: 'As a document, the same information sits in one place, lists included.', fr: 'En document, les mêmes informations sont au même endroit, listes comprises.' },
              run: async () => { page.cls('good', false); wires.forEach(w => w.remove()); await Promise.all(t.map(x => x.move(287, 120, 700))); t.forEach(x => x.remove());
                doc = s.box(200, 26, 150, 188, '{ user_id: 251\nname: Bill Gates\npositions: [2]\neducation: [2]\ncontact_info }', 'on'); s.line(page, { x: 200, y: 120 }); } },
            { say: { en: 'Show the page again. **One question** is enough.', fr: 'Affichez la page à nouveau. **Une seule question** suffit.' },
              run: async () => { await s.fly(page, { x: 214, y: 120 }, '251 ?', 700); await s.fly({ x: 214, y: 120 }, page, '{ all }', 700); page.cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why does the JSON document return the profile with less work?', fr: 'Pourquoi le document JSON rend-il le profil avec moins de travail ?' },
        options: [{ en: 'JSON is a smaller format than SQL', fr: 'JSON est un format plus petit que SQL' }, { en: 'Everything about the profile is stored in one place', fr: 'Tout ce qui concerne le profil est rangé au même endroit' }, { en: 'Document databases have no schema', fr: 'Les bases de documents n’ont pas de schéma' }],
        answer: 1,
        why: { en: 'This is locality. The tables need several queries or a join; the document needs one query.', fr: 'C’est la localité. Les tables demandent plusieurs requêtes ou une jointure ; le document en demande une.' },
      },
      cards: [
        { id: 'mismatch', q: { en: 'What is the impedance mismatch?', fr: 'Qu’est-ce que le décalage objet-relationnel ?' }, a: { en: 'The gap between objects in the code and tables, rows and columns in the database, which needs a translation layer.', fr: 'Le fossé entre les objets du code et les tables, lignes et colonnes de la base, qui demande une couche de traduction.' } },
        { id: 'tree', q: { en: 'Why does a résumé suit the document model?', fr: 'Pourquoi un CV convient-il au modèle document ?' }, a: { en: 'It is mostly self-contained, and its one-to-many lists form a tree, which JSON shows directly.', fr: 'Il se suffit presque à lui-même, et ses listes un-à-plusieurs forment un arbre, que JSON montre directement.' } },
        { id: 'text-column', q: { en: 'What do you typically lose by storing JSON in a plain text column?', fr: 'Que perd-on en général en rangeant du JSON dans une simple colonne de texte ?' }, a: { en: 'The database can no longer query for values inside it.', fr: 'La base ne peut plus chercher de valeurs à l’intérieur.' } },
      ],
    },
    {
      id: 'ids-over-copies', p: [33, 35],
      link: { en: 'then, facts point to each other', fr: 'puis, les faits se relient' },
      title: { en: 'Write a fact once, then point to it', fr: 'Écrivez un fait une fois, puis pointez vers lui' },
      line: {
        en: 'Copied text goes stale. An ID never has to change, but you pay for it with a join.',
        fr: 'Un texte recopié finit par être périmé. Un identifiant n’a jamais besoin de changer, mais il se paie d’une jointure.',
      },
      story: {
        en: ['Your friend moves house. If you wrote her address in your diary, on the fridge and in your phone, you must correct all three. Forget one, and a birthday card gets lost.',
          'Now imagine you only ever wrote “Zoe’s house”, and kept **one** list that says where Zoe’s house is. She moves, you fix one line, and every note is right again.',
          'The price: each time you need the address, you must go and look at the list. That extra trip is a **join**.'],
        fr: ['Votre amie déménage. Si vous aviez noté son adresse dans l’agenda, sur le frigo et dans le téléphone, il faut corriger les trois. Oubliez-en un, et une carte d’anniversaire se perd.',
          'Imaginez maintenant que vous n’ayez écrit partout que « chez Zoé », avec **une** seule liste qui dit où c’est. Elle déménage, vous corrigez une ligne, et toutes les notes sont justes.',
          'Le prix : chaque fois qu’il vous faut l’adresse, vous devez aller voir la liste. Ce détour, c’est une **jointure**.'],
      },
      terms: ['normalization', 'many-to-many', 'join', 'foreign-key'],
      ideas: [
        { group: { en: 'Why an ID', fr: 'Pourquoi un identifiant' }, p: 33,
          label: { en: 'An ID never needs to change', fr: 'Un identifiant n’a jamais à changer' },
          text: { en: 'People care about names, so names change. `us:91` means nothing to people, so it can stay forever while the name behind it moves on.', fr: 'Les noms comptent pour les gens, donc ils changent. `us:91` ne dit rien à personne : il peut rester pour toujours pendant que le nom derrière évolue.' },
          quote: { en: 'the ID can remain the same, even if the information it identifies changes', fr: 'l’identifiant peut rester le même, même si l’information qu’il désigne change' } },
        { group: { en: 'Why an ID', fr: 'Pourquoi un identifiant' }, p: 33,
          label: { en: 'Copies can disagree', fr: 'Les copies peuvent se contredire' },
          text: { en: 'With copied text, a change means many writes, and a missed copy leaves the data contradicting itself.', fr: 'Avec du texte recopié, un changement demande beaucoup d’écritures, et une copie oubliée met les données en contradiction.' },
          quote: { en: 'risks inconsistencies (where some copies of the information are updated but others aren’t)', fr: 'risque d’incohérences (certaines copies de l’information sont mises à jour, d’autres non)' } },
        { group: { en: 'Why an ID', fr: 'Pourquoi un identifiant' }, p: 33,
          label: { en: 'Bonus: spelling, translation, search', fr: 'En prime : orthographe, traduction, recherche' },
          text: { en: 'A standard list gives one spelling, avoids confusion between towns with the same name, can be translated, and can know that Seattle is in Washington.', fr: 'Une liste standard donne une seule orthographe, évite de confondre des villes de même nom, peut être traduite et peut savoir que Seattle est dans l’État de Washington.' },
          quote: { en: 'the list of regions can encode the fact that Seattle is in Washington', fr: 'la liste des régions peut contenir le fait que Seattle est dans l’État de Washington' } },
        { group: { en: 'The price: joins', fr: 'Le prix : les jointures' }, p: 34,
          label: { en: 'Easy in tables, weak in documents', fr: 'Faciles en tables, faibles en documents' },
          text: { en: 'Pointing by ID is everyday work for a relational database. Document databases often support joins poorly.', fr: 'Pointer par identifiant est le quotidien d’une base relationnelle. Les bases de documents gèrent souvent mal les jointures.' },
          quote: { en: 'joins are not needed for one-to-many tree structures, and support for joins is often weak', fr: 'les jointures ne sont pas nécessaires pour les arbres un-à-plusieurs, et leur prise en charge est souvent faible' } },
        { group: { en: 'The price: joins', fr: 'Le prix : les jointures' }, p: 34,
          label: { en: 'No join? Your code does it', fr: 'Pas de jointure ? Votre code s’en charge' },
          text: { en: 'If the database cannot join, your application makes several queries and does the matching. For small lists that rarely change, it can just keep them in memory.', fr: 'Si la base ne sait pas joindre, votre application fait plusieurs requêtes et rapproche les données. Pour de petites listes qui changent peu, elle peut les garder en mémoire.' },
          quote: { en: 'the work of making the join is shifted from the database to the application code', fr: 'le travail de jointure passe de la base au code de l’application' } },
        { group: { en: 'The price: joins', fr: 'Le prix : les jointures' }, p: 34,
          label: { en: 'Data grows more connected', fr: 'Les données se relient avec le temps' },
          text: { en: 'Today a company is just a word on a résumé. Tomorrow it has a page and a logo, and users write recommendations about each other. A version one without joins may not stay that way.', fr: 'Aujourd’hui, une entreprise n’est qu’un mot sur un CV. Demain, elle a une page et un logo, et les utilisateurs se recommandent entre eux. Une première version sans jointures peut ne pas le rester.' },
          quote: { en: 'data has a tendency of becoming more interconnected as features are added to applications', fr: 'les données ont tendance à devenir plus interconnectées à mesure que l’application gagne des fonctionnalités' } },
      ],
      scene: {
        title: { en: 'Renaming a region: copied text against an ID', fr: 'Renommer une région : texte recopié ou identifiant' },
        setup(s) {
          const Old = { en: 'Old name', fr: 'Ancien nom' }, New = { en: 'New name', fr: 'Nouveau' };
          s.text(76, 14, { en: 'Text copied', fr: 'Texte recopié' }); s.text(270, 14, { en: 'ID and one list', fr: 'ID et une liste' });
          const c = [0, 1, 2].map(i => s.box(22, 34 + i * 66, 108, 46, ''));
          const p = [0, 1, 2].map(i => s.box(184, 34 + i * 66, 62, 46, 'us:91'));
          const list = s.box(270, 82, 84, 82, '');
          p.forEach(x => s.line(x, list));
          const reset = () => { c.forEach(x => x.say(Old).cls('good', false).cls('bad', false)); list.say({ en: 'us:91\n=\nOld name', fr: 'us:91\n=\nAncien' }).cls('good', false); p.forEach(x => x.cls('good', false)); };
          reset();
          s.say({ en: 'Three profiles live in the same region. The region changes its name. Rename it on each side.', fr: 'Trois profils sont dans la même région. La région change de nom. Renommez-la de chaque côté.' });
          s.button({ en: 'Rename the copies', fr: 'Renommer les copies' }, async () => {
            for (const i of [0, 1]) { await s.wait(450); c[i].say(New).cls('good'); }
            await s.wait(450); c[2].cls('bad');
            s.say({ en: 'Three places to write, and the third was missed. Now the profiles **disagree** about the same region.', fr: 'Trois endroits à corriger, et le troisième a été oublié. Les profils se **contredisent** sur la même région.' });
          });
          s.button({ en: 'Rename behind the ID', fr: 'Renommer derrière l’ID' }, async () => {
            await s.wait(450); list.say({ en: 'us:91\n=\nNew name', fr: 'us:91\n=\nNouveau' }).cls('good'); p.forEach(x => x.cls('good'));
            s.say({ en: 'One write. No profile was touched, and all three are right.', fr: 'Une seule écriture. Aucun profil n’a été touché, et les trois sont justes.' });
          });
          s.button({ en: 'Read a profile', fr: 'Lire un profil' }, async () => {
            await s.fly(p[1], list, 'us:91 ?', 700); await s.fly(list, p[1], { en: 'name', fr: 'nom' }, 700);
            s.say({ en: 'The price of the ID: one more lookup to turn it into a name. That is a **join**. The copy on the left needs none.', fr: 'Le prix de l’ID : une recherche de plus pour retrouver le nom. C’est une **jointure**. La copie de gauche n’en a pas besoin.' });
          });
          s.button({ en: 'Start again', fr: 'Recommencer' }, async () => { reset(); s.say({ en: 'Back to the old name everywhere.', fr: 'Retour à l’ancien nom partout.' }); });
        },
      },
      quiz: {
        q: { en: 'A recommender changes her photo. Every recommendation she wrote must show the new one. What should each recommendation store?', fr: 'Une personne qui recommande change de photo. Toutes ses recommandations doivent montrer la nouvelle. Que doit enregistrer chacune ?' },
        options: [{ en: 'A reference to her profile', fr: 'Une référence vers son profil' }, { en: 'A copy of the photo, for faster reading', fr: 'Une copie de la photo, pour lire plus vite' }, { en: 'Her name and photo as text', fr: 'Son nom et sa photo sous forme de texte' }],
        answer: 0,
        why: { en: 'With a reference, the photo is updated in one place and every recommendation follows.', fr: 'Avec une référence, la photo est mise à jour à un seul endroit et toutes les recommandations suivent.' },
      },
      cards: [
        { id: 'id-stable', q: { en: 'Why can an ID stay the same forever?', fr: 'Pourquoi un identifiant peut-il rester le même pour toujours ?' }, a: { en: 'It has no meaning to humans, so nothing in the real world forces it to change.', fr: 'Il n’a pas de sens pour les humains, donc rien dans le monde réel ne l’oblige à changer.' } },
        { id: 'not-normalized', q: { en: 'What is the rule of thumb to spot a schema that is not normalized?', fr: 'Quelle règle simple permet de repérer un schéma non normalisé ?' }, a: { en: 'You are duplicating values that could be stored in just one place.', fr: 'On y recopie des valeurs qui pourraient n’être rangées qu’à un seul endroit.' } },
        { id: 'app-join', q: { en: 'Your database has no joins. How do you still follow an ID?', fr: 'Votre base ne fait pas de jointures. Comment suivre quand même un identifiant ?' }, a: { en: 'The application makes extra queries and matches the results itself.', fr: 'L’application fait des requêtes supplémentaires et rapproche elle-même les résultats.' } },
      ],
    },
    {
      id: 'ims-codasyl-history', kind: 'case', p: [36, 38],
      parent: 'ids-over-copies', link: { en: 'an old fight over links', fr: 'un vieux débat sur les liens' },
      title: { en: 'The 1970s already had this argument', fr: 'Les années 1970 ont déjà eu ce débat' },
      line: {
        en: 'IBM’s IMS stored trees, much like JSON. It hit the same wall as document databases, and two rivals tried to climb over it.',
        fr: 'IMS, d’IBM, rangeait des arbres, un peu comme JSON. Il a buté sur le même mur que les bases de documents, et deux rivaux ont tenté de le franchir.',
      },
      story: {
        en: ['In the 1970s, the most popular database for business was IBM’s **IMS**. It was first built to track stock for the Apollo space program, and first sold in 1968. It is still in use today.',
          'IMS stored everything as a **tree**: records inside records, each with one parent. Great for one-to-many. But many-to-many was difficult, and it had no joins. Developers had to copy data or follow references by hand.',
          '**First answer: the network model.** A record may have several parents. But to reach it, your program walks from link to link, and you keep all the paths in your head. Committee members themselves compared it to navigating a space of n dimensions.',
          '**Second answer: the relational model.** Lay all the rows out in the open, and let a query optimizer find the path. This “great debate” lasted for much of the 1970s. The relational model took over the world.'],
        fr: ['Dans les années 1970, la base la plus populaire pour la gestion était **IMS**, d’IBM. Conçue d’abord pour suivre les stocks du programme spatial Apollo, elle a été commercialisée en 1968. Elle sert encore aujourd’hui.',
          'IMS rangeait tout dans un **arbre** : des enregistrements dans des enregistrements, chacun avec un seul parent. Parfait pour un-à-plusieurs. Mais plusieurs-à-plusieurs était difficile, et il n’y avait pas de jointures. Il fallait copier les données ou suivre les références à la main.',
          '**Première réponse : le modèle réseau.** Un enregistrement peut avoir plusieurs parents. Mais pour l’atteindre, votre programme va de lien en lien, et vous gardez tous les chemins en tête. Des membres du comité eux-mêmes parlaient de naviguer dans un espace à n dimensions.',
          '**Deuxième réponse : le modèle relationnel.** Étaler toutes les lignes au grand jour et laisser un optimiseur trouver le chemin. Ce « grand débat » a occupé une bonne partie des années 1970. Le modèle relationnel a conquis le monde.'],
      },
      terms: ['hierarchical-model', 'network-model', 'access-path', 'query-optimizer', 'relational-model'],
      ideas: [
        { group: { en: 'The tree and its wall', fr: 'L’arbre et son mur' }, p: 36,
          label: { en: 'IMS looked a lot like JSON', fr: 'IMS ressemblait beaucoup à JSON' },
          text: { en: 'Records nested in records. Fine for one-to-many, painful for many-to-many: copy the data, or resolve references yourself.', fr: 'Des enregistrements imbriqués. Bien pour un-à-plusieurs, pénible pour plusieurs-à-plusieurs : copier les données, ou résoudre soi-même les références.' },
          quote: { en: 'It represented all data as a tree of records nested within records, much like the JSON structure', fr: 'Il représentait toutes les données comme un arbre d’enregistrements imbriqués, un peu comme la structure JSON' } },
        { group: { en: 'The network answer', fr: 'La réponse réseau' }, p: 36,
          label: { en: 'Several parents allowed', fr: 'Plusieurs parents permis' },
          text: { en: 'One record for a region, and every user who lives there linked to it. Many-to-many could finally be modelled.', fr: 'Un enregistrement pour une région, et chaque habitant relié à lui. On pouvait enfin modéliser plusieurs-à-plusieurs.' },
          quote: { en: 'in the network model, a record could have multiple parents', fr: 'dans le modèle réseau, un enregistrement pouvait avoir plusieurs parents' } },
        { group: { en: 'The network answer', fr: 'La réponse réseau' }, p: 37,
          label: { en: 'But you walk every path by hand', fr: 'Mais on suit chaque chemin à la main' },
          text: { en: 'This made the best of very slow hardware. The cost was complicated, rigid code: change the paths and you had to rewrite a lot of queries.', fr: 'Cela tirait le meilleur d’un matériel très lent. Le prix : un code compliqué et rigide. Changer les chemins obligeait à réécrire beaucoup de requêtes.' },
          quote: { en: 'if you didn’t have a path to the data you wanted, you were in a difficult situation', fr: 'si vous n’aviez pas de chemin vers les données voulues, vous étiez en difficulté' } },
        { group: { en: 'The relational answer', fr: 'La réponse relationnelle' }, p: 37,
          label: { en: 'Everything out in the open', fr: 'Tout étalé au grand jour' },
          text: { en: 'A table is just a collection of rows. Read any of them, by any condition, without walking a maze.', fr: 'Une table n’est qu’une collection de lignes. Lisez n’importe laquelle, selon n’importe quelle condition, sans traverser un labyrinthe.' },
          quote: { en: 'a relation (table) is simply a collection of tuples (rows), and that’s it', fr: 'une relation (table) est simplement une collection de tuples (lignes), et c’est tout' } },
        { group: { en: 'The relational answer', fr: 'La réponse relationnelle' }, p: 38,
          label: { en: 'Build the pathfinder once', fr: 'Construire le chercheur de chemin une fois' },
          text: { en: 'An optimizer is very hard to build. But once it exists, every application benefits. Add an index, and queries use it without being rewritten.', fr: 'Un optimiseur est très difficile à construire. Mais une fois là, toutes les applications en profitent. Ajoutez un index, et les requêtes l’utilisent sans être réécrites.' },
          quote: { en: 'you only need to build a query optimizer once, and then all applications that use the database can benefit from it', fr: 'il suffit de construire un optimiseur une fois, et toutes les applications qui utilisent la base en profitent' } },
        { group: { en: 'The relational answer', fr: 'La réponse relationnelle' }, p: 38,
          label: { en: 'Document databases: half a return', fr: 'Bases de documents : un demi-retour' },
          text: { en: 'They nest records again, like IMS. But for links to other records they use identifiers resolved at read time, as relational databases do. They have not gone the CODASYL way.', fr: 'Elles imbriquent à nouveau les enregistrements, comme IMS. Mais pour les liens, elles utilisent des identifiants résolus à la lecture, comme les bases relationnelles. Elles n’ont pas suivi la voie de CODASYL.' },
          quote: { en: 'the related item is referenced by a unique identifier, which is called a foreign key in the relational model', fr: 'l’élément lié est désigné par un identifiant unique, appelé clé étrangère dans le modèle relationnel' } },
      ],
      scene: {
        title: { en: 'Three answers to one problem: tree, network, table', fr: 'Trois réponses à un problème : arbre, réseau, table' },
        setup(s) {
          const root = s.box(140, 10, 80, 36, { en: 'Root', fr: 'Racine' });
          const a = s.box(40, 88, 88, 38, { en: 'Parent A', fr: 'Parent A' }), b = s.box(232, 88, 88, 38, { en: 'Parent B', fr: 'Parent B' });
          const x = s.box(48, 176, 72, 38, { en: 'Record', fr: 'Donnée' });
          const w = [s.line(root, a), s.line(root, b), s.line(a, x)];
          let copy;
          s.steps([
            { say: { en: '**IMS.** Everything is a tree. Each record has exactly one parent.', fr: '**IMS.** Tout est un arbre. Chaque enregistrement a exactement un parent.' } },
            { say: { en: 'What if a record belongs to A **and** B? The tree cannot say it. One way out: make a copy, and keep both in step yourself.', fr: 'Et si un enregistrement appartient à A **et** à B ? L’arbre ne sait pas le dire. Une issue : le copier, et tenir vous-même les deux à jour.' },
              run: async () => { copy = s.box(240, 176, 72, 38, { en: 'Copy', fr: 'Copie' }, 'bad'); w.push(s.line(b, copy)); await s.wait(400); } },
            { say: { en: '**Network model.** Several parents are allowed. No more copy.', fr: '**Modèle réseau.** Plusieurs parents sont permis. Plus besoin de copie.' },
              run: async () => { copy.remove(); w.pop().remove(); w.pop().remove(); await x.move(180, 195, 700); w.push(s.line(a, x), s.line(b, x)); x.cls('good'); } },
            { say: { en: 'But your program must walk there, link by link. And there are now two paths to keep in your head.', fr: 'Mais votre programme doit y aller, lien par lien. Et il y a maintenant deux chemins à garder en tête.' },
              run: async () => { for (const p of [a, b]) { await s.fly(root, p, { en: 'cursor', fr: 'curseur' }, 700); await s.fly(p, x, { en: 'cursor', fr: 'curseur' }, 700); } } },
            { say: { en: '**Relational model.** Rows lie in the open. You say what you want.', fr: '**Modèle relationnel.** Les lignes sont au grand jour. Vous dites ce que vous voulez.' },
              run: async () => { w.forEach(l => l.remove()); [root, a, b, x].forEach(o => o.remove());
                const q = s.box(14, 96, 78, 48, { en: 'Your\nquery', fr: 'Votre\nrequête' }), o = s.box(128, 96, 88, 48, { en: 'Query\noptimizer', fr: 'Optimiseur' }, 'on');
                const rows = [0, 1, 2, 3, 4].map(i => s.box(256, 18 + i * 42, 90, 32, { en: `row ${i + 1}`, fr: `ligne ${i + 1}` }));
                s.line(q, o); rows.forEach(r => s.line(o, r)); await s.wait(300); await s.fly(q, o, '?', 700); await s.fly(o, rows[3], '?', 700); rows[3].cls('good'); await s.fly(rows[3], q, 'ok', 800); } },
            { say: { en: 'The optimizer chose the path, not you. The path still exists, but it is rarely your problem any more.', fr: 'C’est l’optimiseur qui a choisi le chemin, pas vous. Le chemin existe toujours, mais ce n’est presque plus votre affaire.' } },
          ]);
        },
      },
      quiz: {
        q: { en: 'In the relational model, who chooses the access path?', fr: 'Dans le modèle relationnel, qui choisit le chemin d’accès ?' },
        options: [{ en: 'The developer, in each query', fr: 'Le développeur, dans chaque requête' }, { en: 'Nobody: there is no path any more', fr: 'Personne : il n’y a plus de chemin' }, { en: 'The query optimizer, automatically', fr: 'L’optimiseur de requêtes, automatiquement' }],
        answer: 2,
        why: { en: 'Choosing an order and indexes is still an access path. The big difference is that it is chosen automatically.', fr: 'Choisir un ordre et des index, c’est encore un chemin d’accès. La grande différence est qu’il est choisi automatiquement.' },
      },
      cards: [
        { id: 'ims-weakness', q: { en: 'What was hard in IMS, and is hard again in document databases?', fr: 'Qu’est-ce qui était difficile dans IMS, et l’est à nouveau dans les bases de documents ?' }, a: { en: 'Many-to-many relationships: you duplicate data or resolve references by hand.', fr: 'Les relations plusieurs-à-plusieurs : on duplique les données ou on résout les références à la main.' } },
        { id: 'codasyl-pain', q: { en: 'What was the cost of following access paths by hand in CODASYL?', fr: 'Quel était le prix des chemins d’accès suivis à la main dans CODASYL ?' }, a: { en: 'Complicated, inflexible code. Changing the data model meant rewriting many queries.', fr: 'Un code compliqué et rigide. Changer le modèle de données obligeait à réécrire beaucoup de requêtes.' } },
        { id: 'optimizer-once', q: { en: 'Why does a general query optimizer win in the long run?', fr: 'Pourquoi un optimiseur général gagne-t-il à long terme ?' }, a: { en: 'It is hard to build, but you build it once and every application benefits.', fr: 'Il est dur à construire, mais on le construit une fois et toutes les applications en profitent.' } },
      ],
    },
    {
      id: 'document-or-relational', p: [38, 42],
      parent: 'ids-over-copies', link: { en: 'so links choose the model', fr: 'les liens choisissent donc le modèle' },
      title: { en: 'Let the links in your data choose the model', fr: 'Laissez les liens entre vos données choisir le modèle' },
      line: {
        en: 'Trees like documents. Shared links like tables. When everything touches everything, think graph.',
        fr: 'Les arbres aiment les documents. Les liens partagés aiment les tables. Quand tout touche à tout, pensez graphe.',
      },
      story: {
        en: ['You are packing. A **suitcase** is perfect when you take everything at once: pull one handle and it all comes along.',
          'But if you only want your toothbrush, you still drag the whole suitcase. And if two people need the same coat, whose suitcase does it go in?',
          'A **wardrobe with shelves** solves the coat problem, but now you gather your things from several places. Neither is better. It depends on the trip.'],
        fr: ['Vous faites vos bagages. Une **valise** est parfaite quand on prend tout d’un coup : une poignée, et tout suit.',
          'Mais si vous voulez seulement votre brosse à dents, vous traînez quand même toute la valise. Et si deux personnes ont besoin du même manteau, dans quelle valise le mettre ?',
          'Une **armoire à étagères** règle le problème du manteau, mais il faut alors rassembler vos affaires à plusieurs endroits. Aucune n’est meilleure. Cela dépend du voyage.'],
      },
      terms: ['locality', 'one-to-many', 'many-to-many', 'join'],
      ideas: [
        { group: { en: 'Which one for you?', fr: 'Lequel pour vous ?' }, p: [38, 39],
          label: { en: 'A tree loaded whole: document', fr: 'Un arbre chargé en entier : document' },
          text: { en: 'If your data is a tree and you usually load all of it, cutting it into tables (shredding) only makes the schema heavy and the code complicated.', fr: 'Si vos données forment un arbre que vous chargez en général en entier, le découper en tables (shredding) ne fait qu’alourdir le schéma et compliquer le code.' },
          quote: { en: 'can lead to cumbersome schemas and unnecessarily complicated application code', fr: 'peut mener à des schémas lourds et à un code applicatif inutilement compliqué' } },
        { group: { en: 'Which one for you?', fr: 'Lequel pour vous ?' }, p: 39,
          label: { en: 'Many-to-many: tables pull ahead', fr: 'Plusieurs-à-plusieurs : avantage aux tables' },
          text: { en: 'Without good joins, you either keep copies in step yourself or make several requests, which is usually slower than a join in the database.', fr: 'Sans bonnes jointures, soit vous tenez vous-même les copies à jour, soit vous faites plusieurs requêtes, en général plus lentes qu’une jointure dans la base.' },
          quote: { en: 'if your application does use many-to-many relationships, the document model becomes less appealing', fr: 'si votre application utilise des relations plusieurs-à-plusieurs, le modèle document devient moins attirant' } },
        { group: { en: 'Which one for you?', fr: 'Lequel pour vous ?' }, p: 39,
          label: { en: 'No universal winner', fr: 'Pas de gagnant universel' },
          text: { en: 'For highly connected data: document is awkward, relational is acceptable, graph is most natural.', fr: 'Pour des données très reliées : le document est malcommode, le relationnel acceptable, le graphe le plus naturel.' },
          quote: { en: 'it depends on the kinds of relationships that exist between data items', fr: 'cela dépend des types de relations qui existent entre les données' } },
        { group: { en: 'Locality', fr: 'La localité' }, p: 41,
          label: { en: 'Fast when you need the whole thing', fr: 'Rapide quand il vous faut le tout' },
          text: { en: 'A document is one continuous string on disk. Data split over tables needs several index lookups, and may need more disk seeks.', fr: 'Un document est une seule chaîne continue sur le disque. Des données réparties en tables demandent plusieurs recherches d’index, et parfois plus de déplacements du disque.' },
          quote: { en: 'The locality advantage only applies if you need large parts of the document at the same time.', fr: 'L’avantage de la localité ne vaut que si vous avez besoin de grandes parties du document en même temps.' } },
        { group: { en: 'Locality', fr: 'La localité' }, p: 41,
          label: { en: 'So keep documents small', fr: 'Gardez donc de petits documents' },
          text: { en: 'The database typically loads the whole document to read a little of it, and usually rewrites it all to update it.', fr: 'La base charge en général tout le document pour en lire un peu, et le réécrit souvent en entier pour le modifier.' },
          quote: { en: 'it is generally recommended that you keep documents fairly small and avoid writes that increase the size of a document', fr: 'il est généralement conseillé de garder des documents assez petits et d’éviter les écritures qui les agrandissent' } },
        { group: { en: 'They are growing alike', fr: 'Ils se rapprochent' }, p: [41, 42],
          label: { en: 'Each side borrows from the other', fr: 'Chacun emprunte à l’autre' },
          text: { en: 'PostgreSQL, MySQL and IBM DB2 handle JSON. RethinkDB does joins. Google’s Spanner nests rows inside a parent table for locality.', fr: 'PostgreSQL, MySQL et IBM DB2 gèrent le JSON. RethinkDB fait des jointures. Spanner, de Google, imbrique des lignes dans une table parente pour la localité.' },
          quote: { en: 'A hybrid of the relational and document models is a good route for databases to take in the future.', fr: 'Un hybride des modèles relationnel et document est une bonne voie pour les bases à l’avenir.' } },
      ],
      scene: {
        title: { en: 'Add links between items and see which model fits', fr: 'Ajoutez des liens entre les données et voyez quel modèle convient' },
        setup(s) {
          const spots = [[70, 14], [240, 14], [24, 76], [100, 76], [200, 76], [276, 76]];
          const n = spots.map(([x, y], i) => s.box(x, y, 50, 32, ['A', 'B', 'a1', 'a2', 'b1', 'b2'][i]));
          const m = [{ en: 'Document', fr: 'Document' }, { en: 'Relational', fr: 'Relationnel' }, { en: 'Graph', fr: 'Graphe' }].map((t, i) => s.box(14 + i * 114, 172, 104, 50, t));
          s.text(180, 154, { en: 'Best fit according to the book', fr: 'Le plus adapté selon le livre' });
          [[0, 2], [0, 3], [1, 4], [1, 5]].forEach(([i, j]) => s.line(n[i], n[j]));
          let extra = [];
          const more = [[], [[3, 1], [4, 0]], [[3, 1], [4, 0], [2, 3], [3, 4], [4, 5], [0, 1], [0, 5], [1, 2]]];
          const say = [
            { en: 'Two separate trees, each loaded whole. A **document** is probably a good idea. Cutting them into tables would only add work.', fr: 'Deux arbres séparés, chargés en entier. Un **document** est probablement une bonne idée. Les découper en tables ne ferait qu’ajouter du travail.' },
            { en: 'Some items are now shared. The document model loses its appeal; the **relational** model handles simple cases like this with joins.', fr: 'Certaines données sont maintenant partagées. Le document perd de son attrait ; le **relationnel** gère ces cas simples avec des jointures.' },
            { en: 'Everything touches everything. Document: awkward. Relational: acceptable. **Graph**: the most natural.', fr: 'Tout touche à tout. Document : malcommode. Relationnel : acceptable. **Graphe** : le plus naturel.' }];
          s.range({ en: 'Links between items', fr: 'Liens entre les données' }, 0, 2, 0, v => {
            extra.forEach(l => l.remove()); extra = more[v].map(([i, j]) => s.line(n[i], n[j]));
            m.forEach((b, i) => b.cls('on', i === v).cls('off', i !== v)); s.say(say[v]);
          });
        },
      },
      quiz: {
        q: { en: 'You store large documents, but each page shows just one small field. What typically happens?', fr: 'Vous stockez de gros documents, mais chaque page n’affiche qu’un petit champ. Que se passe-t-il en général ?' },
        options: [{ en: 'Locality makes it fast', fr: 'La localité rend cela rapide' }, { en: 'The database loads the whole document anyway', fr: 'La base charge quand même tout le document' }, { en: 'The database reads only that field', fr: 'La base ne lit que ce champ' }],
        answer: 1,
        why: { en: 'Locality helps when you need large parts of the document together. For one small field it can be wasteful.', fr: 'La localité aide quand il faut de grandes parties du document ensemble. Pour un petit champ, c’est du gaspillage.' },
      },
      cards: [
        { id: 'when-document', q: { en: 'When is a document model probably a good idea?', fr: 'Quand un modèle document est-il probablement une bonne idée ?' }, a: { en: 'When data is a tree of one-to-many relationships and the whole tree is usually loaded at once.', fr: 'Quand les données forment un arbre un-à-plusieurs, en général chargé en entier.' } },
        { id: 'connected', q: { en: 'Rank the three models for highly interconnected data.', fr: 'Classez les trois modèles pour des données très interconnectées.' }, a: { en: 'Graph is most natural, relational is acceptable, document is awkward.', fr: 'Le graphe est le plus naturel, le relationnel acceptable, le document malcommode.' } },
        { id: 'small-docs', q: { en: 'Why keep documents fairly small?', fr: 'Pourquoi garder des documents assez petits ?' }, a: { en: 'Reading a small part typically loads all of it, and an update usually rewrites all of it.', fr: 'En lire une petite partie charge en général le tout, et une mise à jour le réécrit souvent en entier.' } },
      ],
    },
    {
      id: 'schema-flexibility', p: [39, 41],
      parent: 'document-or-relational', link: { en: 'they also differ on the rules', fr: 'ils diffèrent aussi sur les règles' },
      title: { en: 'There is always a schema somewhere', fr: 'Il y a toujours un schéma quelque part' },
      line: {
        en: 'Either the database checks the structure when you write, or your code has to guess it when you read.',
        fr: 'Soit la base vérifie la structure à l’écriture, soit votre code doit la deviner à la lecture.',
      },
      story: {
        en: ['One school checks your bag **at the door**: a pencil, a ruler, a notebook, or you do not get in. Inside, the teacher can count on it.',
          'Another school lets everyone in. The teacher then has to say: “Has everyone got a ruler? No? Use the edge of a book.”',
          'Both schools have rules. In one they live at the door, in the other they live **in the teacher’s head**.'],
        fr: ['Une école vérifie votre cartable **à la porte** : un crayon, une règle, un cahier, sinon on n’entre pas. En classe, la maîtresse peut compter dessus.',
          'Une autre école laisse entrer tout le monde. La maîtresse doit alors demander : « Tout le monde a une règle ? Non ? Prenez le bord d’un livre. »',
          'Les deux écoles ont des règles. Dans l’une, elles sont à la porte. Dans l’autre, elles sont **dans la tête de la maîtresse**.'],
      },
      terms: ['schema-on-read', 'schema-on-write'],
      ideas: [
        { group: { en: 'Two places for the rules', fr: 'Deux endroits pour les règles' }, p: 39,
          label: { en: '“Schemaless” is misleading', fr: '« Sans schéma » est trompeur' },
          text: { en: 'The code that reads the data expects some fields to be there. That expectation is a schema, only nobody enforces it.', fr: 'Le code qui lit les données s’attend à trouver certains champs. Cette attente est un schéma, seulement personne ne l’impose.' },
          quote: { en: 'there is an implicit schema, but it is not enforced by the database', fr: 'il y a un schéma implicite, mais la base ne l’impose pas' } },
        { group: { en: 'Two places for the rules', fr: 'Deux endroits pour les règles' }, p: 40,
          label: { en: 'Like dynamic and static typing', fr: 'Comme le typage dynamique et statique' },
          text: { en: 'Checking at read time resembles runtime type checks. Checking at write time resembles compile-time checks. The debate is just as lively, with no overall right answer.', fr: 'Vérifier à la lecture ressemble au typage à l’exécution. Vérifier à l’écriture ressemble au typage à la compilation. Le débat est aussi vif, sans bonne réponse générale.' },
          quote: { en: 'Schema-on-read is similar to dynamic (runtime) type checking in programming languages', fr: 'Le schéma à la lecture ressemble à la vérification de types dynamique (à l’exécution) des langages de programmation' } },
        { group: { en: 'Changing the format', fr: 'Changer le format' }, p: 40,
          label: { en: 'Document: new shape, old shape, one `if`', fr: 'Document : deux formes et un `if`' },
          text: { en: 'To split a full name in two, just start writing the new fields. Your code handles the old documents when it meets them.', fr: 'Pour couper un nom complet en deux, commencez simplement à écrire les nouveaux champs. Votre code gère les anciens documents quand il en rencontre.' },
          quote: { en: 'start writing new documents with the new fields and have code in the application that handles the case when old documents are read', fr: 'commencer à écrire de nouveaux documents avec les nouveaux champs, et avoir du code qui gère la lecture des anciens' } },
        { group: { en: 'Changing the format', fr: 'Changer le format' }, p: 40,
          label: { en: 'Table: a migration, not always slow', fr: 'Table : une migration, pas toujours lente' },
          text: { en: 'Adding a column takes a few milliseconds in most relational databases. MySQL is the exception named: it copies the whole table. Filling the column with `UPDATE` is likely to be slow anywhere, as every row is rewritten.', fr: 'Ajouter une colonne prend quelques millisecondes dans la plupart des bases relationnelles. MySQL est l’exception citée : il copie toute la table. Remplir la colonne avec `UPDATE` risque d’être lent partout, car chaque ligne est réécrite.' },
          quote: { en: 'most relational database systems execute the ALTER TABLE statement in a few milliseconds', fr: 'la plupart des bases relationnelles exécutent l’instruction ALTER TABLE en quelques millisecondes' } },
        { group: { en: 'Which to pick', fr: 'Lequel choisir' }, p: [40, 41],
          label: { en: 'Mixed data: check when reading', fr: 'Données variées : vérifier à la lecture' },
          text: { en: 'Useful when there are many kinds of objects, or when an outside system you do not control decides the structure.', fr: 'Utile quand il y a beaucoup de types d’objets, ou quand un système externe que vous ne contrôlez pas décide de la structure.' },
          quote: { en: 'The structure of the data is determined by external systems over which you have no control', fr: 'La structure des données est déterminée par des systèmes externes que vous ne contrôlez pas' } },
        { group: { en: 'Which to pick', fr: 'Lequel choisir' }, p: 41,
          label: { en: 'Same shape everywhere: enforce it', fr: 'Même forme partout : imposez-la' },
          text: { en: 'If every record should look alike, a schema writes that down and guards it for you.', fr: 'Si tous les enregistrements doivent se ressembler, un schéma l’écrit noir sur blanc et le garantit pour vous.' },
          quote: { en: 'schemas are a useful mechanism for documenting and enforcing that structure', fr: 'les schémas sont un moyen utile de documenter et d’imposer cette structure' } },
      ],
      scene: {
        title: { en: 'Splitting “name” into first name and last name', fr: 'Couper « name » en prénom et nom' },
        setup(s) {
          s.text(88, 14, { en: 'Documents', fr: 'Documents' }); s.text(272, 14, { en: 'Table', fr: 'Table' });
          const d = ['Ann Lee', 'Bo Diaz'].map((n, i) => s.box(12, 30 + i * 42, 152, 32, `name: ${n}`));
          const slot = s.box(12, 114, 152, 32, '', 'off');
          const code = s.box(12, 178, 152, 48, { en: 'Your reading code', fr: 'Votre code lecteur' });
          const rows = ['Ann Lee', 'Bo Diaz', 'Cy Roy', 'Di Kay'].map((n, i) => ({ n, b: s.box(196, 30 + i * 42, 152, 32, n) }));
          s.say({ en: 'You stored full names. Now you want the first name alone. Try both worlds (sample names).', fr: 'Vous aviez enregistré des noms complets. Vous voulez maintenant le prénom seul. Essayez les deux mondes (noms d’exemple).' });
          s.button({ en: 'Write a new document', fr: 'Écrire un document' }, async () => {
            slot.cls('off', false).cls('good').say('first: Cy  last: Roy');
            s.say({ en: 'The new shape goes straight in. Old and new documents now live together, and the database does not mind.', fr: 'La nouvelle forme entre sans problème. Anciens et nouveaux documents cohabitent, et la base ne dit rien.' });
          });
          s.button({ en: 'Read an old document', fr: 'Lire un ancien' }, async () => {
            code.cls('on').say({ en: 'No first?\nSplit the name', fr: 'Pas de first ?\nCouper le nom' });
            await s.fly(d[0], code, 'Ann Lee', 900); code.say('first = Ann').cls('good');
            s.say({ en: 'Your code has to know that two shapes exist. The schema lives **in the reader**.', fr: 'Votre code doit savoir que deux formes existent. Le schéma vit **dans le lecteur**.' });
          });
          s.button({ en: 'Migrate the table', fr: 'Migrer la table' }, async () => {
            rows.forEach(r => r.b.cls('good', false).say(`${r.n} | NULL`)); s.say({ en: '`ALTER TABLE` adds the empty column: quick in most databases.', fr: '`ALTER TABLE` ajoute la colonne vide : rapide dans la plupart des bases.' });
            await s.wait(1100); s.say({ en: '`UPDATE` rewrites every row, one after the other. On a large table this is likely to be slow.', fr: '`UPDATE` réécrit chaque ligne, l’une après l’autre. Sur une grande table, cela risque d’être lent.' });
            for (const r of rows) { await s.wait(500); r.b.say(`${r.n} | ${r.n.split(' ')[0]}`).cls('good'); }
          });
        },
      },
      quiz: {
        q: { en: 'Your data comes from many partners who change their format without warning. Which approach tends to help?', fr: 'Vos données viennent de nombreux partenaires qui changent de format sans prévenir. Quelle approche aide plutôt ?' },
        options: [{ en: 'Schema-on-write, to reject surprises', fr: 'Le schéma à l’écriture, pour refuser les surprises' }, { en: 'No schema at all, anywhere', fr: 'Aucun schéma, nulle part' }, { en: 'Schema-on-read', fr: 'Le schéma à la lecture' }],
        answer: 2,
        why: { en: 'When outside systems decide the structure and may change it at any time, a strict schema may hurt more than it helps. The reading code still assumes some structure.', fr: 'Quand des systèmes externes décident de la structure et peuvent la changer à tout moment, un schéma strict peut nuire plus qu’il n’aide. Le code lecteur suppose quand même une structure.' },
      },
      cards: [
        { id: 'schemaless', q: { en: 'Why is “schemaless” misleading?', fr: 'Pourquoi « sans schéma » est-il trompeur ?' }, a: { en: 'The code that reads the data assumes a structure. The schema is implicit, just not enforced by the database.', fr: 'Le code qui lit les données suppose une structure. Le schéma est implicite, la base ne l’impose simplement pas.' } },
        { id: 'read-write', q: { en: 'Which kind of type checking does each schema style resemble?', fr: 'À quel typage ressemble chaque style de schéma ?' }, a: { en: 'Schema-on-read: dynamic, at runtime. Schema-on-write: static, at compile time.', fr: 'Schéma à la lecture : dynamique, à l’exécution. Schéma à l’écriture : statique, à la compilation.' } },
        { id: 'avoid-update', q: { en: 'How can you avoid a slow `UPDATE` after adding a column to a big table?', fr: 'Comment éviter un `UPDATE` lent après l’ajout d’une colonne à une grande table ?' }, a: { en: 'Leave it NULL and fill it in when reading, as you would with documents.', fr: 'La laisser à NULL et la compléter à la lecture, comme avec des documents.' } },
      ],
    },
    {
      id: 'say-what-not-how', p: [42, 46],
      link: { en: 'finally, how to ask', fr: 'enfin, comment demander' },
      title: { en: 'Say what you want, not how to get it', fr: 'Dites ce que vous voulez, pas comment l’obtenir' },
      line: {
        en: 'When a query only describes the result, the database is free to find a faster way, today or years from now.',
        fr: 'Quand une requête ne décrit que le résultat, la base est libre de trouver plus rapide, aujourd’hui ou dans des années.',
      },
      story: {
        en: ['You are in a taxi. You can say “first left, second right, straight on past the bakery”. Or you can say “the station, please”.',
          'With the first, if a road is closed, you are stuck. With the second, the driver picks another street, and tomorrow, when a new tunnel opens, he takes it **without asking you**.',
          'SQL is “the station, please”.'],
        fr: ['Vous êtes en taxi. Vous pouvez dire « première à gauche, deuxième à droite, tout droit après la boulangerie ». Ou bien « à la gare, s’il vous plaît ».',
          'Dans le premier cas, si une rue est fermée, vous êtes bloqué. Dans le second, le chauffeur prend une autre rue, et demain, quand un tunnel ouvrira, il l’empruntera **sans vous demander**.',
          'SQL, c’est « à la gare, s’il vous plaît ».'],
      },
      terms: ['declarative-imperative', 'query-optimizer'],
      ideas: [
        { group: { en: 'Two ways to ask', fr: 'Deux façons de demander' }, p: [42, 43],
          label: { en: 'Imperative: step by step', fr: 'Impératif : étape par étape' },
          text: { en: 'A loop says which operation comes first, which comes next, and when to go round again. IMS and CODASYL were queried this way.', fr: 'Une boucle dit quelle opération vient d’abord, laquelle ensuite, et quand recommencer. IMS et CODASYL s’interrogeaient ainsi.' },
          quote: { en: 'An imperative language tells the computer to perform certain operations in a certain order.', fr: 'Un langage impératif dit à l’ordinateur d’effectuer certaines opérations dans un certain ordre.' } },
        { group: { en: 'Two ways to ask', fr: 'Deux façons de demander' }, p: 43,
          label: { en: 'Declarative: the pattern you want', fr: 'Déclaratif : le motif recherché' },
          text: { en: '`SELECT * FROM animals WHERE family = \'Sharks\'` names the condition. The query optimizer picks the indexes, the joins and the order.', fr: '`SELECT * FROM animals WHERE family = \'Sharks\'` donne la condition. L’optimiseur choisit les index, les jointures et l’ordre.' },
          quote: { en: 'you just specify the pattern of the data you want', fr: 'vous précisez simplement le motif des données que vous voulez' } },
        { group: { en: 'What you gain', fr: 'Ce que vous y gagnez' }, p: 43,
          label: { en: 'The database can improve under you', fr: 'La base peut s’améliorer sous vos pieds' },
          text: { en: 'Engine details stay hidden, so the engine can get faster without anyone touching the queries.', fr: 'Les détails du moteur restent cachés : il peut devenir plus rapide sans que personne ne touche aux requêtes.' },
          quote: { en: 'makes it possible for the database system to introduce performance improvements without requiring any changes to queries', fr: 'permet au système d’améliorer ses performances sans exiger aucun changement dans les requêtes' } },
        { group: { en: 'What you gain', fr: 'Ce que vous y gagnez' }, p: 43,
          label: { en: 'Easier to run in parallel', fr: 'Plus facile à paralléliser' },
          text: { en: 'Processors now improve by adding cores. A fixed list of ordered instructions is hard to share between them. A description of the result is easier.', fr: 'Les processeurs progressent aujourd’hui en ajoutant des cœurs. Une liste d’instructions ordonnées se partage mal entre eux. Une description du résultat, plus facilement.' },
          quote: { en: 'they specify only the pattern of the results, not the algorithm that is used to determine the results', fr: 'ils ne précisent que le motif des résultats, pas l’algorithme utilisé pour les obtenir' } },
        { group: { en: 'You already do it: CSS', fr: 'Vous le faites déjà : CSS' }, p: [44, 45],
          label: { en: 'One CSS rule against a JavaScript loop', fr: 'Une règle CSS contre une boucle JavaScript' },
          text: { en: 'To colour the selected menu item, `li.selected > p` is enough. The JavaScript version is long, and the colour stays even after the item is no longer selected.', fr: 'Pour colorer l’élément de menu choisi, `li.selected > p` suffit. La version JavaScript est longue, et la couleur reste même quand l’élément n’est plus choisi.' },
          quote: { en: 'removes the blue background as soon as the selected class is removed', fr: 'retire le fond bleu dès que la classe selected est retirée' } },
      ],
      scene: {
        title: { en: 'Find the sharks: by hand, or by asking', fr: 'Trouver les requins : à la main, ou en demandant' },
        setup(s) {
          const S = { en: 'Shark', fr: 'Requin' }, W = { en: 'Whale', fr: 'Baleine' };
          const kinds = [S, W, S, W, W, S], cx = i => 32 + i * 59.2;
          let row = kinds.map((k, i) => { const b = s.box(cx(i) - 28, 96, 56, 40, k); b.shark = k === S; return b; });
          const top = s.text(180, 30, ''), clean = () => row.forEach(b => b.cls('good', false).cls('on', false));
          s.text(180, 222, { en: 'the list of animals, in storage order', fr: 'la liste des animaux, dans l’ordre du disque' });
          s.say({ en: 'Ask for the sharks in two ways. Then move the records around and think about which question still holds.', fr: 'Demandez les requins de deux façons. Puis déplacez les données et voyez quelle question tient encore.' });
          s.button({ en: 'Loop by hand', fr: 'Boucle à la main' }, async () => {
            clean(); top.say('for (i = 0; i < 6; i++) ...');
            const c = s.box(cx(0) - 20, 160, 40, 26, 'i', 'on');
            for (let i = 0; i < 6; i++) { await c.move(cx(i), 173, 330); if (row[i].shark) row[i].cls('good'); }
            c.remove(); s.say({ en: 'One by one, in the order you wrote. A fixed order is very hard to share between several cores.', fr: 'Un par un, dans l’ordre que vous avez écrit. Un ordre imposé se partage très mal entre plusieurs cœurs.' });
          });
          s.button({ en: 'Ask in SQL', fr: 'Demander en SQL' }, async () => {
            clean(); top.say("WHERE family = 'Sharks'");
            const c = [0, 3].map((i, k) => s.box(cx(i) - 25, 160, 50, 26, { en: `core ${k + 1}`, fr: `cœur${k + 1}` }, 'on'));
            await Promise.all(c.map(async (b, k) => { for (let i = k * 3; i < k * 3 + 3; i++) { await b.move(cx(i), 173, 330); if (row[i].shark) row[i].cls('good'); } }));
            c.forEach(b => b.remove()); s.say({ en: 'You named the condition. The database was free to split the work, and could do it differently tomorrow.', fr: 'Vous avez donné la condition. La base était libre de partager le travail, et pourra faire autrement demain.' });
          });
          s.button({ en: 'Move the records', fr: 'Déplacer les données' }, async () => {
            clean(); top.say(''); const next = [3, 0, 5, 1, 2, 4].map(i => row[i]);
            await Promise.all(next.map((b, i) => b.move(cx(i), 116, 800))); row = next;
            s.say({ en: 'The database tidied its disk. SQL never promised an order, so it is safe. With a loop, the database can never be sure your code did not **rely on the order**.', fr: 'La base a rangé son disque. SQL n’a jamais promis d’ordre : aucun risque. Avec une boucle, la base ne peut jamais être sûre que votre code ne **comptait pas sur l’ordre**.' });
          });
        },
      },
      quiz: {
        q: { en: 'SQL can do less than a general programming language. Why does the book count that as a strength?', fr: 'SQL peut faire moins de choses qu’un langage général. Pourquoi le livre y voit-il une force ?' },
        options: [{ en: 'The less the query fixes, the more the database can optimize', fr: 'Moins la requête impose, plus la base peut optimiser' }, { en: 'Shorter queries use less memory', fr: 'Des requêtes plus courtes utilisent moins de mémoire' }, { en: 'It returns results in a guaranteed order', fr: 'Il rend les résultats dans un ordre garanti' }],
        answer: 0,
        why: { en: 'The limits leave the database much more room for automatic optimizations. And no, the example query guarantees no particular order.', fr: 'Ces limites laissent à la base bien plus de place pour optimiser automatiquement. Et non, la requête de l’exemple ne garantit aucun ordre particulier.' },
      },
      cards: [
        { id: 'define-both', q: { en: 'Declarative or imperative: what do you specify in each?', fr: 'Déclaratif ou impératif : que précise-t-on dans chacun ?' }, a: { en: 'Declarative: the pattern of the result. Imperative: the operations and their order.', fr: 'Déclaratif : le motif du résultat. Impératif : les opérations et leur ordre.' } },
        { id: 'parallel', q: { en: 'Why are declarative queries easier to run in parallel?', fr: 'Pourquoi les requêtes déclaratives se parallélisent-elles mieux ?' }, a: { en: 'They do not fix an order of instructions, so the database may choose a parallel method.', fr: 'Elles n’imposent pas d’ordre d’instructions : la base peut choisir une méthode parallèle.' } },
        { id: 'css', q: { en: 'What everyday web language is declarative, and what does it do better than a JavaScript loop?', fr: 'Quel langage courant du web est déclaratif, et que fait-il mieux qu’une boucle JavaScript ?' }, a: { en: 'CSS. The browser removes the style by itself when the rule no longer applies.', fr: 'CSS. Le navigateur retire le style tout seul quand la règle ne s’applique plus.' } },
      ],
    },
    {
      id: 'mapreduce-sharks', p: [46, 48],
      parent: 'say-what-not-how', link: { en: 'halfway between what and how', fr: 'à mi-chemin entre quoi et comment' },
      title: { en: 'MapReduce: two small functions in between', fr: 'MapReduce : deux petites fonctions, entre deux mondes' },
      line: {
        en: 'One function labels, one function adds up, and the framework does the rest. Powerful, but a plain query is often easier.',
        fr: 'Une fonction étiquette, une fonction additionne, et le framework fait le reste. Puissant, mais une simple requête est souvent plus facile.',
      },
      story: {
        en: ['A class counts coins. Every child takes a handful and puts each coin on the right pile: “one euro”, “two euros”. That is **map**: look at one thing, say which pile it belongs to.',
          'Then one child per pile adds it up. That is **reduce**.',
          'Nobody needs to see all the coins. If a child has to leave, another takes the same handful and starts again. That only works because each child looks **only** at what is in their hands.'],
        fr: ['Une classe compte des pièces. Chaque enfant prend une poignée et pose chaque pièce sur la bonne pile : « un euro », « deux euros ». C’est **map** : regarder une chose, dire à quelle pile elle appartient.',
          'Puis un enfant par pile fait le total. C’est **reduce**.',
          'Personne n’a besoin de voir toutes les pièces. Si un enfant doit partir, un autre reprend la même poignée et recommence. Cela marche parce que chacun ne regarde **que** ce qu’il a dans les mains.'],
      },
      terms: ['mapreduce-model', 'declarative-imperative', 'nosql'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 46,
          label: { en: 'Half description, half code', fr: 'Moitié description, moitié code' },
          text: { en: 'You write snippets of code, and the framework calls them again and again. Google made the model popular; MongoDB and CouchDB support a limited form.', fr: 'Vous écrivez des bouts de code, et le framework les appelle encore et encore. Google a popularisé le modèle ; MongoDB et CouchDB en proposent une forme limitée.' },
          quote: { en: 'neither a declarative query language nor a fully imperative query API, but somewhere in between', fr: 'ni un langage déclaratif ni une API entièrement impérative, mais quelque part entre les deux' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 47,
          label: { en: 'Map emits, reduce combines', fr: 'Map émet, reduce combine' },
          text: { en: 'Map runs once per matching document and gives a key and a value. Pairs with the same key are gathered, and reduce turns them into one result.', fr: 'Map s’exécute une fois par document retenu et donne une clé et une valeur. Les paires de même clé sont rassemblées, et reduce en fait un seul résultat.' },
          quote: { en: 'The key-value pairs emitted by map are grouped by key.', fr: 'Les paires clé-valeur émises par map sont regroupées par clé.' } },
        { group: { en: 'The rules', fr: 'Les règles' }, p: 48,
          label: { en: 'Only pure functions', fr: 'Des fonctions pures seulement' },
          text: { en: 'They use only their input, make no other database query and have no side effects. That is why the database may run them anywhere and retry them.', fr: 'Elles n’utilisent que leur entrée, ne font pas d’autre requête et n’ont pas d’effet de bord. C’est pourquoi la base peut les exécuter n’importe où et les relancer.' },
          quote: { en: 'These restrictions allow the database to run the functions anywhere, in any order, and rerun them on failure.', fr: 'Ces restrictions permettent à la base d’exécuter les fonctions n’importe où, dans n’importe quel ordre, et de les relancer en cas d’échec.' } },
        { group: { en: 'The rules', fr: 'Les règles' }, p: 48,
          label: { en: 'Not the only way to go distributed', fr: 'Pas la seule façon de distribuer' },
          text: { en: 'SQL can also run over many machines. Some systems build it on MapReduce, many others do not.', fr: 'SQL peut aussi tourner sur de nombreuses machines. Certains systèmes le bâtissent sur MapReduce, beaucoup d’autres non.' },
          quote: { en: 'MapReduce doesn’t have a monopoly on distributed query execution', fr: 'MapReduce n’a pas le monopole de l’exécution distribuée des requêtes' } },
        { group: { en: 'The lesson', fr: 'La leçon' }, p: 48,
          label: { en: 'Two functions are harder than one query', fr: 'Deux fonctions, c’est plus dur qu’une requête' },
          text: { en: 'They must fit together perfectly, and an optimizer can do less with them. So MongoDB 2.2 added a declarative language: the aggregation pipeline.', fr: 'Elles doivent s’emboîter parfaitement, et un optimiseur peut moins en tirer. MongoDB 2.2 a donc ajouté un langage déclaratif : l’aggregation pipeline.' },
          quote: { en: 'a NoSQL system may find itself accidentally reinventing SQL, albeit in disguise', fr: 'un système NoSQL peut se retrouver à réinventer SQL par accident, sous un déguisement' } },
      ],
      scene: {
        title: { en: 'Counting the sharks seen each month', fr: 'Compter les requins vus chaque mois' },
        setup(s) {
          const heads = [{ en: 'Records', fr: 'Relevés' }, 'map', { en: 'groups', fr: 'groupes' }, 'reduce'];
          [48, 142, 232, 318].forEach((x, i) => s.text(x, 14, heads[i]));
          const docs = [{ en: '25 Dec\n3 sharks', fr: '25 déc.\n3 requins' }, { en: '12 Dec\n4 sharks', fr: '12 déc.\n4 requins' }, { en: '14 Dec\n2 whales', fr: '14 déc.\n2 baleines' }].map((t, i) => s.box(6, 34 + i * 66, 84, 46, t));
          const map = [0, 1].map(i => s.box(114, 34 + i * 66, 56, 46, 'map', 'off'));
          const g = s.box(194, 60, 76, 64, '1995-12', 'off'), r = s.box(290, 66, 60, 52, 'reduce', 'off');
          [0, 1].forEach(i => { s.line(docs[i], map[i]); s.line(map[i], g); }); s.line(g, r);
          s.steps([
            { say: { en: 'A marine biologist notes every animal she sees. How many sharks per month? (The two shark records are the book’s; we added the whales.)', fr: 'Une biologiste marine note chaque animal aperçu. Combien de requins par mois ? (Les deux relevés de requins viennent du livre ; nous avons ajouté les baleines.)' } },
            { say: { en: '**Filter.** Keep only the family “Sharks”.', fr: '**Filtrer.** Ne garder que la famille « Sharks ».' }, run: () => { docs[2].cls('off'); docs[0].cls('good'); docs[1].cls('good'); } },
            { say: { en: '**Map** is called once per record. It gives a key, the month, and a value, the number seen.', fr: '**Map** est appelée une fois par relevé. Elle donne une clé, le mois, et une valeur, le nombre d’animaux.' },
              run: async () => { map.forEach(m => m.cls('off', false).cls('on')); await Promise.all(docs.slice(0, 2).map((d, i) => s.fly(d, map[i], ['3', '4'][i], 700))); g.cls('off', false); await Promise.all(map.map((m, i) => s.fly(m, g, ['3', '4'][i], 800))); g.say('1995-12\n[3, 4]'); } },
            { say: { en: '**Reduce** is called once per key. It adds up everything in the group: 3 + 4 = **7**.', fr: '**Reduce** est appelée une fois par clé. Elle additionne tout le groupe : 3 + 4 = **7**.' },
              run: async () => { map.forEach(m => m.cls('on', false)); r.cls('off', false).cls('on'); await s.fly(g, r, '[3, 4]', 800); r.say('7').cls('good'); } },
            { say: { en: 'A map call fails? Run it again on the same record, somewhere else. It depends on nothing but its input.', fr: 'Un appel à map échoue ? Relancez-le sur le même relevé, ailleurs. Il ne dépend que de son entrée.' },
              run: async () => { map[1].cls('bad').say('✗'); await s.wait(700); const m = s.box(114, 166, 56, 46, 'map', 'on'); s.line(docs[1], m); s.line(m, g); await s.fly(docs[1], m, '4', 700); await s.fly(m, g, '4', 800); m.cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why must map and reduce not query the database themselves?', fr: 'Pourquoi map et reduce ne doivent-elles pas interroger la base elles-mêmes ?' },
        options: [{ en: 'JavaScript is not allowed to use a network', fr: 'JavaScript n’a pas le droit d’utiliser un réseau' }, { en: 'So they can run anywhere, in any order, and be retried', fr: 'Pour pouvoir tourner n’importe où, dans n’importe quel ordre, et être relancées' }, { en: 'So the results come out sorted', fr: 'Pour que les résultats sortent triés' }],
        answer: 1,
        why: { en: 'A pure function depends only on its input, so where, when and how often it runs makes no difference.', fr: 'Une fonction pure ne dépend que de son entrée : peu importe où, quand et combien de fois elle s’exécute.' },
      },
      cards: [
        { id: 'map-reduce', q: { en: 'In MapReduce, what does each function do?', fr: 'Dans MapReduce, que fait chaque fonction ?' }, a: { en: 'Map gives key-value pairs for each record. Reduce combines the values that share a key.', fr: 'Map donne des paires clé-valeur pour chaque enregistrement. Reduce combine les valeurs d’une même clé.' } },
        { id: 'aggregation', q: { en: 'Why did MongoDB add its aggregation pipeline?', fr: 'Pourquoi MongoDB a-t-il ajouté son aggregation pipeline ?' }, a: { en: 'Two coordinated functions are often harder to write than one query, and a declarative language gives an optimizer more to work with.', fr: 'Deux fonctions coordonnées sont souvent plus dures à écrire qu’une requête, et un langage déclaratif donne plus de prise à l’optimiseur.' } },
      ],
    },
    {
      id: 'property-graphs-lucy', p: [49, 60],
      parent: 'ids-over-copies', link: { en: 'and when links are everywhere', fr: 'et quand les liens sont partout' },
      title: { en: 'When everything is linked, draw a graph', fr: 'Quand tout est relié, dessinez un graphe' },
      line: {
        en: 'Dots are things, arrows are relationships, and a query is a path you describe without knowing its length.',
        fr: 'Les points sont des choses, les flèches des relations, et une requête est un chemin que l’on décrit sans en connaître la longueur.',
      },
      story: {
        en: ['Take a corkboard. Pin up a photo of each person and each place. Stretch a string between them, with a little label: “born in”, “lives in”, “is inside”.',
          'Want to know who was born in America? Put a finger on a face and follow the strings: town, state, country. Sometimes that is one string, sometimes four. **You just keep going until you arrive.**',
          'New kind of thing to add? Pin it up. No drawer needs rebuilding.'],
        fr: ['Prenez un tableau de liège. Épinglez une photo pour chaque personne et chaque lieu. Tendez des ficelles entre elles, avec une petite étiquette : « né à », « vit à », « se trouve dans ».',
          'Qui est né en Amérique ? Posez le doigt sur un visage et suivez les ficelles : ville, État, pays. Parfois une ficelle, parfois quatre. **On continue jusqu’à arriver.**',
          'Une nouvelle sorte de chose à ajouter ? Épinglez-la. Aucun tiroir à refaire.'],
      },
      terms: ['vertex-edge', 'property-graph', 'graph-query-languages', 'many-to-many', 'evolvability'],
      ideas: [
        { group: { en: 'What a graph is', fr: 'Ce qu’est un graphe' }, p: 49,
          label: { en: 'Things and links', fr: 'Des choses et des liens' },
          text: { en: 'People who know each other, pages that link, junctions joined by roads. Navigation systems and PageRank run on such graphs.', fr: 'Des gens qui se connaissent, des pages qui se citent, des carrefours reliés par des routes. Les GPS et PageRank travaillent sur de tels graphes.' },
          quote: { en: 'as the connections within your data become more complex, it becomes more natural to start modeling your data as a graph', fr: 'quand les connexions de vos données deviennent plus complexes, il devient plus naturel de les modéliser comme un graphe' } },
        { group: { en: 'What a graph is', fr: 'Ce qu’est un graphe' }, p: 49,
          label: { en: 'One graph, many kinds of things', fr: 'Un seul graphe, plein de types de choses' },
          text: { en: 'Facebook keeps people, places, events, checkins and comments together in one graph, with different kinds of edges between them.', fr: 'Facebook garde personnes, lieux, événements, check-ins et commentaires dans un même graphe, avec différents types d’arêtes entre eux.' },
          quote: { en: 'Facebook maintains a single graph with many different types of vertices and edges', fr: 'Facebook entretient un seul graphe avec de nombreux types différents de sommets et d’arêtes' } },
        { group: { en: 'Why it is flexible', fr: 'Pourquoi c’est souple' }, p: [50, 51],
          label: { en: 'Anything may link to anything', fr: 'Tout peut se relier à tout' },
          text: { en: 'France has départements, the US has counties and states: a graph holds both. You can walk edges in both directions. Neo4j, Titan and InfiniteGraph use this model.', fr: 'La France a des départements, les États-Unis des comtés et des États : un graphe accueille les deux. On peut suivre les arêtes dans les deux sens. Neo4j, Titan et InfiniteGraph utilisent ce modèle.' },
          quote: { en: 'There is no schema that restricts which kinds of things can or cannot be associated.', fr: 'Aucun schéma ne limite les types de choses que l’on peut ou non associer.' } },
        { group: { en: 'Asking a graph', fr: 'Interroger un graphe' }, p: 54,
          label: { en: 'Follow a link, zero or more times', fr: 'Suivre un lien, zéro fois ou plus' },
          text: { en: 'In Cypher, `:WITHIN*0..` climbs from city to region to country, however many steps it takes.', fr: 'En Cypher, `:WITHIN*0..` remonte de la ville à la région puis au pays, quel que soit le nombre d’étapes.' },
          quote: { en: 'it means “follow a WITHIN edge, zero or more times.”', fr: 'cela veut dire « suivre une arête WITHIN, zéro fois ou plus »' } },
        { group: { en: 'Asking a graph', fr: 'Interroger un graphe' }, p: [53, 55],
          label: { en: 'Possible in SQL, but clumsy', fr: 'Possible en SQL, mais lourd' },
          text: { en: 'SQL usually wants to know the joins in advance. `WITH RECURSIVE` gets around that, but the book’s query grows from 4 lines to 29.', fr: 'SQL veut en général connaître les jointures à l’avance. `WITH RECURSIVE` contourne cela, mais la requête du livre passe de 4 à 29 lignes.' },
          quote: { en: 'that just shows that different data models are designed to satisfy different use cases', fr: 'cela montre simplement que des modèles différents sont conçus pour des usages différents' } },
        { group: { en: 'Asking a graph', fr: 'Interroger un graphe' }, p: 60,
          label: { en: 'Is this CODASYL again? No', fr: 'Est-ce le retour de CODASYL ? Non' },
          text: { en: 'You can jump straight to a vertex by its ID or an index, link anything to anything, and use a declarative language.', fr: 'On peut aller droit à un sommet par son identifiant ou un index, relier tout à tout, et utiliser un langage déclaratif.' },
          quote: { en: 'In a graph database, there is no such restriction: any vertex can have an edge to any other vertex.', fr: 'Dans une base de graphe, pas de telle restriction : tout sommet peut avoir une arête vers n’importe quel autre.' } },
      ],
      scene: {
        title: { en: 'Who moved from the United States to Europe?', fr: 'Qui a quitté les États-Unis pour l’Europe ?' },
        setup(s) {
          const v = (x, y, t, c) => s.box(x, y, 92, 34, t, c);
          const us = v(10, 66, { en: 'United States', fr: 'États-Unis' }), idaho = v(10, 122, 'Idaho'), lucy = v(52, 194, 'Lucy', 'on');
          const eu = v(134, 10, 'Europe'), uk = v(134, 66, { en: 'UK', fr: 'Royaume-Uni' }), london = v(134, 122, { en: 'London', fr: 'Londres' }), alain = v(212, 194, 'Alain', 'on');
          const fr = v(258, 66, 'France'), beaune = v(258, 122, 'Beaune');
          [[lucy, idaho], [idaho, us], [lucy, london], [alain, london], [london, uk], [uk, eu], [alain, beaune], [beaune, fr], [fr, eu], [lucy, alain]].forEach(([a, b]) => s.line(a, b));
          const walk = async (path, tag) => { for (let i = 1; i < path.length; i++) { await s.fly(path[i - 1], path[i], i === 1 ? tag : { en: 'within', fr: 'dans' }, 620); path[i].cls('good'); } };
          const clear = () => [us, idaho, eu, uk, london, fr, beaune].forEach(b => b.cls('good', false));
          const born = { en: 'born in', fr: 'né(e) à' }, lives = { en: 'lives in', fr: 'vit à' };
          s.steps([
            { say: { en: 'The book’s example: Lucy from Idaho and Alain from Beaune, married, living in London. (Some levels are left out here.)', fr: 'L’exemple du livre : Lucy, de l’Idaho, et Alain, de Beaune, mariés, vivent à Londres. (Quelques niveaux sont omis ici.)' } },
            { say: { en: 'Where was Lucy born? Follow “born in”, then “within” until you reach the **United States**. Condition one: yes.', fr: 'Où Lucy est-elle née ? Suivez « né(e) à », puis « dans » jusqu’aux **États-Unis**. Première condition : oui.' }, run: () => walk([lucy, idaho, us], born) },
            { say: { en: 'Where does she live? Follow “lives in”, then “within” until **Europe**. Condition two: yes. Lucy is a match.', fr: 'Où vit-elle ? Suivez « vit à », puis « dans » jusqu’à l’**Europe**. Deuxième condition : oui. Lucy est trouvée.' }, run: async () => { await walk([lucy, london, uk, eu], lives); lucy.cls('good'); } },
            { say: { en: 'Alain lives in Europe too, but “born in” leads to France, never to the United States. No match.', fr: 'Alain vit aussi en Europe, mais « né(e) à » mène en France, jamais aux États-Unis. Pas retenu.' }, run: async () => { clear(); await walk([alain, beaune, fr, eu], born); alain.cls('bad'); } },
            { say: { en: 'It also works backward: start from the United States and walk **down** to the people. You only described the pattern, so the optimizer picks the direction.', fr: 'Cela marche aussi à l’envers : partir des États-Unis et **redescendre** vers les gens. Vous n’avez décrit que le motif : l’optimiseur choisit le sens.' },
              run: async () => { clear(); lucy.cls('good', false); alain.cls('bad', false); us.cls('good'); await s.fly(us, idaho, '?', 700); idaho.cls('good'); await s.fly(idaho, lucy, '?', 700); lucy.cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why is “everyone born somewhere in the US” awkward in ordinary SQL?', fr: 'Pourquoi « tous ceux qui sont nés quelque part aux États-Unis » est-il malcommode en SQL ordinaire ?' },
        options: [{ en: 'SQL cannot store graphs at all', fr: 'SQL ne peut pas du tout stocker de graphes' }, { en: 'Tables cannot hold that many places', fr: 'Les tables ne peuvent pas contenir autant de lieux' }, { en: 'The number of joins is not known in advance', fr: 'Le nombre de jointures n’est pas connu d’avance' }],
        answer: 2,
        why: { en: 'A birthplace may be a city, a district or a state, so the climb has a variable length. Two tables, vertices and edges, are enough to store the graph itself.', fr: 'Un lieu de naissance peut être une ville, un district ou un État : la montée a une longueur variable. Deux tables, sommets et arêtes, suffisent pour stocker le graphe lui-même.' },
      },
      cards: [
        { id: 'graph-when', q: { en: 'When does a graph become the natural model?', fr: 'Quand le graphe devient-il le modèle naturel ?' }, a: { en: 'When many-to-many relationships are very common and the connections grow complex.', fr: 'Quand les relations plusieurs-à-plusieurs sont très courantes et que les connexions se compliquent.' } },
        { id: 'edge-parts', q: { en: 'In a property graph, what does an edge carry besides its ID?', fr: 'Dans un graphe de propriétés, que porte une arête en plus de son identifiant ?' }, a: { en: 'Its start vertex, its end vertex, a label for the kind of relationship, and properties.', fr: 'Son sommet de départ, son sommet d’arrivée, une étiquette pour le type de relation, et des propriétés.' } },
        { id: 'graph-not-codasyl', q: { en: 'Give two ways a graph database differs from CODASYL.', fr: 'Donnez deux différences entre une base de graphe et CODASYL.' }, a: { en: 'For example: any vertex can link to any other, and you can reach a vertex directly by ID or index.', fr: 'Par exemple : tout sommet peut être relié à n’importe quel autre, et on atteint un sommet directement par identifiant ou index.' } },
      ],
    },
    {
      id: 'triples-and-rules', p: [55, 63],
      parent: 'property-graphs-lucy', link: { en: 'the same graph, in tiny sentences', fr: 'le même graphe, en mini-phrases' },
      title: { en: 'Tiny sentences, and rules that build new ones', fr: 'De mini-phrases, et des règles qui en créent d’autres' },
      line: {
        en: 'A triple-store writes every fact in three words. Datalog then derives new facts from old ones, a small step at a time.',
        fr: 'Un triple-store écrit chaque fait en trois mots. Datalog en déduit de nouveaux faits, un petit pas à la fois.',
      },
      story: {
        en: ['A detective writes one tiny sentence per card: “Idaho, inside, USA”. “USA, inside, North America”.',
          'She also has a rule: if A is inside B, and B is inside C, then A is inside C. She lays two cards side by side, and writes a **new** card: “Idaho, inside, North America”.',
          'Nobody told her that. She worked it out. And the new card can be used to work out the next one.'],
        fr: ['Une détective écrit une mini-phrase par carte : « Idaho, dans, États-Unis ». « États-Unis, dans, Amérique du Nord ».',
          'Elle a aussi une règle : si A est dans B, et B est dans C, alors A est dans C. Elle pose deux cartes côte à côte et en écrit une **nouvelle** : « Idaho, dans, Amérique du Nord ».',
          'Personne ne le lui a dit. Elle l’a déduit. Et la nouvelle carte peut servir à déduire la suivante.'],
      },
      terms: ['triple-store', 'rdf', 'graph-query-languages'],
      ideas: [
        { group: { en: 'Triples', fr: 'Les triplets' }, p: 55,
          label: { en: 'Subject, predicate, object', fr: 'Sujet, prédicat, objet' },
          text: { en: '(Jim, likes, bananas). It is mostly the same idea as a property graph, told in other words.', fr: '(Jim, aime, les bananes). C’est à peu près la même idée qu’un graphe de propriétés, avec d’autres mots.' },
          quote: { en: 'all information is stored in the form of very simple three-part statements', fr: 'toute l’information est enregistrée sous forme d’énoncés très simples en trois parties' } },
        { group: { en: 'Triples', fr: 'Les triplets' }, p: 56,
          label: { en: 'The object: a value or another vertex', fr: 'L’objet : une valeur ou un autre sommet' },
          text: { en: '(lucy, age, 33) gives Lucy a property. (lucy, marriedTo, alain) draws an edge to another vertex.', fr: '(lucy, age, 33) donne une propriété à Lucy. (lucy, marriedTo, alain) trace une arête vers un autre sommet.' },
          quote: { en: 'the predicate is an edge in the graph, the subject is the tail vertex, and the object is the head vertex', fr: 'le prédicat est une arête du graphe, le sujet le sommet de départ et l’objet le sommet d’arrivée' } },
        { group: { en: 'The web of data', fr: 'Le web des données' }, p: 57,
          label: { en: 'A good idea that was oversold', fr: 'Une bonne idée survendue' },
          text: { en: 'The semantic web hoped sites would publish data that machines could combine, in the RDF format. It has not really happened, but triples remain useful inside an application.', fr: 'Le web sémantique espérait que les sites publient des données combinables par des machines, au format RDF. Cela ne s’est pas vraiment réalisé, mais les triplets restent utiles à l’intérieur d’une application.' },
          quote: { en: 'Triples can be a good internal data model for applications', fr: 'Les triplets peuvent être un bon modèle de données interne pour des applications' } },
        { group: { en: 'The web of data', fr: 'Le web des données' }, p: 59,
          label: { en: 'SPARQL, a cousin of Cypher', fr: 'SPARQL, un cousin de Cypher' },
          text: { en: 'It came first, and Cypher borrowed its way of matching patterns. For the US-to-Europe question it is even shorter.', fr: 'Il est arrivé avant, et Cypher lui a emprunté sa façon de chercher des motifs. Pour la question États-Unis vers Europe, il est encore plus court.' },
          quote: { en: 'SPARQL is a query language for triple-stores using the RDF data model', fr: 'SPARQL est un langage de requête pour les triple-stores qui utilisent le modèle RDF' } },
        { group: { en: 'Datalog', fr: 'Datalog' }, p: 61,
          label: { en: 'Build a big query from small rules', fr: 'Une grande requête faite de petites règles' },
          text: { en: 'Each rule defines a new kind of fact from existing ones. Rules can use other rules, and even themselves, as functions do.', fr: 'Chaque règle définit un nouveau type de fait à partir des existants. Une règle peut en utiliser d’autres, et même elle-même, comme une fonction.' },
          quote: { en: 'complex queries can be built up a small piece at a time', fr: 'des requêtes complexes peuvent être bâties petit morceau par petit morceau' } },
        { group: { en: 'Datalog', fr: 'Datalog' }, p: 63,
          label: { en: 'When it pays off', fr: 'Quand cela vaut la peine' },
          text: { en: 'It is older than the others and asks for a different way of thinking. Less handy for a quick question, better when the data is complex and rules are reused.', fr: 'Il est plus ancien que les autres et demande une autre façon de penser. Moins pratique pour une question rapide, meilleur quand les données sont complexes et que l’on réutilise les règles.' },
          quote: { en: 'It’s less convenient for simple one-off queries, but it can cope better if your data is complex.', fr: 'C’est moins pratique pour de simples requêtes ponctuelles, mais cela s’en sort mieux si vos données sont complexes.' } },
      ],
      scene: {
        title: { en: 'Two rules discover that Idaho is in North America', fr: 'Deux règles découvrent que l’Idaho est en Amérique du Nord' },
        setup(s) {
          const T = { idaho: { en: 'Idaho', fr: 'Idaho' }, usa: { en: 'USA', fr: 'USA' }, na: { en: 'N. America', fr: 'Am. Nord' } };
          const pair = (a, b) => ({ en: `${T[a].en} in ${T[b].en}`, fr: `${T[a].fr} dans ${T[b].fr}` });
          s.text(86, 16, { en: 'Stored facts', fr: 'Faits enregistrés' }); s.text(270, 16, { en: 'Worked out', fr: 'Faits déduits' });
          const f1 = s.box(8, 50, 156, 40, { en: 'USA within N. America', fr: 'USA dans Am. Nord' }), f2 = s.box(8, 108, 156, 40, { en: 'Idaho within USA', fr: 'Idaho dans USA' });
          const rule = s.box(8, 176, 156, 48, { en: 'Rules', fr: 'Règles' });
          const out = []; let n = 0;
          const add = async (a, b, from) => { const o = s.box(184, 32 + out.length * 34, 170, 28, pair(a, b), 'off'); out.push(o); if (from) await s.fly(from, o, '+', 700); o.cls('off', false).cls('good'); return o; };
          s.say({ en: 'Two facts are stored. Nothing says that Idaho is in North America. Apply the rules.', fr: 'Deux faits sont enregistrés. Rien ne dit que l’Idaho est en Amérique du Nord. Appliquez les règles.' });
          s.button({ en: 'Apply the rules', fr: 'Appliquer les règles' }, async () => {
            out.forEach(o => o.cls('good', false));
            if (n === 0) {
              n++; rule.cls('on').say({ en: 'Rule 1: a place\nis in itself', fr: 'Règle 1 : un lieu\nest en lui-même' });
              await add('na', 'na'); await add('usa', 'usa'); await add('idaho', 'idaho');
              return s.say({ en: 'Rule 1 gives the starting point: every place is within itself. It looks silly, but rule 2 needs it.', fr: 'La règle 1 donne le départ : chaque lieu est en lui-même. Cela paraît idiot, mais la règle 2 en a besoin.' });
            }
            rule.say({ en: 'Rule 2: go one\nstep up', fr: 'Règle 2 : monter\nd’un cran' });
            if (n === 1) { n++; await Promise.all([add('usa', 'na', f1), add('idaho', 'usa', f2)]); return s.say({ en: 'Rule 2 joins a stored fact with a worked-out one. Two new facts appear.', fr: 'La règle 2 associe un fait enregistré à un fait déduit. Deux nouveaux faits apparaissent.' }); }
            if (n === 2) { n++; const u = out[3]; u.cls('on'); await add('idaho', 'na', f2); u.cls('on', false); return s.say({ en: '“Idaho is in the USA” plus “the USA is in North America” gives **Idaho is in North America**. Nobody stored that.', fr: '« Idaho est aux USA » plus « les USA sont en Amérique du Nord » donne **l’Idaho est en Amérique du Nord**. Personne ne l’avait enregistré.' }); }
            s.say({ en: 'Nothing new to find. The rules have found every “is within” they can.', fr: 'Plus rien de nouveau. Les règles ont trouvé tous les « est dans » possibles.' });
          });
          s.button({ en: 'Clear', fr: 'Effacer' }, async () => { out.splice(0).forEach(o => o.remove()); n = 0; rule.cls('on', false).say({ en: 'Rules', fr: 'Règles' }); s.say({ en: 'Only the two stored facts are left.', fr: 'Il ne reste que les deux faits enregistrés.' }); });
        },
      },
      quiz: {
        q: { en: 'In (lucy, marriedTo, alain), what does the triple become in a graph?', fr: 'Dans (lucy, marriedTo, alain), que devient le triplet dans un graphe ?' },
        options: [{ en: 'A property stored on Lucy', fr: 'Une propriété rangée sur Lucy' }, { en: 'An edge from Lucy to Alain', fr: 'Une arête de Lucy vers Alain' }, { en: 'Three vertices', fr: 'Trois sommets' }],
        answer: 1,
        why: { en: 'Alain is a vertex, so the predicate is an edge. With a plain value, as in (lucy, age, 33), it would be a property.', fr: 'Alain est un sommet, donc le prédicat est une arête. Avec une simple valeur, comme (lucy, age, 33), ce serait une propriété.' },
      },
      cards: [
        { id: 'triple-parts', q: { en: 'What are the three parts of a triple?', fr: 'Quelles sont les trois parties d’un triplet ?' }, a: { en: 'Subject, predicate, object.', fr: 'Sujet, prédicat, objet.' } },
        { id: 'datalog-derive', q: { en: 'What does a Datalog rule do?', fr: 'Que fait une règle Datalog ?' }, a: { en: 'It defines new facts derived from stored data or from other rules, including itself.', fr: 'Elle définit de nouveaux faits déduits des données ou d’autres règles, y compris elle-même.' } },
        { id: 'one-model', q: { en: 'Can one data model imitate another? Should it?', fr: 'Un modèle de données peut-il en imiter un autre ? Est-ce souhaitable ?' }, a: { en: 'It can, for example a graph in tables, but the result is often awkward. Hence different systems for different purposes.', fr: 'Il le peut, par exemple un graphe dans des tables, mais le résultat est souvent malcommode. D’où des systèmes différents pour des usages différents.' } },
      ],
    },
  ],
});
