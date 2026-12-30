chapter('ddia', {
  id: 'ch3', n: 3, p: [69, 110],
  title: { en: 'Storage and retrieval', fr: 'Stockage et recherche' },
  line: {
    en: 'A database does two things: it keeps your data, and it finds it again. How it does so decides what it is fast at.',
    fr: 'Une base de données fait deux choses : garder vos données, et les retrouver. Sa façon de faire décide de ce qu’elle fait vite.',
  },
  story: {
    en: ['You will probably never write a storage engine. But you will **choose** one, and tune it. To do that well, you need a rough idea of what happens under the hood.',
      'We start with the simplest database in the world, two tiny functions long. We make it faster step by step, and arrive at the two big families: engines that only **add** to files, and engines that **overwrite** pages.',
      'Then we change customers. A shopper wants one order, right now. An analyst wants a sum over millions of rows. They need very different storage.'],
    fr: ['Vous n’écrirez sans doute jamais un moteur de stockage. Mais vous allez en **choisir** un, et le régler. Pour bien le faire, il faut une idée de ce qui se passe sous le capot.',
      'On part de la base la plus simple du monde, deux petites fonctions. On l’accélère pas à pas, jusqu’aux deux grandes familles : les moteurs qui ne font qu’**ajouter** dans des fichiers, et ceux qui **réécrivent** des pages.',
      'Puis on change de client. Un acheteur veut une commande, tout de suite. Un analyste veut une somme sur des millions de lignes. Il leur faut des stockages très différents.'],
  },
  terms: [
    { id: 'storage-engine', p: [69, 70], name: { en: 'storage engine', fr: 'moteur de stockage' }, def: {
      en: 'The part of a database that writes data down and finds it again. Some are built for transactions, others for analytics.',
      fr: 'La partie d’une base qui écrit les données et les retrouve. Certains sont faits pour les transactions, d’autres pour l’analytique.' } },
    { id: 'append-only-file', p: 71, name: { en: 'log', fr: 'journal (log)' }, def: {
      en: 'A sequence of records to which you only ever add at the end. It does not have to be readable by people.',
      fr: 'Une suite d’enregistrements où l’on ne fait qu’ajouter à la fin. Elle n’a pas besoin d’être lisible par un humain.' } },
    { id: 'db-index', p: 71, name: { en: 'index', fr: 'index' }, def: {
      en: 'An extra structure derived from the data that acts as a signpost: it speeds up reads and usually slows down writes.',
      fr: 'Une structure en plus, dérivée des données, qui sert de panneau indicateur : elle accélère les lectures et ralentit en général les écritures.' } },
    { id: 'hash-index', p: 72, name: { en: 'hash index', fr: 'index de hachage' }, def: {
      en: 'A map in memory that gives, for each key, the exact place of its value in the file.',
      fr: 'Une table en mémoire qui donne, pour chaque clé, l’endroit exact de sa valeur dans le fichier.' } },
    { id: 'segment-compaction', p: 73, name: { en: 'segment, compaction', fr: 'segment, compaction' }, def: {
      en: 'A segment is one piece of a log, closed once it reaches a certain size. Compaction throws away old duplicates and keeps the latest value of each key.',
      fr: 'Un segment est un morceau de journal, fermé quand il atteint une certaine taille. La compaction jette les anciens doublons et garde la dernière valeur de chaque clé.' } },
    { id: 'tombstone', p: 74, name: { en: 'tombstone', fr: 'tombstone (pierre tombale)' }, def: {
      en: 'A special record that says “this key is deleted”. Merging then drops the older values of that key.',
      fr: 'Un enregistrement spécial qui dit « cette clé est supprimée ». La fusion abandonne alors ses anciennes valeurs.' } },
    { id: 'sstable', p: 76, name: { en: 'SSTable', fr: 'SSTable' }, def: {
      en: 'Sorted String Table: a segment file whose key-value pairs are sorted by key, each key appearing once in a merged file.',
      fr: 'Sorted String Table : un fichier de segment dont les paires clé-valeur sont triées par clé, chaque clé n’apparaissant qu’une fois dans un fichier fusionné.' } },
    { id: 'memtable', p: 78, name: { en: 'memtable', fr: 'memtable' }, def: {
      en: 'A sorted tree in memory that receives new writes, before being written to disk as an SSTable.',
      fr: 'Un arbre trié en mémoire qui reçoit les nouvelles écritures, avant d’être écrit sur disque sous forme de SSTable.' } },
    { id: 'lsm-tree', p: [78, 79], name: { en: 'LSM-tree', fr: 'LSM-tree (arbre LSM)' }, def: {
      en: 'Log-Structured Merge-Tree: an index made of sorted files that are merged and compacted in the background.',
      fr: 'Log-Structured Merge-Tree : un index fait de fichiers triés, fusionnés et compactés en arrière-plan.' } },
    { id: 'bloom-filter', p: 79, name: { en: 'Bloom filter', fr: 'filtre de Bloom' }, def: {
      en: 'A small structure in memory that can tell you a key is not in the database, saving useless disk reads.',
      fr: 'Une petite structure en mémoire qui peut dire qu’une clé n’est pas dans la base, ce qui évite des lectures disque inutiles.' } },
    { id: 'b-tree', p: [79, 80], name: { en: 'B-tree', fr: 'B-tree (arbre B)' }, def: {
      en: 'The most widely used index: a tree of fixed-size pages, each pointing to pages that cover narrower ranges of keys.',
      fr: 'L’index le plus répandu : un arbre de pages de taille fixe, chacune pointant vers des pages qui couvrent des plages de clés plus étroites.' } },
    { id: 'write-ahead-log', p: 82, name: { en: 'write-ahead log (WAL, redo log)', fr: 'write-ahead log (WAL, journal d’écriture anticipée)' }, def: {
      en: 'An append-only file where every change to a B-tree is noted before it is applied, so the tree can be repaired after a crash.',
      fr: 'Un fichier en ajout seul où chaque modification d’un B-tree est notée avant d’être appliquée, pour réparer l’arbre après un crash.' } },
    { id: 'write-amplification', p: 84, name: { en: 'write amplification', fr: 'amplification d’écriture' }, def: {
      en: 'One write to the database turning into several writes to the disk over the database’s lifetime.',
      fr: 'Une écriture dans la base qui devient plusieurs écritures sur le disque au cours de la vie de la base.' } },
    { id: 'secondary-index', p: [85, 86], name: { en: 'primary and secondary index', fr: 'index primaire et secondaire' }, def: {
      en: 'A primary key index finds one record by its unique key. A secondary index covers another field, and several records may share the same value.',
      fr: 'L’index de clé primaire trouve un enregistrement par sa clé unique. Un index secondaire porte sur un autre champ, et plusieurs enregistrements peuvent partager la même valeur.' } },
    { id: 'clustered-index', p: 86, name: { en: 'clustered and covering index', fr: 'index clustered et index couvrant' }, def: {
      en: 'Clustered: the whole row is stored inside the index. Covering: only some columns are, enough to answer certain queries from the index alone.',
      fr: 'Clustered : la ligne entière est rangée dans l’index. Couvrant : quelques colonnes seulement, assez pour répondre à certaines requêtes avec l’index seul.' } },
    { id: 'in-memory-db', p: [88, 89], name: { en: 'in-memory database', fr: 'base de données en mémoire' }, def: {
      en: 'A database that serves all reads from RAM. If it uses the disk, it is only to survive a restart.',
      fr: 'Une base qui sert toutes les lectures depuis la RAM. Si elle utilise le disque, c’est seulement pour survivre à un redémarrage.' } },
    { id: 'oltp', p: 90, name: { en: 'OLTP', fr: 'OLTP' }, def: {
      en: 'Online transaction processing: many small, quick reads and writes, each touching a few records found by key.',
      fr: 'Online transaction processing : beaucoup de petites lectures et écritures rapides, chacune touchant quelques enregistrements trouvés par clé.' } },
    { id: 'olap', p: [90, 91], name: { en: 'OLAP', fr: 'OLAP' }, def: {
      en: 'Online analytic processing: queries that scan a huge number of records to compute counts, sums or averages.',
      fr: 'Online analytic processing : des requêtes qui parcourent un très grand nombre d’enregistrements pour calculer des comptes, des sommes ou des moyennes.' } },
    { id: 'data-warehouse', p: [91, 92], name: { en: 'data warehouse', fr: 'entrepôt de données (data warehouse)' }, def: {
      en: 'A separate database holding a read-only copy of the company’s data, so analysts can query it without disturbing the live systems.',
      fr: 'Une base séparée qui contient une copie en lecture seule des données de l’entreprise, pour que les analystes l’interrogent sans gêner les systèmes en service.' } },
    { id: 'etl', p: 92, name: { en: 'ETL', fr: 'ETL' }, def: {
      en: 'Extract, Transform, Load: take data out of the live systems, reshape and clean it, and put it in the warehouse.',
      fr: 'Extract, Transform, Load : sortir les données des systèmes en service, les remodeler et les nettoyer, puis les charger dans l’entrepôt.' } },
    { id: 'star-schema', p: [93, 95], name: { en: 'star schema, snowflake schema', fr: 'schéma en étoile, schéma en flocon' }, def: {
      en: 'Star: one central fact table surrounded by dimension tables. Snowflake: the same, with dimensions split into subdimensions.',
      fr: 'Étoile : une table de faits centrale entourée de tables de dimensions. Flocon : la même chose, avec des dimensions découpées en sous-dimensions.' } },
    { id: 'fact-dimension', p: [93, 94], name: { en: 'fact table, dimension table', fr: 'table de faits, table de dimension' }, def: {
      en: 'A fact row records one event, such as a purchase. Dimension tables describe its who, what, where, when, how and why.',
      fr: 'Une ligne de faits enregistre un événement, comme un achat. Les tables de dimensions en décrivent le qui, quoi, où, quand, comment et pourquoi.' } },
    { id: 'column-oriented', p: 96, name: { en: 'column-oriented storage', fr: 'stockage en colonnes' }, def: {
      en: 'Storing all the values of one column together, instead of all the values of one row together.',
      fr: 'Ranger ensemble toutes les valeurs d’une colonne, au lieu de toutes les valeurs d’une ligne.' } },
    { id: 'bitmap-encoding', p: [97, 98], name: { en: 'bitmap encoding', fr: 'encodage par bitmap' }, def: {
      en: 'For each distinct value of a column, a row of bits: 1 where a row has that value, 0 elsewhere. Long runs can then be written as counts.',
      fr: 'Pour chaque valeur distincte d’une colonne, une suite de bits : 1 si la ligne a cette valeur, 0 sinon. Les longues répétitions peuvent ensuite s’écrire sous forme de comptes.' } },
    { id: 'materialized-view', p: [101, 102], name: { en: 'materialized view, data cube', fr: 'vue matérialisée, cube de données' }, def: {
      en: 'A materialized view is a query result written to disk. A data cube is a special case: a grid of totals grouped by several dimensions.',
      fr: 'Une vue matérialisée est un résultat de requête écrit sur disque. Un cube de données en est un cas particulier : une grille de totaux groupés selon plusieurs dimensions.' } },
  ],
  concepts: [
    {
      id: 'log-and-index', p: [69, 71],
      link: { en: 'store it, then find it', fr: 'ranger, puis retrouver' },
      title: { en: 'An index makes reading fast and writing slower', fr: 'Un index accélère la lecture et ralentit l’écriture' },
      line: {
        en: 'Adding to the end of a file is about as fast as writing gets. Finding something in it again is the hard part.',
        fr: 'Ajouter à la fin d’un fichier, c’est à peu près le plus rapide pour écrire. Le plus dur, c’est de retrouver quelque chose.',
      },
      story: {
        en: ['You keep a diary. Writing is easy: open the last page, add a line. But “when did I last see grandma?” means reading **every page**.',
          'So you add a little list at the back: “Grandma: page 47”. Now you jump straight there.',
          'But from now on, each time you write about grandma you have **two** things to write: the diary and the list. That is the deal every index offers you.'],
        fr: ['Vous tenez un journal. Écrire est facile : on ouvre la dernière page, on ajoute une ligne. Mais « quand ai-je vu mamie pour la dernière fois ? » oblige à relire **chaque page**.',
          'Vous ajoutez donc une petite liste à la fin : « Mamie : page 47 ». Vous y allez directement.',
          'Mais désormais, chaque fois que vous parlez de mamie, vous avez **deux** choses à écrire : le journal et la liste. C’est le marché que propose tout index.'],
      },
      terms: ['storage-engine', 'append-only-file', 'db-index'],
      ideas: [
        { group: { en: 'Two tiny functions', fr: 'Deux petites fonctions' }, p: [70, 71],
          label: { en: 'Write: add a line at the end', fr: 'Écrire : ajouter une ligne à la fin' },
          text: { en: 'The book’s `db_set` just appends “key,value” to a text file. Old versions stay; the last one counts.', fr: 'Le `db_set` du livre ajoute simplement « clé,valeur » à un fichier texte. Les anciennes versions restent ; la dernière fait foi.' },
          quote: { en: 'appending to a file is generally very efficient', fr: 'ajouter à la fin d’un fichier est généralement très efficace' } },
        { group: { en: 'Two tiny functions', fr: 'Deux petites fonctions' }, p: 71,
          label: { en: 'Read: look through everything', fr: 'Lire : tout parcourir' },
          text: { en: '`db_get` scans the whole file each time. In algorithm words, the cost is O(n).', fr: '`db_get` parcourt tout le fichier à chaque fois. En langage d’algorithmes, le coût est O(n).' },
          quote: { en: 'if you double the number of records n in your database, a lookup takes twice as long', fr: 'si vous doublez le nombre n d’enregistrements, une recherche prend deux fois plus de temps' } },
        { group: { en: 'The index deal', fr: 'Le marché de l’index' }, p: 71,
          label: { en: 'A signpost beside the data', fr: 'Un panneau à côté des données' },
          text: { en: 'It is built from the main data. You can add or remove it without changing what the database contains, only how fast queries run.', fr: 'Il est construit à partir des données principales. L’ajouter ou le retirer ne change pas le contenu de la base, seulement la vitesse des requêtes.' },
          quote: { en: 'keep some additional metadata on the side, which acts as a signpost and helps you to locate the data you want', fr: 'garder à côté des métadonnées supplémentaires, qui servent de panneau et aident à trouver les données voulues' } },
        { group: { en: 'The index deal', fr: 'Le marché de l’index' }, p: 71,
          label: { en: 'Every index costs on writes', fr: 'Chaque index se paie à l’écriture' },
          text: { en: 'It must be updated each time data is written. Hence the trade-off at the heart of storage.', fr: 'Il faut le mettre à jour à chaque écriture. D’où le compromis au cœur du stockage.' },
          quote: { en: 'well-chosen indexes speed up read queries, but every index slows down writes', fr: 'des index bien choisis accélèrent les lectures, mais chaque index ralentit les écritures' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 71,
          label: { en: 'You choose them, from real queries', fr: 'À vous de choisir, selon vos requêtes' },
          text: { en: 'Databases do not usually index everything. You know how your application asks for data, so you pick the few that pay off.', fr: 'Les bases n’indexent en général pas tout. Vous savez comment votre application interroge les données : choisissez les quelques index rentables.' },
          quote: { en: 'choose indexes manually, using your knowledge of the application’s typical query patterns', fr: 'choisir les index à la main, grâce à votre connaissance des requêtes typiques de l’application' } },
      ],
      scene: {
        title: { en: 'Write to a log and read from it, with and without an index', fr: 'Écrire dans un journal et y lire, avec et sans index' },
        setup(s) {
          s.text(92, 12, { en: 'File', fr: 'Fichier' });
          const idx = s.box(218, 74, 130, 78, { en: 'No index', fr: 'Pas d’index' }, 'off');
          let rows = [], v = 0, on = false;
          const y = i => 24 + i * 26;
          const add = (k, t) => { rows.push(s.box(30, y(rows.length), 124, 22, `${k} → ${t}`)); };
          const seed = () => { rows.forEach(r => r.remove()); rows = []; v = 0; ['42', '7', '15', '42', '8'].forEach(k => add(k, k === '42' ? `v${++v}` : 'v1')); };
          let at = 3; seed();
          const label = () => idx.cls('off', !on).say(on ? { en: `Index\n42 is on\nline ${at + 1}`, fr: `Index\n42 est à la\nligne ${at + 1}` } : { en: 'No index', fr: 'Pas d’index' });
          s.say({ en: 'Each line is a key and a value (sample data). Write key 42, then look for it.', fr: 'Chaque ligne est une clé et une valeur (données d’exemple). Écrivez la clé 42, puis cherchez-la.' });
          s.button({ en: 'Write key 42', fr: 'Écrire la clé 42' }, async () => {
            if (rows.length === 8) { seed(); at = 3; label(); return s.say({ en: 'Our small file was full, so we went back to the start.', fr: 'Notre petit fichier était plein : retour au début.' }); }
            rows.forEach(r => r.cls('good', false)); add('42', `v${++v}`); at = rows.length - 1; rows[at].cls('good');
            if (on) { await s.wait(300); await s.fly(rows[at], idx, { en: `line ${at + 1}`, fr: `ligne ${at + 1}` }, 700); label(); }
            s.say(on ? { en: '**Two** writes: the line, then the index. A little slower.', fr: '**Deux** écritures : la ligne, puis l’index. Un peu plus lent.' } : { en: 'One line added at the end. Nothing simpler. The old 42 is still there.', fr: 'Une ligne ajoutée à la fin. Rien de plus simple. L’ancien 42 est toujours là.' });
          });
          s.button({ en: 'Read key 42', fr: 'Lire la clé 42' }, async () => {
            rows.forEach(r => r.cls('good', false));
            if (on) { await s.fly(idx, rows[at], '42 ?', 700); rows[at].cls('good'); return s.say({ en: 'The index points to the right line. **One** jump.', fr: 'L’index indique la bonne ligne. **Un** seul saut.' }); }
            for (const r of rows) { r.cls('on'); await s.wait(300); r.cls('on', false); }
            rows[at].cls('good'); s.say({ en: `It read all ${rows.length} lines to be sure which 42 is the latest. Twice the lines, twice the time.`, fr: `Il a lu les ${rows.length} lignes pour savoir quel 42 est le dernier. Deux fois plus de lignes, deux fois plus de temps.` });
          });
          s.button({ en: 'Index on / off', fr: 'Index oui / non' }, async () => { on = !on; label(); s.say(on ? { en: 'The index remembers where the latest 42 is. The file itself did not change.', fr: 'L’index retient où se trouve le dernier 42. Le fichier, lui, n’a pas changé.' } : { en: 'Index removed. No data was lost, only speed.', fr: 'Index retiré. Aucune donnée perdue, seulement de la vitesse.' }); });
        },
      },
      quiz: {
        q: { en: 'A colleague wants to index every column “to be safe”. What is the catch?', fr: 'Un collègue veut indexer toutes les colonnes « par sécurité ». Quel est le problème ?' },
        options: [{ en: 'Indexes change the contents of the data', fr: 'Les index modifient le contenu des données' }, { en: 'Too many indexes make reads wrong', fr: 'Trop d’index rendent les lectures fausses' }, { en: 'Each write must also update every index', fr: 'Chaque écriture doit aussi mettre à jour les index' }],
        answer: 2,
        why: { en: 'Indexes do not touch the data itself, but maintaining them adds work, especially on writes.', fr: 'Les index ne touchent pas aux données, mais les entretenir ajoute du travail, surtout à l’écriture.' },
      },
      cards: [
        { id: 'log-meaning', q: { en: 'In this book, what is a “log”?', fr: 'Dans ce livre, qu’est-ce qu’un « log » ?' }, a: { en: 'An append-only sequence of records. Not only the text messages an application prints.', fr: 'Une suite d’enregistrements en ajout seul. Pas seulement les messages qu’affiche une application.' } },
        { id: 'index-tradeoff', q: { en: 'What does an index give, and what does it take?', fr: 'Que donne un index, et que prend-il ?' }, a: { en: 'Faster reads. Slower writes, because it must be updated too.', fr: 'Des lectures plus rapides. Des écritures plus lentes, car il faut le mettre à jour aussi.' } },
      ],
    },
    {
      id: 'bitcask-cat-videos', kind: 'case', p: [72, 75],
      parent: 'log-and-index', link: { en: 'for example, an index in memory', fr: 'par exemple, un index en mémoire' },
      title: { en: 'Bitcask: counting plays of cat videos', fr: 'Bitcask : compter les vues de vidéos de chats' },
      line: {
        en: 'All the keys in memory, all the values in a file you only add to. Simple, fast, and used for real in Riak.',
        fr: 'Toutes les clés en mémoire, toutes les valeurs dans un fichier où l’on ne fait qu’ajouter. Simple, rapide, et vraiment utilisé dans Riak.',
      },
      story: {
        en: ['Bitcask is the default storage engine of the database **Riak**. The book explains it with cat videos: the key is a video’s address, the value is how many times it was played.',
          '**The trick.** Every new count is added at the end of a file. A map in memory remembers, for each video, where its latest count sits. One lookup in memory, one jump on disk, done.',
          '**The mess.** The file fills up with old counts. So it is cut into segments, and a background job keeps only the latest count of each video.',
          '**The limit.** All the **keys** must fit in memory. It suits this case well: many plays, but not that many different videos.'],
        fr: ['Bitcask est le moteur de stockage par défaut de la base **Riak**. Le livre l’explique avec des vidéos de chats : la clé est l’adresse d’une vidéo, la valeur son nombre de vues.',
          '**L’astuce.** Chaque nouveau compteur est ajouté à la fin d’un fichier. Une table en mémoire retient, pour chaque vidéo, où se trouve le dernier. Une recherche en mémoire, un saut sur le disque, c’est fini.',
          '**Le désordre.** Le fichier se remplit d’anciens compteurs. On le coupe donc en segments, et une tâche de fond ne garde que le dernier compteur de chaque vidéo.',
          '**La limite.** Toutes les **clés** doivent tenir en mémoire. Cela convient bien ici : beaucoup de vues, mais pas tant de vidéos différentes.'],
      },
      terms: ['hash-index', 'segment-compaction', 'tombstone', 'append-only-file'],
      ideas: [
        { group: { en: 'How it is fast', fr: 'D’où vient la vitesse' }, p: 72,
          label: { en: 'A map from key to position', fr: 'Une table de la clé à la position' },
          text: { en: 'The map stays wholly in memory; values can take more room than memory, since one disk seek fetches them.', fr: 'La table reste entièrement en mémoire ; les valeurs peuvent prendre plus de place, puisqu’un seul accès disque les ramène.' },
          quote: { en: 'keep an in-memory hash map where every key is mapped to a byte offset in the data file', fr: 'garder en mémoire une table de hachage où chaque clé pointe vers une position dans le fichier' } },
        { group: { en: 'How it is fast', fr: 'D’où vient la vitesse' }, p: 75,
          label: { en: 'Why not just overwrite?', fr: 'Pourquoi ne pas simplement écraser ?' },
          text: { en: 'Writing in sequence is generally much faster than writing here and there. And a crash cannot leave a value half old, half new.', fr: 'Écrire à la suite est en général bien plus rapide qu’écrire çà et là. Et un crash ne peut pas laisser une valeur à moitié ancienne, à moitié nouvelle.' },
          quote: { en: 'Concurrency and crash recovery are much simpler if segment files are appendonly or immutable.', fr: 'La concurrence et la reprise après crash sont bien plus simples si les segments sont en ajout seul ou immuables.' } },
        { group: { en: 'Keeping it tidy', fr: 'Garder de l’ordre' }, p: 73,
          label: { en: 'Compaction keeps the latest', fr: 'La compaction garde le dernier' },
          text: { en: 'Closed segments never change. They are merged into a new file while the old ones go on answering, then the old ones are deleted.', fr: 'Les segments fermés ne changent plus. On les fusionne dans un nouveau fichier pendant que les anciens continuent de répondre, puis on supprime les anciens.' },
          quote: { en: 'throwing away duplicate keys in the log, and keeping only the most recent update for each key', fr: 'jeter les clés en double du journal, et ne garder que la mise à jour la plus récente de chaque clé' } },
        { group: { en: 'Keeping it tidy', fr: 'Garder de l’ordre' }, p: [74, 75],
          label: { en: 'Deletes, crashes, half-written lines', fr: 'Suppressions, crashs, lignes à moitié écrites' },
          text: { en: 'Deleting adds a tombstone. After a crash the memory map is lost, so Bitcask reloads a snapshot from disk. Checksums reveal records cut short.', fr: 'Supprimer ajoute un tombstone. Après un crash, la table en mémoire est perdue : Bitcask recharge un instantané du disque. Des sommes de contrôle révèlent les enregistrements coupés.' },
          quote: { en: 'the tombstone tells the merging process to discard any previous values for the deleted key', fr: 'le tombstone dit à la fusion d’abandonner toutes les valeurs précédentes de la clé supprimée' } },
        { group: { en: 'When it fits', fr: 'Quand cela convient' }, p: 73,
          label: { en: 'Few keys, updated often', fr: 'Peu de clés, souvent mises à jour' },
          text: { en: 'Cat video counters are the book’s perfect example.', fr: 'Les compteurs de vidéos de chats sont l’exemple parfait du livre.' },
          quote: { en: 'well suited to situations where the value for each key is updated frequently', fr: 'bien adapté aux situations où la valeur de chaque clé est souvent mise à jour' } },
        { group: { en: 'When it fits', fr: 'Quand cela convient' }, p: 75,
          label: { en: 'Too many keys, or ranges: no', fr: 'Trop de clés, ou des plages : non' },
          text: { en: 'Keys that do not fit in memory are a dead end. And “all keys from kitty00000 to kitty99999” means looking them up one by one.', fr: 'Des clés qui ne tiennent pas en mémoire, c’est l’impasse. Et « toutes les clés de kitty00000 à kitty99999 » oblige à les chercher une par une.' },
          quote: { en: 'The hash table must fit in memory, so if you have a very large number of keys, you’re out of luck.', fr: 'La table de hachage doit tenir en mémoire ; avec un très grand nombre de clés, vous n’avez pas de chance.' } },
      ],
      scene: {
        title: { en: 'Cat video counters: append, find, compact, recover', fr: 'Compteurs de vidéos : ajouter, retrouver, compacter, récupérer' },
        setup(s) {
          s.text(58, 14, { en: 'Memory', fr: 'Mémoire' }); s.text(238, 14, { en: 'Disk', fr: 'Disque' }); s.text(180, 224, { en: 'simplified counts', fr: 'compteurs simplifiés' });
          const map = s.box(8, 48, 100, 84, '');
          const seg = [[], []];
          const put = (n, t) => { const b = s.box(134 + n * 112, 26 + seg[n].length * 34, 100, 28, t); seg[n].push(b); return b; };
          const mapSay = (m, p) => map.say({ en: `mew → ${m}\npurr → ${p}`, fr: `mew → ${m}\npurr → ${p}` });
          put(0, 'mew: 1078'); put(0, 'purr: 2103'); mapSay('A1', 'A2');
          let merged;
          s.steps([
            { say: { en: 'Two videos, “mew” and “purr”, each with its number of plays. Memory holds the keys and **where** each value is: A1 means segment A, line 1.', fr: 'Deux vidéos, « mew » et « purr », avec leur nombre de vues. La mémoire garde les clés et **où** se trouve chaque valeur : A1 veut dire segment A, ligne 1.' } },
            { say: { en: 'Someone plays “mew”. The new count goes at the end, and the map now points to it.', fr: 'Quelqu’un regarde « mew ». Le nouveau compteur va à la fin, et la table pointe désormais vers lui.' },
              run: async () => { const b = put(0, 'mew: 1079'); b.cls('good'); seg[0][0].cls('off'); await s.fly(b, map, 'A3', 800); mapSay('A3', 'A2'); } },
            { say: { en: 'Read “mew”: ask the map, jump to the spot. One disk seek, no search.', fr: 'Lire « mew » : on demande à la table, on saute au bon endroit. Un accès disque, aucune recherche.' },
              run: async () => { await s.fly(map, seg[0][2], 'mew ?', 700); await s.fly(seg[0][2], map, '1079', 700); } },
            { say: { en: 'Segment A is full. It is closed for good, and writing goes on in segment B.', fr: 'Le segment A est plein. Il est fermé pour toujours, et on écrit dans le segment B.' },
              run: async () => { seg[0][2].cls('good', false).cls('off'); seg[0][1].cls('off'); for (const t of ['purr: 2104', 'mew: 1080', 'purr: 2105']) { put(1, t); await s.wait(350); } seg[1][0].cls('off'); mapSay('B2', 'B3'); } },
            { say: { en: '**Compaction.** In the background, only the latest value of each key is copied into a new file. The four faded values are dropped.', fr: '**Compaction.** En arrière-plan, seule la dernière valeur de chaque clé est copiée dans un nouveau fichier. Les quatre valeurs pâles sont abandonnées.' },
              run: async () => { const m = s.box(134, 156, 212, 34, '', 'good'); await Promise.all([s.fly(seg[1][1], m, '1080', 800), s.fly(seg[1][2], m, '2105', 800)]); m.say('mew: 1080   purr: 2105'); merged = m; await s.wait(400); seg.flat().forEach(b => b.remove()); mapSay('C1', 'C2'); } },
            { say: { en: 'Crash! The map in memory is gone. The files are safe.', fr: 'Crash ! La table en mémoire a disparu. Les fichiers, eux, sont intacts.' }, run: async () => { map.say({ en: '(empty)', fr: '(vide)' }).cls('bad'); await s.wait(300); } },
            { say: { en: 'It could reread every file, but that may be slow. Bitcask keeps a **snapshot** of the map on disk and loads that.', fr: 'On pourrait relire tous les fichiers, mais cela peut être long. Bitcask garde un **instantané** de la table sur disque et le recharge.' },
              run: async () => { const sn = s.db(134, 40, 100, 62, { en: 'Snapshot', fr: 'Instantané' }, 'on'); await s.fly(sn, map, { en: 'map', fr: 'table' }, 900); map.cls('bad', false).cls('good'); mapSay('C1', 'C2'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Which workload suits Bitcask best?', fr: 'Quel usage convient le mieux à Bitcask ?' },
        options: [{ en: 'Few distinct keys, each updated very often', fr: 'Peu de clés distinctes, chacune mise à jour très souvent' }, { en: 'Many more keys than memory can hold', fr: 'Bien plus de clés que la mémoire ne peut en contenir' }, { en: 'Reading all keys between two bounds', fr: 'Lire toutes les clés entre deux bornes' }],
        answer: 0,
        why: { en: 'All keys must fit in memory, and range queries are not efficient. The values, though, may be larger than memory.', fr: 'Toutes les clés doivent tenir en mémoire, et les requêtes par plage sont inefficaces. Les valeurs, elles, peuvent dépasser la mémoire.' },
      },
      cards: [
        { id: 'bitcask-fit', q: { en: 'With Bitcask, what must fit in memory, and what need not?', fr: 'Avec Bitcask, qu’est-ce qui doit tenir en mémoire, et quoi non ?' }, a: { en: 'All the keys must. The values need not: they are read from disk with one seek.', fr: 'Toutes les clés. Pas les valeurs : on les lit sur le disque en un seul accès.' } },
        { id: 'delete-append', q: { en: 'How do you delete a key in a file you may only append to?', fr: 'Comment supprimer une clé dans un fichier où l’on ne peut qu’ajouter ?' }, a: { en: 'Append a tombstone. Merging later drops the older values.', fr: 'On ajoute un tombstone. La fusion supprimera plus tard les anciennes valeurs.' } },
        { id: 'why-append', q: { en: 'Give two reasons why appending beats overwriting in place.', fr: 'Donnez deux raisons de préférer l’ajout à l’écrasement sur place.' }, a: { en: 'Sequential writes are generally much faster, and crash recovery and concurrency are simpler.', fr: 'Les écritures séquentielles sont en général bien plus rapides, et la reprise après crash et la concurrence sont plus simples.' } },
      ],
    },
    {
      id: 'sorted-segments', p: [76, 79],
      parent: 'bitcask-cat-videos', link: { en: 'too many keys? sort the files', fr: 'trop de clés ? trier les fichiers' },
      title: { en: 'Sort the files and the limits fall away', fr: 'Triez les fichiers, et les limites tombent' },
      line: {
        en: 'LSM-trees gather writes in memory, save them as sorted files, and merge those files quietly in the background.',
        fr: 'Les LSM-trees regroupent les écritures en mémoire, les enregistrent en fichiers triés, et fusionnent ces fichiers discrètement en arrière-plan.',
      },
      story: {
        en: ['Letters arrive all day in any order. You do not run to the archive each time. You slip each one into its place in a small **sorted tray** on your desk.',
          'When the tray is full, the whole tray goes to the archive, already sorted. You take an empty one.',
          'Once in a while you take two archive boxes and merge them. Easy: both are sorted, so you just keep picking the first letter of the two. And if two letters say the same thing, you keep the **newer** one.'],
        fr: ['Des lettres arrivent toute la journée, dans n’importe quel ordre. Vous ne courez pas aux archives à chaque fois. Vous glissez chacune à sa place dans un petit **casier trié** sur votre bureau.',
          'Quand le casier est plein, il part entier aux archives, déjà trié. Vous en prenez un vide.',
          'De temps en temps, vous fusionnez deux boîtes d’archives. Facile : les deux sont triées, il suffit de prendre à chaque fois la première lettre des deux. Et si deux lettres disent la même chose, vous gardez la **plus récente**.'],
      },
      terms: ['sstable', 'memtable', 'lsm-tree', 'bloom-filter', 'segment-compaction'],
      ideas: [
        { group: { en: 'Why sorting helps', fr: 'Pourquoi trier aide' }, p: [76, 77],
          label: { en: 'Merging is easy, even for huge files', fr: 'Fusionner est facile, même en très grand' },
          text: { en: 'Read the files side by side and always copy the lowest key. If a key appears twice, the most recent segment wins.', fr: 'On lit les fichiers côte à côte et on copie toujours la plus petite clé. Si une clé apparaît deux fois, le segment le plus récent gagne.' },
          quote: { en: 'Merging segments is simple and efficient, even if the files are bigger than the available memory.', fr: 'Fusionner des segments est simple et efficace, même si les fichiers dépassent la mémoire disponible.' } },
        { group: { en: 'Why sorting helps', fr: 'Pourquoi trier aide' }, p: 77,
          label: { en: 'Only some keys in memory', fr: 'Quelques clés seulement en mémoire' },
          text: { en: '“handiwork” must lie between “handbag” and “handsome”. Jump to handbag and scan from there. One key every few kilobytes is enough.', fr: '« handiwork » est forcément entre « handbag » et « handsome ». Sautez à handbag et parcourez à partir de là. Une clé tous les quelques kilo-octets suffit.' },
          quote: { en: 'you no longer need to keep an index of all the keys in memory', fr: 'vous n’avez plus besoin de garder en mémoire un index de toutes les clés' } },
        { group: { en: 'The machine', fr: 'La machine' }, p: 78,
          label: { en: 'Memtable, then SSTable, then merge', fr: 'Memtable, puis SSTable, puis fusion' },
          text: { en: 'Writes enter a sorted tree in memory. Past a few megabytes, typically, it is written out as a file. Reads check the memtable, then files from newest to oldest.', fr: 'Les écritures entrent dans un arbre trié en mémoire. Au-delà de quelques mégaoctets en général, il est écrit dans un fichier. Les lectures regardent la memtable, puis les fichiers du plus récent au plus ancien.' },
          quote: { en: 'The new SSTable file becomes the most recent segment of the database.', fr: 'Le nouveau fichier SSTable devient le segment le plus récent de la base.' } },
        { group: { en: 'The machine', fr: 'La machine' }, p: 78,
          label: { en: 'A side log against crashes', fr: 'Un journal à côté contre les crashs' },
          text: { en: 'What is only in memory would be lost in a crash. So each write is also added, unsorted, to a log on disk used only to rebuild the memtable.', fr: 'Ce qui n’est qu’en mémoire serait perdu dans un crash. Chaque écriture est donc aussi ajoutée, sans tri, à un journal sur disque qui ne sert qu’à reconstruire la memtable.' },
          quote: { en: 'we can keep a separate log on disk to which every write is immediately appended', fr: 'on peut garder sur disque un journal séparé auquel chaque écriture est aussitôt ajoutée' } },
        { group: { en: 'In practice', fr: 'En pratique' }, p: [78, 79],
          label: { en: 'LevelDB, RocksDB, Cassandra, HBase', fr: 'LevelDB, RocksDB, Cassandra, HBase' },
          text: { en: 'All use this scheme or a similar one. Lucene, behind Elasticsearch and Solr, keeps its dictionary of words in a similar way.', fr: 'Tous utilisent ce principe ou un proche. Lucene, derrière Elasticsearch et Solr, range son dictionnaire de mots de façon semblable.' },
          quote: { en: 'Storage engines that are based on this principle of merging and compacting sorted files are often called LSM storage engines.', fr: 'Les moteurs fondés sur ce principe de fusion et de compaction de fichiers triés sont souvent appelés moteurs LSM.' }, },
        { group: { en: 'In practice', fr: 'En pratique' }, p: 79,
          label: { en: 'Missing keys are the slow case', fr: 'Les clés absentes sont le cas lent' },
          text: { en: 'To be sure a key does not exist you must look everywhere, back to the oldest file. A Bloom filter spares you many of those reads.', fr: 'Pour être sûr qu’une clé n’existe pas, il faut regarder partout, jusqu’au plus vieux fichier. Un filtre de Bloom évite beaucoup de ces lectures.' },
          quote: { en: 'the LSM-tree algorithm can be slow when looking up keys that do not exist in the database', fr: 'l’algorithme LSM peut être lent quand on cherche des clés qui n’existent pas dans la base' } },
      ],
      scene: {
        title: { en: 'Write, flush, read and merge in an LSM-tree', fr: 'Écrire, vider, lire et fusionner dans un LSM-tree' },
        setup(s) {
          const list = ['dog', 'ant', 'cat', 'fox', 'ant', 'bee', 'cat', 'yak', 'ant'];
          s.text(180, 12, { en: 'Memory: memtable, always sorted', fr: 'Mémoire : memtable, toujours triée' });
          const mem = s.box(70, 24, 220, 32, '');
          s.text(180, 76, { en: 'Disk: sorted files, newest on top', fr: 'Disque : fichiers triés, récent en haut' });
          let m = new Map(), segs = [], n = 0;
          const show = x => [...x.keys()].sort().map(k => `${k}:${x.get(k)}`).join('  ');
          const place = () => Promise.all(segs.map((g, i) => g.b.move(180, 106 + i * 38, 400)));
          const flush = async () => { const g = { d: m, b: s.box(70, 90, 220, 32, show(m)) }; if (segs.length) g.b.cls('off'); segs.unshift(g); m = new Map(); mem.say(''); g.b.cls('off', false); await place(); };
          const calmDown = () => { mem.cls('on', false).cls('good', false); segs.forEach(g => g.b.cls('on', false).cls('good', false)); };
          const start = async () => { segs.forEach(g => g.b.remove()); segs = []; m = new Map(); n = 0; };
          const write = async () => { m.set(list[n % 9], ++n); mem.say(show(m)); };
          s.say({ en: 'Each write is a key and its number: `cat:3` was the 3rd write (sample data). Our memtable is full at three keys.', fr: 'Chaque écriture est une clé et son numéro : `cat:3` est la 3e (données d’exemple). Notre memtable est pleine à trois clés.' });
          s.button({ en: 'Write 3 keys', fr: 'Écrire 3 clés' }, async () => {
            calmDown();
            if (segs.length === 3) return s.say({ en: 'Files are piling up. Merge them first.', fr: 'Les fichiers s’accumulent. Fusionnez-les d’abord.' });
            const from = n; for (let i = 0; i < 3; i++) { await s.fly({ x: 30, y: 40 }, mem, list[n % 9], 450); await write(); }
            await s.wait(450); await flush();
            s.say({ en: `They came in as ${[0, 1, 2].map(i => list[(from + i) % 9]).join(', ')}. Memory sorted them, then wrote one tidy file.`, fr: `Elles sont arrivées ainsi : ${[0, 1, 2].map(i => list[(from + i) % 9]).join(', ')}. La mémoire les a triées, puis a écrit un fichier bien rangé.` });
          });
          const read = async k => {
            calmDown(); if (!segs.length) return s.say({ en: 'Nothing on disk yet. Write first.', fr: 'Encore rien sur le disque. Écrivez d’abord.' });
            mem.cls('on'); await s.wait(400); mem.cls('on', false); let c = 0;
            for (const g of segs) { c++; g.b.cls('on'); await s.wait(500); g.b.cls('on', false); if (g.d.has(k)) { g.b.cls('good'); return s.say({ en: `Found \`${k}:${g.d.get(k)}\` after ${c} file(s). Newest first, so any older \`${k}\` below does not matter.`, fr: `\`${k}:${g.d.get(k)}\` trouvé après ${c} fichier(s). On part du plus récent : un ancien \`${k}\` plus bas ne compte pas.` }); } }
            s.say({ en: `Every file was checked (${c}), all for nothing. This is what a **Bloom filter** avoids: it can say “not here” at once.`, fr: `Tous les fichiers ont été vérifiés (${c}), pour rien. C’est ce qu’évite un **filtre de Bloom** : il peut dire « pas ici » tout de suite.` });
          };
          s.button({ en: 'Read “ant”', fr: 'Lire « ant »' }, () => read('ant'));
          s.button({ en: 'Read “owl”', fr: 'Lire « owl »' }, () => read('owl'));
          s.button({ en: 'Merge', fr: 'Fusionner' }, async () => {
            calmDown(); if (segs.length < 2) return s.say({ en: 'You need at least two files to merge.', fr: 'Il faut au moins deux fichiers à fusionner.' });
            const all = new Map(); [...segs].reverse().forEach(g => g.d.forEach((v, k) => all.set(k, v)));
            const total = segs.reduce((a, g) => a + g.d.size, 0);
            await Promise.all(segs.map(g => g.b.move(180, 144, 700))); segs.forEach(g => g.b.remove());
            const t = [...all.keys()].sort().map(k => `${k}:${all.get(k)}`), h = Math.ceil(t.length / 2);
            const b = s.box(70, 90, 220, 44, t.length > 4 ? `${t.slice(0, h).join('  ')}\n${t.slice(h).join('  ')}` : t.join('  '), 'good'); segs = [{ d: all, b }]; b.y = 106;
            s.say(total > all.size ? { en: `${total} entries became ${all.size}. For each key, only the newest survived, and the file is still sorted.`, fr: `${total} entrées sont devenues ${all.size}. Pour chaque clé, seule la plus récente a survécu, et le fichier reste trié.` } : { en: 'One sorted file instead of several. Reads have fewer places to look.', fr: 'Un seul fichier trié au lieu de plusieurs. Les lectures ont moins d’endroits à regarder.' });
          });
          s.button({ en: 'Empty', fr: 'Vider' }, async () => { await start(); mem.say(''); calmDown(); s.say({ en: 'Back to an empty database.', fr: 'Retour à une base vide.' }); });
        },
      },
      quiz: {
        q: { en: 'What does the unsorted log beside the memtable do?', fr: 'À quoi sert le journal non trié à côté de la memtable ?' },
        options: [{ en: 'It speeds up reads', fr: 'Il accélère les lectures' }, { en: 'It rebuilds the memtable after a crash', fr: 'Il reconstruit la memtable après un crash' }, { en: 'It holds the final copy of the data', fr: 'Il contient la copie définitive des données' }],
        answer: 1,
        why: { en: 'That is its only purpose, so its order does not matter. Once the memtable is safely written as an SSTable, the log can be thrown away.', fr: 'C’est son seul but, donc son ordre n’importe pas. Une fois la memtable écrite en SSTable, on peut le jeter.' },
      },
      cards: [
        { id: 'sorted-gain', q: { en: 'What do you gain by sorting segments by key?', fr: 'Que gagne-t-on à trier les segments par clé ?' }, a: { en: 'Easy merging, an index holding only some keys, compressible blocks, and efficient range queries.', fr: 'Une fusion facile, un index avec quelques clés seulement, des blocs compressibles et des requêtes par plage efficaces.' } },
        { id: 'lsm-read-order', q: { en: 'In what order does an LSM-tree look for a key?', fr: 'Dans quel ordre un LSM-tree cherche-t-il une clé ?' }, a: { en: 'Memtable, then the newest file on disk, then older and older ones.', fr: 'La memtable, puis le fichier le plus récent sur disque, puis de plus en plus anciens.' } },
        { id: 'bloom', q: { en: 'What can a Bloom filter tell you, and why does it matter here?', fr: 'Que peut vous dire un filtre de Bloom, et pourquoi est-ce utile ici ?' }, a: { en: 'That a key is not in the database, which avoids checking every file for nothing.', fr: 'Qu’une clé n’est pas dans la base, ce qui évite de vérifier tous les fichiers pour rien.' } },
      ],
    },
    {
      id: 'b-tree-pages', p: [79, 83],
      parent: 'log-and-index', link: { en: 'the most common kind of index', fr: 'le type d’index le plus courant' },
      title: { en: 'B-trees: a few signposts to any key', fr: 'B-trees : quelques panneaux jusqu’à n’importe quelle clé' },
      line: {
        en: 'The standard index of almost all relational databases: small pages in a tree, changed in place.',
        fr: 'L’index standard de presque toutes les bases relationnelles : de petites pages en arbre, modifiées sur place.',
      },
      story: {
        en: ['You are looking for house number 251. At the first crossing, a sign says: “200 to 300, this way”. At the next one: “250 to 270, that way”. One more turn and you are at the door.',
          'Three signs, and you ignored the whole rest of the city.',
          'When a street gets too crowded, it is split into two half-empty streets, and the sign at the crossing is repainted. If the painter is interrupted halfway, people get lost. So he **first writes in a notebook** what he is about to do.'],
        fr: ['Vous cherchez la maison 251. Au premier carrefour, un panneau dit : « 200 à 300, par ici ». Au suivant : « 250 à 270, par là ». Encore un virage et vous êtes devant la porte.',
          'Trois panneaux, et vous avez ignoré tout le reste de la ville.',
          'Quand une rue est trop pleine, on la coupe en deux rues à moitié vides, et on repeint le panneau du carrefour. Si le peintre est interrompu au milieu, les gens se perdent. Alors il **note d’abord dans un carnet** ce qu’il va faire.'],
      },
      terms: ['b-tree', 'write-ahead-log', 'db-index'],
      ideas: [
        { group: { en: 'Finding', fr: 'Trouver' }, p: 80,
          label: { en: 'Fixed-size pages', fr: 'Des pages de taille fixe' },
          text: { en: 'Pages are traditionally 4 KB, sometimes more, and are read or written one at a time. This is close to how disks themselves are organised.', fr: 'Les pages font traditionnellement 4 Ko, parfois plus, et sont lues ou écrites une à une. C’est proche de l’organisation des disques eux-mêmes.' },
          quote: { en: 'Each child is responsible for a continuous range of keys', fr: 'Chaque enfant est responsable d’une plage continue de clés' } },
        { group: { en: 'Finding', fr: 'Trouver' }, p: 81,
          label: { en: 'Three or four levels are enough', fr: 'Trois ou quatre niveaux suffisent' },
          text: { en: 'One page typically points to several hundred others. With 500 per page, four levels of 4 KB pages can hold up to 256 TB.', fr: 'Une page pointe en général vers plusieurs centaines d’autres. Avec 500 par page, quatre niveaux de pages de 4 Ko peuvent contenir jusqu’à 256 To.' },
          quote: { en: 'Most databases can fit into a B-tree that is three or four levels deep', fr: 'La plupart des bases tiennent dans un B-tree de trois ou quatre niveaux' } },
        { group: { en: 'Changing', fr: 'Modifier' }, p: 81,
          label: { en: 'A full page splits in two', fr: 'Une page pleine se coupe en deux' },
          text: { en: 'The parent is updated with the new boundary. This way the tree stays balanced as it grows.', fr: 'Le parent reçoit la nouvelle frontière. Ainsi, l’arbre reste équilibré en grandissant.' },
          quote: { en: 'it is split into two half-full pages, and the parent page is updated to account for the new subdivision of key ranges', fr: 'elle est coupée en deux pages à moitié pleines, et la page parente est mise à jour selon le nouveau découpage' } },
        { group: { en: 'Changing', fr: 'Modifier' }, p: 82,
          label: { en: 'Pages are overwritten in place', fr: 'Les pages sont écrasées sur place' },
          text: { en: 'The page keeps its address, so everything pointing to it stays valid. LSM-trees do the opposite: they only add files and later delete them.', fr: 'La page garde son adresse, donc tout ce qui pointe vers elle reste valable. Les LSM-trees font l’inverse : ils ne font qu’ajouter des fichiers, supprimés plus tard.' },
          quote: { en: 'The basic underlying write operation of a B-tree is to overwrite a page on disk with new data.', fr: 'L’opération d’écriture de base d’un B-tree consiste à écraser une page du disque avec de nouvelles données.' } },
        { group: { en: 'Staying safe', fr: 'Rester sûr' }, p: 82,
          label: { en: 'Note it before doing it', fr: 'Noter avant de faire' },
          text: { en: 'A split touches several pages. A crash in the middle would corrupt the index, so the change goes first into a write-ahead log.', fr: 'Une division touche plusieurs pages. Un crash au milieu abîmerait l’index : la modification va donc d’abord dans un write-ahead log.' },
          quote: { en: 'every B-tree modification must be written before it can be applied to the pages of the tree itself', fr: 'toute modification du B-tree doit être écrite avant de pouvoir être appliquée aux pages de l’arbre' } },
        { group: { en: 'Staying safe', fr: 'Rester sûr' }, p: [82, 83],
          label: { en: 'Latches, and other improvements', fr: 'Des verrous légers, et d’autres améliorations' },
          text: { en: 'Light locks (latches) protect the tree when several threads use it. LMDB writes changed pages elsewhere instead of overwriting. Shortened keys and links between neighbouring leaves also help.', fr: 'Des verrous légers (latches) protègent l’arbre quand plusieurs threads l’utilisent. LMDB écrit les pages modifiées ailleurs au lieu de les écraser. Des clés abrégées et des liens entre feuilles voisines aident aussi.' },
          quote: { en: 'careful concurrency control is required if multiple threads are going to access the B-tree at the same time', fr: 'un contrôle soigneux de la concurrence est nécessaire si plusieurs threads accèdent au B-tree en même temps' } },
      ],
      scene: {
        title: { en: 'Find key 251, then add key 334 to a full page', fr: 'Trouver la clé 251, puis ajouter la clé 334 à une page pleine' },
        setup(s) {
          const root = s.box(60, 22, 240, 34, '100 | 200 | 300 | 400 | 500');
          const left = s.box(8, 102, 74, 34, '111 | …', 'off'), mid = s.box(110, 102, 242, 34, '210 | 230 | 250 | 270 | 290');
          const leaf = s.box(90, 184, 220, 34, '250  251  252  253  254');
          let old = [root, left, mid, leaf], w = [s.line(root, left), s.line(root, mid), s.line(mid, leaf)], P, A, B, L;
          s.steps([
            { say: { en: 'This is the book’s example. We want key **251**. The search always starts at the root page, at the top.', fr: 'C’est l’exemple du livre. On cherche la clé **251**. La recherche part toujours de la page racine, en haut.' }, run: () => { root.cls('on'); } },
            { say: { en: '251 is between 200 and 300: follow that reference. Every other branch is ignored.', fr: '251 est entre 200 et 300 : on suit cette référence. Toutes les autres branches sont ignorées.' }, run: async () => { await s.fly(root, mid, '251 ?', 800); root.cls('on', false); mid.cls('on'); } },
            { say: { en: 'Between 250 and 270: one step down, to a leaf page. There it is. Three pages read.', fr: 'Entre 250 et 270 : un niveau plus bas, une page feuille. La voilà. Trois pages lues.' }, run: async () => { await s.fly(mid, leaf, '251 ?', 800); mid.cls('on', false); leaf.cls('good'); } },
            { say: { en: 'Elsewhere in a tree, we add key **334**. It belongs on this page, but the page is **full**.', fr: 'Ailleurs dans un arbre, on ajoute la clé **334**. Sa place est sur cette page, mais la page est **pleine**.' },
              run: async () => { old.forEach(o => o.remove()); w.forEach(l => l.remove()); P = s.box(90, 22, 180, 34, '310 | 333 | 345'); A = s.box(70, 116, 220, 34, '333  335  337  340  342'); w = [s.line(P, A)]; await s.fly({ x: 40, y: 80 }, A, '334', 800); A.cls('bad'); } },
            { say: { en: 'Three pages will have to change. If the machine crashed halfway, the index would be broken. So the plan is written to the **write-ahead log** first.', fr: 'Trois pages vont devoir changer. Un crash au milieu casserait l’index. On écrit donc d’abord le plan dans le **write-ahead log**.' },
              run: async () => { L = s.box(100, 196, 160, 32, 'WAL', 'on'); await s.fly(A, L, { en: 'split', fr: 'diviser' }, 800); L.say({ en: 'WAL: split page', fr: 'WAL : diviser' }).cls('good'); } },
            { say: { en: 'Now the page splits into two half-full ones, and the parent gets a new boundary: **337**. The tree stays balanced.', fr: 'La page se divise en deux pages à moitié pleines, et le parent reçoit une nouvelle frontière : **337**. L’arbre reste équilibré.' },
              run: async () => { w.forEach(l => l.remove()); A.remove(); A = s.box(110, 116, 140, 34, '333  334  335', 'good'); B = s.box(110, 116, 140, 34, '337  340  342', 'good'); await Promise.all([A.move(88, 133, 800), B.move(272, 133, 800)]); s.line(P, A); s.line(P, B); await s.wait(300); P.say('310 | 333 | 337 | 345').cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Your B-tree crashes halfway through splitting a page. What saves it?', fr: 'Votre B-tree crashe au milieu d’une division de page. Qu’est-ce qui le sauve ?' },
        options: [{ en: 'The tree is balanced', fr: 'L’arbre est équilibré' }, { en: 'Pages have a fixed size', fr: 'Les pages ont une taille fixe' }, { en: 'The change was noted in the write-ahead log first', fr: 'La modification était d’abord notée dans le write-ahead log' }],
        answer: 2,
        why: { en: 'After the restart, the log is used to bring the tree back to a consistent state.', fr: 'Au redémarrage, le journal sert à ramener l’arbre à un état cohérent.' },
      },
      cards: [
        { id: 'depth', q: { en: 'Why does a B-tree need so few steps to find a key?', fr: 'Pourquoi un B-tree trouve-t-il une clé en si peu d’étapes ?' }, a: { en: 'Each page typically points to several hundred others, so three or four levels are enough for most databases.', fr: 'Chaque page pointe en général vers plusieurs centaines d’autres : trois ou quatre niveaux suffisent à la plupart des bases.' } },
        { id: 'split', q: { en: 'What happens when a new key does not fit on its B-tree page?', fr: 'Que se passe-t-il quand une nouvelle clé ne tient pas dans sa page ?' }, a: { en: 'The page splits into two half-full pages and the parent is updated.', fr: 'La page se divise en deux pages à moitié pleines, et le parent est mis à jour.' } },
        { id: 'inplace-append', q: { en: 'What is the basic difference between how B-trees and LSM-trees write?', fr: 'Quelle est la différence de base entre l’écriture d’un B-tree et d’un LSM-tree ?' }, a: { en: 'B-trees overwrite pages in place. LSM-trees only add files and later delete old ones.', fr: 'Les B-trees écrasent des pages sur place. Les LSM-trees ne font qu’ajouter des fichiers, puis supprimer les anciens.' } },
      ],
    },
    {
      id: 'lsm-or-b-tree', p: [83, 85],
      parent: 'b-tree-pages', link: { en: 'but its rival writes faster', fr: 'mais son rival écrit plus vite' },
      title: { en: 'LSM-tree or B-tree? Test with your own load', fr: 'LSM-tree ou B-tree ? Testez avec votre charge' },
      line: {
        en: 'As a rule of thumb, LSM-trees write faster and B-trees read faster. Then your real workload decides.',
        fr: 'En règle générale, les LSM-trees écrivent plus vite et les B-trees lisent plus vite. Ensuite, votre charge réelle tranche.',
      },
      story: {
        en: ['Two ways to keep a kitchen. The first cook washes and puts away each plate **at once**: every plate has one place, and you always find it quickly. But each plate interrupts him.',
          'The second stacks plates by the sink and washes them **in batches**. She serves much faster.',
          'But on a very busy night, if the stack grows faster than she can wash, it climbs and climbs, until there is no room left. Somebody has to **keep an eye on the stack**.'],
        fr: ['Deux façons de tenir une cuisine. Le premier cuisinier lave et range chaque assiette **aussitôt** : chaque assiette a une seule place, on la retrouve vite. Mais chaque assiette l’interrompt.',
          'La seconde empile près de l’évier et lave **par lots**. Elle sert bien plus vite.',
          'Mais un soir de grande affluence, si la pile grandit plus vite qu’elle ne lave, elle monte, monte, jusqu’à ce qu’il n’y ait plus de place. Quelqu’un doit **surveiller la pile**.'],
      },
      terms: ['write-amplification', 'lsm-tree', 'b-tree', 'percentile'],
      ideas: [
        { group: { en: 'What LSM-trees gain', fr: 'Ce que gagnent les LSM-trees' }, p: 83,
          label: { en: 'Writes: LSM. Reads: B-tree', fr: 'Écritures : LSM. Lectures : B-tree' },
          text: { en: 'An LSM-tree may have to check several structures and files to answer a read. But benchmarks are often inconclusive.', fr: 'Un LSM-tree peut devoir vérifier plusieurs structures et fichiers pour répondre à une lecture. Mais les benchmarks sont souvent peu concluants.' },
          quote: { en: 'LSM-trees are typically faster for writes, whereas B-trees are thought to be faster for reads', fr: 'les LSM-trees sont en général plus rapides en écriture, tandis que les B-trees passent pour plus rapides en lecture' } },
        { group: { en: 'What LSM-trees gain', fr: 'Ce que gagnent les LSM-trees' }, p: 84,
          label: { en: 'Both write your data several times', fr: 'Les deux écrivent vos données plusieurs fois' },
          text: { en: 'A B-tree writes to the log, then to the page. An LSM-tree rewrites while merging. The one that amplifies less leaves more of the disk for you, and spares SSDs, which wear out.', fr: 'Un B-tree écrit dans le journal, puis dans la page. Un LSM-tree réécrit en fusionnant. Celui qui amplifie le moins vous laisse plus de disque, et ménage les SSD, qui s’usent.' },
          quote: { en: 'one write to the database resulting in multiple writes to the disk over the course of the database’s lifetime', fr: 'une écriture dans la base qui entraîne plusieurs écritures sur le disque au cours de la vie de la base' } },
        { group: { en: 'What LSM-trees gain', fr: 'Ce que gagnent les LSM-trees' }, p: 84,
          label: { en: 'Written in sequence, better packed', fr: 'Écrits à la suite, mieux tassés' },
          text: { en: 'They write compact files in one go, which matters most on magnetic disks. B-tree pages keep some empty space after splits.', fr: 'Ils écrivent des fichiers compacts d’un seul trait, ce qui compte surtout sur les disques magnétiques. Les pages de B-tree gardent des vides après les divisions.' },
          quote: { en: 'LSM-trees can be compressed better, and thus often produce smaller files on disk than B-trees.', fr: 'Les LSM-trees se compressent mieux et produisent donc souvent des fichiers plus petits que les B-trees.' } },
        { group: { en: 'What it costs them', fr: 'Ce que cela leur coûte' }, p: [84, 85],
          label: { en: 'Compaction can get in the way', fr: 'La compaction peut gêner' },
          text: { en: 'A request may have to wait while the disk finishes a big merge. The average barely moves, but at high percentiles it can hurt. B-trees can be more predictable.', fr: 'Une requête peut devoir attendre que le disque finisse une grosse fusion. La moyenne bouge peu, mais aux percentiles élevés cela peut se sentir. Les B-trees peuvent être plus prévisibles.' },
          quote: { en: 'it can easily happen that a request needs to wait while the disk finishes an expensive compaction operation', fr: 'il arrive facilement qu’une requête doive attendre que le disque termine une compaction coûteuse' } },
        { group: { en: 'What it costs them', fr: 'Ce que cela leur coûte' }, p: 85,
          label: { en: 'Compaction can fall behind', fr: 'La compaction peut prendre du retard' },
          text: { en: 'New writes and merging share one disk. If merging loses, files pile up, reads slow down, and the disk can fill. The engine typically does not slow the writes itself, so monitor it.', fr: 'Nouvelles écritures et fusion se partagent un disque. Si la fusion perd, les fichiers s’empilent, les lectures ralentissent et le disque peut se remplir. En général, le moteur ne freine pas les écritures : surveillez-le.' },
          quote: { en: 'the number of unmerged segments on disk keeps growing until you run out of disk space', fr: 'le nombre de segments non fusionnés ne cesse de grandir jusqu’à épuiser l’espace disque' } },
        { group: { en: 'How to decide', fr: 'Comment décider' }, p: 85,
          label: { en: 'B-trees have one copy of each key', fr: 'Les B-trees ont une seule copie de chaque clé' },
          text: { en: 'That makes it easy to attach locks to key ranges, handy for strong transactions. LSM engines are gaining ground in new datastores. The advice for both: measure.', fr: 'Il est donc facile d’attacher des verrous à des plages de clés, utile pour des transactions solides. Les moteurs LSM gagnent du terrain dans les nouvelles bases. Le conseil dans tous les cas : mesurer.' },
          quote: { en: 'There is no quick and easy rule for determining which type of storage engine is better for your use case', fr: 'Il n’y a pas de règle simple et rapide pour savoir quel type de moteur convient le mieux à votre cas' } },
      ],
      scene: {
        title: { en: 'When writes arrive faster than merging can follow', fr: 'Quand les écritures arrivent plus vite que la fusion ne peut suivre' },
        setup(s) {
          s.text(92, 14, { en: 'Disk bandwidth', fr: 'Débit du disque' }); s.text(270, 14, { en: 'Unmerged files', fr: 'Fichiers en attente' });
          const cap = s.box(22, 28, 140, 172, '', 'off');
          const wr = s.bar(34, 198, 52, 0, { en: 'New writes', fr: 'Écritures' }), co = s.bar(98, 198, 52, 0, 'Fusion');
          co.say({ en: 'Merging', fr: 'Fusion' });
          s.text(92, 228, { en: '(sample values)', fr: '(valeurs d’exemple)' });
          const files = Array.from({ length: 10 }, (_, i) => s.box(212 + (i % 2) * 60, 180 - Math.floor(i / 2) * 34, 52, 26, `f${i + 1}`));
          s.range({ en: 'Incoming writes', fr: 'Écritures entrantes' }, 1, 9, 2, v => {
            const left = 10 - v, late = Math.max(0, v - left), n = Math.min(10, 2 + late);
            wr.set(v * 16); co.set(Math.min(left, v) * 16).cls('bad', late > 0);
            files.forEach((f, i) => { f.el.style.opacity = i < n ? 1 : 0; f.cls('bad', late > 0 && i >= 2); });
            s.say(!late ? { en: 'Merging keeps up. Few files, so reads stay quick.', fr: 'La fusion suit. Peu de fichiers, donc des lectures rapides.' }
              : v < 9 ? { en: 'The disk is shared. More writes leave **less** room for merging, just when there is more to merge. Files pile up and reads must check them all.', fr: 'Le disque est partagé. Plus d’écritures laissent **moins** de place à la fusion, au moment où il y a plus à fusionner. Les fichiers s’empilent, et les lectures doivent les vérifier.' }
                : { en: 'Merging is swamped. Left alone, the disk fills up. The engine typically will not slow you down: **your monitoring** must notice.', fr: 'La fusion est débordée. Sans intervention, le disque se remplit. En général, le moteur ne vous freinera pas : c’est à **votre surveillance** de le voir.' });
          });
        },
      },
      quiz: {
        q: { en: 'Reads on your LSM database slow down week after week, under heavy writes. What should you check first?', fr: 'Les lectures de votre base LSM ralentissent de semaine en semaine, sous de fortes écritures. Que vérifier d’abord ?' },
        options: [{ en: 'Whether pages are splitting too often', fr: 'Si les pages se divisent trop souvent' }, { en: 'Whether compaction is keeping up', fr: 'Si la compaction suit le rythme' }, { en: 'Whether the tree is balanced', fr: 'Si l’arbre est équilibré' }],
        answer: 1,
        why: { en: 'If it falls behind, unmerged segments pile up and each read checks more files. The other two are B-tree matters.', fr: 'Si elle prend du retard, les segments s’accumulent et chaque lecture vérifie plus de fichiers. Les deux autres concernent les B-trees.' },
      },
      cards: [
        { id: 'thumb', q: { en: 'LSM-tree or B-tree: what is the rule of thumb?', fr: 'LSM-tree ou B-tree : quelle est la règle générale ?' }, a: { en: 'LSM-trees are typically faster for writes, B-trees are thought to be faster for reads. Test with your workload.', fr: 'Les LSM-trees sont en général plus rapides en écriture, les B-trees passent pour plus rapides en lecture. Testez avec votre charge.' } },
        { id: 'amplify', q: { en: 'Why does write amplification matter?', fr: 'Pourquoi l’amplification d’écriture compte-t-elle ?' }, a: { en: 'It uses up disk bandwidth, so fewer writes per second fit. It also wears out SSDs.', fr: 'Elle consomme le débit du disque, donc moins d’écritures par seconde. Elle use aussi les SSD.' } },
        { id: 'btree-tx', q: { en: 'Why do B-trees suit databases with strong transactions?', fr: 'Pourquoi les B-trees conviennent-ils aux bases à transactions solides ?' }, a: { en: 'Each key exists in exactly one place, so locks on key ranges can be attached directly to the tree.', fr: 'Chaque clé existe à un seul endroit : les verrous sur des plages de clés peuvent s’attacher directement à l’arbre.' } },
      ],
    },
    {
      id: 'more-than-one-key', p: [85, 88],
      parent: 'log-and-index', link: { en: 'other questions, other indexes', fr: 'autres questions, autres index' },
      title: { en: 'Different questions need different indexes', fr: 'À chaque question son index' },
      line: {
        en: 'By another field, by several fields, by area on a map, by a word with a typo: each has its own kind of index.',
        fr: 'Par un autre champ, par plusieurs champs, par zone sur une carte, par un mot mal tapé : chacun a son type d’index.',
      },
      story: {
        en: ['A paper phone book is sorted by last name, then first name. All the Smiths? One page. “John Smith”? Easy. Everybody called John? You must read the **whole book**.',
          'The order you sort in decides what you can find quickly.',
          'Now try “all the restaurants in this square of the map”. Sorted from north to south, you find a whole **band** around the Earth. You need an index that thinks in two directions at once.'],
        fr: ['Un annuaire papier est trié par nom, puis par prénom. Tous les Martin ? Une page. « Jean Martin » ? Facile. Tous ceux qui s’appellent Jean ? Il faut lire **tout l’annuaire**.',
          'L’ordre de tri décide de ce que l’on trouve vite.',
          'Essayez maintenant « tous les restaurants de ce carré de la carte ». Triés du nord au sud, vous trouvez toute une **bande** autour de la Terre. Il faut un index qui pense dans deux directions à la fois.'],
      },
      terms: ['secondary-index', 'clustered-index', 'db-index'],
      ideas: [
        { group: { en: 'Where the row lives', fr: 'Où vit la ligne' }, p: [85, 86],
          label: { en: 'Secondary indexes: keys may repeat', fr: 'Index secondaires : les clés se répètent' },
          text: { en: 'Many rows can share a value. So the index keeps a list of matching rows, or adds the row’s ID to the key. They are often crucial for joins.', fr: 'Plusieurs lignes peuvent partager une valeur. L’index garde donc une liste de lignes, ou ajoute l’identifiant de la ligne à la clé. Ils sont souvent essentiels aux jointures.' },
          quote: { en: 'both B-trees and log-structured indexes can be used as secondary indexes', fr: 'les B-trees comme les index à structure de journal peuvent servir d’index secondaires' } },
        { group: { en: 'Where the row lives', fr: 'Où vit la ligne' }, p: 86,
          label: { en: 'Heap file: rows apart, no copies', fr: 'Fichier heap : lignes à part, sans copie' },
          text: { en: 'Each index only stores where the row is. With several indexes, the data itself still exists once.', fr: 'Chaque index retient seulement où est la ligne. Avec plusieurs index, les données n’existent quand même qu’une fois.' },
          quote: { en: 'each index just references a location in the heap file, and the actual data is kept in one place', fr: 'chaque index ne fait que désigner un endroit du fichier heap, et les données restent à un seul endroit' } },
        { group: { en: 'Where the row lives', fr: 'Où vit la ligne' }, p: [86, 87],
          label: { en: 'Or put the row in the index', fr: 'Ou mettre la ligne dans l’index' },
          text: { en: 'A clustered index holds the whole row, a covering index a few columns. This saves a hop on reads, but takes more storage and can slow writes. In MySQL’s InnoDB, the primary key is always clustered.', fr: 'Un index clustered contient toute la ligne, un index couvrant quelques colonnes. Cela évite un saut en lecture, mais prend plus de place et peut ralentir les écritures. Dans InnoDB de MySQL, la clé primaire est toujours clustered.' },
          quote: { en: 'the extra hop from the index to the heap file is too much of a performance penalty for reads', fr: 'le saut supplémentaire de l’index au fichier heap pénalise trop les lectures' } },
        { group: { en: 'Several columns', fr: 'Plusieurs colonnes' }, p: 87,
          label: { en: 'Order matters in a joined key', fr: 'L’ordre compte dans une clé combinée' },
          text: { en: 'An index on (lastname, firstname) finds a last name, or both. It does nothing for a first name alone.', fr: 'Un index sur (nom, prénom) trouve un nom, ou les deux. Il ne sert à rien pour un prénom seul.' },
          quote: { en: 'the index is useless if you want to find all the people with a particular first name', fr: 'l’index est inutile si vous cherchez toutes les personnes qui ont un certain prénom' } },
        { group: { en: 'Several columns', fr: 'Plusieurs colonnes' }, p: [87, 88],
          label: { en: 'Maps need two dimensions', fr: 'Les cartes veulent deux dimensions' },
          text: { en: 'Spatial indexes such as R-trees, used by PostGIS, narrow both at once. The idea also works for colours, or for date and temperature.', fr: 'Des index spatiaux comme les R-trees, utilisés par PostGIS, réduisent les deux à la fois. L’idée marche aussi pour des couleurs, ou pour date et température.' },
          quote: { en: 'A standard B-tree or LSM-tree index is not able to answer that kind of query efficiently', fr: 'Un index B-tree ou LSM-tree standard ne peut pas répondre efficacement à ce genre de requête' } },
        { group: { en: 'Almost the right word', fr: 'Presque le bon mot' }, p: 88,
          label: { en: 'Fuzzy search tolerates typos', fr: 'La recherche floue tolère les fautes' },
          text: { en: 'Ordinary indexes want exact values or ranges. Lucene can find words within one or more letter changes of yours. Text search engines commonly handle synonyms too.', fr: 'Les index ordinaires veulent des valeurs exactes ou des plages. Lucene peut trouver des mots à une ou plusieurs lettres du vôtre. Les moteurs de recherche gèrent couramment aussi les synonymes.' },
          quote: { en: 'an edit distance of 1 means that one letter has been added, removed, or replaced', fr: 'une distance d’édition de 1 veut dire qu’une lettre a été ajoutée, retirée ou remplacée' } },
      ],
      scene: {
        title: { en: 'Finding the restaurants inside a map square', fr: 'Trouver les restaurants dans un carré de la carte' },
        setup(s) {
          const R = [130, 80, 110, 76];
          const bandH = s.box(4, R[1], 352, R[3], '', 'on'), bandV = s.box(R[0], 4, R[2], 232, '', 'on');
          const area = s.box(...R, '', 'good');
          const dots = [[20, 20], [70, 96], [36, 140], [90, 190], [150, 24], [205, 50], [148, 96], [206, 128], [178, 104], [160, 190], [214, 210], [262, 100], [310, 132], [338, 90], [280, 30], [326, 200], [52, 60], [270, 178]]
            .map(([x, y]) => ({ x, y, b: s.box(x - 7, y - 7, 14, 14) }));
          const inH = d => d.y > R[1] && d.y < R[1] + R[3], inV = d => d.x > R[0] && d.x < R[0] + R[2];
          const show = (h, v, f) => { bandH.el.style.opacity = h ? 0.35 : 0; bandV.el.style.opacity = v ? 0.35 : 0; dots.forEach(d => { d.b.cls('off', !f(d)); d.b.cls('good', f(d) && inH(d) && inV(d)); d.b.cls('bad', f(d) && !(inH(d) && inV(d))); }); return dots.filter(f).length; };
          show(false, false, () => true); dots.forEach(d => d.b.cls('bad', false).cls('good', false));
          const want = dots.filter(d => inH(d) && inV(d)).length;
          s.say({ en: `Each dot is a restaurant (sample map). The user looks at the framed area, which holds ${want}. Choose an index.`, fr: `Chaque point est un restaurant (carte d’exemple). L’utilisateur regarde la zone encadrée, qui en contient ${want}. Choisissez un index.` });
          s.button({ en: 'Latitude index', fr: 'Index latitude' }, async () => { const n = show(true, false, inH); s.say({ en: `Right height, any longitude: ${n} to check, only ${want} useful. In real life the band goes round the whole Earth.`, fr: `Bonne hauteur, n’importe quelle longitude : ${n} à vérifier, ${want} utiles. En vrai, la bande fait le tour de la Terre.` }); });
          s.button({ en: 'Longitude index', fr: 'Index longitude' }, async () => { const n = show(false, true, inV); s.say({ en: `Right column, from the North Pole to the South: ${n} to check, only ${want} useful.`, fr: `Bonne colonne, du pôle Nord au pôle Sud : ${n} à vérifier, ${want} utiles.` }); });
          s.button({ en: '2D index', fr: 'Index 2D' }, async () => { show(false, false, d => inH(d) && inV(d)); s.say({ en: `Both directions at once: straight to the ${want} right ones. This is what spatial indexes such as **R-trees** are for.`, fr: `Les deux directions à la fois : droit aux ${want} bons. C’est à cela que servent les index spatiaux comme les **R-trees**.` }); });
        },
      },
      quiz: {
        q: { en: 'You have an index on (lastname, firstname). Which search does it not help?', fr: 'Vous avez un index sur (nom, prénom). Quelle recherche n’aide-t-il pas ?' },
        options: [{ en: 'Everyone with the first name “Ada”', fr: 'Toutes les personnes prénommées « Ada »' }, { en: 'Everyone with the last name “Lee”', fr: 'Toutes les personnes nommées « Lee »' }, { en: '“Lee, Ada”', fr: '« Lee, Ada »' }],
        answer: 0,
        why: { en: 'It is sorted by last name first, so first names are scattered all over it.', fr: 'Il est trié d’abord par nom : les prénoms y sont éparpillés partout.' },
      },
      cards: [
        { id: 'heap-clustered', q: { en: 'Heap file or clustered index: where is the row stored?', fr: 'Fichier heap ou index clustered : où est la ligne ?' }, a: { en: 'Heap: in a separate file the index points to. Clustered: inside the index itself.', fr: 'Heap : dans un fichier à part vers lequel pointe l’index. Clustered : dans l’index lui-même.' } },
        { id: 'covering', q: { en: 'When does an index “cover” a query?', fr: 'Quand dit-on qu’un index « couvre » une requête ?' }, a: { en: 'When it holds all the columns the query needs, so it can be answered from the index alone.', fr: 'Quand il contient toutes les colonnes nécessaires : la requête trouve sa réponse dans l’index seul.' } },
        { id: 'geo', q: { en: 'Why is an ordinary index poor at “restaurants in this rectangle”?', fr: 'Pourquoi un index ordinaire est-il mauvais pour « les restaurants de ce rectangle » ?' }, a: { en: 'It narrows latitude or longitude, not both at once.', fr: 'Il réduit la latitude ou la longitude, pas les deux en même temps.' } },
      ],
    },
    {
      id: 'databases-in-ram', p: [88, 90],
      link: { en: 'or keep it all in memory', fr: 'ou tout garder en mémoire' },
      title: { en: 'Keeping it all in memory, without losing it', fr: 'Tout garder en mémoire, sans rien perdre' },
      line: {
        en: 'If the data fits in RAM, you can serve every read from there and use the disk only as a safety net.',
        fr: 'Si les données tiennent en RAM, on peut y servir toutes les lectures et ne garder le disque que comme filet de sécurité.',
      },
      story: {
        en: ['Some people know every phone number by heart. Ask, and they answer at once. No drawer, no notebook, no filing.',
          'But if they bump their head and forget, everything is gone. Unless they also scribbled each new number on a pad. They never **read** the pad in normal times. It is only there for the day after the bump.'],
        fr: ['Certaines personnes connaissent tous les numéros par cœur. Demandez, elles répondent aussitôt. Pas de tiroir, pas de carnet, pas de classement.',
          'Mais si elles se cognent la tête et oublient, tout est perdu. Sauf si elles ont aussi griffonné chaque nouveau numéro sur un bloc. En temps normal, elles ne **lisent** jamais ce bloc. Il n’est là que pour le lendemain du choc.'],
      },
      terms: ['in-memory-db', 'append-only-file'],
      ideas: [
        { group: { en: 'Why now', fr: 'Pourquoi maintenant' }, p: 88,
          label: { en: 'RAM got cheaper, data is often small', fr: 'La RAM a baissé, les données sont souvent petites' },
          text: { en: 'We put up with disks because they survive a power cut and cost less per gigabyte. The second reason is weakening.', fr: 'On supporte les disques parce qu’ils survivent à une coupure et coûtent moins cher au gigaoctet. La seconde raison s’affaiblit.' },
          quote: { en: 'Many datasets are simply not that big, so it’s quite feasible to keep them entirely in memory', fr: 'Beaucoup de jeux de données ne sont pas si gros : il est tout à fait possible de les garder entièrement en mémoire' } },
        { group: { en: 'Surviving a restart', fr: 'Survivre à un redémarrage' }, p: 89,
          label: { en: 'Memcached: losing data is fine', fr: 'Memcached : perdre les données est permis' },
          text: { en: 'It is meant only as a cache. Its contents are allowed to vanish when the machine restarts.', fr: 'Il sert uniquement de cache : on accepte que son contenu disparaisse si la machine redémarre.' },
          quote: { en: 'intended for caching use only, where it’s acceptable for data to be lost if a machine is restarted', fr: 'destinés uniquement au cache, où il est acceptable de perdre des données si une machine redémarre' } },
        { group: { en: 'Surviving a restart', fr: 'Survivre à un redémarrage' }, p: 89,
          label: { en: 'Four ways to be durable', fr: 'Quatre façons d’être durable' },
          text: { en: 'Battery-powered RAM, a log of changes on disk, regular snapshots, or copies on other machines. Redis and Couchbase write to disk a little later, so their durability is weak.', fr: 'De la RAM sur batterie, un journal des changements sur disque, des instantanés réguliers, ou des copies sur d’autres machines. Redis et Couchbase écrivent sur disque un peu plus tard : leur durabilité est faible.' },
          quote: { en: 'the disk is merely used as an append-only log for durability, and reads are served entirely from memory', fr: 'le disque ne sert que de journal en ajout seul pour la durabilité, et les lectures sont entièrement servies depuis la mémoire' } },
        { group: { en: 'The real advantage', fr: 'Le vrai avantage' }, p: 89,
          label: { en: 'Not what you think', fr: 'Pas celui que l’on croit' },
          text: { en: 'With enough memory, a disk-based engine may never read the disk either, because the operating system caches it. The gain is in not having to convert data into a disk-friendly form.', fr: 'Avec assez de mémoire, un moteur sur disque peut ne jamais lire le disque non plus, car le système d’exploitation le met en cache. Le gain, c’est de ne pas convertir les données en un format adapté au disque.' },
          quote: { en: 'they can avoid the overheads of encoding in-memory data structures in a form that can be written to disk', fr: 'elles évitent le coût d’encoder les structures en mémoire dans une forme que l’on peut écrire sur disque' } },
        { group: { en: 'The real advantage', fr: 'Le vrai avantage' }, p: 89,
          label: { en: 'Richer structures', fr: 'Des structures plus riches' },
          text: { en: 'Redis offers priority queues and sets, which are hard to build on disk. VoltDB, MemSQL and Oracle TimesTen offer the relational model in memory.', fr: 'Redis propose des files de priorité et des ensembles, difficiles à bâtir sur disque. VoltDB, MemSQL et Oracle TimesTen proposent le modèle relationnel en mémoire.' },
          quote: { en: 'providing data models that are difficult to implement with disk-based indexes', fr: 'offrir des modèles de données difficiles à réaliser avec des index sur disque' } },
      ],
      scene: {
        title: { en: 'Two in-memory databases and one power cut', fr: 'Deux bases en mémoire et une coupure de courant' },
        setup(s) {
          const you = s.user(8, 92, { en: 'You', fr: 'Vous' });
          const c = s.box(96, 22, 116, 66, '', ''), d = s.box(96, 150, 116, 66, '');
          const log = s.db(262, 146, 88, 74, '');
          s.text(154, 12, { en: 'Cache only (RAM)', fr: 'Cache seul (RAM)' }); s.text(154, 140, { en: 'Durable (RAM)', fr: 'Durable (RAM)' });
          s.line(you, c); s.line(you, d); s.line(d, log);
          let n = 2, a = 2;
          const say = k => ({ en: k ? `${k} value${k > 1 ? 's' : ''}` : 'empty', fr: k ? `${k} valeur${k > 1 ? 's' : ''}` : 'vide' });
          const paint = () => { c.say(say(a)).cls('bad', !a); d.say(say(n)); log.say({ en: `Disk log\n${n} lines`, fr: `Journal\n${n} lignes` }); };
          paint(); s.say({ en: 'Both answer from memory. One also notes each change on disk. Write, read, then cut the power.', fr: 'Les deux répondent depuis la mémoire. L’une note aussi chaque changement sur disque. Écrivez, lisez, puis coupez le courant.' });
          s.button({ en: 'Write', fr: 'Écrire' }, async () => { await Promise.all([s.fly(you, c, '+1', 600), s.fly(you, d, '+1', 600)]); await s.fly(d, log, '+1', 700); n++; a++; paint(); s.say({ en: 'The durable one also adds a line to its log.', fr: 'La base durable ajoute aussi une ligne à son journal.' }); });
          s.button({ en: 'Read', fr: 'Lire' }, async () => { await Promise.all([s.fly(c, you, a ? 'ok' : '?', 700), s.fly(d, you, 'ok', 700)]); s.say(a ? { en: 'Both answer from RAM. The disk was not touched.', fr: 'Les deux répondent depuis la RAM. Le disque n’a pas été touché.' } : { en: 'The cache has nothing to give. The durable one still answers, from RAM.', fr: 'Le cache n’a rien à donner. La base durable répond encore, depuis la RAM.' }); });
          s.button({ en: 'Cut the power', fr: 'Couper le courant' }, async () => { a = 0; [c, d].forEach(x => x.say(say(0)).cls('bad')); s.say({ en: 'RAM forgets everything. Restarting…', fr: 'La RAM oublie tout. Redémarrage…' }); await s.wait(1100); await s.fly(log, d, { en: 'reload', fr: 'recharge' }, 1000); d.cls('bad', false); paint(); s.say({ en: 'The durable one rebuilt itself from the log. The cache starts empty, and for a cache that is acceptable.', fr: 'La base durable s’est reconstruite depuis le journal. Le cache repart vide, et pour un cache c’est acceptable.' }); });
        },
      },
      quiz: {
        q: { en: 'According to the book, why can an in-memory database be faster than a disk-based one with plenty of memory?', fr: 'Selon le livre, pourquoi une base en mémoire peut-elle battre une base sur disque qui a beaucoup de mémoire ?' },
        options: [{ en: 'The disk-based one still reads the disk each time', fr: 'Celle sur disque lit encore le disque à chaque fois' }, { en: 'It avoids encoding data into a form for disk', fr: 'Elle évite d’encoder les données dans une forme pour le disque' }, { en: 'It never writes to disk', fr: 'Elle n’écrit jamais sur disque' }],
        answer: 1,
        why: { en: 'With enough memory, the operating system’s cache already saves the disk reads. And many in-memory databases do write to disk, for durability.', fr: 'Avec assez de mémoire, le cache du système évite déjà les lectures disque. Et plusieurs bases en mémoire écrivent bien sur disque, pour la durabilité.' },
      },
      cards: [
        { id: 'still-in-memory', q: { en: 'A database writes a log to disk. Can it still be called in-memory?', fr: 'Une base écrit un journal sur disque. Peut-on encore la dire « en mémoire » ?' }, a: { en: 'Yes, if all reads come from memory and the disk serves only for durability.', fr: 'Oui, si toutes les lectures viennent de la mémoire et que le disque ne sert qu’à la durabilité.' } },
        { id: 'anti-caching', q: { en: 'What is anti-caching?', fr: 'Qu’est-ce que l’anti-caching ?' }, a: { en: 'When memory runs short, moving the least recently used records to disk, and loading them back when they are needed again.', fr: 'Quand la mémoire manque, envoyer sur disque les enregistrements les moins récemment utilisés, et les recharger quand on en a de nouveau besoin.' } },
      ],
    },
    {
      id: 'transactions-or-analytics', p: [90, 93],
      link: { en: 'then questions become huge', fr: 'puis les questions deviennent énormes' },
      title: { en: 'Shoppers and analysts need separate databases', fr: 'Acheteurs et analystes ont besoin de bases séparées' },
      line: {
        en: 'One wants a few rows at once, the other a sum over millions. Mixed together, the second can hurt the first.',
        fr: 'L’un veut quelques lignes tout de suite, l’autre une somme sur des millions. Ensemble, le second peut gêner le premier.',
      },
      story: {
        en: ['A busy bakery. Customers buy one loaf and leave: quick, quick, quick.',
          'Then someone walks in and says: “Please count every loaf you have sold since you opened.” The baker starts counting, and the queue goes out of the door.',
          'The solution: each evening, copy the sales book and give it to the counting person **in another room**. They can count all day. The queue never notices.'],
        fr: ['Une boulangerie très fréquentée. Les clients achètent un pain et repartent : vite, vite, vite.',
          'Puis quelqu’un entre : « Comptez, s’il vous plaît, tous les pains vendus depuis l’ouverture. » Le boulanger se met à compter, et la file sort dans la rue.',
          'La solution : chaque soir, recopier le livre des ventes et le donner à celui qui compte, **dans une autre pièce**. Il peut compter toute la journée. La file ne s’en aperçoit pas.'],
      },
      terms: ['oltp', 'olap', 'data-warehouse', 'etl'],
      ideas: [
        { group: { en: 'Two ways to use data', fr: 'Deux usages des données' }, p: 90,
          label: { en: 'OLTP: a few rows, by key', fr: 'OLTP : quelques lignes, par clé' },
          text: { en: 'A user waits on a page. The application finds a small number of records with an index, and writes what the user typed.', fr: 'Un utilisateur attend sa page. L’application trouve quelques enregistrements grâce à un index, et écrit ce qu’il a saisi.' },
          quote: { en: 'An application typically looks up a small number of records by some key, using an index.', fr: 'Une application cherche en général un petit nombre d’enregistrements par une clé, avec un index.' } },
        { group: { en: 'Two ways to use data', fr: 'Deux usages des données' }, p: [90, 91],
          label: { en: 'OLAP: huge scans, few columns', fr: 'OLAP : d’immenses parcours, peu de colonnes' },
          text: { en: '“What was each store’s revenue in January?” Analysts ask, to help managers decide. The data is a history of events, not just the latest state.', fr: '« Quel a été le chiffre de chaque magasin en janvier ? » Des analystes posent la question, pour aider à décider. Les données sont un historique d’événements, pas seulement le dernier état.' },
          quote: { en: 'an analytic query needs to scan over a huge number of records, only reading a few columns per record', fr: 'une requête analytique doit parcourir un très grand nombre d’enregistrements, en ne lisant que quelques colonnes de chacun' } },
        { group: { en: 'The warehouse', fr: 'L’entrepôt' }, p: 91,
          label: { en: 'Big scans disturb the live system', fr: 'Les grands parcours gênent le système en service' },
          text: { en: 'The live databases must be quick and always available, so their guardians are usually reluctant to let analysts in.', fr: 'Les bases en service doivent être rapides et toujours disponibles : leurs gardiens hésitent en général à y laisser entrer les analystes.' },
          quote: { en: 'those queries are often expensive, scanning large parts of the dataset, which can harm the performance of concurrently executing transactions', fr: 'ces requêtes sont souvent coûteuses et parcourent une grande partie des données, ce qui peut nuire aux transactions en cours' } },
        { group: { en: 'The warehouse', fr: 'L’entrepôt' }, p: 92,
          label: { en: 'ETL: extract, transform, load', fr: 'ETL : extraire, transformer, charger' },
          text: { en: 'Data from all the live systems is copied, by regular dumps or a constant stream, cleaned up, and stored in a shape made for analysis.', fr: 'Les données de tous les systèmes en service sont copiées, par extraction régulière ou en flux continu, nettoyées, puis rangées dans une forme faite pour l’analyse.' },
          quote: { en: 'a separate database that analysts can query to their hearts’ content, without affecting OLTP operations', fr: 'une base séparée que les analystes peuvent interroger à volonté, sans gêner les opérations OLTP' } },
        { group: { en: 'Do you need one?', fr: 'En avez-vous besoin ?' }, p: 92,
          label: { en: 'Big companies yes, small ones rarely', fr: 'Grandes entreprises oui, petites rarement' },
          text: { en: 'With little data and few systems, an ordinary SQL database, or even a spreadsheet, will do.', fr: 'Avec peu de données et peu de systèmes, une base SQL classique, ou même un tableur, suffit.' },
          quote: { en: 'Data warehouses now exist in almost all large enterprises, but in small companies they are almost unheard of.', fr: 'Presque toutes les grandes entreprises ont un entrepôt de données, mais dans les petites, c’est presque inconnu.' } },
        { group: { en: 'Do you need one?', fr: 'En avez-vous besoin ?' }, p: 93,
          label: { en: 'Same SQL, different insides', fr: 'Même SQL, intérieur différent' },
          text: { en: 'Both speak SQL, but each is tuned for its own kind of query. Many vendors now focus on just one. Teradata, Vertica and Amazon RedShift are warehouse examples; Apache Hive and Spark SQL are open source.', fr: 'Les deux parlent SQL, mais chacun est réglé pour ses requêtes. Beaucoup d’éditeurs n’en visent plus qu’un. Teradata, Vertica et Amazon RedShift sont des exemples d’entrepôts ; Apache Hive et Spark SQL sont open source.' },
          quote: { en: 'the internals of the systems can look quite different, because they are optimized for very different query patterns', fr: 'l’intérieur des systèmes peut être très différent, car ils sont optimisés pour des requêtes très différentes' } },
      ],
      scene: {
        title: { en: 'A shopper and an analyst share one database, then two', fr: 'Une cliente et un analyste partagent une base, puis deux' },
        setup(s) {
          const shop = s.user(12, 40, { en: 'Shopper', fr: 'Cliente' }), ana = s.user(12, 160, { en: 'Analyst', fr: 'Analyste' });
          const db = s.db(136, 20, 110, 90, { en: 'Live\ndatabase', fr: 'Base en\nservice' });
          let wh, w2 = s.line(ana, db); s.line(shop, db);
          const rows = n => s.text(306, 64, n);
          const note = rows(''); let k = false;
          s.say({ en: 'One database for everybody. Send an order, then an analysis.', fr: 'Une seule base pour tout le monde. Envoyez une commande, puis une analyse.' });
          s.button({ en: 'One order', fr: 'Une commande' }, async () => {
            note.say({ en: 'reads a\nfew rows', fr: 'lit quelques\nlignes' }); await s.fly(shop, db, { en: 'order', fr: 'achat' }, 450); await s.fly(db, shop, 'ok', 450); note.say('');
            s.say({ en: 'A few rows, found by key. Done in a blink. This is **OLTP**.', fr: 'Quelques lignes, trouvées par clé. C’est fait en un clin d’œil. C’est l’**OLTP**.' });
          });
          s.button({ en: 'One analysis', fr: 'Une analyse' }, async () => {
            if (!k) {
              await s.fly(ana, db, { en: 'sum ?', fr: 'somme ?' }, 600); db.cls('bad'); note.say({ en: 'scans\nmillions', fr: 'parcourt\ndes millions' });
              s.say({ en: 'The analysis scans a large part of the data. Meanwhile an order comes in…', fr: 'L’analyse parcourt une grande partie des données. Pendant ce temps, une commande arrive…' });
              const wait = s.fly(shop, db, '…', 2300); await wait; await s.fly(db, ana, '42 M', 500); await s.fly(db, shop, 'ok', 500); db.cls('bad', false); note.say('');
              return s.say({ en: 'The shopper had to wait for the analyst. That is why **OLAP** gets its own database.', fr: 'La cliente a dû attendre l’analyste. C’est pourquoi l’**OLAP** a sa propre base.' });
            }
            const big = (async () => { await s.fly(ana, wh, { en: 'sum ?', fr: 'somme ?' }, 700); wh.cls('on'); await s.wait(1500); wh.cls('on', false); await s.fly(wh, ana, '42 M', 600); })();
            await s.fly(shop, db, { en: 'order', fr: 'achat' }, 450); await s.fly(db, shop, 'ok', 450); await big;
            s.say({ en: 'The long scan runs in the warehouse. The shopper was served at once.', fr: 'Le long parcours se fait dans l’entrepôt. La cliente a été servie tout de suite.' });
          });
          s.button({ en: 'Build a warehouse', fr: 'Créer un entrepôt' }, async () => {
            if (k) return s.say({ en: 'The warehouse is already there. Try the analysis again.', fr: 'L’entrepôt est déjà là. Relancez l’analyse.' });
            k = true; w2.remove(); wh = s.db(136, 142, 110, 90, { en: 'Data\nwarehouse', fr: 'Entrepôt de\ndonnées' }); s.line(ana, wh); s.line(db, wh);
            await s.fly(db, wh, 'ETL', 1100); wh.cls('good');
            s.say({ en: '**ETL**: extract the data, transform it, load it. The warehouse holds a read-only copy. Now run the analysis again.', fr: '**ETL** : extraire les données, les transformer, les charger. L’entrepôt contient une copie en lecture seule. Relancez l’analyse.' });
          });
        },
      },
      quiz: {
        q: { en: 'A five-person start-up wants to count last month’s sales. What does the book suggest is usually enough?', fr: 'Une start-up de cinq personnes veut compter ses ventes du mois. Selon le livre, qu’est-ce qui suffit en général ?' },
        options: [{ en: 'A data warehouse with ETL', fr: 'Un entrepôt de données avec ETL' }, { en: 'A column store on many machines', fr: 'Un stockage en colonnes sur plusieurs machines' }, { en: 'Its ordinary SQL database, or a spreadsheet', fr: 'Sa base SQL habituelle, ou un tableur' }],
        answer: 2,
        why: { en: 'Most small companies have little data and few systems, so warehouses are almost unheard of there.', fr: 'La plupart des petites entreprises ont peu de données et peu de systèmes : les entrepôts y sont presque inconnus.' },
      },
      cards: [
        { id: 'oltp-olap-diff', q: { en: 'OLTP and OLAP: how do their reads differ?', fr: 'OLTP et OLAP : en quoi leurs lectures diffèrent-elles ?' }, a: { en: 'OLTP: a few records, by key. OLAP: totals over a large number of records.', fr: 'OLTP : quelques enregistrements, par clé. OLAP : des totaux sur un grand nombre d’enregistrements.' } },
        { id: 'why-warehouse', q: { en: 'Give two reasons for a separate data warehouse.', fr: 'Donnez deux raisons d’avoir un entrepôt de données séparé.' }, a: { en: 'Heavy analyses do not slow the live systems, and its storage can be optimized for analytic queries.', fr: 'Les analyses lourdes ne ralentissent pas les systèmes en service, et son stockage peut être optimisé pour l’analytique.' } },
        { id: 'etl-steps', q: { en: 'What are the three steps of ETL?', fr: 'Quelles sont les trois étapes de l’ETL ?' }, a: { en: 'Extract from the live systems, transform into an analysis-friendly shape, load into the warehouse.', fr: 'Extraire des systèmes en service, transformer dans une forme adaptée à l’analyse, charger dans l’entrepôt.' } },
      ],
    },
    {
      id: 'fruit-or-candy', kind: 'case', p: [93, 97],
      parent: 'transactions-or-analytics', link: { en: 'for example, at a grocery chain', fr: 'par exemple, chez un épicier' },
      title: { en: 'Fruit or candy? A grocery chain asks its data', fr: 'Fruits ou bonbons ? Un épicier interroge ses données' },
      line: {
        en: 'The book’s example: a question that needs 3 columns, asked of a table that has over 100. So store the columns apart.',
        fr: 'L’exemple du livre : une question qui demande 3 colonnes, posée à une table qui en a plus de 100. Rangeons donc les colonnes à part.',
      },
      story: {
        en: ['The book imagines a grocery retailer’s data warehouse. In the middle, a giant table `fact_sales`: one row for each product a customer bought. Around it, smaller tables say what the product is, which store, which day, which promotion, which customer. Drawn out, it looks like a **star**.',
          '**The question.** Depending on the day of the week, do people buy more fresh fruit or more candy? For the whole of 2013.',
          '**The problem.** Fact tables often have over 100 columns. This question needs only three: the date, the product and the quantity. A database that stores rows must still load every matching row, whole.',
          '**The answer.** Store each column in its own file. Read three files, ignore the rest.'],
        fr: ['Le livre imagine l’entrepôt de données d’une enseigne d’alimentation. Au centre, une table géante `fact_sales` : une ligne pour chaque produit acheté par un client. Autour, des tables plus petites disent quel produit, quel magasin, quel jour, quelle promotion, quel client. Dessiné, cela fait une **étoile**.',
          '**La question.** Selon le jour de la semaine, les gens achètent-ils plutôt des fruits frais ou des bonbons ? Sur toute l’année 2013.',
          '**Le problème.** Les tables de faits ont souvent plus de 100 colonnes. Cette question n’en demande que trois : la date, le produit et la quantité. Une base qui range par lignes doit quand même charger chaque ligne concernée, en entier.',
          '**La réponse.** Ranger chaque colonne dans son propre fichier. Lire trois fichiers, ignorer les autres.'],
      },
      terms: ['star-schema', 'fact-dimension', 'column-oriented', 'data-warehouse'],
      ideas: [
        { group: { en: 'The star', fr: 'L’étoile' }, p: [93, 94],
          label: { en: 'Facts: one row per event', fr: 'Les faits : une ligne par événement' },
          text: { en: 'Keeping each event leaves you free to ask anything later. The price is size: Apple, Walmart or eBay may hold tens of petabytes, mostly in fact tables.', fr: 'Garder chaque événement laisse libre de tout demander plus tard. Le prix, c’est la taille : Apple, Walmart ou eBay peuvent avoir des dizaines de pétaoctets, surtout en tables de faits.' },
          quote: { en: 'facts are captured as individual events, because this allows maximum flexibility of analysis later', fr: 'les faits sont enregistrés comme des événements individuels, car cela laisse un maximum de souplesse pour l’analyse' } },
        { group: { en: 'The star', fr: 'L’étoile' }, p: [94, 95],
          label: { en: 'Dimensions: who, what, where, when', fr: 'Les dimensions : qui, quoi, où, quand' },
          text: { en: 'Each fact points to them by foreign key. Even dates get a table, so you can compare holidays with other days.', fr: 'Chaque fait pointe vers elles par clé étrangère. Même les dates ont leur table, pour comparer les jours fériés aux autres.' },
          quote: { en: 'the dimensions represent the who, what, where, when, how, and why of the event', fr: 'les dimensions représentent le qui, quoi, où, quand, comment et pourquoi de l’événement' } },
        { group: { en: 'The star', fr: 'L’étoile' }, p: 95,
          label: { en: 'Snowflake: tidier, less handy', fr: 'Flocon : plus rangé, moins pratique' },
          text: { en: 'Splitting dimensions further, with a brands table for example, avoids repetition. Analysts often prefer the simpler star.', fr: 'Découper encore les dimensions, avec une table des marques par exemple, évite les répétitions. Les analystes préfèrent souvent l’étoile, plus simple.' },
          quote: { en: 'Snowflake schemas are more normalized than star schemas, but star schemas are often preferred', fr: 'Les schémas en flocon sont plus normalisés que les schémas en étoile, mais ceux-ci sont souvent préférés' } },
        { group: { en: 'Read less', fr: 'Lire moins' }, p: 95,
          label: { en: 'Over 100 columns, 4 or 5 used', fr: 'Plus de 100 colonnes, 4 ou 5 utilisées' },
          text: { en: 'With trillions of rows, reading columns nobody asked for is a huge waste.', fr: 'Avec des milliers de milliards de lignes, lire des colonnes que personne n’a demandées est un énorme gaspillage.' },
          quote: { en: 'a typical data warehouse query only accesses 4 or 5 of them at one time', fr: 'une requête typique d’entrepôt n’en consulte que 4 ou 5 à la fois' } },
        { group: { en: 'Read less', fr: 'Lire moins' }, p: 96,
          label: { en: 'Store columns together, not rows', fr: 'Ranger par colonnes, pas par lignes' },
          text: { en: 'With one file per column, a query opens only the files it needs.', fr: 'Avec un fichier par colonne, une requête n’ouvre que les fichiers utiles.' },
          quote: { en: 'don’t store all the values from one row together, but store all the values from each column together instead', fr: 'ne rangez pas ensemble toutes les valeurs d’une ligne, mais toutes les valeurs de chaque colonne' } },
        { group: { en: 'Read less', fr: 'Lire moins' }, p: 97,
          label: { en: 'Same order in every file', fr: 'Le même ordre dans chaque fichier' },
          text: { en: 'To rebuild row 23, take the 23rd value of each file.', fr: 'Pour reconstituer la ligne 23, prenez la 23e valeur de chaque fichier.' },
          quote: { en: 'The column-oriented storage layout relies on each column file containing the rows in the same order.', fr: 'Le stockage en colonnes suppose que chaque fichier de colonne contienne les lignes dans le même ordre.' } },
      ],
      scene: {
        title: { en: 'From the star schema to reading three columns', fr: 'Du schéma en étoile à la lecture de trois colonnes' },
        setup(s) {
          const f = s.box(128, 92, 104, 56, 'fact_sales', 'on');
          const dims = [[14, 14, 'dim_date'], [248, 14, 'dim_product'], [14, 100, 'dim_store'], [248, 100, 'dim_customer'], [128, 190, 'dim_promotion']].map(([x, y, t]) => s.box(x, y, 104, 40, t));
          const w = dims.map(d => s.line(f, d));
          let cells = [], heads = [];
          const names = ['date', 'prod', 'store', 'promo', 'cust', 'qty', 'net', 'disc'], need = [0, 1, 5];
          s.steps([
            { say: { en: 'Each row of `fact_sales` is one purchase. The tables around it explain the row. It looks like a star.', fr: 'Chaque ligne de `fact_sales` est un achat. Les tables autour expliquent la ligne. On dirait une étoile.' } },
            { say: { en: 'The question: fruit or candy, by day of the week? The day comes from `dim_date`, the category from `dim_product`.', fr: 'La question : fruits ou bonbons, selon le jour ? Le jour vient de `dim_date`, la catégorie de `dim_product`.' },
              run: async () => { dims[0].cls('good'); dims[1].cls('good'); [2, 3, 4].forEach(i => dims[i].cls('off')); await Promise.all([s.fly(f, dims[0], { en: 'day ?', fr: 'jour ?' }), s.fly(f, dims[1], { en: 'type ?', fr: 'type ?' })]); } },
            { say: { en: 'Now look inside `fact_sales`. Eight columns here; real fact tables often have over 100. We need three: date, product, quantity.', fr: 'Regardons dans `fact_sales`. Huit colonnes ici ; les vraies tables de faits en ont souvent plus de 100. Il en faut trois : date, produit, quantité.' },
              run: () => { [f, ...dims].forEach(o => o.remove()); w.forEach(l => l.remove()); names.forEach((n, c) => { heads.push(s.text(29 + c * 43, 30, n, need.includes(c) ? '' : 'off')); for (let r = 0; r < 5; r++) (cells[r] ||= [])[c] = s.box(11 + c * 43, 46 + r * 32, 36, 24, need.includes(c) ? '?' : ''); }); } },
            { say: { en: '**Stored by row.** To reach the three values, each matching row is loaded whole. If all five match: 40 cells read.', fr: '**Rangé par lignes.** Pour atteindre les trois valeurs, chaque ligne concernée est chargée en entier. Si les cinq le sont : 40 cases lues.' },
              run: async () => { for (const r of cells) { r.forEach(c => c.cls('bad')); await s.wait(380); } } },
            { say: { en: '**Stored by column.** Three files are opened, five stay closed: 15 cells read.', fr: '**Rangé par colonnes.** On ouvre trois fichiers, cinq restent fermés : 15 cases lues.' },
              run: async () => { cells.flat().forEach(c => c.cls('bad', false)); cells.forEach(r => r.forEach((c, i) => c.cls('off', !need.includes(i)))); for (const c of need) { cells.forEach(r => r[c].cls('good')); await s.wait(500); } } },
            { say: { en: 'Need a whole row back? Take the 3rd value of each file. That works because every file keeps the **same order**.', fr: 'Besoin d’une ligne entière ? Prenez la 3e valeur de chaque fichier. Cela marche parce que tous gardent le **même ordre**.' },
              run: async () => { cells.flat().forEach(c => c.cls('good', false).cls('off')); for (const c of cells[2]) { c.cls('off', false).cls('on'); await s.wait(170); } } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why does a column store answer the fruit-or-candy question with less reading?', fr: 'Pourquoi un stockage en colonnes répond-il à « fruits ou bonbons ? » en lisant moins ?' },
        options: [{ en: 'It opens only the files of the columns it needs', fr: 'Il n’ouvre que les fichiers des colonnes utiles' }, { en: 'It holds fewer rows', fr: 'Il contient moins de lignes' }, { en: 'It already knows the answer', fr: 'Il connaît déjà la réponse' }],
        answer: 0,
        why: { en: 'The rows are all still there. Only 3 columns out of more than 100 are read.', fr: 'Toutes les lignes sont encore là. On lit seulement 3 colonnes sur plus de 100.' },
      },
      cards: [
        { id: 'fact-vs-dim', q: { en: 'In a grocery warehouse, what is a fact and what is a dimension?', fr: 'Dans l’entrepôt d’un épicier, qu’est-ce qu’un fait et qu’est-ce qu’une dimension ?' }, a: { en: 'A fact: one purchase of a product. Dimensions: the product, store, date, customer and promotion it points to.', fr: 'Un fait : l’achat d’un produit. Les dimensions : le produit, le magasin, la date, le client et la promotion vers lesquels il pointe.' } },
        { id: 'star-snow', q: { en: 'Star or snowflake: which do analysts often prefer, and why?', fr: 'Étoile ou flocon : que préfèrent souvent les analystes, et pourquoi ?' }, a: { en: 'The star, because it is simpler to work with, although the snowflake is more normalized.', fr: 'L’étoile, plus simple à utiliser, même si le flocon est plus normalisé.' } },
        { id: 'rebuild-row', q: { en: 'How does a column store rebuild row 23?', fr: 'Comment un stockage en colonnes reconstitue-t-il la ligne 23 ?' }, a: { en: 'It takes the 23rd value of every column file, as all keep the rows in the same order.', fr: 'Il prend la 23e valeur de chaque fichier de colonne, car tous gardent les lignes dans le même ordre.' } },
      ],
    },
    {
      id: 'squeeze-and-precompute', p: [97, 103],
      parent: 'fruit-or-candy', link: { en: 'columns repeat, so squeeze them', fr: 'les colonnes se répètent, comprimons' },
      title: { en: 'Squeeze the columns, sort them, prepare totals', fr: 'Comprimer les colonnes, les trier, préparer les totaux' },
      line: {
        en: 'Columns repeat themselves a lot. That makes them shrink very well, especially once the rows are sorted.',
        fr: 'Les colonnes se répètent beaucoup. Elles se compriment donc très bien, surtout une fois les lignes triées.',
      },
      story: {
        en: ['Instead of saying “red, red, red, red, blue, blue”, say “**4 red, 2 blue**”. Same information, fewer words.',
          'It works better if you sort the beads first, so all the reds sit together.',
          'And if grown-ups ask you every single day how many beads there are, write the total on the lid. Just remember to **change the lid** each time you add a bead.'],
        fr: ['Au lieu de dire « rouge, rouge, rouge, rouge, bleu, bleu », dites « **4 rouges, 2 bleues** ». La même information, moins de mots.',
          'Cela marche mieux si vous triez d’abord les perles, pour mettre tous les rouges ensemble.',
          'Et si les grands vous demandent chaque jour combien il y a de perles, écrivez le total sur le couvercle. N’oubliez pas de **corriger le couvercle** à chaque perle ajoutée.'],
      },
      terms: ['bitmap-encoding', 'column-oriented', 'materialized-view', 'lsm-tree'],
      ideas: [
        { group: { en: 'Squeeze', fr: 'Comprimer' }, p: 98,
          label: { en: 'One bitmap per value', fr: 'Un bitmap par valeur' },
          text: { en: 'A retailer may have billions of sales but only 100,000 products. Each product gets a line of 0s and 1s. Combining two conditions is then a plain OR or AND on bits.', fr: 'Une enseigne peut avoir des milliards de ventes mais 100 000 produits. Chaque produit reçoit une suite de 0 et de 1. Combiner deux conditions revient à un simple OU ou ET sur des bits.' },
          quote: { en: 'one bitmap for each distinct value, with one bit for each row', fr: 'un bitmap par valeur distincte, avec un bit par ligne' } },
        { group: { en: 'Squeeze', fr: 'Comprimer' }, p: 99,
          label: { en: 'The processor gains too', fr: 'Le processeur y gagne aussi' },
          text: { en: 'More compressed values fit in the CPU’s small fast cache, and it can chew through them in a tight loop. This is vectorized processing.', fr: 'Plus de valeurs comprimées tiennent dans le petit cache rapide du processeur, qui les traite dans une boucle serrée. C’est le traitement vectorisé.' },
          quote: { en: 'Column compression allows more rows from a column to fit in the same amount of L1 cache.', fr: 'La compression des colonnes permet de faire tenir plus de lignes d’une colonne dans le même cache L1.' } },
        { group: { en: 'Sort', fr: 'Trier' }, p: 100,
          label: { en: 'Sort whole rows, by what you ask most', fr: 'Trier des lignes entières, selon vos requêtes' },
          text: { en: 'Sort by date and last month’s query scans only that part. The first sort column also shrinks the most. Vertica keeps copies of the data in several orders.', fr: 'Triez par date, et une requête sur le mois dernier ne parcourt que cette partie. La première colonne de tri se comprime aussi le mieux. Vertica garde des copies des données dans plusieurs ordres.' },
          quote: { en: 'the data needs to be sorted an entire row at a time, even though it is stored by column', fr: 'les données doivent être triées par lignes entières, même si elles sont rangées par colonnes' } },
        { group: { en: 'Sort', fr: 'Trier' }, p: 101,
          label: { en: 'Writes: the LSM trick again', fr: 'Écritures : encore l’astuce LSM' },
          text: { en: 'You cannot slip a row into the middle of compressed files. So writes gather in memory, then are merged into new files in bulk. Queries look at both.', fr: 'On ne peut pas glisser une ligne au milieu de fichiers comprimés. Les écritures s’accumulent donc en mémoire, puis sont fusionnées en bloc dans de nouveaux fichiers. Les requêtes consultent les deux.' },
          quote: { en: 'All writes first go to an in-memory store, where they are added to a sorted structure and prepared for writing to disk.', fr: 'Toutes les écritures vont d’abord en mémoire, dans une structure triée, où elles sont préparées pour le disque.' } },
        { group: { en: 'Prepare totals', fr: 'Préparer les totaux' }, p: [101, 102],
          label: { en: 'Materialized view: a saved answer', fr: 'Vue matérialisée : une réponse gardée' },
          text: { en: 'It is a real copy of a query’s result, to be updated when the data changes. That makes writes dearer, so it is not often used in OLTP.', fr: 'C’est une vraie copie du résultat d’une requête, à mettre à jour quand les données changent. Les écritures coûtent plus cher : on l’utilise donc peu en OLTP.' },
          quote: { en: 'a materialized view is an actual copy of the query results, written to disk', fr: 'une vue matérialisée est une vraie copie des résultats de la requête, écrite sur disque' } },
        { group: { en: 'Prepare totals', fr: 'Préparer les totaux' }, p: [102, 103],
          label: { en: 'Data cube: fast but rigid', fr: 'Cube de données : rapide mais rigide' },
          text: { en: 'A grid of totals, by date and product for example. Very fast for the questions it foresaw. “Sales of items over $100” is impossible if price is not a dimension. So keep the raw data too.', fr: 'Une grille de totaux, par date et par produit par exemple. Très rapide pour les questions prévues. « Les ventes d’articles à plus de 100 $ » est impossible si le prix n’est pas une dimension. Gardez donc aussi les données brutes.' },
          quote: { en: 'a data cube doesn’t have the same flexibility as querying the raw data', fr: 'un cube de données n’a pas la même souplesse que l’interrogation des données brutes' } },
      ],
      scene: {
        title: { en: 'A product column becomes bitmaps, then a few counts', fr: 'Une colonne de produits devient des bitmaps, puis quelques comptes' },
        setup(s) {
          const raw = [69, 69, 69, 69, 74, 31, 31, 31, 31, 29, 30, 30, 31, 31, 31, 68, 69, 69];
          const X = i => 46 + i * 17.8;
          let gone = [], sorted = false;
          const vals = raw.map((v, i) => s.text(X(i), 40, `${v}`));
          s.text(180, 14, { en: 'product column, 18 rows (from the book)', fr: 'colonne produit, 18 lignes (du livre)' });
          const clear = () => { gone.forEach(o => o.remove()); gone = []; };
          const add = o => { gone.push(o); return o; };
          const cur = () => (sorted ? [...raw].sort((a, b) => a - b) : raw);
          const row = async (y, label, bits, cls) => { add(s.text(16, y, label)); bits.forEach((b, i) => add(s.box(X(i) - 7.5, y - 11, 15, 22, `${b}`, b ? cls : 'off'))); await s.wait(350); };
          const unsort = async () => { if (sorted) { sorted = false; vals.forEach((t, i) => t.say(`${raw[i]}`)); } };
          s.say({ en: 'Eighteen sales, one product number each. The same numbers keep coming back.', fr: 'Dix-huit ventes, un numéro de produit chacune. Les mêmes numéros reviennent sans cesse.' });
          s.button({ en: 'Find 30, 68 or 69', fr: 'Trouver 30, 68 ou 69' }, async () => {
            clear(); await unsort(); s.say({ en: 'One line of bits per product: 1 if the row has it.', fr: 'Une ligne de bits par produit : 1 si la vente le concerne.' });
            const b = [30, 68, 69].map(v => cur().map(x => +(x === v)));
            for (let k = 0; k < 3; k++) await row(78 + k * 30, `${[30, 68, 69][k]}`, b[k], 'on');
            await s.wait(400); await row(184, { en: 'OR', fr: 'OU' }, b[0].map((_, i) => b[0][i] | b[1][i] | b[2][i]), 'good');
            s.say({ en: 'Combine the three lines with **OR**: every 1 is a sale you want. This can be done very efficiently.', fr: 'Combinez les trois lignes avec **OU** : chaque 1 est une vente cherchée. Cela se fait très efficacement.' });
          });
          s.button({ en: 'Shrink the bits of 31', fr: 'Réduire les bits de 31' }, async () => {
            clear(); await unsort(); await row(86, '31', cur().map(x => +(x === 31)), 'on'); await s.wait(400);
            const t = [{ en: '5 zeros', fr: '5 zéros' }, { en: '4 ones', fr: '4 uns' }, { en: '3 zeros', fr: '3 zéros' }, { en: '3 ones', fr: '3 uns' }];
            for (let i = 0; i < 4; i++) { add(s.box(14 + i * 84, 140, 78, 36, t[i], i % 2 ? 'good' : '')); await s.wait(280); }
            s.say({ en: 'Do not write 18 bits. Write the lengths of the runs: **5, 4, 3, 3**, and the rest is zeros. This is run-length encoding.', fr: 'N’écrivez pas 18 bits. Écrivez les longueurs des séries : **5, 4, 3, 3**, et le reste n’est que des zéros. C’est le codage par plages (run-length encoding).' });
          });
          s.button({ en: 'Sort the rows', fr: 'Trier les lignes' }, async () => {
            clear(); sorted = true; const c = cur(); vals.forEach((t, i) => t.say(`${c[i]}`)); await s.wait(500);
            const runs = [...new Set(c)].map(v => [v, c.filter(x => x === v).length]);
            for (let i = 0; i < runs.length; i++) { add(s.box(26 + (i % 3) * 106, 84 + Math.floor(i / 3) * 56, 96, 40, `${runs[i][1]} × ${runs[i][0]}`, 'good')); await s.wait(220); }
            s.say({ en: 'Sorted by product, equal values touch: 18 values become 6 short notes. The other columns must follow the **same new order**, or rows would get mixed up.', fr: 'Triées par produit, les valeurs égales se touchent : 18 valeurs deviennent 6 petites notes. Les autres colonnes doivent suivre le **même nouvel ordre**, sinon les lignes se mélangent.' });
          });
        },
      },
      quiz: {
        q: { en: 'Why not sort each column file separately?', fr: 'Pourquoi ne pas trier chaque fichier de colonne séparément ?' },
        options: [{ en: 'It would take too much disk space', fr: 'Cela prendrait trop de place sur le disque' }, { en: 'You could no longer tell which values belong to the same row', fr: 'On ne saurait plus quelles valeurs appartiennent à la même ligne' }, { en: 'Compressed columns cannot be sorted', fr: 'Des colonnes comprimées ne peuvent pas être triées' }],
        answer: 1,
        why: { en: 'Rows are rebuilt by position: the kth value of each column. Sort one file alone and the link is broken.', fr: 'Les lignes se reconstituent par position : la k-ième valeur de chaque colonne. Triez un seul fichier, et le lien est rompu.' },
      },
      cards: [
        { id: 'why-compress', q: { en: 'Why do columns compress so well?', fr: 'Pourquoi les colonnes se compriment-elles si bien ?' }, a: { en: 'They often hold few distinct values compared with the number of rows, so values repeat a lot.', fr: 'Elles ont souvent peu de valeurs distinctes par rapport au nombre de lignes : les valeurs se répètent beaucoup.' } },
        { id: 'column-families', q: { en: 'Are the column families of Cassandra and HBase column-oriented storage?', fr: 'Les column families de Cassandra et HBase sont-elles du stockage en colonnes ?' }, a: { en: 'No. Within a family they store all columns of a row together, so they are still mostly row-oriented.', fr: 'Non. Dans une famille, toutes les colonnes d’une ligne sont rangées ensemble : cela reste surtout orienté lignes.' } },
        { id: 'cube-limit', q: { en: 'What is the strength and the weakness of a data cube?', fr: 'Quelle est la force et la faiblesse d’un cube de données ?' }, a: { en: 'Prepared totals make certain queries very fast, but it cannot answer about anything that is not one of its dimensions.', fr: 'Des totaux préparés rendent certaines requêtes très rapides, mais il ne sait rien de ce qui n’est pas une de ses dimensions.' } },
      ],
    },
  ],
});
