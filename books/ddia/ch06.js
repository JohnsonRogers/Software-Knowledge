chapter('ddia', {
  id: 'ch6', n: 6, p: [199, 220],
  title: { en: 'Partitioning', fr: 'Le partitionnement' },
  line: {
    en: 'When the data no longer fits on one machine, cut it into pieces. The art is in where you cut, and in finding each piece again.',
    fr: 'Quand les données ne tiennent plus sur une machine, on les découpe. Tout l’art est de choisir où couper, et de retrouver chaque morceau.',
  },
  story: {
    en: ['Copying data onto several machines, as in the previous chapter, does not help when there is simply **too much of it**. You have to split it. Each piece is called a **partition**, or a shard.',
      'Four questions run through the chapter. How do you cut fairly? What happens to your indexes? How do you move pieces when machines come and go? And how does a request find the right machine?'],
    fr: ['Copier les données sur plusieurs machines, comme au chapitre précédent, ne suffit plus quand il y en a tout simplement **trop**. Il faut les découper. Chaque morceau s’appelle une **partition**, ou un shard.',
      'Quatre questions traversent le chapitre. Comment couper équitablement ? Que deviennent les index ? Comment déplacer les morceaux quand des machines arrivent ou partent ? Et comment une requête trouve-t-elle la bonne machine ?'],
  },
  terms: [
    { id: 'partition', p: 199, name: { en: 'partition (shard)', fr: 'partition (shard)' }, def: {
      en: 'One piece of a large database that was split on purpose. Each record normally belongs to exactly one partition.',
      fr: 'Un morceau d’une grande base découpée volontairement. Chaque enregistrement appartient normalement à une seule partition.' } },
    { id: 'skew', p: 201, name: { en: 'skew', fr: 'déséquilibre (skew)' }, def: {
      en: 'An unfair split: some partitions get more data or more queries than others.',
      fr: 'Un partage inégal : certaines partitions reçoivent plus de données ou de requêtes que d’autres.' } },
    { id: 'hot-spot', p: 201, name: { en: 'hot spot', fr: 'point chaud (hot spot)' }, def: {
      en: 'A partition with far more load than its fair share.',
      fr: 'Une partition qui reçoit bien plus que sa part de la charge.' } },
    { id: 'key-range-partitioning', p: 202, name: { en: 'key range partitioning', fr: 'partitionnement par plage de clés' }, def: {
      en: 'Each partition holds a continuous stretch of sorted keys, from a minimum to a maximum.',
      fr: 'Chaque partition contient une suite continue de clés triées, d’un minimum à un maximum.' } },
    { id: 'hash-function', p: 203, name: { en: 'hash function', fr: 'fonction de hachage' }, def: {
      en: 'Turns a key into a number that looks random. A good one spreads even very similar keys evenly.',
      fr: 'Transforme une clé en un nombre d’apparence aléatoire. Une bonne fonction répartit uniformément même des clés très proches.' } },
    { id: 'hash-partitioning', p: 203, name: { en: 'hash partitioning', fr: 'partitionnement par hachage' }, def: {
      en: 'Each partition owns a range of hashes, and a key goes where its hash falls.',
      fr: 'Chaque partition possède une plage de hachages, et une clé va là où tombe son hachage.' } },
    { id: 'consistent-hashing', p: 204, name: { en: 'consistent hashing', fr: 'hachage cohérent' }, def: {
      en: 'A way to spread load over internet-wide caches using randomly chosen partition boundaries. The book says it is rarely used in databases and prefers the name “hash partitioning”.',
      fr: 'Une façon de répartir la charge entre des caches à l’échelle d’internet, avec des frontières de partitions tirées au hasard. Le livre dit qu’on l’utilise rarement dans les bases et préfère parler de « partitionnement par hachage ».' } },
    { id: 'compound-key', p: 204, name: { en: 'compound primary key', fr: 'clé primaire composée' }, def: {
      en: 'A key made of several columns. In Cassandra, the first part chooses the partition and the others give the sort order.',
      fr: 'Une clé faite de plusieurs colonnes. Dans Cassandra, la première partie choisit la partition et les autres donnent l’ordre de tri.' } },
    { id: 'local-index', p: 207, name: { en: 'local index (document-partitioned)', fr: 'index local (partitionné par document)' }, def: {
      en: 'A secondary index where each partition indexes only its own documents.',
      fr: 'Un index secondaire où chaque partition n’indexe que ses propres documents.' } },
    { id: 'scatter-gather', p: 207, name: { en: 'scatter/gather', fr: 'scatter/gather (disperser et rassembler)' }, def: {
      en: 'Sending a query to all partitions, then combining their answers.',
      fr: 'Envoyer une requête à toutes les partitions, puis combiner leurs réponses.' } },
    { id: 'global-index', p: 208, name: { en: 'global index (term-partitioned)', fr: 'index global (partitionné par terme)' }, def: {
      en: 'A secondary index that covers the data of every partition, and is itself split by the value you search for.',
      fr: 'Un index secondaire qui couvre les données de toutes les partitions, et qui est lui-même découpé selon la valeur recherchée.' } },
    { id: 'rebalancing', p: 209, name: { en: 'rebalancing', fr: 'rééquilibrage' }, def: {
      en: 'Moving load from one node of the cluster to another.',
      fr: 'Déplacer de la charge d’un nœud du cluster vers un autre.' } },
    { id: 'dynamic-partitioning', p: 212, name: { en: 'dynamic partitioning', fr: 'partitionnement dynamique' }, def: {
      en: 'Partitions split when they grow too big, and can merge when they shrink.',
      fr: 'Les partitions se divisent quand elles grossissent trop, et peuvent fusionner quand elles rétrécissent.' } },
    { id: 'pre-splitting', p: 212, name: { en: 'pre-splitting', fr: 'découpage initial (pre-splitting)' }, def: {
      en: 'Giving an empty database several partitions from the start, so one node does not take all the first writes.',
      fr: 'Donner plusieurs partitions à une base vide dès le départ, pour qu’un seul nœud ne prenne pas toutes les premières écritures.' } },
    { id: 'service-discovery', p: 214, name: { en: 'service discovery', fr: 'découverte de services' }, def: {
      en: 'The general problem of knowing which address to connect to for something reachable over a network.',
      fr: 'Le problème général de savoir à quelle adresse se connecter pour joindre un logiciel accessible par le réseau.' } },
    { id: 'routing-tier', p: 214, name: { en: 'routing tier', fr: 'couche de routage' }, def: {
      en: 'A layer that handles no request itself. It only passes each one to the node that owns the right partition.',
      fr: 'Une couche qui ne traite aucune requête elle-même. Elle transmet chacune au nœud qui possède la bonne partition.' } },
    { id: 'gossip-protocol', p: 216, name: { en: 'gossip protocol', fr: 'protocole de gossip (bavardage)' }, def: {
      en: 'Nodes pass changes in the cluster’s state on to one another, without a separate coordination service.',
      fr: 'Les nœuds se transmettent entre eux les changements d’état du cluster, sans service de coordination séparé.' } },
    { id: 'mpp', p: 216, name: { en: 'massively parallel processing (MPP)', fr: 'traitement massivement parallèle (MPP)' }, def: {
      en: 'Relational databases, often for analytics, that break one complex query into stages and run many of them in parallel on different nodes.',
      fr: 'Des bases relationnelles, souvent pour l’analytique, qui découpent une requête complexe en étapes et en exécutent beaucoup en parallèle sur différents nœuds.' } },
  ],
  concepts: [
    {
      id: 'why-partition', p: [199, 201],
      link: { en: 'first, why cut at all', fr: 'd’abord, pourquoi découper' },
      title: { en: 'Split the data so more machines can help', fr: 'Découper les données pour que plus de machines aident' },
      line: {
        en: 'Each record lives in **one partition**. Each partition can live on **several nodes**. Those are two different ideas that work together.',
        fr: 'Chaque enregistrement vit dans **une partition**. Chaque partition peut vivre sur **plusieurs nœuds**. Ce sont deux idées différentes qui vont ensemble.',
      },
      story: {
        en: ['A library has outgrown its building. So the books are divided: one building for some shelves, another for the rest. Now two teams can serve readers at once. That is **partitioning**.',
          'But what if a building floods? So each building also keeps copies of some shelves from the others. That is **replication**.',
          'It only pays off if the split is fair. If every reader wants the same shelf, one team sweats while the others yawn.'],
        fr: ['Une bibliothèque déborde de son bâtiment. On répartit donc les livres : un bâtiment pour certains rayons, un autre pour le reste. Deux équipes peuvent servir les lecteurs en même temps. C’est le **partitionnement**.',
          'Et si un bâtiment est inondé ? Chaque bâtiment garde donc aussi des copies de quelques rayons des autres. C’est la **réplication**.',
          'Cela ne marche que si le partage est équitable. Si tous les lecteurs veulent le même rayon, une équipe s’épuise pendant que les autres bâillent.'],
      },
      terms: ['partition', 'skew', 'hot-spot'],
      ideas: [
        { group: { en: 'Why split', fr: 'Pourquoi découper' }, p: 199,
          label: { en: 'The goal is scalability', fr: 'Le but : passer à l’échelle' },
          text: { en: 'Partitions can sit on different machines, so the data is shared over many disks and the queries over many processors.', fr: 'Les partitions peuvent être sur des machines différentes : les données se répartissent sur beaucoup de disques et les requêtes sur beaucoup de processeurs.' },
          quote: { en: 'The main reason for wanting to partition data is scalability.', fr: 'La principale raison de partitionner des données est la scalabilité.' } },
        { group: { en: 'Why split', fr: 'Pourquoi découper' }, p: 200,
          label: { en: 'Queries on one partition scale easily', fr: 'Une requête sur une seule partition passe bien à l’échelle' },
          text: { en: 'Each node answers for its own part, so adding nodes adds throughput. Big queries that touch many nodes can also run in parallel, but that is much harder.', fr: 'Chaque nœud répond pour sa part : ajouter des nœuds augmente le débit. Les grosses requêtes qui touchent plusieurs nœuds peuvent aussi s’exécuter en parallèle, mais c’est nettement plus difficile.' },
          quote: { en: 'each node can independently execute the queries for its own partition', fr: 'chaque nœud peut exécuter de façon indépendante les requêtes sur sa propre partition' } },
        { group: { en: 'Why split', fr: 'Pourquoi découper' }, p: 199,
          label: { en: 'Shard, region, tablet, vnode, vBucket', fr: 'Shard, region, tablet, vnode, vBucket' },
          text: { en: 'MongoDB, Elasticsearch and SolrCloud say shard. HBase says region, Bigtable tablet, Cassandra and Riak vnode, Couchbase vBucket. None of this has to do with network partitions, which are a kind of fault.', fr: 'MongoDB, Elasticsearch et SolrCloud disent shard. HBase dit region, Bigtable tablet, Cassandra et Riak vnode, Couchbase vBucket. Rien à voir avec les partitions réseau, qui sont un type de panne.' },
          quote: { en: 'partitioning is the most established term, so we’ll stick with that', fr: 'partitionnement est le terme le plus établi, nous nous y tiendrons donc' } },
        { group: { en: 'How to spread the pieces', fr: 'Comment répartir les morceaux' }, p: 200,
          label: { en: 'One node, several roles', fr: 'Un nœud, plusieurs rôles' },
          text: { en: 'With leaders and followers, a node can lead some partitions and follow others. How you split is mostly a separate choice from how you copy.', fr: 'Avec des leaders et des followers, un nœud peut être leader de certaines partitions et follower d’autres. La façon de découper est en grande partie indépendante de la façon de copier.' },
          quote: { en: 'Each node may be the leader for some partitions and a follower for other partitions.', fr: 'Chaque nœud peut être leader pour certaines partitions et follower pour d’autres.' } },
        { group: { en: 'How to spread the pieces', fr: 'Comment répartir les morceaux' }, p: 201,
          label: { en: 'An unfair split wastes machines', fr: 'Un partage inégal gaspille des machines' },
          text: { en: 'With a fair split, 10 nodes should in theory handle 10 times as much. In the worst split, one works and nine do nothing.', fr: 'Avec un partage équitable, 10 nœuds devraient en théorie absorber 10 fois plus. Dans le pire partage, un seul travaille et neuf ne font rien.' },
          quote: { en: 'The presence of skew makes partitioning much less effective.', fr: 'La présence d’un déséquilibre rend le partitionnement bien moins efficace.' } },
        { group: { en: 'How to spread the pieces', fr: 'Comment répartir les morceaux' }, p: 201,
          label: { en: 'Random placement is fair but blind', fr: 'Le hasard est équitable, mais aveugle' },
          text: { en: 'Throwing records anywhere spreads them well. But to read one back you must ask every node, since you do not know where it went.', fr: 'Ranger au hasard répartit bien les données. Mais pour en relire une, il faut interroger tous les nœuds, puisqu’on ne sait pas où elle est.' },
          quote: { en: 'you have no way of knowing which node it is on, so you have to query all nodes in parallel', fr: 'vous n’avez aucun moyen de savoir sur quel nœud il se trouve, vous devez donc interroger tous les nœuds en parallèle' } },
      ],
      scene: {
        title: { en: 'Four partitions, three copies each, on four nodes', fr: 'Quatre partitions, trois copies chacune, sur quatre nœuds' },
        setup(s) {
          const lay = [[[1, 1], [2, 0], [3, 0]], [[2, 0], [3, 1], [4, 0]], [[1, 0], [2, 1], [4, 0]], [[1, 0], [3, 0], [4, 1]]];
          const at = [[4, 20], [200, 20], [4, 166], [200, 166]], parts = [];
          const frames = at.map(([x, y], n) => {
            const f = s.box(x, y, 156, 54);
            s.text(x + 78, n < 2 ? y - 9 : y + 65, { en: `Node ${n + 1}`, fr: `Nœud ${n + 1}` });
            lay[n].forEach(([p, lead], i) => parts.push({ p, lead, n, b: s.box(x + 4 + i * 50, y + 6, 48, 42, lead ? `P${p}\nleader` : { en: `P${p}\ncopy`, fr: `P${p}\ncopie` }, lead ? 'on' : '') }));
            return f;
          });
          const user = s.user(163, 94, 'Client');
          let next = 0, lost = 0;
          s.say({ en: 'Write to a partition and follow the data. The coloured one is that partition’s leader.', fr: 'Écrivez dans une partition et suivez la donnée. En couleur : le leader de cette partition.' });
          s.button({ en: 'Write to the next partition', fr: 'Écrire dans la partition suivante' }, async () => {
            const p = next++ % 4 + 1, mine = parts.filter(x => x.p === p), lead = mine.find(x => x.lead);
            parts.forEach(x => x.b.cls('good', false));
            await s.fly(user, lead.b, 'x = 1', 800);
            lead.b.cls('good');
            await Promise.all(mine.filter(x => !x.lead).map(x => s.fly(lead.b, x.b, 'x = 1', 1000)));
            mine.forEach(x => x.b.cls('good'));
            s.say({ en: `The record belongs to partition ${p} only. That partition has its leader on node ${lead.n + 1} and copies on two other nodes.`, fr: `L’enregistrement n’appartient qu’à la partition ${p}. Son leader est sur le nœud ${lead.n + 1}, avec des copies sur deux autres nœuds.` });
          });
          s.button({ en: 'Lose a node', fr: 'Perdre un nœud' }, async () => {
            const n = lost++ % 4, dead = parts.filter(x => x.n === n), ids = dead.map(x => x.p);
            parts.forEach(x => x.b.cls('good', false));
            frames[n].cls('bad'); dead.forEach(x => x.b.cls('off'));
            parts.filter(x => x.n !== n && ids.includes(x.p)).forEach(x => x.b.cls('good'));
            s.say({ en: `Node ${n + 1} is gone. Everything it held still exists on other nodes. Partitioning shares the work, replication keeps it safe.`, fr: `Le nœud ${n + 1} a disparu. Tout ce qu’il contenait existe encore ailleurs. Le partitionnement partage le travail, la réplication protège les données.` });
            await s.wait(3200);
            frames[n].cls('bad', false); dead.forEach(x => x.b.cls('off', false)); parts.forEach(x => x.b.cls('good', false));
          });
        },
      },
      quiz: {
        q: { en: 'A cluster has 10 nodes, yet it is no faster than one. What is the likely cause?', fr: 'Un cluster a 10 nœuds, mais il ne va pas plus vite qu’un seul. Quelle est la cause probable ?' },
        options: [{ en: 'Each node leads some partitions and follows others', fr: 'Chaque nœud est leader de certaines partitions et follower d’autres' }, { en: 'Nearly all the load lands on one partition', fr: 'Presque toute la charge tombe sur une seule partition' }, { en: 'Each partition is copied on several nodes', fr: 'Chaque partition est copiée sur plusieurs nœuds' }],
        answer: 1,
        why: { en: 'That is extreme skew: one hot spot is busy while nine nodes sit idle. The other two are normal ways to combine partitioning with replication.', fr: 'C’est un déséquilibre extrême : un point chaud travaille et neuf nœuds attendent. Les deux autres situations sont normales quand on combine partitionnement et réplication.' },
      },
      cards: [
        { id: 'versus-replication', q: { en: 'Partitioning and replication: what does each one do?', fr: 'Partitionnement et réplication : que fait chacun ?' }, a: { en: 'Partitioning splits the data so that machines share the load. Replication keeps copies of each partition on several nodes for fault tolerance.', fr: 'Le partitionnement découpe les données pour partager la charge. La réplication garde des copies de chaque partition sur plusieurs nœuds pour tolérer les pannes.' } },
        { id: 'random', q: { en: 'Why not simply place records on nodes at random?', fr: 'Pourquoi ne pas simplement placer les enregistrements au hasard ?' }, a: { en: 'The spread would be even, but to read one record you would have to ask all the nodes.', fr: 'La répartition serait bonne, mais pour lire un enregistrement il faudrait interroger tous les nœuds.' } },
        { id: 'hot', q: { en: 'What is a hot spot?', fr: 'Qu’est-ce qu’un point chaud ?' }, a: { en: 'A partition with disproportionately high load. It becomes the bottleneck while other nodes wait.', fr: 'Une partition dont la charge est disproportionnée. Elle devient le goulot d’étranglement pendant que les autres attendent.' } },
      ],
    },
    {
      id: 'key-ranges', p: [202, 203],
      parent: 'why-partition', link: { en: 'one way: keep keys in order', fr: 'une façon : garder l’ordre' },
      title: { en: 'Cut by key range, like an encyclopedia', fr: 'Couper par plage de clés, comme une encyclopédie' },
      line: {
        en: 'Keep keys sorted and give each partition a stretch of them. You know where to look, and neighbours stay together.',
        fr: 'Gardez les clés triées et donnez une tranche à chaque partition. Vous savez où chercher, et les voisines restent ensemble.',
      },
      story: {
        en: ['An encyclopedia comes in volumes. You want “Danube”? You read the spines, take the right volume, and you are there. You never open the others.',
          'But look closely: the first volume covers only A and B, while the last covers T to Z. Someone moved the cuts so that all the books have about the **same thickness**.',
          'That is the whole trick: sorted keys, and cuts that follow the data.'],
        fr: ['Une encyclopédie a plusieurs volumes. Vous cherchez « Danube » ? Vous lisez les tranches, prenez le bon volume, et vous y êtes. Inutile d’ouvrir les autres.',
          'Mais regardez bien : le premier volume ne couvre que A et B, alors que le dernier va de T à Z. Quelqu’un a déplacé les coupures pour que tous les livres aient à peu près la **même épaisseur**.',
          'Toute l’astuce est là : des clés triées, et des coupures qui suivent les données.'],
      },
      terms: ['key-range-partitioning', 'hot-spot'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 202,
          label: { en: 'Know the cuts, go straight there', fr: 'Connaître les coupures, y aller droit' },
          text: { en: 'If you know the boundaries and which node has which partition, you can send your request directly to the right node.', fr: 'Si vous connaissez les frontières et le nœud de chaque partition, vous envoyez la requête directement au bon nœud.' },
          quote: { en: 'If you know the boundaries between the ranges, you can easily determine which partition contains a given key.', fr: 'Si vous connaissez les frontières entre les plages, vous pouvez facilement déterminer quelle partition contient une clé donnée.' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 202,
          label: { en: 'The cuts must follow the data', fr: 'Les coupures doivent suivre les données' },
          text: { en: 'Two letters per volume would make some volumes much bigger than others. An administrator can choose the cuts, or the database can.', fr: 'Deux lettres par volume donneraient des volumes bien plus gros que d’autres. Un administrateur peut choisir les coupures, ou la base elle-même.' },
          quote: { en: 'In order to distribute the data evenly, the partition boundaries need to adapt to the data.', fr: 'Pour répartir les données équitablement, les frontières des partitions doivent s’adapter aux données.' } },
        { group: { en: 'When to use it', fr: 'Quand l’utiliser' }, p: 202,
          label: { en: 'Great for reading a range', fr: 'Idéal pour lire une plage' },
          text: { en: 'Keys stay sorted inside a partition. So “all the readings of that month” is one easy scan.', fr: 'Les clés restent triées dans la partition. « Toutes les mesures de ce mois » se lit donc d’une traite.' },
          quote: { en: 'This has the advantage that range scans are easy', fr: 'Cela a l’avantage de rendre faciles les parcours de plages' } },
        { group: { en: 'When to use it', fr: 'Quand l’utiliser' }, p: 202,
          label: { en: 'Who does it this way', fr: 'Qui procède ainsi' },
          text: { en: 'Bigtable, HBase, RethinkDB, and MongoDB before version 2.4.', fr: 'Bigtable, HBase, RethinkDB, et MongoDB avant la version 2.4.' },
          quote: { en: 'This partitioning strategy is used by Bigtable, its open source equivalent HBase', fr: 'Cette stratégie de partitionnement est utilisée par Bigtable, par son équivalent open source HBase' } },
        { group: { en: 'The danger', fr: 'Le danger' }, p: 203,
          label: { en: 'Neighbours can all be busy at once', fr: 'Les voisines peuvent être sollicitées ensemble' },
          text: { en: 'If your application often touches keys that are close together, they land in the same partition, and it overheats.', fr: 'Si votre application touche souvent des clés proches les unes des autres, elles tombent dans la même partition, qui surchauffe.' },
          quote: { en: 'the downside of key range partitioning is that certain access patterns can lead to hot spots', fr: 'l’inconvénient du partitionnement par plage de clés est que certains usages peuvent créer des points chauds' } },
      ],
      scene: {
        title: { en: 'Volumes of an encyclopedia, cut two ways', fr: 'Les volumes d’une encyclopédie, coupés de deux façons' },
        setup(s) {
          // Illustrative number of pages per letter
          const w = { A: 7, B: 9, C: 10, D: 7, E: 4, F: 5, G: 3, H: 4, I: 3, J: 1, K: 1, L: 4, M: 6, N: 2, O: 3, P: 8, Q: 1, R: 5, S: 11, T: 5, U: 2, V: 3, W: 5, X: 1, Y: 2, Z: 3 };
          const same = ['A-D', 'E-H', 'I-L', 'M-P', 'Q-T', 'U-X', 'Y-Z'], fit = ['A-B', 'C-D', 'E-H', 'I-N', 'O-R', 'S-T', 'U-Z'];
          const bars = same.map((v, i) => s.bar(14 + i * 48, 200, 40, 10, v));
          s.text(180, 16, { en: 'Thickness of each volume (sample values)', fr: 'Épaisseur des volumes (valeurs d’exemple)' });
          let cuts = same;
          const draw = () => cuts.forEach((c, i) => {
            const n = Object.keys(w).filter(l => l >= c[0] && l <= c[2]).reduce((a, l) => a + w[l], 0);
            bars[i].set(n * 4.6, c).cls('bad', n > 20).cls('good', false);
          });
          draw();
          s.say({ en: 'Cut by counting letters: some volumes are huge, others almost empty.', fr: 'Couper en comptant les lettres : certains volumes sont énormes, d’autres presque vides.' });
          s.button({ en: 'Same number of letters', fr: 'Même nombre de lettres' }, async () => { cuts = same; draw(); s.say({ en: 'Four letters each looks fair, but the words are not spread evenly. A to D is far too thick.', fr: 'Quatre lettres chacun, cela paraît juste, mais les mots ne sont pas répartis également. A à D est bien trop épais.' }); });
          s.button({ en: 'Follow the data', fr: 'Suivre les données' }, async () => { cuts = fit; draw(); s.say({ en: 'Now the cuts follow the words. Ranges differ in letters, but the volumes are about equal.', fr: 'Les coupures suivent maintenant les mots. Les plages n’ont pas le même nombre de lettres, mais les volumes se valent.' }); });
          s.button({ en: 'Find “Danube”', fr: 'Chercher « Danube »' }, async () => {
            draw();
            const i = cuts.findIndex(c => 'D' >= c[0] && 'D' <= c[2]);
            await s.wait(300);
            bars[i].cls('bad', false).cls('good');
            s.say({ en: `D falls in ${cuts[i]}. One look at the boundaries, one volume to open.`, fr: `D tombe dans ${cuts[i]}. Un coup d’œil aux frontières, un seul volume à ouvrir.` });
          });
        },
      },
      quiz: {
        q: { en: 'Why does one volume cover A and B, and another T to Z?', fr: 'Pourquoi un volume couvre-t-il A et B, et un autre T à Z ?' },
        options: [{ en: 'To make the ranges easier to remember', fr: 'Pour que les plages soient plus faciles à retenir' }, { en: 'Because hashing scattered the letters', fr: 'Parce que le hachage a dispersé les lettres' }, { en: 'To give every volume about the same amount of content', fr: 'Pour donner à chaque volume à peu près la même quantité de contenu' }],
        answer: 2,
        why: { en: 'Data may not be spread evenly over the alphabet, so the boundaries adapt to it.', fr: 'Les données ne sont pas forcément réparties également dans l’alphabet : les frontières s’y adaptent.' },
      },
      cards: [
        { id: 'strength', q: { en: 'What does key range partitioning do better than hash partitioning?', fr: 'Que fait mieux le partitionnement par plage que le partitionnement par hachage ?' }, a: { en: 'Range queries. Keys stay sorted, so neighbours are read together.', fr: 'Les requêtes sur une plage. Les clés restent triées, donc les voisines se lisent ensemble.' } },
        { id: 'weakness', q: { en: 'What is the main danger of key range partitioning?', fr: 'Quel est le principal danger du partitionnement par plage ?' }, a: { en: 'Hot spots, when the application often uses keys that are close together.', fr: 'Les points chauds, quand l’application utilise souvent des clés proches les unes des autres.' } },
      ],
    },
    {
      id: 'sensor-timestamps', kind: 'case', p: [202, 203],
      parent: 'key-ranges', link: { en: 'goes wrong when time comes first', fr: 'échoue si l’heure vient en premier' },
      title: { en: 'The sensors that all wrote to “today”', fr: 'Les capteurs qui écrivaient tous dans « aujourd’hui »' },
      line: {
        en: 'A timestamp looks like a perfect key. Used first, it sends every new write to the same machine.',
        fr: 'Un horodatage semble être la clé idéale. Placé en premier, il envoie chaque nouvelle écriture à la même machine.',
      },
      story: {
        en: ['The book’s example. An application stores the readings of a network of **sensors**. The key is the time of the reading, from the year down to the second.',
          '**It starts well.** Keys are sorted, so fetching every reading of one month is easy.',
          '**Then the trouble.** Partitions are ranges of time, for example one per day. Sensors write as things happen, so every write goes to **today’s** partition. It can be overloaded while the others sit idle.',
          '**The fix.** Put the sensor’s name before the time. Data is now split by sensor first, then by time. With many sensors active at once, the writes spread out.',
          '**The price.** To read several sensors over a period, you now need one range query for each sensor.'],
        fr: ['L’exemple du livre. Une application enregistre les mesures d’un réseau de **capteurs**. La clé est l’heure de la mesure, de l’année jusqu’à la seconde.',
          '**Tout commence bien.** Les clés sont triées : récupérer toutes les mesures d’un mois est facile.',
          '**Puis les ennuis.** Les partitions sont des plages de temps, par exemple une par jour. Les capteurs écrivent au fil des mesures : toutes les écritures vont donc dans la partition **du jour**. Elle peut être surchargée pendant que les autres ne font rien.',
          '**La solution.** Mettre le nom du capteur avant l’heure. Les données sont alors découpées par capteur, puis par heure. Avec beaucoup de capteurs actifs en même temps, les écritures se répartissent.',
          '**Le prix.** Pour lire plusieurs capteurs sur une période, il faut maintenant une requête de plage par capteur.'],
      },
      terms: ['key-range-partitioning', 'hot-spot', 'skew'],
      ideas: [
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 203,
          label: { en: 'Time only moves forward', fr: 'Le temps ne fait qu’avancer' },
          text: { en: 'New readings always carry the newest time, so they all fall into the newest range.', fr: 'Les nouvelles mesures portent toujours l’heure la plus récente : elles tombent toutes dans la dernière plage.' },
          quote: { en: 'all the writes end up going to the same partition (the one for today)', fr: 'toutes les écritures finissent dans la même partition (celle d’aujourd’hui)' } },
        { group: { en: 'The fix', fr: 'La solution' }, p: 203,
          label: { en: 'Start the key with something else', fr: 'Commencer la clé par autre chose' },
          text: { en: 'The first element of the key decides the partition. Choose one that takes many values at the same moment, such as the sensor name.', fr: 'Le premier élément de la clé décide de la partition. Choisissez-en un qui prend beaucoup de valeurs au même moment, comme le nom du capteur.' },
          quote: { en: 'you need to use something other than the timestamp as the first element of the key', fr: 'il faut utiliser autre chose que l’horodatage comme premier élément de la clé' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 203,
          label: { en: 'Easier writes, more queries to read', fr: 'Écritures réparties, lectures multipliées' },
          text: { en: 'Reading several sensors over a period used to be one range query. Now it is as many as there are sensors to read.', fr: 'Lire plusieurs capteurs sur une période demandait une seule requête de plage. Il en faut maintenant autant que de capteurs à lire.' },
          quote: { en: 'you need to perform a separate range query for each sensor name', fr: 'il faut effectuer une requête de plage distincte pour chaque nom de capteur' } },
      ],
      scene: {
        title: { en: 'Where sensor writes land, before and after changing the key', fr: 'Où tombent les écritures des capteurs, avant et après le changement de clé' },
        setup(s) {
          const sen = ['A', 'B', 'C'].map((n, i) => s.box(10, 28 + i * 70, 84, 44, { en: `Sensor ${n}`, fr: `Capteur ${n}` }));
          const days = [{ en: 'Monday', fr: 'Lundi' }, { en: 'Tuesday', fr: 'Mardi' }, { en: 'Today', fr: 'Aujourd’hui' }];
          const part = days.map((d, i) => s.db(246, 20 + i * 72, 104, 56, d));
          const key = s.text(170, 14, { en: 'key = time', fr: 'clé = heure' });
          const all = async (to, txt, ms = 700) => { await Promise.all(sen.map((x, i) => s.fly(x, part[to(i)], txt(i), ms))); };
          s.steps([
            { say: { en: 'The key is the time, with one partition per day. Yesterday’s data is neatly filed.', fr: 'La clé est l’heure, avec une partition par jour. Les données d’hier sont bien rangées.' } },
            { say: { en: 'All sensors measure **now**. So all of them write to today’s partition.', fr: 'Tous les capteurs mesurent **maintenant**. Ils écrivent donc tous dans la partition du jour.' },
              run: async () => { for (let i = 0; i < 4; i++) await all(() => 2, () => { return '17:08'; }, 550); part[2].cls('bad'); } },
            { say: { en: 'Today’s partition is overloaded. The others sit idle.', fr: 'La partition du jour est surchargée. Les autres ne font rien.' }, run: () => { part[0].cls('off'); part[1].cls('off'); } },
            { say: { en: 'Change the key: sensor name first, then time. The partitions are now split by sensor.', fr: 'On change la clé : d’abord le nom du capteur, puis l’heure. Les partitions sont découpées par capteur.' },
              run: () => { key.say({ en: 'key = sensor + time', fr: 'clé = capteur + heure' }); part.forEach((p, i) => p.cls('bad', false).cls('off', false).say({ en: `Sensor ${'ABC'[i]}`, fr: `Capteur ${'ABC'[i]}` })); } },
            { say: { en: 'Same writes, same moment, but now they spread out.', fr: 'Mêmes écritures, même moment, mais elles se répartissent.' },
              run: async () => { for (let i = 0; i < 3; i++) await all(n => n, n => `${'ABC'[n]} 17:08`); part.forEach(p => p.cls('good')); } },
            { say: { en: 'The price: to read one hour of all sensors, you need a separate query for each of them.', fr: 'Le prix : pour lire une heure de tous les capteurs, il faut une requête pour chacun.' },
              run: async () => { const me = s.user(152, 94, { en: 'You', fr: 'Vous' }); for (const p of part) { await s.fly(me, p, '17:00', 500); await s.fly(p, me, 'ok', 500); } } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Your logs are partitioned by time range, with the time first in the key. Where do new writes go?', fr: 'Vos journaux sont partitionnés par plage de temps, avec l’heure en premier dans la clé. Où vont les nouvelles écritures ?' },
        options: [{ en: 'All to the partition covering the present', fr: 'Toutes dans la partition du moment présent' }, { en: 'Evenly to every partition', fr: 'Également dans toutes les partitions' }, { en: 'To the emptiest partition', fr: 'Dans la partition la plus vide' }],
        answer: 0,
        why: { en: 'New keys always have the latest time, so they fall into one range. That partition becomes a hot spot.', fr: 'Les nouvelles clés portent toujours l’heure la plus récente et tombent dans une seule plage. Cette partition devient un point chaud.' },
      },
      cards: [
        { id: 'why-hot', q: { en: 'Why is a timestamp risky as the first part of a range-partitioned key?', fr: 'Pourquoi un horodatage est-il risqué au début d’une clé partitionnée par plage ?' }, a: { en: 'Writes happen now, so they all land in the partition for now.', fr: 'Les écritures ont lieu maintenant : elles tombent toutes dans la partition du moment.' } },
        { id: 'fix-cost', q: { en: 'What does putting the sensor name first gain, and what does it cost?', fr: 'Que gagne-t-on en plaçant le nom du capteur en premier, et que perd-on ?' }, a: { en: 'Writes spread out when many sensors are active. Reading several sensors over a period takes one range query each.', fr: 'Les écritures se répartissent si beaucoup de capteurs sont actifs. Lire plusieurs capteurs sur une période demande une requête de plage chacun.' } },
      ],
    },
    {
      id: 'hashed-keys', p: [203, 205],
      parent: 'why-partition', link: { en: 'another way: fairer, but unordered', fr: 'une autre : plus juste, sans ordre' },
      title: { en: 'Hash the key to spread the load', fr: 'Hacher la clé pour répartir la charge' },
      line: {
        en: 'A hash sends similar keys far apart. You gain fairness and lose the **order**.',
        fr: 'Un hachage envoie des clés proches loin les unes des autres. On gagne l’équité, on perd l’**ordre**.',
      },
      story: {
        en: ['A school seats pupils by birthday. Trouble: the twins, the triplets and all their friends end up at the same table.',
          'So the teacher uses a magic number machine. Put a name in, a wild-looking number comes out. The same name always gives the **same number**, but two similar names give very different ones. The number picks the table, and the tables fill up evenly.',
          'One thing is lost. “Everyone born in May, please stand up” used to mean one table. Now you must ask **every** table.'],
        fr: ['Une école place les élèves par date de naissance. Problème : les jumeaux, les triplés et tous leurs copains se retrouvent à la même table.',
          'La maîtresse utilise alors une machine à nombres. On y met un nom, il en sort un nombre bizarre. Le même nom donne toujours le **même nombre**, mais deux noms proches donnent des nombres très différents. Le nombre choisit la table, et les tables se remplissent également.',
          'On perd une chose. « Tous ceux nés en mai, levez-vous ! », c’était une seule table. Maintenant, il faut demander à **chaque** table.'],
      },
      terms: ['hash-function', 'hash-partitioning', 'consistent-hashing', 'compound-key'],
      ideas: [
        { group: { en: 'It spreads the load', fr: 'Il répartit la charge' }, p: 203,
          label: { en: 'Uneven keys become even numbers', fr: 'Des clés mal réparties deviennent des nombres bien répartis' },
          text: { en: 'Each partition owns a slice of the possible hashes. Even nearly identical keys scatter over all the slices.', fr: 'Chaque partition possède une tranche des hachages possibles. Même des clés presque identiques se dispersent dans toutes les tranches.' },
          quote: { en: 'A good hash function takes skewed data and makes it uniformly distributed.', fr: 'Une bonne fonction de hachage prend des données déséquilibrées et les répartit uniformément.' } },
        { group: { en: 'It spreads the load', fr: 'Il répartit la charge' }, p: 203,
          label: { en: 'Not every hash function will do', fr: 'Toutes les fonctions ne conviennent pas' },
          text: { en: 'It need not be strong cryptography: Cassandra and MongoDB use MD5. But some built-in ones, in Java or Ruby, may give the same key different values in different processes.', fr: 'Inutile d’avoir une cryptographie solide : Cassandra et MongoDB utilisent MD5. Mais certaines fonctions intégrées, en Java ou en Ruby, peuvent donner à une même clé des valeurs différentes selon le processus.' },
          quote: { en: 'the hash function need not be cryptographically strong', fr: 'la fonction de hachage n’a pas besoin d’être solide sur le plan cryptographique' } },
        { group: { en: 'It spreads the load', fr: 'Il répartit la charge' }, p: 204,
          label: { en: 'Avoid saying “consistent hashing”', fr: 'Évitez de dire « hachage cohérent »' },
          text: { en: 'It was made for internet-wide caches. The “consistent” has nothing to do with replicas agreeing, nor with ACID.', fr: 'Il a été conçu pour des caches à l’échelle d’internet. Ce « cohérent » n’a rien à voir avec l’accord entre répliques, ni avec ACID.' },
          quote: { en: 'it’s best to avoid the term consistent hashing and just call it hash partitioning instead', fr: 'mieux vaut éviter le terme de hachage cohérent et parler simplement de partitionnement par hachage' } },
        { group: { en: 'What you lose', fr: 'Ce qu’on perd' }, p: 204,
          label: { en: 'Range queries get expensive', fr: 'Les requêtes de plage coûtent cher' },
          text: { en: 'In MongoDB’s hash mode they go to all partitions. Riak, Couchbase and Voldemort do not support them on the primary key.', fr: 'Dans le mode hachage de MongoDB, elles vont à toutes les partitions. Riak, Couchbase et Voldemort ne les proposent pas sur la clé primaire.' },
          quote: { en: 'Keys that were once adjacent are now scattered across all the partitions, so their sort order is lost.', fr: 'Des clés autrefois voisines sont maintenant dispersées dans toutes les partitions, leur ordre de tri est donc perdu.' } },
        { group: { en: 'A middle way', fr: 'Une voie du milieu' }, p: [204, 205],
          label: { en: 'Hash one part, sort by the rest', fr: 'Hacher une partie, trier par le reste' },
          text: { en: 'With Cassandra’s compound key, only the first column is hashed. Take `(user_id, update_timestamp)`: users are spread out, yet one user’s updates stay together, in time order.', fr: 'Avec la clé composée de Cassandra, seule la première colonne est hachée. Prenez `(user_id, update_timestamp)` : les utilisateurs sont répartis, mais les publications de l’un d’eux restent ensemble, dans l’ordre du temps.' },
          quote: { en: 'Only the first part of that key is hashed to determine the partition', fr: 'Seule la première partie de cette clé est hachée pour déterminer la partition' } },
      ],
      scene: {
        title: { en: 'Six neighbouring keys, placed by range or by hash', fr: 'Six clés voisines, placées par plage ou par hachage' },
        setup(s) {
          // Keys, hashes and partitions of the book's Figure 6-3
          const sec = [10, 11, 12, 13, 14, 15], hash = [7372, 18805, 50537, 31579, 62253, 24510];
          const keys = sec.map((v, i) => s.box(8 + i * 58, 26, 54, 38, `08:${v}`));
          s.text(180, 14, { en: 'Keys: six seconds in a row', fr: 'Clés : six secondes de suite' });
          const info = s.text(180, 108, '');
          const part = Array.from({ length: 8 }, (_, i) => s.box(6 + i * 44, 176, 40, 48, `p${i}`));
          let mode = '';
          const place = async (m, to) => {
            mode = m; part.forEach((p, i) => p.cls('good', false).cls('bad', false).cls('on', false).say(`p${i}`));
            await Promise.all(keys.map((k, i) => s.fly(k, part[to(i)], m === 'hash' ? String(hash[i]) : `08:${sec[i]}`, 1200)));
            const n = part.map((_, j) => sec.filter((_, i) => to(i) === j).length);
            n.forEach((c, j) => { if (c) part[j].say(`p${j}\n×${c}`).cls(c > 3 ? 'bad' : 'good'); });
          };
          s.say({ en: 'Place these six keys, then read a range of them.', fr: 'Placez ces six clés, puis lisez-en une plage.' });
          s.button({ en: 'By key range', fr: 'Par plage de clés' }, async () => {
            info.say({ en: 'neighbours stay together', fr: 'les voisines restent ensemble' });
            await place('range', () => 4);
            s.say({ en: 'Neighbours fall into the same range, so into one partition. If they are all written at once, it runs hot.', fr: 'Les voisines tombent dans la même plage, donc dans une seule partition. Si on les écrit toutes à la fois, elle chauffe.' });
          });
          s.button({ en: 'By hash', fr: 'Par hachage' }, async () => {
            info.say({ en: 'hash: 0 to 65,535, cut in 8 slices', fr: 'hachage : 0 à 65 535, coupé en 8' });
            await place('hash', i => Math.floor(hash[i] / 8192));
            s.say({ en: 'Nearly identical keys get very different hashes, so they spread over five partitions.', fr: 'Des clés presque identiques ont des hachages très différents : elles se répartissent sur cinq partitions.' });
          });
          s.button({ en: 'Read 08:10 to 08:13', fr: 'Lire de 08:10 à 08:13' }, async () => {
            if (!mode) return s.say({ en: 'Place the keys first.', fr: 'Placez d’abord les clés.' });
            const from = { x: 180, y: 108 }, ask = mode === 'hash' ? part : [part[4]];
            part.forEach(p => p.cls('on', false));
            await Promise.all(ask.map(p => s.fly(from, p, '?', 900)));
            ask.forEach(p => p.cls('on'));
            s.say(mode === 'hash' ? { en: 'The order is gone. A range query has to be sent to **all** the partitions.', fr: 'L’ordre est perdu. Une requête de plage doit partir vers **toutes** les partitions.' }
              : { en: 'The keys are sorted in one place. One partition answers.', fr: 'Les clés sont triées au même endroit. Une seule partition répond.' });
          });
        },
      },
      quiz: {
        q: { en: 'You partition by hash of the key. Which query becomes inefficient?', fr: 'Vous partitionnez par hachage de la clé. Quelle requête devient inefficace ?' },
        options: [{ en: 'Reading one record by its exact key', fr: 'Lire un enregistrement par sa clé exacte' }, { en: 'Writing a new record', fr: 'Écrire un nouvel enregistrement' }, { en: 'Reading all keys between A and F', fr: 'Lire toutes les clés entre A et F' }],
        answer: 2,
        why: { en: 'Hashing scatters neighbouring keys, so a range is spread everywhere. For an exact key, you can compute the hash and go straight there.', fr: 'Le hachage disperse les clés voisines : une plage se trouve partout. Pour une clé exacte, on calcule le hachage et on y va directement.' },
      },
      cards: [
        { id: 'trade', q: { en: 'Range or hash partitioning: what is the trade-off?', fr: 'Partitionnement par plage ou par hachage : quel compromis ?' }, a: { en: 'Range keeps the order, so range queries are efficient, but hot spots are a risk. Hash spreads load more evenly but loses the order.', fr: 'La plage garde l’ordre, donc les requêtes de plage sont efficaces, mais avec un risque de points chauds. Le hachage répartit mieux mais perd l’ordre.' } },
        { id: 'compound', q: { en: 'How does the key `(user_id, update_timestamp)` get you the best of both in Cassandra?', fr: 'Dans Cassandra, comment la clé `(user_id, update_timestamp)` combine-t-elle les deux avantages ?' }, a: { en: 'The user is hashed, which spreads users out. The timestamp only sorts, so one user’s updates can be read by time range.', fr: 'L’utilisateur est haché, ce qui répartit les utilisateurs. L’horodatage ne sert qu’à trier : on peut lire les publications d’un utilisateur sur une période.' } },
        { id: 'builtin', q: { en: 'Why might your language’s built-in hash function be unsuitable for partitioning?', fr: 'Pourquoi la fonction de hachage de votre langage peut-elle ne pas convenir au partitionnement ?' }, a: { en: 'The same key may get a different value in another process, as with Java’s `Object.hashCode()`.', fr: 'La même clé peut recevoir une autre valeur dans un autre processus, comme avec `Object.hashCode()` en Java.' } },
      ],
    },
    {
      id: 'celebrity-hot-key', kind: 'case', p: 205,
      parent: 'hashed-keys', link: { en: 'not enough for one famous key', fr: 'insuffisant pour une clé célèbre' },
      title: { en: 'The celebrity who melts one partition', fr: 'La célébrité qui fait fondre une partition' },
      line: {
        en: 'Hashing spreads **different** keys. It can do nothing when everyone wants the **same** key.',
        fr: 'Le hachage répartit des clés **différentes**. Il ne peut rien quand tout le monde veut la **même** clé.',
      },
      story: {
        en: ['The book’s example. On a social media site, a celebrity with **millions of followers** does something, and a storm of activity follows.',
          'All those writes carry the same key: perhaps the celebrity’s user ID, or the ID of the post people comment on. The same ID always has the same hash. So they all hit the **same partition**, hashing or not.',
          '**What can you do?** Most data systems today cannot fix this by themselves, so the application must. If a key is known to be very hot, add a random number to it. Two digits are enough to split its writes over **100 different keys**.',
          '**The price.** A read must now fetch all 100 keys and combine them. And since it is only worth doing for the few hot keys, you must remember which ones you split.'],
        fr: ['L’exemple du livre. Sur un réseau social, une célébrité suivie par **des millions de personnes** fait quelque chose, et une tempête d’activité suit.',
          'Toutes ces écritures portent la même clé : peut-être l’identifiant de la célébrité, ou celui de la publication que les gens commentent. Le même identifiant a toujours le même hachage. Elles frappent donc toutes la **même partition**, hachage ou pas.',
          '**Que faire ?** Aujourd’hui, la plupart des systèmes ne savent pas corriger cela seuls : c’est à l’application de le faire. Si l’on sait qu’une clé est très chaude, on lui ajoute un nombre aléatoire. Deux chiffres suffisent pour répartir ses écritures sur **100 clés différentes**.',
          '**Le prix.** Une lecture doit maintenant chercher les 100 clés et les combiner. Et comme cela ne vaut la peine que pour les quelques clés chaudes, il faut retenir lesquelles ont été divisées.'],
      },
      terms: ['skew', 'hot-spot', 'hash-function'],
      ideas: [
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 205,
          label: { en: 'Same key, same hash, same place', fr: 'Même clé, même hachage, même endroit' },
          text: { en: 'Hashing reduces hot spots, but it cannot remove the ones caused by a single very popular key.', fr: 'Le hachage réduit les points chauds, mais il ne supprime pas ceux que crée une seule clé très populaire.' },
          quote: { en: 'Hashing the key doesn’t help, as the hash of two identical IDs is still the same.', fr: 'Hacher la clé n’aide pas, car le hachage de deux identifiants identiques reste le même.' } },
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 205,
          label: { en: 'It is your job to fix it', fr: 'C’est à vous de corriger' },
          text: { en: 'Databases may learn to detect such keys one day. For now, the application has to deal with them.', fr: 'Les bases sauront peut-être un jour détecter ces clés. Pour l’instant, l’application doit s’en charger.' },
          quote: { en: 'it’s the responsibility of the application to reduce the skew', fr: 'c’est à l’application de réduire le déséquilibre' } },
        { group: { en: 'The fix', fr: 'La solution' }, p: 205,
          label: { en: 'Glue a random number to the hot key', fr: 'Coller un nombre aléatoire à la clé chaude' },
          text: { en: 'One key becomes 100, and those can live in different partitions.', fr: 'Une clé en devient 100, qui peuvent vivre dans des partitions différentes.' },
          quote: { en: 'a simple technique is to add a random number to the beginning or end of the key', fr: 'une technique simple consiste à ajouter un nombre aléatoire au début ou à la fin de la clé' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 205,
          label: { en: 'Reads work harder', fr: 'Les lectures travaillent plus' },
          text: { en: 'The pieces must be put back together at every read.', fr: 'Il faut rassembler les morceaux à chaque lecture.' },
          quote: { en: 'they have to read the data from all 100 keys and combine it', fr: 'elles doivent lire les données des 100 clés et les combiner' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 205,
          label: { en: 'Only for the hot few', fr: 'Seulement pour les plus chaudes' },
          text: { en: 'For ordinary keys, splitting is wasted effort. So keep a list of the keys you did split.', fr: 'Pour les clés ordinaires, c’est du travail perdu. Gardez donc une liste des clés que vous avez divisées.' },
          quote: { en: 'you also need some way of keeping track of which keys are being split', fr: 'il faut aussi un moyen de savoir quelles clés sont divisées' } },
      ],
      scene: {
        title: { en: 'One hot key, before and after adding a random number', fr: 'Une clé brûlante, avant et après l’ajout d’un nombre aléatoire' },
        setup(s) {
          const fans = [0, 1, 2].map(i => s.user(8, 14 + i * 74, `Fan ${i + 1}`));
          const h = s.box(118, 96, 76, 48, { en: 'hash\nof key', fr: 'hachage\nde la clé' });
          const part = [0, 1, 2].map(i => s.db(262, 14 + i * 76, 90, 56, `Partition\n${i + 1}`));
          fans.forEach(f => s.line(f, h)); part.forEach(p => s.line(h, p));
          const wave = async (keys, to, ms = 600) => { await Promise.all(fans.map((f, i) => s.fly(f, h, keys[i], ms))); await Promise.all(keys.map((k, i) => s.fly(h, part[to[i]], k, ms))); };
          s.steps([
            { say: { en: 'A quiet day. People write about different users, and hashing spreads the keys.', fr: 'Un jour calme. On écrit au sujet d’utilisateurs différents, et le hachage répartit les clés.' },
              run: async () => { await wave(['ann', 'bob', 'cy'], [0, 1, 2]); part.forEach(p => p.cls('good')); } },
            { say: { en: 'A celebrity does something. Now every write has the same key.', fr: 'Une célébrité fait quelque chose. Toutes les écritures ont maintenant la même clé.' },
              run: async () => { for (let i = 0; i < 3; i++) await wave(['star', 'star', 'star'], [1, 1, 1], 450); part[1].cls('good', false).cls('bad'); } },
            { say: { en: 'Same ID, same hash, same partition. The other machines cannot help.', fr: 'Même identifiant, même hachage, même partition. Les autres machines ne peuvent pas aider.' }, run: () => { part[0].cls('good', false).cls('off'); part[2].cls('good', false).cls('off'); } },
            { say: { en: 'The application adds a random two-digit number. One key becomes up to **100 keys**.', fr: 'L’application ajoute un nombre aléatoire à deux chiffres. Une clé en devient jusqu’à **100**.' },
              run: async () => { part.forEach(p => p.cls('off', false).cls('bad', false)); await wave(['star07', 'star42', 'star93'], [2, 0, 1]); await wave(['star58', 'star11', 'star86'], [0, 1, 2]); part.forEach(p => p.cls('good')); } },
            { say: { en: 'The price comes when you read: collect all 100 keys, from everywhere, and combine them.', fr: 'Le prix se paie à la lecture : rassembler les 100 clés, partout, et les combiner.' },
              run: async () => { await s.fly(fans[1], h, '?', 500); await Promise.all(part.map(p => s.fly(h, p, '?', 600))); await Promise.all(part.map(p => s.fly(p, h, { en: 'pieces', fr: 'morceaux' }, 700))); await s.fly(h, fans[1], { en: 'all', fr: 'tout' }, 500); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Your keys are hashed, but one viral post overloads a partition. What does the book suggest?', fr: 'Vos clés sont hachées, mais une publication virale surcharge une partition. Que suggère le livre ?' },
        options: [{ en: 'Add a random number to that one key', fr: 'Ajouter un nombre aléatoire à cette clé' }, { en: 'Use a stronger hash function', fr: 'Utiliser une fonction de hachage plus solide' }, { en: 'Add a random number to every key', fr: 'Ajouter un nombre aléatoire à toutes les clés' }],
        answer: 0,
        why: { en: 'Any hash gives identical keys the same result. And splitting every key would be unnecessary work, since most are not hot.', fr: 'N’importe quel hachage donne le même résultat pour des clés identiques. Et tout diviser serait un travail inutile : la plupart des clés ne sont pas chaudes.' },
      },
      cards: [
        { id: 'why-hash-fails', q: { en: 'Why does hashing not protect you from a celebrity?', fr: 'Pourquoi le hachage ne vous protège-t-il pas d’une célébrité ?' }, a: { en: 'All requests are for the same key, and the same key always has the same hash.', fr: 'Toutes les requêtes visent la même clé, et une même clé a toujours le même hachage.' } },
        { id: 'read-cost', q: { en: 'You split a hot key into 100. What two costs do you take on?', fr: 'Vous divisez une clé chaude en 100. Quels sont les deux coûts ?' }, a: { en: 'Reads must fetch and combine 100 keys, and you must keep track of which keys are split.', fr: 'Les lectures doivent chercher et combiner 100 clés, et il faut retenir quelles clés sont divisées.' } },
      ],
    },
    {
      id: 'partitioned-indexes', p: [206, 209],
      link: { en: 'then, search by something else', fr: 'puis chercher par autre chose' },
      title: { en: 'Where should the index live?', fr: 'Où ranger l’index ?' },
      line: {
        en: 'Searching by colour or make needs a **secondary index**. Keep it local and writes are easy. Make it global and reads are easy.',
        fr: 'Chercher par couleur ou par marque demande un **index secondaire**. Local, il simplifie les écritures. Global, il simplifie les lectures.',
      },
      story: {
        en: ['Two shelves of toy cars, and you want all the red ones.',
          '**First way.** Each shelf has its own little list of what is on it. Adding a car is simple: update that shelf’s list. But to find the red ones, you must read **both** lists.',
          '**Second way.** One big list for all the cars, torn in two: colours A to R on the first page, S to Z on the second. Red? One page, done. But adding a silver Audi may mean writing on **both** pages, one for “silver” and one for “Audi”.'],
        fr: ['Deux étagères de petites voitures, et vous voulez toutes les rouges.',
          '**Première façon.** Chaque étagère a sa propre petite liste. Ajouter une voiture est simple : on met à jour la liste de cette étagère. Mais pour trouver les rouges, il faut lire **les deux** listes.',
          '**Deuxième façon.** Une seule grande liste pour toutes les voitures, déchirée en deux : une page pour les premières lettres, une page pour les dernières. Une couleur ? Une seule page à lire. Mais ajouter une Audi grise peut obliger à écrire sur **les deux** pages, une pour la couleur et une pour « Audi ».'],
      },
      terms: ['local-index', 'scatter-gather', 'global-index'],
      ideas: [
        { group: { en: 'The problem', fr: 'Le problème' }, p: 206,
          label: { en: 'The key no longer tells you where to look', fr: 'La clé ne dit plus où chercher' },
          text: { en: 'A secondary index finds every record with some value, such as all red cars. Those records can be anywhere.', fr: 'Un index secondaire trouve tous les enregistrements ayant une valeur donnée, comme toutes les voitures rouges. Ils peuvent être n’importe où.' },
          quote: { en: 'The problem with secondary indexes is that they don’t map neatly to partitions.', fr: 'Le problème des index secondaires est qu’ils ne correspondent pas proprement aux partitions.' } },
        { group: { en: 'Local index', fr: 'Index local' }, p: 207,
          label: { en: 'Each partition minds its own business', fr: 'Chaque partition s’occupe d’elle-même' },
          text: { en: 'Writing a document touches one partition only: the one that holds it.', fr: 'Écrire un document ne touche qu’une partition : celle qui le contient.' },
          quote: { en: 'each partition maintains its own secondary indexes, covering only the documents in that partition', fr: 'chaque partition tient ses propres index secondaires, qui ne couvrent que les documents de cette partition' } },
        { group: { en: 'Local index', fr: 'Index local' }, p: 207,
          label: { en: 'Reads must ask everyone', fr: 'La lecture doit interroger tout le monde' },
          text: { en: 'Send the query to all partitions, gather the results, and wait for the slowest. Still, MongoDB, Riak, Cassandra, Elasticsearch, SolrCloud and VoltDB work this way.', fr: 'On envoie la requête à toutes les partitions, on rassemble les résultats et on attend la plus lente. Pourtant MongoDB, Riak, Cassandra, Elasticsearch, SolrCloud et VoltDB procèdent ainsi.' },
          quote: { en: 'it can make read queries on secondary indexes quite expensive', fr: 'cela peut rendre les lectures sur les index secondaires assez coûteuses' } },
        { group: { en: 'Global index', fr: 'Index global' }, p: 208,
          label: { en: 'One index, itself cut in pieces', fr: 'Un seul index, lui-même découpé' },
          text: { en: 'It covers all the data, but cannot sit on one node, which would become a bottleneck. It is cut by the word you search for, or by a hash of it.', fr: 'Il couvre toutes les données, mais ne peut pas tenir sur un seul nœud, qui deviendrait un goulot d’étranglement. On le découpe selon le terme recherché, ou selon son hachage.' },
          quote: { en: 'a client only needs to make a request to the partition containing the term that it wants', fr: 'un client n’a qu’à interroger la partition qui contient le terme voulu' } },
        { group: { en: 'Global index', fr: 'Index global' }, p: [208, 209],
          label: { en: 'Writes get harder', fr: 'Les écritures se compliquent' },
          text: { en: 'One document contains several terms, and each may live on a different node.', fr: 'Un document contient plusieurs termes, et chacun peut être sur un nœud différent.' },
          quote: { en: 'the downside of a global index is that writes are slower and more complicated', fr: 'l’inconvénient d’un index global est que les écritures sont plus lentes et plus compliquées' } },
        { group: { en: 'Global index', fr: 'Index global' }, p: 209,
          label: { en: 'The index often lags a little', fr: 'L’index a souvent un peu de retard' },
          text: { en: 'It is often updated afterwards, so a change may not show at once. Amazon DynamoDB says a fraction of a second normally, longer when its infrastructure has faults.', fr: 'Il est souvent mis à jour après coup : un changement peut ne pas apparaître tout de suite. Amazon DynamoDB annonce une fraction de seconde en temps normal, plus en cas de panne de son infrastructure.' },
          quote: { en: 'In practice, updates to global secondary indexes are often asynchronous', fr: 'En pratique, les mises à jour des index secondaires globaux sont souvent asynchrones' } },
      ],
      scene: {
        title: { en: 'Used cars for sale, with a local or a global index', fr: 'Des voitures d’occasion, avec un index local ou global' },
        setup(s) {
          const frame = [0, 1].map(i => s.box(4 + i * 180, 22, 172, 142));
          [0, 1].forEach(i => s.text(90 + i * 180, 11, `Partition ${i}`));
          const cars = [s.box(10, 28, 160, 60), s.box(190, 28, 160, 60)], idx = [s.box(10, 98, 160, 60, '', 'on'), s.box(190, 98, 160, 60, '', 'on')];
          const user = s.user(163, 180, 'Client');
          let global = false, has = false;
          const draw = () => {
            cars[0].say('191 red Honda\n214 black Dodge\n306 red Ford'); cars[1].say(`515 silver Ford\n768 red Volvo\n${has ? '893 silver Audi' : '...'}`);
            const sil = has ? 'silver: 515, 893' : 'silver: 515';
            if (global) { idx[0].say(`red: 191, 306, 768\nblack: 214\nAudi: ${has ? 893 : '...'}`); idx[1].say(`${sil}\nHonda: 191\nVolvo: 768`); }
            else { idx[0].say('red: 191, 306\nblack: 214\nHonda: 191'); idx[1].say(`red: 768\n${sil}\nAudi: ${has ? 893 : '...'}`); }
            [...cars, ...idx].forEach(x => x.cls('good', false));
          };
          draw();
          s.say({ en: 'Cars on top, their index below. It is **local** now: each side lists only its own cars (extract).', fr: 'En haut les voitures, en dessous l’index. Il est **local** : chaque côté ne liste que ses propres voitures. Extrait : red = rouge, silver = gris.' });
          s.button({ en: 'Switch index', fr: 'Changer d’index' }, async () => {
            global = !global; draw();
            s.say(global ? { en: '**Global** index. It covers all cars. Words from A to R are on the left for colours, S to Z on the right.', fr: 'Index **global**. Il couvre toutes les voitures. Pour les couleurs, les mots de A à R sont à gauche, de S à Z à droite.' }
              : { en: '**Local** index. Each partition lists only its own cars.', fr: 'Index **local**. Chaque partition ne liste que ses propres voitures.' });
          });
          s.button({ en: 'Find red cars', fr: 'Chercher les rouges' }, async () => {
            draw();
            const ask = global ? [idx[0]] : idx;
            await Promise.all(ask.map(x => s.fly(user, x, 'red?', 800)));
            ask.forEach(x => x.cls('good'));
            await Promise.all(ask.map((x, i) => s.fly(x, user, global ? '×3' : i ? '×1' : '×2', 800)));
            s.say(global ? { en: 'One partition knows all three red cars. Reading is easy.', fr: 'Une seule partition connaît les trois voitures rouges. Lire est facile.' }
              : { en: 'Red cars are on both sides, so both must be asked and the answers combined: **scatter/gather**.', fr: 'Il y a des rouges des deux côtés : il faut interroger les deux et combiner les réponses. C’est le **scatter/gather**.' });
          });
          s.button({ en: 'Add a silver Audi', fr: 'Ajouter une Audi grise' }, async () => {
            has = false; draw();
            await s.fly(user, cars[1], '893', 800);
            await Promise.all((global ? [[idx[1], 'silver'], [idx[0], 'Audi']] : [[idx[1], 'silver']]).map(([x, t]) => s.fly(cars[1], x, t, 900)));
            has = true; draw(); cars[1].cls('good'); idx[1].cls('good'); if (global) idx[0].cls('good');
            s.say(global ? { en: '“Silver” is on the right, “Audi” on the left. One car, two partitions to update. Writing is harder.', fr: '« Silver » est à droite, « Audi » à gauche. Une voiture, deux partitions à mettre à jour. Écrire est plus compliqué.' }
              : { en: 'The car and its index entries stay in one partition. Writing is easy.', fr: 'La voiture et ses entrées d’index restent dans une partition. Écrire est facile.' });
          });
        },
      },
      quiz: {
        q: { en: 'You use a local index and search by colour. What happens?', fr: 'Vous utilisez un index local et cherchez par couleur. Que se passe-t-il ?' },
        options: [{ en: 'One partition holds all the red cars', fr: 'Une partition contient toutes les voitures rouges' }, { en: 'Every partition is asked and the answers are combined', fr: 'Toutes les partitions sont interrogées et les réponses combinées' }, { en: 'The search may be out of date, because the index is updated later', fr: 'Le résultat peut être périmé, car l’index est mis à jour plus tard' }],
        answer: 1,
        why: { en: 'Each partition only knows its own cars. Delayed updates are the usual worry with global indexes.', fr: 'Chaque partition ne connaît que ses voitures. Le retard de mise à jour est plutôt le souci habituel des index globaux.' },
      },
      cards: [
        { id: 'choose', q: { en: 'Local or global index: which makes reads easy, and which makes writes easy?', fr: 'Index local ou global : lequel facilite la lecture, lequel facilite l’écriture ?' }, a: { en: 'Local: easy writes (one partition), costly reads (all partitions). Global: easy reads (one partition), harder writes (several).', fr: 'Local : écriture simple (une partition), lecture coûteuse (toutes). Global : lecture simple (une partition), écriture plus compliquée (plusieurs).' } },
        { id: 'global-not-one', q: { en: 'Why is a global index not kept on a single node?', fr: 'Pourquoi un index global n’est-il pas gardé sur un seul nœud ?' }, a: { en: 'That node would likely become a bottleneck, which defeats the point of partitioning. So the index is partitioned too.', fr: 'Ce nœud deviendrait sans doute un goulot d’étranglement, ce qui annule l’intérêt du partitionnement. L’index est donc partitionné lui aussi.' } },
        { id: 'tail', q: { en: 'Even with parallel queries, why can scatter/gather be slow?', fr: 'Même avec des requêtes en parallèle, pourquoi le scatter/gather peut-il être lent ?' }, a: { en: 'It is prone to tail latency amplification: the more partitions you ask, the likelier one of them is slow.', fr: 'Il est sujet à l’amplification de la latence de queue : plus on interroge de partitions, plus l’une d’elles risque d’être lente.' } },
      ],
    },
    {
      id: 'moving-partitions', p: [209, 213],
      link: { en: 'then, machines come and go', fr: 'puis des machines vont et viennent' },
      title: { en: 'When a machine joins, move as little as possible', fr: 'Quand une machine arrive, déplacer le moins possible' },
      line: {
        en: 'Never use `hash mod N`. Make more partitions than nodes and move **whole partitions**.',
        fr: 'N’utilisez jamais `hash mod N`. Créez plus de partitions que de nœuds et déplacez des **partitions entières**.',
      },
      story: {
        en: ['Four children share twenty boxes of toys. A fifth arrives.',
          '**Bad way.** Start counting again from one, five children this time. Almost every box changes hands, and nobody can play for an hour.',
          '**Good way.** Each child gives the newcomer one box. Four boxes move, sixteen stay where they are. Nothing inside any box was touched.'],
        fr: ['Quatre enfants se partagent vingt boîtes de jouets. Un cinquième arrive.',
          '**Mauvaise façon.** On recommence toute la distribution, à cinq cette fois. Presque toutes les boîtes changent de mains, et personne ne joue pendant une heure.',
          '**Bonne façon.** Chacun donne une boîte au nouveau. Quatre boîtes bougent, seize restent en place. Le contenu des boîtes n’a pas été touché.'],
      },
      terms: ['rebalancing', 'dynamic-partitioning', 'pre-splitting', 'consistent-hashing'],
      ideas: [
        { group: { en: 'What good looks like', fr: 'Ce qu’on attend' }, p: 209,
          label: { en: 'Fair, uninterrupted, minimal', fr: 'Équitable, sans interruption, minimal' },
          text: { en: 'Afterwards the load is shared fairly. Meanwhile reads and writes go on. And no more data moves than needed.', fr: 'Après, la charge est partagée équitablement. Pendant, les lectures et les écritures continuent. Et on ne déplace que le nécessaire.' },
          quote: { en: 'No more data than necessary should be moved between nodes', fr: 'Il ne faut pas déplacer entre les nœuds plus de données que nécessaire' } },
        { group: { en: 'What good looks like', fr: 'Ce qu’on attend' }, p: 210,
          label: { en: 'The trap: hash mod N', fr: 'Le piège : hash mod N' },
          text: { en: 'It looks so easy. But a key whose hash is 123456 sits on node 6 of 10, then node 3 of 11, then node 0 of 12. It moves every time.', fr: 'Cela paraît si simple. Mais une clé de hachage 123456 est sur le nœud 6 avec 10 nœuds, le 3 avec 11, le 0 avec 12. Elle déménage à chaque fois.' },
          quote: { en: 'if the number of nodes N changes, most of the keys will need to be moved from one node to another', fr: 'si le nombre de nœuds N change, la plupart des clés devront passer d’un nœud à un autre' } },
        { group: { en: 'Three good strategies', fr: 'Trois bonnes stratégies' }, p: 210,
          label: { en: 'A fixed number of partitions', fr: 'Un nombre fixe de partitions' },
          text: { en: 'For example 1,000 partitions on 10 nodes. A new node takes a few from each. Riak, Elasticsearch, Couchbase and Voldemort do this.', fr: 'Par exemple 1 000 partitions pour 10 nœuds. Un nouveau nœud en prend quelques-unes à chacun. Riak, Elasticsearch, Couchbase et Voldemort font ainsi.' },
          quote: { en: 'create many more partitions than there are nodes, and assign several partitions to each node', fr: 'créer bien plus de partitions qu’il n’y a de nœuds, et attribuer plusieurs partitions à chaque nœud' } },
        { group: { en: 'Three good strategies', fr: 'Trois bonnes stratégies' }, p: 211,
          label: { en: 'But guess that number well', fr: 'Mais devinez bien ce nombre' },
          text: { en: 'It is also the maximum number of nodes you can ever have. Very large partitions are expensive to move and to recover. Too many small ones cost too much to manage.', fr: 'C’est aussi le nombre maximal de nœuds possible. De très grosses partitions coûtent cher à déplacer et à récupérer. Trop de petites coûtent cher à gérer.' },
          quote: { en: 'the number of partitions configured at the outset is the maximum number of nodes you can have', fr: 'le nombre de partitions configuré au départ est le nombre maximal de nœuds que vous pouvez avoir' } },
        { group: { en: 'Three good strategies', fr: 'Trois bonnes stratégies' }, p: 212,
          label: { en: 'Split when too big, merge when small', fr: 'Diviser si trop grosse, fusionner si trop petite' },
          text: { en: 'HBase splits at 10 GB by default. The count adapts to the data. But an empty database starts with one partition, so one node takes all the writes, unless you pre-split.', fr: 'HBase divise à 10 Go par défaut. Le nombre s’adapte aux données. Mais une base vide commence avec une partition : un seul nœud prend toutes les écritures, sauf si on la découpe à l’avance.' },
          quote: { en: 'it is split into two partitions so that approximately half of the data ends up on each side of the split', fr: 'elle est divisée en deux partitions, avec environ la moitié des données de chaque côté' } },
        { group: { en: 'Three good strategies', fr: 'Trois bonnes stratégies' }, p: 213,
          label: { en: 'A fixed number per node', fr: 'Un nombre fixe par nœud' },
          text: { en: 'Used by Cassandra and Ketama. A new node splits some partitions chosen at random and takes half of each. This needs hash partitioning.', fr: 'Utilisé par Cassandra et Ketama. Un nouveau nœud divise des partitions tirées au hasard et prend la moitié de chacune. Il faut un partitionnement par hachage.' },
          quote: { en: 'make the number of partitions proportional to the number of nodes', fr: 'rendre le nombre de partitions proportionnel au nombre de nœuds' } },
      ],
      scene: {
        title: { en: 'A fifth node joins: how many things must move?', fr: 'Un cinquième nœud arrive : combien de déplacements ?' },
        setup(s) {
          const nodes = Array.from({ length: 5 }, (_, i) => s.box(3 + i * 72, 40, 66, 132));
          nodes.forEach((n, i) => s.text(n.x, 184, { en: `Node ${i}`, fr: `Nœud ${i}` }));
          nodes[4].cls('off');
          const info = s.text(180, 16, ''), spot = (node, k) => [3 + node * 72 + 18 + (k % 2) * 31, 40 + 22 + Math.floor(k / 2) * 42];
          const tiles = Array.from({ length: 20 }, (_, i) => { const [x, y] = spot(i % 4, Math.floor(i / 4)); return s.box(x - 14, y - 14, 28, 28, String(i)); });
          s.text(180, 214, { en: 'five nodes, 20 numbered pieces', fr: 'cinq nœuds, 20 morceaux numérotés' });
          const home = async () => {
            nodes[4].cls('off'); info.say('');
            await Promise.all(tiles.map((t, i) => { t.cls('bad', false).cls('good', false); return t.move(...spot(i % 4, Math.floor(i / 4)), 400); }));
          };
          const go = async (to, cls) => {
            await home(); nodes[4].cls('off', false);
            const fill = [0, 0, 0, 0, 0]; let moved = 0;
            await Promise.all(tiles.map((t, i) => { const n = to(i); if (n !== i % 4) { moved++; t.cls(cls); } return t.move(...spot(n, fill[n]++), 1600); }));
            info.say({ en: `${moved} of 20 changed node`, fr: `${moved} sur 20 ont changé de nœud` });
          };
          s.say({ en: 'Four nodes hold 20 pieces. Bring in node 4, one way or the other.', fr: 'Quatre nœuds contiennent 20 morceaux. Faites entrer le nœud 4, d’une façon ou de l’autre.' });
          s.button({ en: 'With hash mod N', fr: 'Avec hash mod N' }, async () => {
            await go(i => i % 5, 'bad');
            s.say({ en: 'Read the numbers as hashes. `mod 4` became `mod 5`, so most keys must travel. Far too expensive.', fr: 'Lisez les numéros comme des hachages. `mod 4` est devenu `mod 5` : la plupart des clés doivent voyager. Bien trop cher.' });
          });
          s.button({ en: 'With fixed partitions', fr: 'Avec des partitions fixes' }, async () => {
            await go(i => i % 5 === 4 ? 4 : i % 4, 'good');
            s.say({ en: 'Read the numbers as partitions. The newcomer takes one from each node, whole. The keys inside do not change partition.', fr: 'Lisez les numéros comme des partitions. Le nouveau en prend une à chaque nœud, entière. Les clés ne changent pas de partition.' });
          });
        },
      },
      quiz: {
        q: { en: 'You have 1,000 fixed partitions on 10 nodes and add an 11th. What changes?', fr: 'Vous avez 1 000 partitions fixes sur 10 nœuds et en ajoutez un 11e. Qu’est-ce qui change ?' },
        options: [{ en: 'Which node holds which partition', fr: 'Quel nœud contient quelle partition' }, { en: 'Which partition each key belongs to', fr: 'La partition à laquelle appartient chaque clé' }, { en: 'The number of partitions', fr: 'Le nombre de partitions' }],
        answer: 0,
        why: { en: 'Whole partitions move to the new node. Their number stays the same, and so does each key’s partition.', fr: 'Des partitions entières passent au nouveau nœud. Leur nombre reste le même, tout comme la partition de chaque clé.' },
      },
      cards: [
        { id: 'mod-n', q: { en: 'Why is `hash(key) mod N` a bad way to choose a node?', fr: 'Pourquoi `hash(key) mod N` est-il un mauvais moyen de choisir un nœud ?' }, a: { en: 'When N changes, most keys have to move to another node, which is very expensive.', fr: 'Quand N change, la plupart des clés doivent changer de nœud, ce qui coûte très cher.' } },
        { id: 'three-ways', q: { en: 'What sets the number of partitions in each of the three strategies?', fr: 'Dans chacune des trois stratégies, de quoi dépend le nombre de partitions ?' }, a: { en: 'Fixed: chosen once at the start. Dynamic: follows the size of the data. Per node: follows the number of nodes.', fr: 'Fixe : choisi une fois au départ. Dynamique : suit la taille des données. Par nœud : suit le nombre de nœuds.' } },
        { id: 'presplit', q: { en: 'What problem does pre-splitting solve, and what must you know to use it with key ranges?', fr: 'Quel problème le découpage initial résout-il, et que faut-il savoir pour l’utiliser avec des plages de clés ?' }, a: { en: 'An empty database has one partition, so one node does everything. For key ranges you must already know how your keys will be distributed.', fr: 'Une base vide n’a qu’une partition, donc un nœud fait tout. Avec des plages, il faut déjà savoir comment les clés seront réparties.' } },
      ],
    },
    {
      id: 'human-in-the-loop', p: [213, 214],
      parent: 'moving-partitions', link: { en: 'who decides to move?', fr: 'qui décide de déplacer ?' },
      title: { en: 'Keep a human in the loop', fr: 'Garder un humain dans la boucle' },
      line: {
        en: 'Moving partitions is heavy work. A system that decides to do it alone, at the wrong moment, can turn a slow node into a falling cluster.',
        fr: 'Déplacer des partitions est un travail lourd. Un système qui le décide seul, au mauvais moment, peut transformer un nœud lent en cluster qui s’écroule.',
      },
      story: {
        en: ['A waiter is swamped and stops answering. His colleagues decide he must have fainted. So they start moving all his tables to other waiters, in the middle of the rush, and ask **him** to carry the plates.',
          'Now he is even slower, and so is everybody else.',
          'A manager would have looked first and said: “He is just busy. Wait.”'],
        fr: ['Un serveur est débordé et ne répond plus. Ses collègues en concluent qu’il s’est évanoui. En plein coup de feu, ils transfèrent toutes ses tables aux autres, et c’est à **lui** qu’on demande de porter les assiettes.',
          'Le voilà encore plus lent, et tous les autres aussi.',
          'Un responsable aurait d’abord regardé, puis dit : « Il est juste débordé. Attendez. »'],
      },
      terms: ['rebalancing'],
      ideas: [
        { group: { en: 'A sliding scale', fr: 'Une échelle progressive' }, p: 213,
          label: { en: 'From fully automatic to fully manual', fr: 'Du tout automatique au tout manuel' },
          text: { en: 'In between, Couchbase, Riak and Voldemort propose a plan and wait for an administrator to approve it.', fr: 'Entre les deux, Couchbase, Riak et Voldemort proposent un plan et attendent qu’un administrateur le valide.' },
          quote: { en: 'generate a suggested partition assignment automatically, but require an administrator to commit it before it takes effect', fr: 'génèrent automatiquement une proposition de répartition, mais exigent qu’un administrateur la valide avant qu’elle prenne effet' } },
        { group: { en: 'Fully automatic', fr: 'Tout automatique' }, p: 213,
          label: { en: 'Convenient, but unpredictable', fr: 'Pratique, mais imprévisible' },
          text: { en: 'It saves routine work. But rebalancing reroutes requests and moves lots of data, which can slow everything else down.', fr: 'Cela évite du travail de routine. Mais rééquilibrer redirige des requêtes et déplace beaucoup de données, ce qui peut ralentir tout le reste.' },
          quote: { en: 'this process can overload the network or the nodes and harm the performance of other requests while the rebalancing is in progress', fr: 'ce processus peut surcharger le réseau ou les nœuds et nuire aux autres requêtes pendant le rééquilibrage' } },
        { group: { en: 'Fully automatic', fr: 'Tout automatique' }, p: 214,
          label: { en: 'Slow is mistaken for dead', fr: 'Lent, donc cru mort' },
          text: { en: 'With automatic failure detection, an overloaded node may be declared dead. Moving its load away adds even more work, and other nodes may fall in turn.', fr: 'Avec une détection de panne automatique, un nœud surchargé peut être déclaré mort. Déplacer sa charge ajoute encore du travail, et d’autres nœuds peuvent tomber à leur tour.' },
          quote: { en: 'making the situation worse and potentially causing a cascading failure', fr: 'ce qui aggrave la situation et peut provoquer une défaillance en cascade' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 214,
          label: { en: 'Slower, but fewer surprises', fr: 'Plus lent, mais moins de surprises' },
          text: { en: 'Let a person confirm before the data moves.', fr: 'Faites confirmer par une personne avant de déplacer les données.' },
          quote: { en: 'it can be a good thing to have a human in the loop for rebalancing', fr: 'il peut être bon d’avoir un humain dans la boucle pour le rééquilibrage' } },
      ],
      scene: {
        title: { en: 'An overloaded node, handled by a machine or by a person', fr: 'Un nœud surchargé, géré par une machine ou par une personne' },
        setup(s) {
          const base = 200, set = (v) => v.forEach((x, i) => bars[i].set(x).cls('bad', x > 118));
          const bars = [0, 1, 2].map(i => s.bar(30 + i * 82, base, 56, 60, { en: `Node ${i + 1}`, fr: `Nœud ${i + 1}` }));
          const top = i => ({ x: bars[i].x, y: 60 });
          s.text(150, 14, { en: 'Load on each node (sample values)', fr: 'Charge par nœud (valeurs d’exemple)' });
          const boss = s.user(300, 94, 'Admin', 'off');
          const reset = () => { boss.cls('off'); set([125, 62, 58]); };
          reset();
          s.say({ en: 'Node 1 is overloaded for a while and answers slowly. What should the cluster do?', fr: 'Le nœud 1 est surchargé un moment et répond lentement. Que doit faire le cluster ?' });
          s.button({ en: 'Let it react alone', fr: 'Le laisser réagir seul' }, async () => {
            reset();
            await Promise.all([s.fly(top(1), top(0), '?', 600), s.fly(top(2), top(0), '?', 600)]);
            s.say({ en: 'No quick reply. The others conclude that node 1 is **dead**, and start moving its data.', fr: 'Pas de réponse rapide. Les autres concluent que le nœud 1 est **mort** et commencent à déplacer ses données.' });
            for (const v of [[134, 92, 84], [140, 122, 108], [146, 138, 132]]) { await Promise.all([s.fly(top(0), top(1), { en: 'data', fr: 'données' }, 650), s.fly(top(0), top(2), { en: 'data', fr: 'données' }, 650)]); set(v); }
            s.say({ en: 'Copying is work too. Node 1 suffers more, the others fill up, and this can become a **cascading failure**.', fr: 'Copier est aussi un travail. Le nœud 1 souffre davantage, les autres se remplissent, et cela peut devenir une **défaillance en cascade**.' });
          });
          s.button({ en: 'Ask a person first', fr: 'Demander d’abord à quelqu’un' }, async () => {
            reset(); boss.cls('off', false);
            await s.fly(top(2), boss, 'plan?', 800);
            s.say({ en: 'The system suggests a plan. Nothing moves until the administrator approves.', fr: 'Le système propose un plan. Rien ne bouge tant que l’administrateur n’a pas validé.' });
            await s.wait(1300);
            set([84, 62, 58]);
            s.say({ en: 'In this story the peak passed and no data had to move. It is slower, but it helps prevent surprises.', fr: 'Dans cette histoire, le pic est passé et aucune donnée n’a dû bouger. C’est plus lent, mais cela aide à éviter les surprises.' });
          });
        },
      },
      quiz: {
        q: { en: 'A node is slow because it is overloaded. Why can automatic rebalancing make things worse?', fr: 'Un nœud est lent parce qu’il est surchargé. Pourquoi un rééquilibrage automatique peut-il aggraver les choses ?' },
        options: [{ en: 'It deletes the node’s data', fr: 'Il supprime les données du nœud' }, { en: 'It changes the hash function', fr: 'Il change la fonction de hachage' }, { en: 'Moving data adds load to that node, the others and the network', fr: 'Déplacer des données ajoute de la charge à ce nœud, aux autres et au réseau' }],
        answer: 2,
        why: { en: 'The cure is itself heavy work, given to a system that is already struggling.', fr: 'Le remède est lui-même un travail lourd, imposé à un système déjà en difficulté.' },
      },
      cards: [
        { id: 'danger', q: { en: 'What two automatic mechanisms are dangerous together, and why?', fr: 'Quels sont les deux mécanismes automatiques dangereux ensemble, et pourquoi ?' }, a: { en: 'Failure detection and rebalancing. A slow node is taken for dead, and moving its load adds work everywhere.', fr: 'La détection de panne et le rééquilibrage. Un nœud lent est pris pour mort, et déplacer sa charge ajoute du travail partout.' } },
        { id: 'middle', q: { en: 'What is the middle ground between automatic and manual rebalancing?', fr: 'Quel est le juste milieu entre rééquilibrage automatique et manuel ?' }, a: { en: 'The system suggests an assignment, and an administrator commits it. Couchbase, Riak and Voldemort do this.', fr: 'Le système propose une répartition et un administrateur la valide. C’est le cas de Couchbase, Riak et Voldemort.' } },
      ],
    },
    {
      id: 'finding-the-node', p: [214, 216],
      parent: 'moving-partitions', link: { en: 'after a move, who knows where?', fr: 'après un déplacement, qui sait où ?' },
      title: { en: 'Getting each request to the right node', fr: 'Amener chaque requête au bon nœud' },
      line: {
        en: 'Someone must know which node holds “foo”: the **nodes**, a **routing tier**, or the **client**. And they must hear about it when it moves.',
        fr: 'Quelqu’un doit savoir quel nœud contient « foo » : les **nœuds**, une **couche de routage** ou le **client**. Et il doit l’apprendre quand cela change.',
      },
      story: {
        en: ['You are visiting a friend in a big hospital. How do you find the room?',
          'You can ask **any nurse**, who walks you to the right one. You can ask at the **front desk**, which knows every room. Or you can carry the **room list** yourself and go straight there.',
          'All three work, as long as the list is up to date. If your friend was moved this morning, somebody has to tell the person holding the list.'],
        fr: ['Vous rendez visite à un ami dans un grand hôpital. Comment trouver sa chambre ?',
          'Vous pouvez demander à **n’importe quel infirmier**, qui vous guide vers le bon service. Vous pouvez passer par **l’accueil**, qui connaît toutes les chambres. Ou avoir **la liste** sur vous et y aller directement.',
          'Les trois marchent, tant que la liste est à jour. Si votre ami a changé de chambre ce matin, il faut que quelqu’un prévienne celui qui tient la liste.'],
      },
      terms: ['service-discovery', 'routing-tier', 'gossip-protocol', 'mpp'],
      ideas: [
        { group: { en: 'Three ways to route', fr: 'Trois façons de router' }, p: 214,
          label: { en: 'Ask any node', fr: 'Demander à n’importe quel nœud' },
          text: { en: 'If it does not own the partition, it forwards the request and passes the answer back.', fr: 'S’il ne possède pas la partition, il transmet la requête et vous renvoie la réponse.' },
          quote: { en: 'Allow clients to contact any node (e.g., via a round-robin load balancer).', fr: 'Permettre aux clients de contacter n’importe quel nœud (par exemple via un répartiteur de charge à tour de rôle).' } },
        { group: { en: 'Three ways to route', fr: 'Trois façons de router' }, p: 214,
          label: { en: 'Go through a routing tier', fr: 'Passer par une couche de routage' },
          text: { en: 'A go-between that knows the map and sends each request to the right place.', fr: 'Un intermédiaire qui connaît la carte et envoie chaque requête au bon endroit.' },
          quote: { en: 'it only acts as a partition-aware load balancer', fr: 'elle agit seulement comme un répartiteur de charge qui connaît les partitions' } },
        { group: { en: 'Three ways to route', fr: 'Trois façons de router' }, p: 214,
          label: { en: 'Let the client know the map', fr: 'Donner la carte au client' },
          text: { en: 'The client connects straight to the right node. No middleman.', fr: 'Le client se connecte directement au bon nœud. Pas d’intermédiaire.' },
          quote: { en: 'a client can connect directly to the appropriate node, without any intermediary', fr: 'un client peut se connecter directement au bon nœud, sans aucun intermédiaire' } },
        { group: { en: 'Keeping the map fresh', fr: 'Garder la carte à jour' }, p: 215,
          label: { en: 'A coordinator such as ZooKeeper', fr: 'Un coordinateur comme ZooKeeper' },
          text: { en: 'It holds the official map and notifies those who subscribed when something moves. HBase, SolrCloud and Kafka use it. LinkedIn’s Espresso does too, through Helix.', fr: 'Il tient la carte officielle et prévient ses abonnés quand quelque chose bouge. HBase, SolrCloud et Kafka l’utilisent. Espresso, de LinkedIn, aussi, à travers Helix.' },
          quote: { en: 'ZooKeeper maintains the authoritative mapping of partitions to nodes', fr: 'ZooKeeper tient la correspondance officielle entre partitions et nœuds' } },
        { group: { en: 'Keeping the map fresh', fr: 'Garder la carte à jour' }, p: 216,
          label: { en: 'Or let the nodes gossip', fr: 'Ou laisser les nœuds bavarder' },
          text: { en: 'In Cassandra and Riak, nodes tell each other about changes. They are more complex, but need no outside coordinator.', fr: 'Dans Cassandra et Riak, les nœuds se préviennent entre eux. Ils sont plus complexes, mais n’ont pas besoin d’un coordinateur extérieur.' },
          quote: { en: 'they use a gossip protocol among the nodes to disseminate any changes in cluster state', fr: 'ils utilisent un protocole de gossip entre les nœuds pour diffuser les changements d’état du cluster' } },
        { group: { en: 'Bigger questions', fr: 'Des questions plus grosses' }, p: 216,
          label: { en: 'Analytics: many nodes, one query', fr: 'Analytique : plusieurs nœuds, une requête' },
          text: { en: 'Most NoSQL stores read or write one key at a time. MPP databases break a complex query with joins and grouping into stages, many of them run in parallel.', fr: 'La plupart des bases NoSQL lisent ou écrivent une clé à la fois. Les bases MPP découpent une requête complexe, avec jointures et regroupements, en étapes souvent exécutées en parallèle.' },
          quote: { en: 'Queries that involve scanning over large parts of the dataset particularly benefit from such parallel execution.', fr: 'Les requêtes qui parcourent de grandes parties des données profitent particulièrement de cette exécution parallèle.' } },
      ],
      scene: {
        title: { en: 'Three ways to find “foo”, and what happens when it moves', fr: 'Trois façons de trouver « foo », et ce qui se passe quand il déménage' },
        setup(s) {
          const user = s.user(16, 10, 'Client');
          const tier = s.box(124, 8, 100, 40, { en: 'Routing tier', fr: 'Routage' }, 'off');
          const zk = s.box(262, 76, 92, 42, 'ZooKeeper');
          const node = [0, 1, 2].map(i => s.db(14 + i * 118, 168, 96, 58));
          let at = 2;
          const draw = () => node.forEach((n, i) => n.cls('good', i === at).say({ en: `Node ${i}${i === at ? '\nfoo' : ''}`, fr: `Nœud ${i}${i === at ? '\nfoo' : ''}` }));
          draw();
          s.say({ en: 'Read “foo” in each of the three ways. Then move it.', fr: 'Lisez « foo » de chacune des trois façons. Puis déplacez-le.' });
          s.button({ en: 'Any node', fr: 'N’importe quel nœud' }, async () => {
            tier.cls('off'); const first = at === 0 ? 1 : 0;
            await s.fly(user, node[first], 'foo?', 700); await s.fly(node[first], node[at], 'foo?', 600);
            await s.fly(node[at], node[first], 'ok', 600); await s.fly(node[first], user, 'ok', 700);
            s.say({ en: `Node ${first} does not have it, so it asks node ${at} and passes the reply back.`, fr: `Le nœud ${first} ne l’a pas : il demande au nœud ${at} et renvoie la réponse.` });
          });
          s.button({ en: 'Routing tier', fr: 'Couche de routage' }, async () => {
            tier.cls('off', false);
            await s.fly(user, tier, 'foo?', 700); await s.fly(tier, node[at], 'foo?', 700);
            await s.fly(node[at], tier, 'ok', 700); await s.fly(tier, user, 'ok', 700);
            s.say({ en: 'The routing tier knows the map. It handles no request itself, it only passes them on.', fr: 'La couche de routage connaît la carte. Elle ne traite rien elle-même, elle transmet.' });
          });
          s.button({ en: 'Informed client', fr: 'Client informé' }, async () => {
            tier.cls('off');
            await s.fly(user, node[at], 'foo?', 900); await s.fly(node[at], user, 'ok', 900);
            s.say({ en: 'The client knows the map and goes straight there. No middleman.', fr: 'Le client connaît la carte et y va directement. Pas d’intermédiaire.' });
          });
          s.button({ en: 'Move foo', fr: 'Déplacer foo' }, async () => {
            const old = at, now = (at + 1) % 3;
            tier.cls('off', false);
            await s.fly(node[old], node[now], 'foo', 900); at = now; draw();
            await s.fly(node[now], zk, { en: 'moved', fr: 'déplacé' }, 700);
            await Promise.all([s.fly(zk, tier, { en: 'news', fr: 'info' }, 800), s.fly(zk, user, { en: 'news', fr: 'info' }, 1000)]);
            s.say({ en: `“foo” now lives on node ${now}. ZooKeeper notes it and notifies those who subscribed: a routing tier or an informed client.`, fr: `« foo » vit maintenant sur le nœud ${now}. ZooKeeper le note et prévient ses abonnés : une couche de routage ou un client informé.` });
          });
        },
      },
      quiz: {
        q: { en: 'Which problem remains whichever routing method you choose?', fr: 'Quel problème demeure, quelle que soit la méthode de routage ?' },
        options: [{ en: 'Every request needs an extra hop', fr: 'Chaque requête fait un détour' }, { en: 'Whoever routes must learn when partitions change node', fr: 'Celui qui route doit apprendre quand une partition change de nœud' }, { en: 'You must install ZooKeeper', fr: 'Il faut installer ZooKeeper' }],
        answer: 1,
        why: { en: 'An informed client needs no extra hop, and Cassandra and Riak do without ZooKeeper. But an outdated map always sends requests to the wrong node.', fr: 'Un client informé ne fait pas de détour, et Cassandra et Riak se passent de ZooKeeper. Mais une carte périmée envoie toujours les requêtes au mauvais nœud.' },
      },
      cards: [
        { id: 'three', q: { en: 'What are the three ways to route a request in a partitioned database?', fr: 'Quelles sont les trois façons de router une requête dans une base partitionnée ?' }, a: { en: 'Contact any node, which forwards if needed. Go through a routing tier. Or let the client know the partition map.', fr: 'Contacter n’importe quel nœud, qui transmet si besoin. Passer par une couche de routage. Ou faire connaître la carte des partitions au client.' } },
        { id: 'zookeeper', q: { en: 'What does ZooKeeper do for a partitioned database?', fr: 'À quoi sert ZooKeeper dans une base partitionnée ?' }, a: { en: 'It keeps the official map of partitions to nodes and notifies subscribers, such as the routing tier, when it changes.', fr: 'Il tient la carte officielle des partitions et des nœuds, et prévient ses abonnés, comme la couche de routage, quand elle change.' } },
        { id: 'gossip', q: { en: 'What does a gossip protocol gain and cost compared with ZooKeeper?', fr: 'Que gagne-t-on et que perd-on avec un protocole de gossip plutôt que ZooKeeper ?' }, a: { en: 'No dependency on an outside service, but more complexity in the database nodes.', fr: 'Aucune dépendance à un service extérieur, mais plus de complexité dans les nœuds de la base.' } },
      ],
    },
  ],
});
