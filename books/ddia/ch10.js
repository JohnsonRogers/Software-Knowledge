chapter('ddia', {
  id: 'ch10', n: 10, p: [386, 438],
  title: { en: 'Batch processing', fr: 'Le traitement par lots (batch)' },
  line: {
    en: 'Take a big, fixed pile of data, work through all of it, and write a brand-new result without ever touching the original.',
    fr: 'Prendre un gros tas de données figé, le parcourir en entier et écrire un résultat tout neuf, sans jamais toucher à l’original.',
  },
  story: {
    en: ['Part III of the book starts here, with one idea: some data is the **truth**, and other data is **worked out** from it. If you lose the second kind, you can make it again.',
      'Batch jobs are machines for making it again. We begin with a few small Unix commands, stretch the same idea over thousands of computers with **MapReduce**, and then meet the faster tools that came after.'],
    fr: ['La troisième partie du livre commence ici, avec une idée : certaines données sont la **vérité**, d’autres en sont **déduites**. Si vous perdez les secondes, vous pouvez les refaire.',
      'Les traitements par lots sont des machines à les refaire. On commence avec quelques petites commandes Unix, on étend la même idée à des milliers d’ordinateurs avec **MapReduce**, puis on découvre les outils plus rapides qui ont suivi.'],
  },
  terms: [
    { id: 'system-of-record', p: 386, name: { en: 'system of record (source of truth)', fr: 'système de référence (source de vérité)' }, def: {
      en: 'The place where new data is written first. If another copy disagrees with it, this one is right by definition.',
      fr: 'L’endroit où une nouvelle donnée est écrite en premier. Si une autre copie dit le contraire, c’est lui qui a raison, par définition.' } },
    { id: 'derived-data', p: 386, name: { en: 'derived data', fr: 'données dérivées' }, def: {
      en: 'Data made by transforming other data, such as a cache or an index. You can recreate it from its source if you lose it.',
      fr: 'Des données obtenues en transformant d’autres données, comme un cache ou un index. Perdues, elles se recréent à partir de la source.' } },
    { id: 'batch-processing', p: 390, name: { en: 'batch processing', fr: 'traitement par lots (batch)' }, def: {
      en: 'Running a job over a large, fixed set of input data to produce some output. Normally no user is waiting for it.',
      fr: 'Lancer un traitement sur un grand ensemble de données figé pour produire un résultat. En général, aucun utilisateur ne l’attend.' } },
    { id: 'bounded-input', p: 430, name: { en: 'bounded input', fr: 'entrée bornée' }, def: {
      en: 'Input with a known, fixed size. The job can tell when it has read everything, so it eventually finishes.',
      fr: 'Une entrée de taille connue et fixe. Le traitement sait quand il a tout lu, donc il finit par se terminer.' } },
    { id: 'unix-philosophy', p: 394, name: { en: 'Unix philosophy', fr: 'philosophie Unix' }, def: {
      en: 'Design rules such as: make each program do one thing well, and expect its output to feed another program.',
      fr: 'Des principes de conception comme : chaque programme fait bien une seule chose, et sa sortie peut nourrir un autre programme.' } },
    { id: 'working-set', p: 393, name: { en: 'working set', fr: 'working set (mémoire de travail)' }, def: {
      en: 'The amount of memory a job must be able to jump around in while it runs.',
      fr: 'La quantité de mémoire à laquelle un traitement doit accéder librement pendant qu’il tourne.' } },
    { id: 'hdfs', p: 398, name: { en: 'HDFS', fr: 'HDFS' }, def: {
      en: 'Hadoop Distributed File System. It joins the disks of many ordinary machines into one big filesystem and keeps copies of each block.',
      fr: 'Hadoop Distributed File System. Il réunit les disques de nombreuses machines ordinaires en un seul grand système de fichiers et garde des copies de chaque bloc.' } },
    { id: 'mapreduce-job', p: 399, name: { en: 'MapReduce', fr: 'MapReduce' }, def: {
      en: 'A framework for processing large datasets in a distributed filesystem. You write two functions, map and reduce; it does the sorting and moving in between.',
      fr: 'Un framework pour traiter de grands jeux de données dans un système de fichiers distribué. Vous écrivez deux fonctions, map et reduce ; il s’occupe du tri et des transferts entre les deux.' } },
    { id: 'mapper', p: 399, name: { en: 'mapper', fr: 'mapper' }, def: {
      en: 'A function called once for each input record. It pulls out a key and a value, and remembers nothing from one record to the next.',
      fr: 'Une fonction appelée une fois par enregistrement. Elle en tire une clé et une valeur, et ne retient rien d’un enregistrement à l’autre.' } },
    { id: 'reducer', p: 400, name: { en: 'reducer', fr: 'reducer' }, def: {
      en: 'A function that receives all the values sharing one key and turns them into output, such as a count.',
      fr: 'Une fonction qui reçoit toutes les valeurs d’une même clé et en fait un résultat, par exemple un total.' } },
    { id: 'shuffle', p: 402, name: { en: 'shuffle', fr: 'shuffle (redistribution)' }, def: {
      en: 'Splitting the mappers’ output by reducer, sorting it and copying it to the reducers. Despite the name, nothing is random.',
      fr: 'Découper la sortie des mappers par reducer, la trier et la copier vers les reducers. Malgré le nom, rien n’est aléatoire.' } },
    { id: 'job-workflow', p: 402, name: { en: 'workflow (of jobs)', fr: 'workflow (enchaînement de jobs)' }, def: {
      en: 'Several jobs chained together: the output of one becomes the input of the next.',
      fr: 'Plusieurs jobs enchaînés : la sortie de l’un devient l’entrée du suivant.' } },
    { id: 'sort-merge-join', p: 406, name: { en: 'sort-merge join', fr: 'jointure par tri-fusion' }, def: {
      en: 'Sort both sides by the same key, then merge them, so that matching records meet in the same reducer call.',
      fr: 'Trier les deux côtés selon la même clé, puis les fusionner, pour que les enregistrements liés se retrouvent dans le même appel du reducer.' } },
    { id: 'sessionization', p: 407, name: { en: 'sessionization', fr: 'sessionisation' }, def: {
      en: 'Gathering all the events of one user session to see what the user did, in order.',
      fr: 'Rassembler tous les événements d’une session pour voir ce que l’utilisateur a fait, dans l’ordre.' } },
    { id: 'linchpin-hot-key', p: 407, name: { en: 'hot key (linchpin object)', fr: 'clé chaude (hot key)' }, def: {
      en: 'A key with far more data than the others, such as a celebrity in a social network.',
      fr: 'Une clé qui a bien plus de données que les autres, comme une célébrité dans un réseau social.' } },
    { id: 'broadcast-hash-join', p: 409, name: { en: 'broadcast hash join', fr: 'broadcast hash join' }, def: {
      en: 'Every mapper loads the whole small dataset into memory, then looks up each record of its share of the big one.',
      fr: 'Chaque mapper charge tout le petit jeu de données en mémoire, puis y cherche chaque enregistrement de sa part du grand.' } },
    { id: 'partitioned-hash-join', p: [409, 410], name: { en: 'partitioned hash join', fr: 'partitioned hash join' }, def: {
      en: 'Both datasets are split the same way, so each mapper loads only one matching slice into memory.',
      fr: 'Les deux jeux de données sont découpés de la même façon : chaque mapper ne charge en mémoire que la tranche correspondante.' } },
    { id: 'human-fault-tolerance', p: 414, name: { en: 'human fault tolerance', fr: 'tolérance aux erreurs humaines' }, def: {
      en: 'Being able to recover after someone ships buggy code.',
      fr: 'Pouvoir se rétablir après que quelqu’un a déployé du code bogué.' } },
    { id: 'mpp-database', p: 415, name: { en: 'MPP database', fr: 'base MPP' }, def: {
      en: 'Massively parallel processing database: it runs analytic SQL queries in parallel on a cluster of machines.',
      fr: 'Base « massivement parallèle » : elle exécute des requêtes SQL d’analyse en parallèle sur un cluster de machines.' } },
    { id: 'data-lake', p: 415, name: { en: 'data lake', fr: 'data lake (lac de données)' }, def: {
      en: 'Collecting data in its raw form in one place and worrying about its structure later.',
      fr: 'Rassembler les données brutes au même endroit et s’occuper de leur structure plus tard.' } },
    { id: 'task-preemption', p: 418, name: { en: 'preemption', fr: 'préemption' }, def: {
      en: 'Stopping a low-priority task to give its resources to a more important one.',
      fr: 'Arrêter une tâche peu prioritaire pour donner ses ressources à une tâche plus importante.' } },
    { id: 'materialization', p: 420, name: { en: 'materialization', fr: 'matérialisation' }, def: {
      en: 'Working out a result in advance and writing it down, rather than computing it when someone asks.',
      fr: 'Calculer un résultat à l’avance et l’écrire, au lieu de le calculer au moment où on le demande.' } },
    { id: 'dataflow-engine', p: 421, name: { en: 'dataflow engine', fr: 'moteur de dataflow' }, def: {
      en: 'A batch engine such as Spark, Tez or Flink that runs a whole workflow as one job, made of flexible steps called operators.',
      fr: 'Un moteur batch comme Spark, Tez ou Flink, qui exécute tout un workflow comme un seul job, fait d’étapes souples appelées opérateurs.' } },
    { id: 'deterministic-operator', p: 423, name: { en: 'deterministic', fr: 'déterministe' }, def: {
      en: 'Always giving the same output for the same input. Clocks and random numbers break this.',
      fr: 'Qui donne toujours la même sortie pour la même entrée. Les horloges et le hasard brisent cette règle.' } },
    { id: 'pregel-model', p: 425, name: { en: 'Pregel model (bulk synchronous parallel)', fr: 'modèle Pregel (bulk synchronous parallel)' }, def: {
      en: 'A way to process graphs in rounds: each vertex receives messages, updates its own memory and sends messages for the next round.',
      fr: 'Une façon de traiter des graphes par tours : chaque sommet reçoit des messages, met à jour sa mémoire et envoie des messages pour le tour suivant.' } },
  ],
  concepts: [
    {
      id: 'source-of-truth', p: [386, 390],
      link: { en: 'first, tell the truth from its copies', fr: 'd’abord, distinguer la vérité de ses copies' },
      title: { en: 'One truth, many copies you can rebuild', fr: 'Une vérité, et des copies que l’on peut refaire' },
      line: {
        en: 'Know which data is the **original** and which is **derived**. A batch job is a patient way to make the derived kind.',
        fr: 'Sachez quelle donnée est l’**original** et laquelle est **dérivée**. Un traitement par lots est une façon patiente de fabriquer la seconde.',
      },
      story: {
        en: ['A baker owns one recipe book. From it she makes cakes, a menu on the wall and little recipe cards for the helpers.',
          'If a card gets lost, she copies it again. If a card says two eggs and the book says three, **the book is right**.',
          'Sometimes a customer wants a slice now. That is a **service**. Other work is done overnight, over the whole book, with nobody waiting. That is a **batch job**.'],
        fr: ['Une pâtissière possède un seul livre de recettes. À partir de lui, elle fait des gâteaux, un menu au mur et de petites fiches pour ses aides.',
          'Si une fiche se perd, elle la recopie. Si une fiche dit deux œufs et le livre trois, **c’est le livre qui a raison**.',
          'Parfois, un client veut une part tout de suite. C’est un **service**. D’autres travaux se font la nuit, sur tout le livre, sans que personne n’attende. C’est un **traitement par lots**.'],
      },
      terms: ['system-of-record', 'derived-data', 'batch-processing', 'bounded-input'],
      ideas: [
        { group: { en: 'Two roles for data', fr: 'Deux rôles pour les données' }, p: 386,
          label: { en: 'The system of record wins', fr: 'Le système de référence l’emporte' },
          text: { en: 'New data is written there first, and each fact is kept exactly once. When two systems disagree, this is the one you believe.', fr: 'Une nouvelle donnée y est écrite en premier, et chaque fait n’y figure qu’une fois. Quand deux systèmes se contredisent, c’est lui qu’il faut croire.' },
          quote: { en: 'the value in the system of record is (by definition) the correct one', fr: 'la valeur du système de référence est (par définition) la bonne' } },
        { group: { en: 'Two roles for data', fr: 'Deux rôles pour les données' }, p: 386,
          label: { en: 'Derived data can be remade', fr: 'Les données dérivées se refont' },
          text: { en: 'Caches, indexes and materialized views repeat what you already know. They are redundant, but often essential for fast reads.', fr: 'Caches, index et vues matérialisées répètent ce que l’on sait déjà. Ils sont redondants, mais souvent essentiels pour lire vite.' },
          quote: { en: 'If you lose derived data, you can recreate it from the original source.', fr: 'Si vous perdez des données dérivées, vous pouvez les recréer à partir de la source d’origine.' } },
        { group: { en: 'Two roles for data', fr: 'Deux rôles pour les données' }, p: 386,
          label: { en: 'The role is your choice', fr: 'Le rôle, c’est vous qui le choisissez' },
          text: { en: 'A database is only a tool. Whether it holds the truth or a copy depends on how your application uses it.', fr: 'Une base de données n’est qu’un outil. Qu’elle contienne la vérité ou une copie dépend de l’usage qu’en fait votre application.' },
          quote: { en: 'depends not on the tool, but on how you use it in your application', fr: 'ne dépend pas de l’outil, mais de la façon dont vous l’utilisez dans votre application' } },
        { group: { en: 'Three ways to process it', fr: 'Trois façons de les traiter' }, p: 389,
          label: { en: 'Services answer someone waiting', fr: 'Un service répond à quelqu’un qui attend' },
          text: { en: 'A request arrives and the service replies as fast as it can. Response time usually matters most, and availability is often very important.', fr: 'Une requête arrive et le service répond au plus vite. Le temps de réponse compte en général le plus, et la disponibilité est souvent très importante.' },
          quote: { en: 'the service tries to handle it as quickly as possible and sends a response back', fr: 'le service essaie de la traiter le plus vite possible et renvoie une réponse' } },
        { group: { en: 'Three ways to process it', fr: 'Trois façons de les traiter' }, p: 390,
          label: { en: 'Batch jobs crunch a whole pile', fr: 'Un batch avale tout un tas' },
          text: { en: 'They run for minutes to days, often on a schedule, with nobody waiting. What counts is usually throughput: how long a dataset of a given size takes.', fr: 'Ils durent de quelques minutes à plusieurs jours, souvent à heure fixe, sans que personne n’attende. Ce qui compte en général est le débit : le temps pris pour un volume donné.' },
          quote: { en: 'A batch processing system takes a large amount of input data, runs a job to process it, and produces some output data.', fr: 'Un système de traitement par lots prend une grande quantité de données, lance un job pour les traiter et produit des données en sortie.' } },
        { group: { en: 'Three ways to process it', fr: 'Trois façons de les traiter' }, p: 390,
          label: { en: 'Streams sit in between', fr: 'Les flux sont entre les deux' },
          text: { en: 'A stream job also turns inputs into outputs, but handles each event soon after it happens. It can be quicker than batch. Chapter 11 covers it.', fr: 'Un traitement de flux transforme aussi des entrées en sorties, mais prend chaque événement peu après son arrivée. Il peut être plus rapide que le batch. C’est le sujet du chapitre 11.' },
          quote: { en: 'a stream job operates on events shortly after they happen, whereas a batch job operates on a fixed set of input data', fr: 'un job de flux traite les événements peu après leur arrivée, alors qu’un job batch traite un ensemble de données figé' } },
      ],
      scene: {
        title: { en: 'A source of truth and three copies made from it', fr: 'Une source de vérité et trois copies fabriquées à partir d’elle' },
        setup(s) {
          const src = s.db(16, 82, 104, 74, { en: 'Source\nof truth\nv1', fr: 'Source\nde vérité\nv1' }, 'good');
          const names = [{ en: 'Cache', fr: 'Cache' }, { en: 'Search index', fr: 'Index' }, { en: 'View', fr: 'Vue' }];
          const d = names.map((n, i) => s.box(228, 16 + i * 76, 116, 52));
          d.forEach(x => s.line(src, x));
          let v = 1; const have = [1, 1, 1];
          const paint = () => {
            src.say({ en: `Source\nof truth\nv${v}`, fr: `Source\nde vérité\nv${v}` });
            d.forEach((x, i) => x.say(have[i] ? { en: `${names[i].en}\nv${have[i]}`, fr: `${names[i].fr}\nv${have[i]}` } : { en: 'lost', fr: 'perdu' }).cls('bad', have[i] !== v).cls('off', !have[i]));
          };
          paint();
          s.say({ en: 'The three boxes on the right are derived from the source. Try to hurt them.', fr: 'Les trois boîtes de droite sont dérivées de la source. Essayez de les abîmer.' });
          s.button({ en: 'Write new data', fr: 'Écrire une donnée' }, async () => {
            await s.fly({ x: 68, y: 10 }, src, `v${v + 1}`, 700); v++; paint();
            s.say({ en: `The source says v${v}, the copies do not. The source is right, **by definition**.`, fr: `La source dit v${v}, pas les copies. La source a raison, **par définition**.` });
          });
          s.button({ en: 'Lose a copy', fr: 'Perdre une copie' }, async () => {
            const i = have.findIndex(Boolean);
            if (i < 0) return s.say({ en: 'All the copies are gone, and the source still has everything.', fr: 'Toutes les copies ont disparu, et la source a toujours tout.' });
            have[i] = 0; paint();
            s.say({ en: 'Gone. Annoying, but no fact was lost: it was only a copy.', fr: 'Disparue. C’est gênant, mais aucun fait n’est perdu : ce n’était qu’une copie.' });
          });
          s.button({ en: 'Derive again', fr: 'Dériver à nouveau' }, async () => {
            await Promise.all(d.map(x => s.fly(src, x, `v${v}`))); have.fill(v); paint();
            s.say({ en: 'Everything is rebuilt from the source. That is what makes derived data so comfortable.', fr: 'Tout est reconstruit à partir de la source. C’est ce qui rend les données dérivées si confortables.' });
          });
        },
      },
      quiz: {
        q: { en: 'The search index says “Ana”, the system of record says “Anna”. Which one is right?', fr: 'L’index de recherche dit « Ana », le système de référence dit « Anna ». Qui a raison ?' },
        options: [{ en: 'Whichever was updated last', fr: 'Celui qui a été mis à jour en dernier' }, { en: 'The search index, since users see it', fr: 'L’index, puisque les utilisateurs le voient' }, { en: 'The system of record, by definition', fr: 'Le système de référence, par définition' }],
        answer: 2,
        why: { en: 'The index is derived data. It can be rebuilt from the system of record, which holds the authoritative version.', fr: 'L’index est une donnée dérivée. Il se reconstruit à partir du système de référence, qui fait autorité.' },
      },
      cards: [
        { id: 'test', q: { en: 'How can you tell that a dataset is derived?', fr: 'Comment reconnaître une donnée dérivée ?' }, a: { en: 'It was made from other data, so if you lose it you can recreate it from the source.', fr: 'Elle a été fabriquée à partir d’autres données : perdue, elle se recrée depuis la source.' } },
        { id: 'tool', q: { en: 'Is a given database a system of record or a derived system?', fr: 'Une base donnée est-elle un système de référence ou un système dérivé ?' }, a: { en: 'Neither by nature. It depends on how you use it in your application.', fr: 'Ni l’un ni l’autre par nature. Cela dépend de l’usage qu’en fait votre application.' } },
        { id: 'measure', q: { en: 'What do you usually measure for a service, and for a batch job?', fr: 'Que mesure-t-on en général pour un service, et pour un batch ?' }, a: { en: 'Response time for a service, throughput for a batch job.', fr: 'Le temps de réponse pour un service, le débit pour un batch.' } },
      ],
    },
    {
      id: 'unix-log-analysis', kind: 'case', p: [391, 397],
      link: { en: 'then process it on one machine', fr: 'puis la traiter sur une machine' },
      title: { en: 'Finding the top five pages with small Unix tools', fr: 'Trouver les cinq pages les plus vues avec de petits outils Unix' },
      line: {
        en: 'Six short commands, joined by pipes, answer a real question about gigabytes of logs. The rest of the chapter grows from this example.',
        fr: 'Six commandes courtes, reliées par des pipes, répondent à une vraie question sur des gigaoctets de logs. Tout le chapitre part de cet exemple.',
      },
      story: {
        en: ['This is the book’s worked example. A web server adds one line to a log file each time it serves a request. You want the **five most popular pages**.',
          'The chain is `cat`, `awk`, `sort`, `uniq -c`, `sort -r -n`, `head -n 5`. Read the file, keep only the page address, put equal addresses side by side, count them, put the biggest count first, keep five.',
          'In the book’s sample output, `/favicon.ico` comes first with 4,189 requests. A chain like this goes through gigabytes of logs in seconds.',
          'You could write a small Ruby script instead. It keeps a counter for every address **in memory**. That is fine while all the addresses fit. If they do not, sorting has the edge: Linux’s `sort` spills to disk by itself, and uses several processor cores.',
          'None of these tools knows about the others. They can work together because they all read and write the same simple thing: lines of text.'],
        fr: ['C’est l’exemple du livre. Un serveur web ajoute une ligne à un fichier de log à chaque requête servie. Vous voulez les **cinq pages les plus vues**.',
          'La chaîne est `cat`, `awk`, `sort`, `uniq -c`, `sort -r -n`, `head -n 5`. Lire le fichier, ne garder que l’adresse de la page, ranger côte à côte les adresses identiques, les compter, mettre le plus grand total en premier, en garder cinq.',
          'Dans le résultat donné par le livre, `/favicon.ico` arrive en tête avec 4 189 requêtes. Une telle chaîne traite des gigaoctets de logs en quelques secondes.',
          'On pourrait écrire un petit script Ruby à la place. Il garde un compteur par adresse **en mémoire**. C’est très bien tant que toutes les adresses y tiennent. Sinon, le tri prend l’avantage : le `sort` de Linux déborde tout seul sur le disque et utilise plusieurs cœurs du processeur.',
          'Aucun de ces outils ne connaît les autres. Ils peuvent travailler ensemble parce qu’ils lisent et écrivent tous la même chose simple : des lignes de texte.'],
      },
      terms: ['unix-philosophy', 'working-set'],
      ideas: [
        { group: { en: 'The job itself', fr: 'Le travail lui-même' }, p: 392,
          label: { en: 'Sort first, then counting is easy', fr: 'Trier d’abord, compter devient facile' },
          text: { en: '`uniq -c` only compares neighbouring lines. Sorting puts equal lines next to each other, so counting needs almost no memory.', fr: '`uniq -c` ne compare que des lignes voisines. Le tri place les lignes identiques côte à côte : compter ne demande presque plus de mémoire.' },
          quote: { en: 'filters out repeated lines in its input by checking whether two adjacent lines are the same', fr: 'élimine les lignes répétées en vérifiant si deux lignes voisines sont identiques' } },
        { group: { en: 'The job itself', fr: 'Le travail lui-même' }, p: 393,
          label: { en: 'Hash table or sort? Ask what must fit', fr: 'Table de hachage ou tri ? Voyez ce qui doit tenir' },
          text: { en: 'What matters is the number of **different** addresses, not the number of lines. If they fit in memory, a hash table is fine. If not, sorting uses disks well.', fr: 'Ce qui compte est le nombre d’adresses **différentes**, pas le nombre de lignes. Si elles tiennent en mémoire, une table de hachage convient. Sinon, le tri exploite bien les disques.' },
          quote: { en: 'the sorting approach has the advantage that it can make efficient use of disks', fr: 'l’approche par tri a l’avantage de bien exploiter les disques' } },
        { group: { en: 'Why the tools fit together', fr: 'Pourquoi les outils s’emboîtent' }, p: 394,
          label: { en: 'Do one thing well', fr: 'Faire bien une seule chose' },
          text: { en: '`sort` is barely useful alone, yet powerful beside `uniq`. The inventor of pipes compared it to screwing together pieces of garden hose.', fr: '`sort` seul ne sert presque à rien, mais il devient puissant à côté de `uniq`. L’inventeur des pipes comparait cela à des tuyaux d’arrosage que l’on visse bout à bout.' },
          quote: { en: 'Expect the output of every program to become the input to another, as yet unknown, program.', fr: 'Attendez-vous à ce que la sortie de chaque programme devienne l’entrée d’un autre programme, encore inconnu.' } },
        { group: { en: 'Why the tools fit together', fr: 'Pourquoi les outils s’emboîtent' }, p: 395,
          label: { en: 'One shape of plug for everything', fr: 'Une seule forme de prise pour tout' },
          text: { en: 'In Unix the shared interface is a file: just bytes in order. A disk file, a device and a network connection can all look like one.', fr: 'Sous Unix, l’interface commune est le fichier : des octets dans l’ordre. Un fichier sur disque, un périphérique ou une connexion réseau peuvent tous y ressembler.' },
          quote: { en: 'all programs must use the same input/output interface', fr: 'tous les programmes doivent utiliser la même interface d’entrée et de sortie' } },
        { group: { en: 'Why the tools fit together', fr: 'Pourquoi les outils s’emboîtent' }, p: 396,
          label: { en: 'Keep the wiring outside the program', fr: 'Laisser le câblage hors du programme' },
          text: { en: 'A tool reads its standard input and writes its standard output. Whoever runs it decides where those lead.', fr: 'Un outil lit son entrée standard et écrit sur sa sortie standard. C’est celui qui le lance qui décide où elles mènent.' },
          quote: { en: 'the program doesn’t know or care where the input is coming from and where the output is going to', fr: 'le programme ne sait pas d’où vient l’entrée ni où va la sortie, et il ne s’en soucie pas' } },
        { group: { en: 'What you gain, and the limit', fr: 'Ce que l’on y gagne, et la limite' }, p: 397,
          label: { en: 'Safe to retry, but one machine only', fr: 'On peut réessayer, mais sur une seule machine' },
          text: { en: 'Input files are normally left untouched, so you can run, look and run again without damage. But these tools stop at the edge of one computer. That is where Hadoop comes in.', fr: 'Les fichiers d’entrée restent normalement intacts : on lance, on regarde, on relance sans rien abîmer. Mais ces outils s’arrêtent aux limites d’un seul ordinateur. C’est là que Hadoop intervient.' },
          quote: { en: 'the biggest limitation of Unix tools is that they run only on a single machine', fr: 'la plus grande limite des outils Unix est qu’ils ne tournent que sur une seule machine' } },
      ],
      scene: {
        title: { en: 'Six log lines go through the pipeline', fr: 'Six lignes de log traversent la chaîne de commandes' },
        setup(s) {
          const cmd = s.text(180, 14, '');
          const y = i => 46 + i * 33;
          const urls = ['/css', '/blog', '/css', '/', '/blog', '/css'];
          let rows = urls.map((u, i) => ({ u, n: 1, b: s.box(70, y(i) - 13, 220, 26, `… GET ${u} HTTP/1.1 …`) }));
          const arrange = () => Promise.all(rows.map((r, i) => r.b.move(180, y(i), 900)));
          s.steps([
            { say: { en: '`cat` reads the log. One line per request. (Six sample lines; a real file may hold millions.)', fr: '`cat` lit le log. Une ligne par requête. (Six lignes d’exemple ; un vrai fichier peut en avoir des millions.)' }, run: () => { cmd.say('cat access.log'); } },
            { say: { en: '`awk` keeps only the page address and drops the rest.', fr: '`awk` ne garde que l’adresse de la page et jette le reste.' }, run: async () => { cmd.say('| awk \'{print $7}\''); for (const r of rows) { r.b.say(r.u); await s.wait(150); } } },
            { say: { en: '`sort` puts them in alphabetical order. Equal addresses are now neighbours.', fr: '`sort` les range par ordre alphabétique. Les adresses identiques sont maintenant voisines.' }, run: async () => { cmd.say('| sort'); rows.sort((a, b) => a.u < b.u ? -1 : a.u > b.u ? 1 : 0); await arrange(); } },
            { say: { en: '`uniq -c` squeezes neighbours into one line and writes how many there were.', fr: '`uniq -c` fond les voisines en une seule ligne et note combien il y en avait.' }, run: async () => {
              cmd.say('| uniq -c'); const keep = [];
              for (const r of rows) { const k = keep.at(-1); if (k && k.u === r.u) { await r.b.move(k.b.x, k.b.y, 400); r.b.remove(); k.n++; k.b.say(`${k.n}  ${k.u}`); } else { keep.push(r); r.b.say(`1  ${r.u}`); } }
              rows = keep; await arrange(); } },
            { say: { en: '`sort -r -n` sorts again, this time by the number, biggest first.', fr: '`sort -r -n` trie à nouveau, cette fois selon le nombre, le plus grand en premier.' }, run: async () => { cmd.say('| sort -r -n'); rows.sort((a, b) => b.n - a.n); await arrange(); } },
            { say: { en: '`head` keeps the top of the list. The book keeps five; here we keep two. The log itself was never changed.', fr: '`head` garde le haut de la liste. Le livre en garde cinq, ici on en garde deux. Le log, lui, n’a jamais été modifié.' }, run: () => { cmd.say('| head -n 2'); rows[2].b.cls('off'); rows[0].b.cls('good'); rows[1].b.cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'A log holds 50 million lines but only 200 different pages. You want to count views per page. What must fit in memory for a hash table?', fr: 'Un log contient 50 millions de lignes, mais seulement 200 pages différentes. Vous voulez compter les vues par page. Qu’est-ce qui doit tenir en mémoire avec une table de hachage ?' },
        options: [{ en: 'All 50 million lines', fr: 'Les 50 millions de lignes' }, { en: '200 addresses and their counters', fr: '200 adresses et leurs compteurs' }, { en: 'Nothing at all', fr: 'Rien du tout' }],
        answer: 1,
        why: { en: 'The working set depends only on the number of different addresses. Here a hash table is a fine choice.', fr: 'Le working set ne dépend que du nombre d’adresses différentes. Ici, une table de hachage convient très bien.' },
      },
      cards: [
        { id: 'why-sort', q: { en: 'Why does the pipeline sort before `uniq -c`?', fr: 'Pourquoi la chaîne trie-t-elle avant `uniq -c` ?' }, a: { en: 'Because `uniq` only compares neighbouring lines. Sorting makes equal lines neighbours.', fr: 'Parce que `uniq` ne compare que des lignes voisines. Le tri rend voisines les lignes identiques.' } },
        { id: 'interface', q: { en: 'What lets Unix tools written by different people work together?', fr: 'Qu’est-ce qui permet à des outils Unix écrits par des gens différents de fonctionner ensemble ?' }, a: { en: 'They share one simple interface, a file (a sequence of bytes), and leave the wiring to whoever runs them.', fr: 'Ils partagent une interface simple, le fichier (une suite d’octets), et laissent le câblage à celui qui les lance.' } },
        { id: 'limit', q: { en: 'What is the biggest limit of Unix tools?', fr: 'Quelle est la plus grande limite des outils Unix ?' }, a: { en: 'They run on a single machine.', fr: 'Ils ne tournent que sur une seule machine.' } },
      ],
    },
    {
      id: 'mapreduce-steps', p: [397, 403],
      link: { en: 'one machine is too small, so', fr: 'une machine ne suffit plus, donc' },
      title: { en: 'MapReduce: the same recipe on many machines', fr: 'MapReduce : la même recette sur beaucoup de machines' },
      line: {
        en: 'You write **map** (pick a key) and **reduce** (deal with one key). The framework sorts and moves everything in between.',
        fr: 'Vous écrivez **map** (choisir une clé) et **reduce** (traiter une clé). Entre les deux, le framework trie et déplace tout.',
      },
      story: {
        en: ['A school wants to count the books in a hundred boxes. Each child takes one box, and on every book sticks a label with its subject. That is **map**.',
          'Then the piles move. All the animal books go to one table, all the space books to another. Now each table counts its own pile. That is **reduce**.',
          'No child ever sees all the books. The trick is the walk in the middle, when **books with the same label end up at the same table**.'],
        fr: ['Une école veut compter les livres de cent cartons. Chaque enfant prend un carton et colle sur chaque livre une étiquette avec son sujet. C’est **map**.',
          'Puis les piles bougent. Tous les livres d’animaux vont à une table, tous ceux sur l’espace à une autre. Chaque table compte sa pile. C’est **reduce**.',
          'Aucun enfant ne voit tous les livres. L’astuce est le trajet du milieu, quand **les livres de même étiquette arrivent à la même table**.'],
      },
      terms: ['hdfs', 'mapreduce-job', 'mapper', 'reducer', 'shuffle', 'job-workflow'],
      ideas: [
        { group: { en: 'Where the data lives', fr: 'Où vivent les données' }, p: 398,
          label: { en: 'HDFS makes one disk out of many', fr: 'HDFS fait un seul disque de plusieurs' },
          text: { en: 'It needs no special hardware, just ordinary machines on an ordinary network. A NameNode remembers which machine holds which block, and blocks are copied so a dead disk is survivable.', fr: 'Pas de matériel spécial : des machines ordinaires sur un réseau ordinaire. Un NameNode retient quelle machine a quel bloc, et les blocs sont copiés pour survivre à un disque mort.' },
          quote: { en: 'HDFS conceptually creates one big filesystem that can use the space on the disks of all machines', fr: 'HDFS crée, sur le plan conceptuel, un seul grand système de fichiers qui utilise l’espace disque de toutes les machines' } },
        { group: { en: 'The two functions you write', fr: 'Les deux fonctions à écrire' }, p: 399,
          label: { en: 'Map: pick a key from each record', fr: 'Map : tirer une clé de chaque enregistrement' },
          text: { en: 'It sees one record at a time and keeps no memory of the others, so many mappers can work side by side. In the log example, this is `awk`.', fr: 'Il voit un enregistrement à la fois et ne se souvient pas des autres : beaucoup de mappers peuvent donc travailler côte à côte. Dans l’exemple du log, c’est `awk`.' },
          quote: { en: 'its job is to extract the key and value from the input record', fr: 'son rôle est d’extraire la clé et la valeur de l’enregistrement' } },
        { group: { en: 'The two functions you write', fr: 'Les deux fonctions à écrire' }, p: 400,
          label: { en: 'Reduce: all values of one key', fr: 'Reduce : toutes les valeurs d’une clé' },
          text: { en: 'The framework hands over every value for a key together. The reducer then outputs a result, such as a count. In the log example, this is `uniq -c`.', fr: 'Le framework remet ensemble toutes les valeurs d’une clé. Le reducer produit alors un résultat, un total par exemple. Dans l’exemple du log, c’est `uniq -c`.' },
          quote: { en: 'collects all the values belonging to the same key, and calls the reducer with an iterator over that collection of values', fr: 'rassemble toutes les valeurs d’une même clé et appelle le reducer avec un itérateur sur ces valeurs' } },
        { group: { en: 'What the framework does', fr: 'Ce que fait le framework' }, p: 400,
          label: { en: 'Send the code to the data', fr: 'Envoyer le code vers les données' },
          text: { en: 'An input file is typically hundreds of megabytes. The scheduler tries to run each mapper on a machine that already stores its input file.', fr: 'Un fichier d’entrée pèse en général des centaines de mégaoctets. Le planificateur essaie de lancer chaque mapper sur une machine qui possède déjà son fichier.' },
          quote: { en: 'it saves copying the input file over the network, reducing network load and increasing locality', fr: 'cela évite de copier le fichier d’entrée sur le réseau, allège sa charge et améliore la localité' } },
        { group: { en: 'What the framework does', fr: 'Ce que fait le framework' }, p: 401,
          label: { en: 'Shuffle: same key, same reducer', fr: 'Shuffle : même clé, même reducer' },
          text: { en: 'A hash of the key picks the reducer. Each mapper writes sorted files, one per reducer. The reducers fetch theirs and merge them.', fr: 'Un hash de la clé désigne le reducer. Chaque mapper écrit des fichiers triés, un par reducer. Les reducers vont chercher les leurs et les fusionnent.' },
          quote: { en: 'the framework uses a hash of the key to determine which reduce task should receive a particular key-value pair', fr: 'le framework utilise un hash de la clé pour choisir la tâche reduce qui recevra une paire clé-valeur' } },
        { group: { en: 'What the framework does', fr: 'Ce que fait le framework' }, p: 402,
          label: { en: 'Big questions need a chain of jobs', fr: 'Une grande question demande plusieurs jobs' },
          text: { en: 'One job can count views per page, but ranking pages needs a second sort, so a second job. Tools such as Airflow or Luigi manage these chains; recommendation systems commonly use 50 to 100 jobs.', fr: 'Un job peut compter les vues par page, mais classer les pages demande un second tri, donc un second job. Des outils comme Airflow ou Luigi gèrent ces chaînes ; les systèmes de recommandation comptent couramment 50 à 100 jobs.' },
          quote: { en: 'it is very common for MapReduce jobs to be chained together into workflows', fr: 'il est très courant d’enchaîner des jobs MapReduce en workflows' } },
      ],
      scene: {
        title: { en: 'Counting page views with three mappers and two reducers', fr: 'Compter les vues par page avec trois mappers et deux reducers' },
        setup(s) {
          const data = [['/b', '/a'], ['/a', '/c'], ['/b', '/a']];
          const files = data.map((d, i) => s.box(4, 30 + i * 70, 56, 48, d.join('\n')));
          const maps = data.map((d, i) => s.box(100, 30 + i * 70, 72, 48, `Map ${i + 1}`));
          const reds = [0, 1].map(i => s.box(216, 58 + i * 78, 72, 56, `Reduce ${i + 1}`));
          const out = [0, 1].map(i => s.box(306, 62 + i * 78, 50, 48, '', 'off'));
          s.text(32, 14, { en: 'Files', fr: 'Fichiers' }); s.text(331, 44, { en: 'Result', fr: 'Résultat' });
          files.forEach((f, i) => s.line(f, maps[i])); maps.forEach(m => reds.forEach(r => s.line(m, r))); reds.forEach((r, i) => s.line(r, out[i]));
          const to = k => k === '/a' ? 0 : 1;
          s.steps([
            { say: { en: 'The log is stored as three file blocks on three machines. Each block gets its own map task. (Sample data.)', fr: 'Le log est stocké en trois blocs sur trois machines. Chaque bloc a sa tâche map. (Données d’exemple.)' }, run: () => { files.forEach(f => f.cls('on')); } },
            { say: { en: 'Your code travels to machines that hold the data, so the big files can stay where they are.', fr: 'Votre code voyage vers les machines qui ont les données : les gros fichiers restent où ils sont.' }, run: () => Promise.all(maps.map(m => s.fly({ x: 136, y: 232 }, m, 'code', 900))) },
            { say: { en: '**Map.** Each mapper reads its own block, one record at a time, and picks out the key: the page.', fr: '**Map.** Chaque mapper lit son bloc, un enregistrement à la fois, et en tire la clé : la page.' }, run: async () => { for (const j of [0, 1]) await Promise.all(maps.map((m, i) => s.fly(files[i], m, data[i][j], 700))); maps.forEach((m, i) => m.say(`Map ${i + 1}\n${data[i].join(' ')}`)); } },
            { say: { en: '**Sort.** Each mapper sorts what it found and files it by reducer on its own disk.', fr: '**Tri.** Chaque mapper trie ce qu’il a trouvé et le range par reducer sur son propre disque.' }, run: async () => { await s.wait(400); maps.forEach((m, i) => m.say(`Map ${i + 1}\n${[...data[i]].sort().join(' ')}`).cls('good')); } },
            { say: { en: '**Shuffle.** The key works like an address. Every `/a` goes to reducer 1, `/b` and `/c` to reducer 2.', fr: '**Shuffle.** La clé sert d’adresse. Tous les `/a` vont au reducer 1, `/b` et `/c` au reducer 2.' }, run: async () => { await Promise.all(maps.flatMap((m, i) => data[i].map(k => s.fly(m, reds[to(k)], k, 1500)))); reds[0].say('Reduce 1\n/a /a /a'); reds[1].say('Reduce 2\n/b /b /c'); } },
            { say: { en: '**Reduce.** Equal keys arrive side by side, so counting is easy. To rank the pages, you would add a second job.', fr: '**Reduce.** Les clés égales arrivent côte à côte : compter est facile. Pour classer les pages, il faudrait un second job.' }, run: async () => { await Promise.all(reds.map((r, i) => s.fly(r, out[i], '=', 700))); out[0].say('/a 3').cls('off', false).cls('good'); out[1].say('/b 2\n/c 1').cls('off', false).cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What makes all records with the same key end up at the same reducer?', fr: 'Qu’est-ce qui fait que tous les enregistrements d’une même clé arrivent au même reducer ?' },
        options: [{ en: 'The framework picks the reducer from a hash of the key', fr: 'Le framework choisit le reducer d’après un hash de la clé' }, { en: 'The mappers talk to each other and agree', fr: 'Les mappers se parlent et se mettent d’accord' }, { en: 'The shuffle spreads them at random', fr: 'Le shuffle les répartit au hasard' }],
        answer: 0,
        why: { en: 'The same key always gives the same hash, so it always leads to the same reducer. The shuffle has no randomness.', fr: 'Une même clé donne toujours le même hash, donc toujours le même reducer. Le shuffle n’a rien d’aléatoire.' },
      },
      cards: [
        { id: 'yours', q: { en: 'Which parts of a MapReduce job do you write yourself?', fr: 'Quelles parties d’un job MapReduce écrivez-vous vous-même ?' }, a: { en: 'The mapper and the reducer. Sorting and moving data between them is done for you.', fr: 'Le mapper et le reducer. Le tri et le transfert des données entre les deux sont faits pour vous.' } },
        { id: 'locality', q: { en: 'What does “putting the computation near the data” mean?', fr: 'Que veut dire « amener le calcul près des données » ?' }, a: { en: 'Running a mapper on a machine that already stores its input, so the big file need not cross the network.', fr: 'Lancer un mapper sur une machine qui stocke déjà son entrée, pour que le gros fichier ne traverse pas le réseau.' } },
        { id: 'next-job', q: { en: 'Why can the second job of a workflow not start early?', fr: 'Pourquoi le deuxième job d’un workflow ne peut-il pas commencer en avance ?' }, a: { en: 'A job’s output is only valid once the job has fully succeeded.', fr: 'La sortie d’un job n’est valide qu’une fois le job entièrement réussi.' } },
      ],
    },
    {
      id: 'joining-in-reducers', p: [403, 408],
      parent: 'mapreduce-steps', link: { en: 'the same sorting also joins data', fr: 'le même tri sert à joindre' },
      title: { en: 'To join data, bring it to the same place', fr: 'Pour joindre des données, amenez-les au même endroit' },
      line: {
        en: 'Do not phone a database for every record. Sort both sides by the same key and let them **meet in a reducer**. Then watch out for celebrities.',
        fr: 'N’appelez pas une base pour chaque enregistrement. Triez les deux côtés selon la même clé et laissez-les **se retrouver dans un reducer**. Puis méfiez-vous des célébrités.',
      },
      story: {
        en: ['A teacher has a pile of drawings with only a number on each, and a list that says which number is which child. She could walk to the office for every drawing. That is slow.',
          'Better: sort the drawings by number, sort the list by number, and go down both together. Drawing 12 meets child 12. No walking.',
          'One snag. If one child made ten thousand drawings, whoever handles that number is stuck while everyone else is done. So you **share that one pile** and give each helper a copy of the child’s name.'],
        fr: ['Une maîtresse a une pile de dessins qui ne portent qu’un numéro, et une liste qui dit quel numéro est quel enfant. Elle pourrait aller au bureau pour chaque dessin. C’est lent.',
          'Mieux : trier les dessins par numéro, trier la liste par numéro, et parcourir les deux ensemble. Le dessin 12 rencontre l’enfant 12. Plus aucun trajet.',
          'Un seul hic. Si un enfant a fait dix mille dessins, la personne chargée de ce numéro est coincée alors que tous les autres ont fini. Alors on **partage cette pile-là** et on donne à chacun une copie du nom de l’enfant.'],
      },
      terms: ['sort-merge-join', 'sessionization', 'linchpin-hot-key', 'shuffle'],
      ideas: [
        { group: { en: 'The naive way', fr: 'La façon naïve' }, p: [404, 405],
          label: { en: 'Asking a remote database is too slow', fr: 'Interroger une base distante est trop lent' },
          text: { en: 'One network trip per event limits speed, may swamp the database, and the answers can change midway. Copy the user database next to the events instead.', fr: 'Un aller-retour réseau par événement limite la vitesse, peut noyer la base, et les réponses peuvent changer en cours de route. Copiez plutôt la base des utilisateurs à côté des événements.' },
          quote: { en: 'Making random-access requests over the network for every record you want to process is too slow.', fr: 'Faire une requête réseau pour chaque enregistrement à traiter est trop lent.' } },
        { group: { en: 'The sort-merge way', fr: 'La jointure par tri-fusion' }, p: 406,
          label: { en: 'Both sides meet at one reducer', fr: 'Les deux côtés se retrouvent au même reducer' },
          text: { en: 'Mappers emit the user ID as the key for events and for profiles. The reducer gets the profile first, then that user’s events, and holds only one user in memory.', fr: 'Les mappers émettent l’identifiant de l’utilisateur comme clé, pour les événements comme pour les profils. Le reducer reçoit d’abord le profil, puis les événements, et ne garde qu’un utilisateur en mémoire.' },
          quote: { en: 'all the necessary data to perform the join operation for a particular user ID is brought together in the same place', fr: 'toutes les données nécessaires à la jointure pour un utilisateur donné sont réunies au même endroit' } },
        { group: { en: 'The sort-merge way', fr: 'La jointure par tri-fusion' }, p: 406,
          label: { en: 'The key is like a postal address', fr: 'La clé est comme une adresse postale' },
          text: { en: 'Emitting a key is like sending a message to it. The framework handles the network and the retries, so your code stays simple.', fr: 'Émettre une clé revient à lui envoyer un message. Le framework gère le réseau et les nouvelles tentatives : votre code reste simple.' },
          quote: { en: 'the key acts like the destination address to which the value should be delivered', fr: 'la clé joue le rôle de l’adresse où la valeur doit être livrée' } },
        { group: { en: 'The sort-merge way', fr: 'La jointure par tri-fusion' }, p: 407,
          label: { en: 'Grouping works the same way', fr: 'Regrouper marche pareil' },
          text: { en: 'Counts, sums and top lists use the grouping key as the key. Sessionization does this to follow one visitor whose clicks are scattered over many servers’ logs.', fr: 'Totaux, sommes et classements utilisent la clé de regroupement comme clé. La sessionisation suit ainsi un visiteur dont les clics sont dispersés dans les logs de plusieurs serveurs.' },
          quote: { en: 'grouping and joining look quite similar when implemented on top of MapReduce', fr: 'regrouper et joindre se ressemblent beaucoup quand on les fait avec MapReduce' } },
        { group: { en: 'When one key is huge', fr: 'Quand une clé est énorme' }, p: 407,
          label: { en: 'A hot key holds everyone up', fr: 'Une clé chaude bloque tout le monde' },
          text: { en: 'Most users have a few hundred contacts; a celebrity may have millions of followers. The unlucky reducer runs long, and the next job waits for it.', fr: 'La plupart des gens ont quelques centaines de contacts ; une célébrité peut avoir des millions d’abonnés. Le reducer malchanceux traîne, et le job suivant l’attend.' },
          quote: { en: 'any subsequent jobs must wait for the slowest reducer to complete before they can start', fr: 'les jobs suivants doivent attendre la fin du reducer le plus lent pour pouvoir commencer' } },
        { group: { en: 'When one key is huge', fr: 'Quand une clé est énorme' }, p: 408,
          label: { en: 'Split the hot key, copy the other side', fr: 'Diviser la clé chaude, copier l’autre côté' },
          text: { en: 'Pig’s skewed join finds hot keys by sampling, then sends their records to several reducers at random. The matching profile must be copied to each. For totals, group in two stages.', fr: 'Le skewed join de Pig repère les clés chaudes par échantillonnage, puis envoie leurs enregistrements à plusieurs reducers au hasard. Le profil correspondant doit être copié à chacun. Pour un total, on regroupe en deux étapes.' },
          quote: { en: 'spreads the work of handling the hot key over several reducers, which allows it to be parallelized better', fr: 'répartit le travail de la clé chaude sur plusieurs reducers, ce qui permet de mieux le paralléliser' } },
      ],
      scene: {
        title: { en: 'Events and users meet in reducers, until a celebrity shows up', fr: 'Événements et utilisateurs se retrouvent dans les reducers, jusqu’à l’arrivée d’une célébrité' },
        setup(s) {
          const ev = s.box(10, 30, 84, 52, { en: 'Events', fr: 'Événe-\nments' }), us = s.db(10, 148, 84, 62, { en: 'Users', fr: 'Utilisa-\nteurs' });
          const r = [0, 1, 2].map(i => s.box(236, 14 + i * 76, 112, 54));
          r.forEach(x => { s.line(ev, x); s.line(us, x); });
          const paint = (n, hot) => r.forEach((x, i) => x.say({ en: `Reducer ${i + 1}\n${n[i]} events`, fr: `Reducer ${i + 1}\n${n[i]} évén.` }).cls('bad', hot === i).cls('good', hot !== i && n[i] > 0));
          paint([0, 0, 0]);
          s.say({ en: 'Each parcel carries a user number, and the number decides the reducer. (Sample values.)', fr: 'Chaque colis porte un numéro d’utilisateur, et ce numéro décide du reducer. (Valeurs d’exemple.)' });
          s.button({ en: 'Join ordinary users', fr: 'Joindre des utilisateurs ordinaires' }, async () => {
            paint([0, 0, 0]);
            await Promise.all(r.map((x, i) => s.fly(us, x, { en: `user ${i + 1}`, fr: `util. ${i + 1}` })));
            for (let k = 1; k < 3; k++) { await Promise.all(r.map((x, i) => s.fly(ev, x, { en: `click ${i + 1}`, fr: `clic ${i + 1}` }, 700))); paint([k, k, k]); }
            s.say({ en: 'Profile and clicks of the same user meet in one reducer. The work is shared evenly.', fr: 'Le profil et les clics d’un même utilisateur se retrouvent dans un reducer. Le travail est bien réparti.' });
          });
          s.button({ en: 'A celebrity arrives', fr: 'Une célébrité arrive' }, async () => {
            paint([0, 0, 0]);
            for (let k = 1; k <= 6; k++) { await s.fly(ev, r[0], 'star', 380); paint([k * 100, 2, 2], 0); }
            s.say({ en: 'Same key, same reducer: reducer 1 gets it all. The other two are done, but the job is not. Everything waits.', fr: 'Même clé, même reducer : le reducer 1 reçoit tout. Les deux autres ont fini, mais pas le job. Tout attend.' });
          });
          s.button({ en: 'Spread the hot key', fr: 'Répartir la clé chaude' }, async () => {
            paint([0, 0, 0]);
            await Promise.all(r.map(x => s.fly(us, x, 'star')));
            for (let k = 1; k <= 2; k++) { await Promise.all(r.map(x => s.fly(ev, x, 'star', 700))); paint([k * 100, k * 100, k * 100]); }
            s.say({ en: 'The celebrity’s events go to several reducers. The price: her profile must be copied to each of them.', fr: 'Les événements de la célébrité vont à plusieurs reducers. Le prix : son profil doit être copié dans chacun.' });
          });
        },
      },
      quiz: {
        q: { en: 'Your join is slow: every reducer finished except one, which is still working. What is the likely cause?', fr: 'Votre jointure est lente : tous les reducers ont fini sauf un, qui travaille encore. Quelle est la cause probable ?' },
        options: [{ en: 'The mappers forgot to sort', fr: 'Les mappers ont oublié de trier' }, { en: 'There are too many different keys', fr: 'Il y a trop de clés différentes' }, { en: 'One hot key sent it far more records', fr: 'Une clé chaude lui a envoyé bien plus d’enregistrements' }],
        answer: 2,
        why: { en: 'All records of a key go to the same reducer. A key with a huge amount of data creates skew.', fr: 'Tous les enregistrements d’une clé vont au même reducer. Une clé énorme crée un déséquilibre.' },
      },
      cards: [
        { id: 'no-remote', q: { en: 'In a batch join, why copy the user database instead of querying it?', fr: 'Dans une jointure batch, pourquoi copier la base des utilisateurs au lieu de l’interroger ?' }, a: { en: 'A network request per record is too slow, may overload the database, and its data can change during the job.', fr: 'Une requête réseau par enregistrement est trop lente, peut surcharger la base, et ses données peuvent changer pendant le job.' } },
        { id: 'memory', q: { en: 'Why does a sort-merge join need so little memory?', fr: 'Pourquoi une jointure par tri-fusion demande-t-elle si peu de mémoire ?' }, a: { en: 'Records arrive sorted by key, so the reducer keeps only one user record in memory at a time.', fr: 'Les enregistrements arrivent triés par clé : le reducer ne garde qu’un utilisateur en mémoire à la fois.' } },
        { id: 'hot-key-price', q: { en: 'What is the cost of spreading a hot key over several reducers in a join?', fr: 'Que coûte la répartition d’une clé chaude sur plusieurs reducers dans une jointure ?' }, a: { en: 'The matching records from the other side must be copied to all of those reducers.', fr: 'Les enregistrements correspondants de l’autre côté doivent être copiés vers tous ces reducers.' } },
      ],
    },
    {
      id: 'joining-in-mappers', p: [408, 410],
      parent: 'joining-in-reducers', link: { en: 'sorting is costly, so', fr: 'trier coûte cher, donc' },
      title: { en: 'Know your data and you can skip the sort', fr: 'Connaissez vos données et vous éviterez le tri' },
      line: {
        en: 'If one side is small, or both are cut the same way, mappers can join on their own: **no reducers, no sorting**.',
        fr: 'Si un côté est petit, ou si les deux sont découpés pareil, les mappers peuvent joindre seuls : **ni reducers, ni tri**.',
      },
      story: {
        en: ['You are sorting letters for a small village. The address list fits on one page, so every helper gets a photocopy and works alone. That is a **broadcast** join.',
          'For a whole country, the list no longer fits in one pair of hands. So you cut it: this helper gets the numbers ending in 1, and only the letters ending in 1. That is a **partitioned** join.',
          'It is quick, but only because you knew something about the pile before you began.'],
        fr: ['Vous triez le courrier d’un petit village. La liste des adresses tient sur une page : chacun reçoit une photocopie et travaille seul. C’est une jointure **broadcast**.',
          'Pour tout un pays, la liste ne tient plus dans une seule paire de mains. Alors on la coupe : cette personne reçoit les numéros finissant par 1, et seulement les lettres finissant par 1. C’est une jointure **partitionnée**.',
          'C’est rapide, mais seulement parce que vous saviez quelque chose du tas avant de commencer.'],
      },
      terms: ['broadcast-hash-join', 'partitioned-hash-join', 'sort-merge-join'],
      ideas: [
        { group: { en: 'The trade', fr: 'Le compromis' }, p: 408,
          label: { en: 'Reduce side: always works, costs more', fr: 'Côté reduce : marche toujours, coûte plus' },
          text: { en: 'You need to know nothing about the input. But sorting, copying and merging can be quite expensive, and data may hit the disk several times.', fr: 'Pas besoin de savoir quoi que ce soit sur l’entrée. Mais trier, copier et fusionner peut coûter assez cher, et les données peuvent passer plusieurs fois par le disque.' },
          quote: { en: 'you do not need to make any assumptions about the input data', fr: 'vous n’avez besoin de faire aucune hypothèse sur les données d’entrée' } },
        { group: { en: 'The trade', fr: 'Le compromis' }, p: 410,
          label: { en: 'Map side: faster, if you know the layout', fr: 'Côté map : plus rapide, si vous connaissez le rangement' },
          text: { en: 'You must know the size, the number of partitions and the sort key. In Hadoop, HCatalog and the Hive metastore often keep track of this.', fr: 'Il faut connaître la taille, le nombre de partitions et la clé de tri. Dans Hadoop, HCatalog et le metastore de Hive gardent souvent ces informations.' },
          quote: { en: 'map-side joins also make more assumptions about the size, sorting, and partitioning of their input datasets', fr: 'les jointures côté map font aussi plus d’hypothèses sur la taille, le tri et le partitionnement de leurs données' } },
        { group: { en: 'Three map-side joins', fr: 'Trois jointures côté map' }, p: 409,
          label: { en: 'One side small: broadcast hash join', fr: 'Un côté petit : broadcast hash join' },
          text: { en: 'Every mapper loads the entire small dataset into a hash table, then scans its share of the big one. Pig, Hive, Cascading, Crunch and Impala support it.', fr: 'Chaque mapper charge tout le petit jeu de données dans une table de hachage, puis parcourt sa part du grand. Pig, Hive, Cascading, Crunch et Impala le proposent.' },
          quote: { en: 'the small dataset needs to be small enough that it can be loaded entirely into memory in each of the mappers', fr: 'le petit jeu de données doit être assez petit pour tenir entièrement en mémoire dans chaque mapper' } },
        { group: { en: 'Three map-side joins', fr: 'Trois jointures côté map' }, p: 409,
          label: { en: 'Both cut alike: partitioned hash join', fr: 'Les deux découpés pareil : partitioned hash join' },
          text: { en: 'Same key, same hash function, same number of partitions on both sides. Then slice 3 only ever needs slice 3, and each mapper loads far less.', fr: 'Même clé, même fonction de hachage, même nombre de partitions des deux côtés. La tranche 3 n’a alors besoin que de la tranche 3, et chaque mapper charge moins de données.' },
          quote: { en: 'it is sufficient for each mapper to only read one partition from each of the input datasets', fr: 'il suffit que chaque mapper lise une seule partition de chaque jeu de données' } },
        { group: { en: 'Three map-side joins', fr: 'Trois jointures côté map' }, p: 410,
          label: { en: 'Cut and sorted alike: merge join', fr: 'Découpés et triés pareil : merge join' },
          text: { en: 'If both sides are also sorted by the same key, a mapper can read them side by side. Then size no longer matters.', fr: 'Si les deux côtés sont aussi triés selon la même clé, un mapper peut les lire en parallèle. La taille n’a alors plus d’importance.' },
          quote: { en: 'it does not matter whether the inputs are small enough to fit in memory', fr: 'peu importe que les entrées soient assez petites pour tenir en mémoire' } },
      ],
      scene: {
        title: { en: 'Does the user list fit in each mapper’s memory?', fr: 'La liste des utilisateurs tient-elle dans la mémoire de chaque mapper ?' },
        setup(s) {
          s.text(180, 14, { en: 'Memory used by users in each mapper', fr: 'Mémoire prise par les utilisateurs' });
          const bars = [0, 1, 2].map(i => s.bar(40 + i * 84, 196, 52, 10, `Mapper ${i + 1}`));
          s.line({ x: 24, y: 140 }, { x: 352, y: 140 });
          s.text(314, 112, { en: 'memory\nlimit', fr: 'limite\nmémoire' });
          const mode = s.text(180, 230, '');
          let size = 5, cut = false;
          const paint = () => {
            const each = cut ? size / 3 : size, ok = each <= 10;
            bars.forEach(b => b.set(each * 5.6 > 165 ? 165 : each * 5.6).cls('bad', !ok).cls('good', ok));
            mode.say(cut ? { en: 'each loads 1 slice of 3', fr: 'chacun charge 1 tranche sur 3' } : { en: 'each loads the whole list', fr: 'chacun charge toute la liste' });
            s.say(!cut && ok ? { en: '**Broadcast hash join.** The list is small, so every mapper simply keeps a full copy. (Sample sizes.)', fr: '**Broadcast hash join.** La liste est petite : chaque mapper en garde une copie entière. (Tailles d’exemple.)' }
              : !cut ? { en: 'Too big. No mapper can hold the whole list any more. Try cutting it.', fr: 'Trop gros. Plus aucun mapper ne peut garder toute la liste. Essayez de la découper.' }
              : { en: '**Partitioned hash join.** Each mapper loads one slice, and reads only the events of the same slice.', fr: '**Partitioned hash join.** Chaque mapper charge une tranche, et ne lit que les événements de la même tranche.' });
          };
          s.range({ en: 'Number of users', fr: 'Nombre d’utilisateurs' }, 2, 28, 5, v => { size = v; paint(); });
          s.button({ en: 'Cut both sides the same way', fr: 'Découper les deux côtés pareil' }, async () => { cut = true; paint(); });
          s.button({ en: 'Do not cut', fr: 'Ne pas découper' }, async () => { cut = false; paint(); });
        },
      },
      quiz: {
        q: { en: 'You join billions of clicks with a list of 200 countries. Which join fits best?', fr: 'Vous joignez des milliards de clics avec une liste de 200 pays. Quelle jointure convient le mieux ?' },
        options: [{ en: 'Broadcast hash join', fr: 'Broadcast hash join' }, { en: 'Sort-merge join in the reducers', fr: 'Jointure par tri-fusion dans les reducers' }, { en: 'A remote query for each click', fr: 'Une requête distante pour chaque clic' }],
        answer: 0,
        why: { en: 'The small side fits easily in every mapper’s memory, so nothing has to be sorted or shuffled.', fr: 'Le petit côté tient sans peine dans la mémoire de chaque mapper : rien à trier ni à redistribuer.' },
      },
      cards: [
        { id: 'broadcast', q: { en: 'In a broadcast hash join, what is broadcast?', fr: 'Dans un broadcast hash join, qu’est-ce qui est diffusé ?' }, a: { en: 'The whole small dataset: every mapper reads all of it into memory.', fr: 'Le petit jeu de données en entier : chaque mapper le lit entièrement en mémoire.' } },
        { id: 'condition', q: { en: 'What must be true of both inputs for a partitioned hash join?', fr: 'Que faut-il des deux entrées pour un partitioned hash join ?' }, a: { en: 'Same key, same hash function and same number of partitions.', fr: 'Même clé, même fonction de hachage et même nombre de partitions.' } },
        { id: 'when-reduce', q: { en: 'When would you still choose a reduce-side join?', fr: 'Quand choisir quand même une jointure côté reduce ?' }, a: { en: 'When you can assume nothing about the size, order or partitioning of the data. It always works, at a higher price.', fr: 'Quand on ne peut rien supposer de la taille, de l’ordre ou du découpage des données. Elle marche toujours, mais coûte plus cher.' } },
      ],
    },
    {
      id: 'batch-outputs', p: [411, 414],
      parent: 'source-of-truth', link: { en: 'the safe way to replace copies', fr: 'remplacer les copies sans risque' },
      title: { en: 'Build a new result, then swap it in', fr: 'Construire un résultat neuf, puis l’échanger' },
      line: {
        en: 'A good batch job never edits a live database. It writes **fresh files** that replace the old ones, so any mistake can be undone.',
        fr: 'Un bon batch ne modifie jamais une base en service. Il écrit des **fichiers neufs** qui remplacent les anciens : toute erreur peut donc s’annuler.',
      },
      story: {
        en: ['A shop wants to change its window. It could swap the toys one by one while people look. Messy, and halfway through the window makes no sense.',
          'Instead, it prepares a second window behind a curtain. When it is ready, the curtain moves. **The old window is still there.**',
          'If the new one is ugly, slide the curtain back. Nothing was broken.'],
        fr: ['Un magasin veut changer sa vitrine. Il pourrait remplacer les jouets un par un devant les passants. C’est le désordre, et à mi-chemin la vitrine ne ressemble à rien.',
          'Il prépare plutôt une deuxième vitrine derrière un rideau. Quand elle est prête, on déplace le rideau. **L’ancienne vitrine est toujours là.**',
          'Si la nouvelle est laide, on remet le rideau. Rien n’est cassé.'],
      },
      terms: ['human-fault-tolerance', 'derived-data', 'mapreduce-job'],
      ideas: [
        { group: { en: 'What batch jobs make', fr: 'Ce que fabriquent les batchs' }, p: 411,
          label: { en: 'Search indexes', fr: 'Des index de recherche' },
          text: { en: 'Google first used MapReduce to build its search index, in a chain of 5 to 10 jobs. Mappers split the documents, and each reducer builds the index for its share.', fr: 'Google a d’abord utilisé MapReduce pour construire son index de recherche, en 5 à 10 jobs enchaînés. Les mappers répartissent les documents, et chaque reducer construit l’index de sa part.' },
          quote: { en: 'Google’s original use of MapReduce was to build indexes for its search engine', fr: 'Google a d’abord utilisé MapReduce pour construire les index de son moteur de recherche' } },
        { group: { en: 'What batch jobs make', fr: 'Ce que fabriquent les batchs' }, p: 412,
          label: { en: 'Databases to look things up', fr: 'Des bases à consulter' },
          text: { en: 'Suggested friends for a user, related products for a product, the results of machine learning. A web application then has to read them.', fr: 'Des amis suggérés pour un utilisateur, des produits proches d’un autre, les résultats du machine learning. Une application web doit ensuite pouvoir les lire.' },
          quote: { en: 'The output of those batch jobs is often some kind of database', fr: 'Le résultat de ces jobs est souvent une sorte de base de données' } },
        { group: { en: 'How to deliver them', fr: 'Comment les livrer' }, p: [412, 413],
          label: { en: 'Do not write into the live database', fr: 'Ne pas écrire dans la base en service' },
          text: { en: 'One request per record is very slow, many parallel tasks can overwhelm the database, and a half-finished job leaves results others can see.', fr: 'Une requête par enregistrement est très lente, de nombreuses tâches parallèles peuvent noyer la base, et un job à moitié fini laisse des résultats visibles par d’autres.' },
          quote: { en: 'writing to an external system from inside a job produces externally visible side effects that cannot be hidden in this way', fr: 'écrire dans un système externe depuis un job produit des effets visibles de l’extérieur, que l’on ne peut pas cacher ainsi' } },
        { group: { en: 'How to deliver them', fr: 'Comment les livrer' }, p: 413,
          label: { en: 'Build files, load in bulk, switch', fr: 'Créer des fichiers, charger en bloc, basculer' },
          text: { en: 'Voldemort keeps answering from the old files while the new ones are copied, then switches in one go. If something goes wrong, it switches back.', fr: 'Voldemort continue de répondre avec les anciens fichiers pendant la copie des nouveaux, puis bascule d’un coup. En cas de problème, il revient en arrière.' },
          quote: { en: 'build a brand-new database inside the batch job and write it as files to the job’s output directory', fr: 'construire une base toute neuve dans le job et l’écrire sous forme de fichiers dans son dossier de sortie' } },
        { group: { en: 'Why it is so forgiving', fr: 'Pourquoi c’est si indulgent' }, p: 414,
          label: { en: 'A bug can be undone', fr: 'Un bug peut s’annuler' },
          text: { en: 'Go back to the old code and run again, or point to the old output. In a read-write database, old code does not repair the bad data already written.', fr: 'Revenez à l’ancien code et relancez, ou pointez vers l’ancien résultat. Dans une base en lecture-écriture, l’ancien code ne répare pas les mauvaises données déjà écrites.' },
          quote: { en: 'rolling back the code will do nothing to fix the data in the database', fr: 'revenir à l’ancien code ne corrigera en rien les données dans la base' } },
        { group: { en: 'Why it is so forgiving', fr: 'Pourquoi c’est si indulgent' }, p: 414,
          label: { en: 'Failed tasks can simply run again', fr: 'Une tâche échouée se relance simplement' },
          text: { en: 'The inputs never change and a failed task’s output is thrown away, so running it again does no harm. A real bug keeps crashing, and the job stops after a few tries.', fr: 'Les entrées ne changent jamais et la sortie d’une tâche échouée est jetée : la relancer est sans danger. Un vrai bug, lui, plante à chaque fois, et le job s’arrête après quelques essais.' },
          quote: { en: 'automatic retry is only safe because inputs are immutable and outputs from failed tasks are discarded', fr: 'la relance automatique n’est sûre que parce que les entrées sont immuables et que les sorties des tâches échouées sont jetées' } },
      ],
      scene: {
        title: { en: 'Two ways to deliver a batch result to a live site', fr: 'Deux façons de livrer un résultat batch à un site en service' },
        setup(s) {
          const job = s.box(8, 92, 76, 56, { en: 'Batch\njob', fr: 'Job\nbatch' });
          const slot = [s.db(158, 24, 92, 66), s.db(158, 150, 92, 66)], user = s.user(312, 94, { en: 'Client', fr: 'Client' });
          slot.forEach(x => { s.line(job, x); s.line(x, user); });
          const ver = [1, 0]; let live = 0;
          const paint = () => slot.forEach((x, i) => x.cls('bad', false).cls('good', i === live).cls('off', i !== live).say(ver[i] ? { en: `Files v${ver[i]}\n${i === live ? 'live' : 'spare'}`, fr: `Fichiers v${ver[i]}\n${i === live ? 'en service' : 'en réserve'}` } : { en: 'empty', fr: 'vide' }));
          const read = async () => { await s.fly(user, slot[live], '?', 500); await s.fly(slot[live], user, `v${ver[live]}`, 500); };
          paint();
          s.say({ en: 'The site is reading v1. The batch job has a new result. How do you deliver it?', fr: 'Le site lit la v1. Le batch a un nouveau résultat. Comment le livrer ?' });
          s.button({ en: 'Write record by record', fr: 'Écrire ligne par ligne' }, async () => {
            paint();
            const w = async i => { await s.wait(i * 280); await s.fly(job, slot[live], 'row', 600); };
            slot[live].cls('good', false).cls('bad').say({ en: 'half old\nhalf new', fr: 'mi-ancien\nmi-neuf' });
            await Promise.all([0, 1, 2, 3, 4, 5].map(w)); await s.fly(user, slot[live], '?', 1300);
            s.say({ en: 'Slow, and the busy database struggles to answer the client. If the job dies now, a half-finished result is visible to all. (Then try the other way.)', fr: 'C’est lent, et la base débordée peine à répondre au client. Si le job meurt maintenant, un résultat à moitié fini est visible de tous. (Essayez ensuite l’autre façon.)' });
          });
          s.button({ en: 'Build files, then switch', fr: 'Créer des fichiers, puis basculer' }, async () => {
            paint(); const n = 1 - live, v = Math.max(...ver) + 1;
            await Promise.all([s.fly(job, slot[n], { en: 'files', fr: 'fichiers' }, 1000), read()]);
            ver[n] = v; live = n; paint(); await read();
            s.say({ en: `The old files answered during the copy. Then one switch, and everyone reads v${v}.`, fr: `Les anciens fichiers ont répondu pendant la copie. Puis une seule bascule, et tout le monde lit la v${v}.` });
          });
          s.button({ en: 'Oops, a bug: go back', fr: 'Oups, un bug : revenir' }, async () => {
            if (!ver[1 - live]) return s.say({ en: 'There is nothing to go back to yet. Build new files first.', fr: 'Il n’y a encore rien vers quoi revenir. Créez d’abord de nouveaux fichiers.' });
            live = 1 - live; paint(); await read();
            s.say({ en: `Back to v${ver[live]} at once. The other files were still there, untouched.`, fr: `Retour immédiat à la v${ver[live]}. Les autres fichiers étaient toujours là, intacts.` });
          });
        },
      },
      quiz: {
        q: { en: 'Why is it safe for the framework to run a failed task again automatically?', fr: 'Pourquoi le framework peut-il relancer sans risque une tâche échouée ?' },
        options: [{ en: 'Failed tasks are rare', fr: 'Les tâches échouées sont rares' }, { en: 'Its input is unchanged and its failed output is thrown away', fr: 'Son entrée n’a pas changé et sa sortie ratée est jetée' }, { en: 'The database undoes its writes', fr: 'La base annule ses écritures' }],
        answer: 1,
        why: { en: 'Same input, no leftovers. If a task wrote directly to an outside database, this would no longer hold.', fr: 'Même entrée, aucun reste. Si une tâche écrivait directement dans une base externe, ce ne serait plus vrai.' },
      },
      cards: [
        { id: 'three-reasons', q: { en: 'Give three reasons not to write from a batch job into a live database.', fr: 'Donnez trois raisons de ne pas écrire depuis un batch dans une base en service.' }, a: { en: 'A request per record is slow, parallel tasks can overwhelm the database, and partial results become visible.', fr: 'Une requête par enregistrement est lente, les tâches parallèles peuvent noyer la base, et des résultats partiels deviennent visibles.' } },
        { id: 'rollback', q: { en: 'Buggy code wrote bad data. Why is that easier to fix with batch output than in a read-write database?', fr: 'Un code bogué a écrit de mauvaises données. Pourquoi est-ce plus simple à réparer avec un batch que dans une base en lecture-écriture ?' }, a: { en: 'The input is untouched: rerun the old code, or switch back to the old output. In a database the bad data stays.', fr: 'L’entrée est intacte : relancez l’ancien code, ou revenez à l’ancien résultat. Dans une base, les mauvaises données restent.' } },
      ],
    },
    {
      id: 'hadoop-versus-mpp', p: [414, 417],
      parent: 'mapreduce-steps', link: { en: 'unlike a parallel database', fr: 'à la différence d’une base parallèle' },
      title: { en: 'Store it raw first, decide what it means later', fr: 'Stocker d’abord brut, décider du sens plus tard' },
      line: {
        en: 'MPP databases are finely tuned for SQL. Hadoop is more like an **operating system** that takes any file and runs any program.',
        fr: 'Les bases MPP sont finement réglées pour SQL. Hadoop ressemble plutôt à un **système d’exploitation** qui accepte tout fichier et lance tout programme.',
      },
      story: {
        en: ['One kitchen has a strict cook. Every vegetable must be washed, cut and put in the right drawer before it comes in. Cooking is then very fast, but only from her menu.',
          'The other kitchen has a huge cold room. Drop anything there, straight from the market. Whoever cooks later does the cleaning, in their own way.',
          'The first is a **tuned database**. The second is **Hadoop**. Many big houses use both.'],
        fr: ['Une cuisine a une cheffe stricte. Chaque légume doit être lavé, coupé et mis dans le bon tiroir avant d’entrer. Cuisiner est ensuite très rapide, mais seulement selon son menu.',
          'L’autre cuisine a une immense chambre froide. On y dépose tout, directement du marché. Celui qui cuisinera plus tard fera le nettoyage, à sa façon.',
          'La première est une **base bien réglée**. La seconde est **Hadoop**. Beaucoup de grandes maisons utilisent les deux.'],
      },
      terms: ['mpp-database', 'data-lake', 'hdfs'],
      ideas: [
        { group: { en: 'Two different tools', fr: 'Deux outils différents' }, p: 415,
          label: { en: 'The algorithms were not new', fr: 'Les algorithmes n’étaient pas nouveaux' },
          text: { en: 'Parallel databases such as Teradata had these joins over a decade earlier. What differed was the freedom to run any program.', fr: 'Des bases parallèles comme Teradata avaient ces jointures plus de dix ans avant. La différence, c’est la liberté de lancer n’importe quel programme.' },
          quote: { en: 'something much more like a general-purpose operating system that can run arbitrary programs', fr: 'quelque chose qui ressemble bien plus à un système d’exploitation généraliste, capable de lancer n’importe quel programme' } },
        { group: { en: 'Storing', fr: 'Stocker' }, p: 415,
          label: { en: 'Raw and now beats perfect and late', fr: 'Brut maintenant vaut mieux que parfait trop tard' },
          text: { en: 'MPP databases typically want careful modelling before any import. HDFS takes bytes of any kind: text, images, sensor readings. In practice, having the data quickly is often worth more.', fr: 'Les bases MPP demandent en général de tout modéliser avant l’import. HDFS accepte des octets de toute sorte : texte, images, mesures de capteurs. En pratique, avoir vite les données vaut souvent plus.' },
          quote: { en: 'collecting data in its raw form, and worrying about schema design later, allows the data collection to be speeded up', fr: 'rassembler les données brutes, et s’occuper du schéma plus tard, permet d’accélérer la collecte' } },
        { group: { en: 'Storing', fr: 'Stocker' }, p: [415, 416],
          label: { en: 'The reader does the cleaning', fr: 'C’est le lecteur qui nettoie' },
          text: { en: 'Someone must still make sense of the data; that work moves to the consumer. It lets each team shape it differently. The book’s joke name: the sushi principle, “raw data is better”.', fr: 'Il faut toujours donner un sens aux données ; ce travail passe à celui qui les lit. Chaque équipe peut ainsi les préparer à sa façon. Le livre cite un nom amusant : le principe du sushi, « les données crues sont meilleures ».' },
          quote: { en: 'the interpretation of the data becomes the consumer’s problem', fr: 'l’interprétation des données devient le problème du consommateur' } },
        { group: { en: 'Processing', fr: 'Traiter' }, p: 416,
          label: { en: 'SQL is great, but not for everything', fr: 'SQL est excellent, mais pas pour tout' },
          text: { en: 'An MPP database is tuned as a whole and very fast on the queries it was made for. Machine learning, image analysis or ranking a search index most likely need real code.', fr: 'Une base MPP est réglée comme un tout et très rapide sur les requêtes prévues. Le machine learning, l’analyse d’images ou le classement d’un index de recherche demandent très probablement du vrai code.' },
          quote: { en: 'not all kinds of processing can be sensibly expressed as SQL queries', fr: 'tous les traitements ne peuvent pas raisonnablement s’exprimer en requêtes SQL' } },
        { group: { en: 'Processing', fr: 'Traiter' }, p: 417,
          label: { en: 'Many engines, one shared pile of files', fr: 'Plusieurs moteurs, un même tas de fichiers' },
          text: { en: 'HBase, Impala and MapReduce are very different, yet can live on the same cluster and use the same files. Nothing has to be moved from system to system.', fr: 'HBase, Impala et MapReduce sont très différents, mais peuvent vivre sur le même cluster et utiliser les mêmes fichiers. Rien à déplacer d’un système à l’autre.' },
          quote: { en: 'Not having to move data around makes it a lot easier to derive value from the data', fr: 'Ne pas avoir à déplacer les données facilite beaucoup leur exploitation' } },
      ],
      scene: {
        title: { en: 'Model the data before loading it, or dump it raw?', fr: 'Modéliser avant de charger, ou déposer brut ?' },
        setup(s) {
          const items = [{ en: 'Tables', fr: 'Tables' }, { en: 'Logs', fr: 'Logs' }, { en: 'Sensors', fr: 'Capteurs' }].map((n, i) => s.box(6, 40 + i * 62, 72, 42, n));
          const model = s.box(128, 24, 84, 52, { en: 'Design\na model', fr: 'Créer un\nmodèle' }, 'off');
          const mpp = s.db(254, 14, 98, 72, { en: 'MPP\ndatabase', fr: 'Base\nMPP' }), hdfs = s.db(254, 146, 98, 72, 'HDFS');
          const team = s.user(286, 91, { en: 'Analyst', fr: 'Analyste' });
          items.forEach(i => { s.line(i, model); s.line(i, hdfs); }); s.line(model, mpp);
          let m = 0, h = 0;
          s.say({ en: 'Three kinds of data arrive. Load them one way, then the other, then use them.', fr: 'Trois sortes de données arrivent. Chargez-les d’une façon, puis de l’autre, puis utilisez-les.' });
          s.button({ en: 'Load into MPP', fr: 'Charger dans la base MPP' }, async () => {
            model.cls('off', false).cls('on');
            for (const i of items) { await s.fly(i, model, '?', 500); await s.wait(250); await s.fly(model, mpp, { en: 'clean', fr: 'propre' }, 450); }
            m = 1; model.cls('on', false); mpp.cls('good').say({ en: 'MPP\n3 clean', fr: 'MPP\n3 propres' });
            s.say({ en: 'Each kind had to be modelled before it got in. The result is tidy, but collecting is slower.', fr: 'Il a fallu modéliser chaque sorte avant de la faire entrer. C’est bien rangé, mais la collecte est plus lente.' });
          });
          s.button({ en: 'Dump into HDFS', fr: 'Déposer dans HDFS' }, async () => {
            await Promise.all(items.map(i => s.fly(i, hdfs, { en: 'raw', fr: 'brut' }, 900)));
            h = 1; hdfs.cls('good').say({ en: 'HDFS\n3 raw', fr: 'HDFS\n3 bruts' });
            s.say({ en: 'All three land at once, as they are. The question “what does this mean?” is put off, not removed.', fr: 'Les trois arrivent d’un coup, tels quels. La question « que veulent dire ces données ? » est repoussée, pas supprimée.' });
          });
          s.button({ en: 'Use the data', fr: 'Utiliser les données' }, async () => {
            if (!m && !h) return s.say({ en: 'Nothing is stored yet.', fr: 'Rien n’est encore stocké.' });
            if (m) await s.fly(mpp, team, 'SQL', 900);
            if (h) { await s.fly(hdfs, team, { en: 'raw', fr: 'brut' }, 900); team.cls('on'); await s.wait(700); team.cls('on', false); }
            s.say(h ? { en: 'With raw files, the reader does the interpreting. In return, each team can shape the data its own way, with any program.', fr: 'Avec des fichiers bruts, c’est le lecteur qui interprète. En échange, chaque équipe façonne les données à sa manière, avec le programme de son choix.' }
              : { en: 'The data was tidied on the way in, so an SQL query is ready to go.', fr: 'Les données ont été rangées à l’entrée : une requête SQL peut partir tout de suite.' });
          });
        },
      },
      quiz: {
        q: { en: 'With a “data lake”, who has to work out what the data means?', fr: 'Avec un « data lake », qui doit comprendre ce que veulent dire les données ?' },
        options: [{ en: 'Whoever reads and uses the data', fr: 'Celui qui lit et utilise les données' }, { en: 'Whoever produces it, before loading', fr: 'Celui qui les produit, avant le chargement' }, { en: 'Nobody, raw data explains itself', fr: 'Personne, les données brutes s’expliquent seules' }],
        answer: 0,
        why: { en: 'Dumping raw data shifts the burden of interpretation from the producer to the consumer.', fr: 'Déposer des données brutes fait passer l’effort d’interprétation du producteur au consommateur.' },
      },
      cards: [
        { id: 'biggest-diff', q: { en: 'What is the biggest difference between MPP databases and Hadoop?', fr: 'Quelle est la plus grande différence entre les bases MPP et Hadoop ?' }, a: { en: 'MPP databases focus on analytic SQL queries. Hadoop can run arbitrary programs over any files.', fr: 'Les bases MPP se concentrent sur les requêtes SQL d’analyse. Hadoop peut lancer n’importe quel programme sur n’importe quels fichiers.' } },
        { id: 'raw-first', q: { en: 'Why might you dump raw data before designing a schema?', fr: 'Pourquoi déposer des données brutes avant de concevoir un schéma ?' }, a: { en: 'Collection goes faster, and different teams can later transform the same data for different purposes.', fr: 'La collecte va plus vite, et différentes équipes pourront transformer les mêmes données pour des besoins différents.' } },
      ],
    },
    {
      id: 'google-killed-tasks', kind: 'case', p: [417, 418],
      parent: 'hadoop-versus-mpp', link: { en: 'they also handle crashes differently', fr: 'les pannes aussi sont gérées autrement' },
      title: { en: 'Why Google’s MapReduce shrugs off killed tasks', fr: 'Pourquoi le MapReduce de Google encaisse les tâches tuées' },
      line: {
        en: 'MapReduce writes so much to disk because at Google its tasks were often **stopped on purpose**, to make room for more important work.',
        fr: 'MapReduce écrit autant sur disque parce que, chez Google, ses tâches étaient souvent **arrêtées exprès**, pour laisser la place à plus important.',
      },
      story: {
        en: ['Machines do fail, but not very often. So why does MapReduce pay so much, in time and in disk writes, to survive a failed task?',
          'The answer lies in where it was born. At Google, online services and batch jobs share the same machines. Every task has a priority, and higher priority costs more.',
          'When an important service needs more room, a low-priority task on that machine can simply be **stopped**. Batch jobs run at low priority. In the book’s words, they “pick up the scraps under the table”.',
          'A MapReduce task that runs for an hour has about a **5% risk** of being stopped this way. That is more than ten times the risk from hardware trouble, reboots and other causes.',
          'With 100 tasks of 10 minutes each, the risk that at least one is stopped is **over 50%**. Starting the whole job again each time would be a waste, so MapReduce repeats only the lost task.'],
        fr: ['Les machines tombent en panne, mais pas très souvent. Alors pourquoi MapReduce paie-t-il si cher, en temps et en écritures disque, pour survivre à une tâche perdue ?',
          'La réponse est dans son lieu de naissance. Chez Google, services en ligne et jobs batch partagent les mêmes machines. Chaque tâche a une priorité, et une priorité plus haute coûte plus cher.',
          'Quand un service important a besoin de place, une tâche peu prioritaire de la même machine peut être simplement **arrêtée**. Les batchs tournent en basse priorité. Selon l’image du livre, ils ramassent les miettes sous la table.',
          'Une tâche MapReduce qui dure une heure a environ **5 % de risque** d’être arrêtée ainsi. C’est plus de dix fois le risque lié au matériel, aux redémarrages et aux autres causes.',
          'Avec 100 tâches de 10 minutes, le risque qu’au moins une soit arrêtée dépasse **50 %**. Tout recommencer à chaque fois serait du gâchis : MapReduce ne refait donc que la tâche perdue.'],
      },
      terms: ['task-preemption', 'mpp-database', 'mapreduce-job'],
      ideas: [
        { group: { en: 'Two ways to handle a crash', fr: 'Deux façons de gérer une panne' }, p: 417,
          label: { en: 'MPP databases start the query over', fr: 'Les bases MPP recommencent la requête' },
          text: { en: 'Most give up the whole query if a node crashes. Queries normally take seconds or minutes, so trying again is cheap. They keep data in memory to go faster.', fr: 'La plupart abandonnent toute la requête si un nœud tombe. Une requête dure normalement quelques secondes ou minutes : recommencer coûte peu. Elles gardent les données en mémoire pour aller plus vite.' },
          quote: { en: 'If a node crashes while a query is executing, most MPP databases abort the entire query', fr: 'Si un nœud tombe pendant une requête, la plupart des bases MPP abandonnent la requête entière' } },
        { group: { en: 'Two ways to handle a crash', fr: 'Deux façons de gérer une panne' }, p: 417,
          label: { en: 'MapReduce repeats one task', fr: 'MapReduce ne refait qu’une tâche' },
          text: { en: 'It suits long jobs, which are likely to lose at least one task. The price is slower work when nothing goes wrong.', fr: 'Cela convient aux jobs longs, qui perdront probablement au moins une tâche. Le prix : un travail plus lent quand tout va bien.' },
          quote: { en: 'rerunning the entire job due to a single task failure would be wasteful', fr: 'relancer tout le job à cause d’une seule tâche échouée serait du gâchis' } },
        { group: { en: 'The real reason', fr: 'La vraie raison' }, p: 418,
          label: { en: 'Killing tasks keeps machines busy', fr: 'Tuer des tâches garde les machines occupées' },
          text: { en: 'Spare capacity can be lent to batch work because it can be taken back at any moment. The machines are used better than if the two kinds of work were kept apart.', fr: 'La capacité libre peut être prêtée au batch, puisqu’on peut la reprendre à tout moment. Les machines sont mieux utilisées que si les deux types de travail étaient séparés.' },
          quote: { en: 'the freedom to arbitrarily terminate processes enables better resource utilization in a computing cluster', fr: 'la liberté d’arrêter des processus à tout moment permet de mieux utiliser les ressources d’un cluster' } },
        { group: { en: 'The real reason', fr: 'La vraie raison' }, p: 418,
          label: { en: 'Small risks add up', fr: 'Les petits risques s’additionnent' },
          text: { en: '5% an hour for one task sounds harmless. Spread a job over 100 tasks and losing one becomes more likely than not.', fr: '5 % par heure pour une tâche, cela semble inoffensif. Répartissez un job sur 100 tâches, et en perdre une devient plus probable que l’inverse.' },
          quote: { en: 'there is a risk greater than 50% that at least one task will be terminated before it is finished', fr: 'il y a plus de 50 % de risque qu’au moins une tâche soit arrêtée avant la fin' } },
        { group: { en: 'The lesson', fr: 'La leçon' }, p: 418,
          label: { en: 'A design fits its birthplace', fr: 'Une conception est faite pour son lieu de naissance' },
          text: { en: 'At the time of writing, YARN, Mesos and Kubernetes lacked general priority preemption. Where tasks are rarely stopped, MapReduce’s caution makes less sense.', fr: 'Au moment où le livre est écrit, YARN, Mesos et Kubernetes n’ont pas de préemption générale par priorité. Là où l’on arrête rarement les tâches, la prudence de MapReduce se justifie moins.' },
          quote: { en: 'In an environment where tasks are not so often terminated, the design decisions of MapReduce make less sense.', fr: 'Dans un environnement où les tâches sont moins souvent arrêtées, les choix de MapReduce ont moins de sens.' } },
      ],
      scene: {
        title: { en: 'An online service takes the place of one batch task', fr: 'Un service en ligne prend la place d’une tâche batch' },
        setup(s) {
          const t = [...Array(8)].map((_, i) => s.box(8 + (i % 4) * 88, 34 + (i >> 2) * 62, 80, 48));
          const say = (i, en, fr) => t[i].say({ en: `Task ${i + 1}\n${en}`, fr: `Tâche ${i + 1}\n${fr}` });
          s.text(180, 16, { en: 'Batch job, low priority', fr: 'Job batch, basse priorité' });
          const web = s.box(8, 176, 344, 46, { en: 'Online services, high priority', fr: 'Services en ligne, haute priorité' }, 'on');
          const all = (en, fr) => t.forEach((_, i) => say(i, en, fr));
          s.steps([
            { say: { en: 'Same machines, two kinds of work. The batch job uses whatever the online services leave.', fr: 'Mêmes machines, deux types de travail. Le batch utilise ce que les services en ligne laissent.' }, run: () => all('running', 'en cours') },
            { say: { en: 'A service suddenly needs more room. Task 6 is stopped on purpose. Nothing is broken.', fr: 'Un service a soudain besoin de place. La tâche 6 est arrêtée exprès. Rien n’est en panne.' }, run: async () => { await s.fly(web, t[5], { en: 'move!', fr: 'place !' }, 800); say(5, 'stopped', 'arrêtée'); t[5].cls('bad'); } },
            { say: { en: '**Option one:** start everything again, as most MPP databases do with a query. Fine for a short query, wasteful for a long job.', fr: '**Première option :** tout recommencer, comme la plupart des bases MPP avec une requête. Bien pour une requête courte, du gâchis pour un job long.' }, run: async () => { for (let i = 0; i < 8; i++) { say(i, 'redo', 'à refaire'); t[i].cls('bad'); await s.wait(120); } } },
            { say: { en: '**What MapReduce does:** the other seven tasks are untouched and finish their work.', fr: '**Ce que fait MapReduce :** les sept autres tâches ne sont pas touchées et finissent leur travail.' }, run: async () => { for (let i = 0; i < 8; i++) if (i !== 5) { t[i].cls('bad', false).cls('good'); say(i, 'done', 'finie'); } say(5, 'stopped', 'arrêtée'); } },
            { say: { en: 'Only task 6 runs again, from the same input. The job is complete.', fr: 'Seule la tâche 6 est relancée, avec la même entrée. Le job est terminé.' }, run: async () => { t[5].cls('bad', false); say(5, 'again', 'relancée'); await s.wait(1200); say(5, 'done', 'finie'); t[5].cls('good'); } },
            { say: { en: 'With 100 tasks of 10 minutes at Google, losing at least one had a chance **above 50%**. Repeating just that one pays off.', fr: 'Chez Google, avec 100 tâches de 10 minutes, le risque d’en perdre au moins une dépassait **50 %**. Ne refaire que celle-là est rentable.' } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why was MapReduce built to survive so many lost tasks?', fr: 'Pourquoi MapReduce a-t-il été conçu pour survivre à tant de tâches perdues ?' },
        options: [{ en: 'Google’s hardware was very unreliable', fr: 'Le matériel de Google était très peu fiable' }, { en: 'Its code was full of bugs', fr: 'Son code était plein de bugs' }, { en: 'Low-priority tasks were often stopped to free resources', fr: 'Les tâches peu prioritaires étaient souvent arrêtées pour libérer des ressources' }],
        answer: 2,
        why: { en: 'The risk of being stopped was more than ten times the risk of a hardware or machine problem.', fr: 'Le risque d’être arrêtée était plus de dix fois supérieur au risque d’un problème de matériel ou de machine.' },
      },
      cards: [
        { id: 'scraps', q: { en: 'What does Google gain by being able to stop batch tasks at any time?', fr: 'Que gagne Google à pouvoir arrêter des tâches batch à tout moment ?' }, a: { en: 'Better use of its machines: batch work fills spare capacity, which can be taken back when a service needs it.', fr: 'Une meilleure utilisation des machines : le batch remplit la capacité libre, que l’on reprend quand un service en a besoin.' } },
        { id: 'tradeoff', q: { en: 'What does task-by-task recovery cost?', fr: 'Que coûte la reprise tâche par tâche ?' }, a: { en: 'Extra overhead, so jobs run slower when nothing fails. It pays off only if tasks are lost often enough.', fr: 'Un surcoût : les jobs vont moins vite quand rien n’échoue. Ce n’est rentable que si l’on perd assez souvent des tâches.' } },
      ],
    },
    {
      id: 'dataflow-engines', p: [419, 429],
      parent: 'mapreduce-steps', link: { en: 'robust, but slow, so', fr: 'solide, mais lent, donc' },
      title: { en: 'Spark and Flink pass data along like pipes', fr: 'Spark et Flink font circuler les données comme des pipes' },
      line: {
        en: 'MapReduce saves every in-between result to disk. **Dataflow engines** see the whole journey as one job and skip the detours.',
        fr: 'MapReduce enregistre chaque résultat intermédiaire sur disque. Les **moteurs de dataflow** voient tout le trajet comme un seul job et évitent les détours.',
      },
      story: {
        en: ['Two cooks make soup. After each step, the first puts everything in jars, stores **three copies** in the cellar, and only then calls the next cook. Very safe. Very slow.',
          'In the second kitchen, the bowl passes from hand to hand. The next cook starts as soon as the first carrots arrive.',
          'If a bowl is dropped, nobody goes to the cellar. They look at **how it was made** and make that part again.'],
        fr: ['Deux équipes font de la soupe. Après chaque étape, la première met tout en bocaux, range **trois copies** à la cave, et n’appelle qu’ensuite le cuisinier suivant. Très sûr. Très lent.',
          'Dans la deuxième cuisine, le bol passe de main en main. Le suivant commence dès que les premières carottes arrivent.',
          'Si un bol tombe, personne ne descend à la cave. On regarde **comment il a été fait** et on refait cette partie.'],
      },
      terms: ['materialization', 'dataflow-engine', 'deterministic-operator'],
      ideas: [
        { group: { en: 'What slowed MapReduce', fr: 'Ce qui ralentissait MapReduce' }, p: 420,
          label: { en: 'Too much waiting and copying', fr: 'Trop d’attente et de copies' },
          text: { en: 'A job waits for the slowest task of the job before it. Mappers often just reread what a reducer wrote. And temporary files are copied to several nodes for nothing.', fr: 'Un job attend la tâche la plus lente du job précédent. Les mappers ne font souvent que relire ce qu’un reducer vient d’écrire. Et des fichiers temporaires sont copiés sur plusieurs nœuds pour rien.' },
          quote: { en: 'A MapReduce job can only start when all tasks in the preceding jobs (that generate its inputs) have completed', fr: 'Un job MapReduce ne peut commencer que quand toutes les tâches des jobs précédents (qui produisent ses entrées) sont finies' } },
        { group: { en: 'What the new engines do', fr: 'Ce que font les nouveaux moteurs' }, p: 421,
          label: { en: 'One job for the whole workflow', fr: 'Un seul job pour tout le workflow' },
          text: { en: 'Spark, Tez and Flink link flexible operators, sort only where needed, and start a step as soon as its input is ready. They usually run significantly faster.', fr: 'Spark, Tez et Flink relient des opérateurs souples, ne trient que là où il le faut et lancent une étape dès que son entrée est prête. Ils sont en général nettement plus rapides.' },
          quote: { en: 'they handle an entire workflow as one job, rather than breaking it up into independent subjobs', fr: 'ils traitent un workflow entier comme un seul job, au lieu de le couper en sous-jobs indépendants' } },
        { group: { en: 'When a machine dies', fr: 'Quand une machine meurt' }, p: 422,
          label: { en: 'Lost pieces are worked out again', fr: 'Les morceaux perdus sont recalculés' },
          text: { en: 'The engine remembers how each piece was made. Spark tracks this with resilient distributed datasets (RDDs); Flink saves checkpoints of its operators’ state.', fr: 'Le moteur retient comment chaque morceau a été fabriqué. Spark le suit avec ses RDD (resilient distributed datasets) ; Flink enregistre des checkpoints de l’état de ses opérateurs.' },
          quote: { en: 'the framework must keep track of how a given piece of data was computed', fr: 'le framework doit garder la trace de la façon dont chaque donnée a été calculée' } },
        { group: { en: 'When a machine dies', fr: 'Quand une machine meurt' }, p: 423,
          label: { en: 'So steps should be repeatable', fr: 'Les étapes doivent donc être répétables' },
          text: { en: 'If the second run gives another answer, later steps are confused and must restart too. Beware of clocks, random numbers and hash table order. If a piece was costly to compute, saving it is probably cheaper.', fr: 'Si le second passage donne une autre réponse, les étapes suivantes s’y perdent et doivent aussi repartir. Méfiez-vous des horloges, du hasard et de l’ordre des tables de hachage. Si un morceau a coûté cher à calculer, mieux vaut sans doute l’enregistrer.' },
          quote: { en: 'In order to avoid such cascading faults, it is better to make operators deterministic.', fr: 'Pour éviter ces défauts en cascade, il vaut mieux rendre les opérateurs déterministes.' } },
        { group: { en: 'Easier to write', fr: 'Plus facile à écrire' }, p: 427,
          label: { en: 'Say what you want, not how', fr: 'Dire ce que l’on veut, pas comment' },
          text: { en: 'With Hive, Spark or Flink you state which joins you need. An optimizer picks the join algorithm, and can even change the order of the joins.', fr: 'Avec Hive, Spark ou Flink, vous dites quelles jointures il vous faut. Un optimiseur choisit l’algorithme, et peut même changer l’ordre des jointures.' },
          quote: { en: 'the application simply states which joins are required, and the query optimizer decides how they can best be executed', fr: 'l’application dit simplement quelles jointures il lui faut, et l’optimiseur décide de la meilleure façon de les exécuter' } },
        { group: { en: 'Easier to write', fr: 'Plus facile à écrire' }, p: 429,
          label: { en: 'Batch engines and databases converge', fr: 'Moteurs batch et bases se rapprochent' },
          text: { en: 'Batch engines gain optimizers, databases gain flexibility. Ready-made building blocks appear too, such as Mahout and MADlib for machine learning.', fr: 'Les moteurs batch gagnent des optimiseurs, les bases gagnent en souplesse. Des briques toutes faites apparaissent aussi, comme Mahout et MADlib pour le machine learning.' },
          quote: { en: 'in the end, they are all just systems for storing and processing data', fr: 'au bout du compte, ce ne sont tous que des systèmes pour stocker et traiter des données' } },
      ],
      scene: {
        title: { en: 'The same two steps, with and without a stop on HDFS', fr: 'Les deux mêmes étapes, avec et sans arrêt sur HDFS' },
        setup(s) {
          const inp = s.db(4, 44, 66, 62, { en: 'Input', fr: 'Entrée' }), a = s.box(100, 50, 70, 50, { en: 'Step 1', fr: 'Étape 1' }), b = s.box(196, 50, 70, 50, { en: 'Step 2', fr: 'Étape 2' }), out = s.db(292, 44, 64, 62, { en: 'Output', fr: 'Sortie' });
          const mid = s.db(118, 164, 130, 62, { en: 'HDFS:\nempty', fr: 'HDFS :\nvide' }, 'off'), clock = s.text(180, 22, '');
          s.line(inp, a); s.line(a, b); s.line(b, out); s.line(a, mid); s.line(mid, b);
          const reset = () => { b.cls('bad', false).cls('off', false).say({ en: 'Step 2', fr: 'Étape 2' }); out.cls('good', false); mid.cls('off').cls('good', false).say({ en: 'HDFS:\nempty', fr: 'HDFS :\nvide' }); clock.say(''); };
          let mode = '';
          const crash = async () => { b.cls('bad').say({ en: 'Step 2\ncrash', fr: 'Étape 2\npanne' }); await s.wait(700); b.cls('bad', false).say({ en: 'Step 2', fr: 'Étape 2' }); };
          s.say({ en: 'Run the job both ways, then make step 2 crash.', fr: 'Lancez le job des deux façons, puis faites planter l’étape 2.' });
          s.button('MapReduce', async () => {
            reset(); mode = 'mr'; b.cls('off').say({ en: 'waiting', fr: 'attend' }); mid.cls('off', false);
            for (let i = 1; i <= 3; i++) { await s.fly(inp, a, i, 330); await s.fly(a, mid, i, 330); }
            mid.cls('good').say({ en: 'HDFS: full\ncopied', fr: 'HDFS : plein\net copié' }); b.cls('off', false).say({ en: 'Step 2', fr: 'Étape 2' });
            for (let i = 1; i <= 3; i++) { await s.fly(mid, b, i, 250); await s.fly(b, out, i, 250); } out.cls('good');
            s.say({ en: 'Step 2 waited until every piece was written to HDFS, and copied to several machines. Solid, but slow.', fr: 'L’étape 2 a attendu que chaque morceau soit écrit sur HDFS, et copié sur plusieurs machines. Solide, mais lent.' });
          });
          s.button({ en: 'Dataflow engine', fr: 'Moteur de dataflow' }, async () => {
            reset(); mode = 'df';
            await Promise.all([1, 2, 3].map(async i => { await s.wait((i - 1) * 330); await s.fly(inp, a, i, 330); await s.fly(a, b, i, 330); await s.fly(b, out, i, 330); }));
            out.cls('good');
            s.say({ en: 'Step 2 started with the first piece. Nothing was parked on HDFS in between.', fr: 'L’étape 2 a démarré dès le premier morceau. Rien n’a été entreposé sur HDFS entre les deux.' });
          });
          s.button({ en: 'Crash step 2', fr: 'Planter l’étape 2' }, async () => {
            if (!mode) return s.say({ en: 'Run the job first, one way or the other.', fr: 'Lancez d’abord le job, d’une façon ou de l’autre.' });
            out.cls('good', false); await crash();
            if (mode === 'mr') { await s.fly(mid, b, '1-3', 700); await s.fly(b, out, '1-3', 500); s.say({ en: 'Easy: the saved file is still there. Step 2 just reads it again.', fr: 'Facile : le fichier enregistré est toujours là. L’étape 2 le relit, c’est tout.' }); }
            else { await s.fly(inp, a, '1-3', 700); await s.fly(a, b, '1-3', 700); await s.fly(b, out, '1-3', 500); s.say({ en: 'What the machine held is gone, so it is computed again, here from the input. If an earlier step still has its data, the engine starts from there.', fr: 'Ce que la machine gardait est perdu : on le recalcule, ici depuis l’entrée. Si une étape précédente a encore ses données, le moteur repart de là.' }); }
            out.cls('good');
          });
        },
      },
      quiz: {
        q: { en: 'A Spark machine dies and its in-between data is lost. What normally happens?', fr: 'Une machine Spark meurt et ses données intermédiaires sont perdues. Que se passe-t-il normalement ?' },
        options: [{ en: 'The data is read back from its copies on HDFS', fr: 'Les données sont relues depuis leurs copies sur HDFS' }, { en: 'The missing data is computed again from what is still available', fr: 'Les données manquantes sont recalculées à partir de ce qui reste' }, { en: 'The result is delivered without it', fr: 'Le résultat est livré sans elles' }],
        answer: 1,
        why: { en: 'Spark avoids writing in-between data to HDFS. It remembers how each piece was made, so it can make it again.', fr: 'Spark évite d’écrire ses données intermédiaires sur HDFS. Il retient comment chaque morceau a été fait, et peut donc le refaire.' },
      },
      cards: [
        { id: 'pipes', q: { en: 'In the Unix comparison, what does MapReduce resemble, and what do dataflow engines resemble?', fr: 'Dans la comparaison avec Unix, à quoi ressemble MapReduce, et à quoi ressemblent les moteurs de dataflow ?' }, a: { en: 'MapReduce: each command writes a temporary file. Dataflow engines: commands joined by pipes.', fr: 'MapReduce : chaque commande écrit un fichier temporaire. Moteurs de dataflow : des commandes reliées par des pipes.' } },
        { id: 'determinism', q: { en: 'Why should operators be deterministic?', fr: 'Pourquoi les opérateurs devraient-ils être déterministes ?' }, a: { en: 'Lost data is recomputed. If the result differs from the first time, later steps get contradictory data and must restart too.', fr: 'Les données perdues sont recalculées. Si le résultat change, les étapes suivantes reçoivent des données contradictoires et doivent aussi repartir.' } },
        { id: 'sort-waits', q: { en: 'Which kind of step can never stream its output early, and why?', fr: 'Quel type d’étape ne peut jamais livrer sa sortie en avance, et pourquoi ?' }, a: { en: 'A sort. The very last input record might have the lowest key and belong first.', fr: 'Un tri. Le tout dernier enregistrement lu pourrait avoir la plus petite clé et devoir passer en premier.' } },
      ],
    },
    {
      id: 'think-like-a-vertex', p: [424, 426],
      parent: 'dataflow-engines', link: { en: 'when the job must repeat', fr: 'quand le travail doit se répéter' },
      title: { en: 'For graphs, let each point think for itself', fr: 'Pour les graphes, laissez chaque point réfléchir' },
      line: {
        en: 'Graph algorithms repeat until done. In the **Pregel model**, each vertex remembers its state and works only when a message arrives.',
        fr: 'Les algorithmes de graphes se répètent jusqu’à la fin. Dans le **modèle Pregel**, chaque sommet retient son état et ne travaille que s’il reçoit un message.',
      },
      story: {
        en: ['A secret spreads in a village. Every evening, whoever has just heard it tells their neighbours. The next evening, those neighbours tell theirs.',
          'Nobody recounts the whole village each night. A house with no news stays quiet and goes to bed.',
          'One day, no one has anything new to tell. **The work is finished.**'],
        fr: ['Un secret se répand dans un village. Chaque soir, ceux qui viennent de l’apprendre le racontent à leurs voisins. Le lendemain, ces voisins le racontent aux leurs.',
          'Personne ne refait le tour du village chaque nuit. Une maison sans nouvelle reste calme et va dormir.',
          'Un jour, plus personne n’a rien de neuf à dire. **Le travail est fini.**'],
      },
      terms: ['pregel-model', 'dataflow-engine'],
      ideas: [
        { group: { en: 'Why graphs are different', fr: 'Pourquoi les graphes sont à part' }, p: 424,
          label: { en: 'Follow one edge, repeat until done', fr: 'Suivre une arête, répéter jusqu’à la fin' },
          text: { en: 'PageRank, for example, estimates how popular a page is from the pages that link to it. Such algorithms pass information along edges, round after round.', fr: 'PageRank, par exemple, estime la popularité d’une page d’après celles qui y mènent. Ces algorithmes font passer l’information d’arête en arête, tour après tour.' },
          quote: { en: 'Many graph algorithms are expressed by traversing one edge at a time', fr: 'Beaucoup d’algorithmes de graphes s’expriment en parcourant une arête à la fois' } },
        { group: { en: 'Why graphs are different', fr: 'Pourquoi les graphes sont à part' }, p: 425,
          label: { en: 'MapReduce redoes everything each round', fr: 'MapReduce refait tout à chaque tour' },
          text: { en: 'It makes a single pass, so each round is a new job that reads and rewrites the whole graph, even if almost nothing changed.', fr: 'Il ne fait qu’un passage : chaque tour est donc un nouveau job qui relit et réécrit tout le graphe, même si presque rien n’a changé.' },
          quote: { en: 'even if only a small part of the graph has changed compared to the last iteration', fr: 'même si seule une petite partie du graphe a changé depuis la dernière itération' } },
        { group: { en: 'The Pregel model', fr: 'Le modèle Pregel' }, p: 425,
          label: { en: 'Vertices remember and send messages', fr: 'Les sommets retiennent et s’envoient des messages' },
          text: { en: 'In each round a function runs for a vertex with its incoming messages. A quiet corner of the graph costs nothing. Giraph, Spark’s GraphX and Flink’s Gelly work this way.', fr: 'À chaque tour, une fonction s’exécute pour un sommet avec ses messages reçus. Un coin calme du graphe ne coûte rien. Giraph, GraphX de Spark et Gelly de Flink fonctionnent ainsi.' },
          quote: { en: 'a vertex remembers its state in memory from one iteration to the next', fr: 'un sommet garde son état en mémoire d’une itération à l’autre' } },
        { group: { en: 'The Pregel model', fr: 'Le modèle Pregel' }, p: 426,
          label: { en: 'Checkpoints save the day', fr: 'Les checkpoints sauvent la mise' },
          text: { en: 'Now and then, at the end of a round, all states are written to durable storage. After a crash, the simplest fix is to go back to the last checkpoint and continue.', fr: 'De temps en temps, à la fin d’un tour, tous les états sont écrits sur un stockage durable. Après une panne, le plus simple est de revenir au dernier checkpoint et de repartir.' },
          quote: { en: 'periodically checkpointing the state of all vertices at the end of an iteration', fr: 'en enregistrant régulièrement l’état de tous les sommets à la fin d’une itération' } },
        { group: { en: 'Know when to stay small', fr: 'Savoir rester petit' }, p: 426,
          label: { en: 'One machine is often faster', fr: 'Une seule machine est souvent plus rapide' },
          text: { en: 'Spread over machines, vertices chat constantly over the network, and the messages often outgrow the graph itself. If the graph fits on one computer, try that first.', fr: 'Répartis sur plusieurs machines, les sommets bavardent sans cesse sur le réseau, et les messages dépassent souvent la taille du graphe. S’il tient sur un seul ordinateur, commencez par là.' },
          quote: { en: 'if your graph can fit in memory on a single computer, it’s quite likely that a single-machine (maybe even single-threaded) algorithm will outperform', fr: 'si votre graphe tient en mémoire sur un seul ordinateur, un algorithme sur une seule machine (peut-être même à un seul thread) sera très probablement plus rapide' } },
      ],
      scene: {
        title: { en: 'Counting the steps from A, one round at a time', fr: 'Compter les pas depuis A, un tour à la fois' },
        setup(s) {
          const pos = { A: [10, 100], B: [92, 40], C: [92, 160], D: [176, 100], E: [262, 40], F: [262, 160] };
          const next = { A: ['B', 'C'], B: ['D'], C: ['D'], D: ['E', 'F'], E: [], F: [] };
          const v = {}; for (const k in pos) v[k] = s.box(...pos[k], 58, 44);
          for (const k in next) next[k].forEach(n => s.line(v[k], v[n]));
          const info = s.text(180, 16, '');
          let st = { A: 0 }, awake = ['A'], round = 0, save = null;
          const paint = () => { for (const k in v) v[k].say(st[k] === undefined ? `${k}\n?` : `${k}\n${st[k]}`).cls('on', awake.includes(k)).cls('good', st[k] !== undefined && !awake.includes(k)); info.say({ en: `Round ${round}`, fr: `Tour ${round}` }); };
          paint();
          s.say({ en: 'Our small example: how many steps is each vertex from A? Only A knows its answer.', fr: 'Notre petit exemple : à combien de pas de A est chaque sommet ? Seul A connaît sa réponse.' });
          s.button({ en: 'Next round', fr: 'Tour suivant' }, async () => {
            const msgs = awake.flatMap(k => next[k].map(n => [k, n]));
            if (!msgs.length) { awake = []; paint(); return s.say({ en: 'No messages, so no work to do. The algorithm has finished.', fr: 'Aucun message, donc rien à faire. L’algorithme est terminé.' }); }
            await Promise.all(msgs.map(([k, n]) => s.fly(v[k], v[n], st[k] + 1, 900)));
            round++; const got = [];
            msgs.forEach(([k, n]) => { if (st[n] === undefined) { st[n] = st[k] + 1; got.push(n); } });
            awake = got; paint();
            if (round === 2) save = { st: { ...st }, awake: [...awake], round };
            s.say(round === 2 ? { en: 'Only vertices with messages worked. All states were also saved: that is a **checkpoint**.', fr: 'Seuls les sommets avec des messages ont travaillé. Tous les états ont aussi été enregistrés : c’est un **checkpoint**.' }
              : { en: 'Messages arrived, those vertices updated their memory. The others did nothing at all.', fr: 'Des messages sont arrivés, ces sommets ont mis à jour leur mémoire. Les autres n’ont rien fait.' });
          });
          s.button({ en: 'Crash a machine', fr: 'Panne d’une machine' }, async () => {
            for (const k in v) v[k].cls('bad'); await s.wait(700); for (const k in v) v[k].cls('bad', false);
            if (save) { st = { ...save.st }; awake = [...save.awake]; round = save.round; } else { st = { A: 0 }; awake = ['A']; round = 0; }
            paint();
            s.say(save ? { en: 'Memory was lost, so everyone goes back to the checkpoint of round 2 and continues.', fr: 'De la mémoire est perdue : tout le monde revient au checkpoint du tour 2 et repart.' }
              : { en: 'Memory was lost and there is no checkpoint yet, so we start again.', fr: 'De la mémoire est perdue et il n’y a pas encore de checkpoint : on recommence.' });
          });
        },
      },
      quiz: {
        q: { en: 'Your graph of friends fits in the memory of one computer. What does the book suggest?', fr: 'Votre graphe d’amis tient dans la mémoire d’un ordinateur. Que suggère le livre ?' },
        options: [{ en: 'A single-machine algorithm will quite likely be faster', fr: 'Un algorithme sur une seule machine sera très probablement plus rapide' }, { en: 'Always use Pregel on a cluster', fr: 'Toujours utiliser Pregel sur un cluster' }, { en: 'Use plain MapReduce', fr: 'Utiliser MapReduce tel quel' }],
        answer: 0,
        why: { en: 'Distributed graph algorithms often spend a lot on messages between machines. One machine avoids that.', fr: 'Les algorithmes de graphes distribués dépensent souvent beaucoup en messages entre machines. Une seule machine l’évite.' },
      },
      cards: [
        { id: 'versus-reducer', q: { en: 'How does a Pregel vertex differ from a reducer?', fr: 'En quoi un sommet Pregel diffère-t-il d’un reducer ?' }, a: { en: 'It keeps its state in memory between rounds, so it only handles new messages.', fr: 'Il garde son état en mémoire d’un tour à l’autre : il ne traite que les nouveaux messages.' } },
        { id: 'mr-iteration', q: { en: 'Why is plain MapReduce inefficient for “repeat until done”?', fr: 'Pourquoi MapReduce est-il inefficace pour « répéter jusqu’à la fin » ?' }, a: { en: 'Every round reads the entire input and writes a completely new output, even if little changed.', fr: 'Chaque tour relit toute l’entrée et écrit une sortie entièrement neuve, même si peu de choses ont changé.' } },
      ],
    },
  ],
});
