chapter('ddia', {
  id: 'ch1', n: 1, p: [3, 23],
  title: { en: 'Reliable, scalable, maintainable', fr: 'Fiable, scalable, maintenable' },
  line: {
    en: 'Three promises every good data system tries to keep: survive trouble, survive growth, and stay easy to work on.',
    fr: 'Trois promesses que tout bon système de données essaie de tenir : survivre aux pannes, survivre à la croissance et rester facile à faire évoluer.',
  },
  story: {
    en: ['An app is rarely one tool. It is a database, a cache, a search index and more, held together by your code. So you are not only writing an app: you are designing a **data system**.',
      'This chapter gives you the words to judge one. Is it **reliable**? Is it **scalable**? Is it **maintainable**? And above all, what do those words mean once you measure them?'],
    fr: ['Une application est rarement un seul outil. C’est une base de données, un cache, un index de recherche et d’autres pièces, reliés par votre code. Vous n’écrivez donc pas seulement une application : vous concevez un **système de données**.',
      'Ce chapitre vous donne les mots pour en juger un. Est-il **fiable** ? **Scalable** ? **Maintenable** ? Et surtout, que veulent dire ces mots quand on les mesure ?'],
  },
  terms: [
    { id: 'data-intensive', p: 3, name: { en: 'data-intensive', fr: 'centré sur les données' }, def: {
      en: 'Said of an application whose hard part is the amount, complexity or speed of change of its data, not the computing power it needs.',
      fr: 'Se dit d’une application dont la difficulté vient de la quantité, de la complexité ou de la vitesse de changement des données, et non de la puissance de calcul.' } },
    { id: 'reliability', p: 6, name: { en: 'reliability', fr: 'fiabilité' }, def: {
      en: 'Continuing to work correctly even when things go wrong.',
      fr: 'Continuer à fonctionner correctement même quand quelque chose se passe mal.' } },
    { id: 'fault', p: 7, name: { en: 'fault', fr: 'défaut' }, def: {
      en: 'One part of the system stops behaving as it should. The rest may still cope.',
      fr: 'Une pièce du système ne se comporte plus comme prévu. Le reste peut encore tenir.' } },
    { id: 'failure', p: 7, name: { en: 'failure', fr: 'défaillance' }, def: {
      en: 'The whole system stops giving users the service they need.',
      fr: 'Le système entier ne rend plus le service attendu par l’utilisateur.' } },
    { id: 'fault-tolerant', p: 6, name: { en: 'fault-tolerant (resilient)', fr: 'tolérant aux pannes (résilient)' }, def: {
      en: 'Able to expect certain kinds of faults and cope with them. No system tolerates every kind.',
      fr: 'Capable d’anticiper certains types de défauts et d’y faire face. Aucun système ne les tolère tous.' } },
    { id: 'rolling-upgrade', p: 8, name: { en: 'rolling upgrade', fr: 'mise à jour progressive' }, def: {
      en: 'Updating one machine at a time so that the system as a whole never stops.',
      fr: 'Mettre à jour une machine à la fois, pour que l’ensemble du système ne s’arrête jamais.' } },
    { id: 'scalability', p: 10, name: { en: 'scalability', fr: 'scalabilité (passage à l’échelle)' }, def: {
      en: 'A system’s ability to cope with more load. It only means something for one particular kind of growth.',
      fr: 'La capacité d’un système à encaisser plus de charge. Cela n’a de sens que pour un type de croissance précis.' } },
    { id: 'load-parameter', p: 11, name: { en: 'load parameter', fr: 'paramètre de charge' }, def: {
      en: 'A number that describes how busy a system is, such as requests per second or the ratio of reads to writes.',
      fr: 'Un nombre qui décrit l’activité d’un système, comme les requêtes par seconde ou le rapport entre lectures et écritures.' } },
    { id: 'fan-out', p: 11, name: { en: 'fan-out', fr: 'fan-out (démultiplication)' }, def: {
      en: 'How many further requests one incoming request sets off.',
      fr: 'Le nombre de requêtes supplémentaires que déclenche une seule requête entrante.' } },
    { id: 'throughput', p: 13, name: { en: 'throughput', fr: 'débit' }, def: {
      en: 'How many records a system processes per second, or how long a job takes on a dataset of a given size.',
      fr: 'Le nombre d’enregistrements traités par seconde, ou la durée d’un traitement sur un jeu de données d’une taille donnée.' } },
    { id: 'response-time', p: [13, 14], name: { en: 'response time', fr: 'temps de réponse' }, def: {
      en: 'What the client experiences: processing time plus network and queueing delays.',
      fr: 'Ce que vit le client : le temps de traitement, plus les délais du réseau et des files d’attente.' } },
    { id: 'latency', p: 14, name: { en: 'latency', fr: 'latence' }, def: {
      en: 'The time a request spends waiting to be handled. Often confused with response time.',
      fr: 'Le temps qu’une requête passe à attendre d’être traitée. Souvent confondue avec le temps de réponse.' } },
    { id: 'percentile', p: [14, 15], name: { en: 'percentile (p50, p95, p99)', fr: 'percentile (p50, p95, p99)' }, def: {
      en: 'A threshold in a sorted list. If p95 is 1.5 seconds, 95 requests out of 100 are faster than that.',
      fr: 'Un seuil dans une liste triée. Si le p95 est de 1,5 seconde, 95 requêtes sur 100 sont plus rapides que cela.' } },
    { id: 'tail-latency', p: 15, name: { en: 'tail latency', fr: 'latence de queue' }, def: {
      en: 'The response times at the high percentiles: the slowest few requests.',
      fr: 'Les temps de réponse aux percentiles élevés : les quelques requêtes les plus lentes.' } },
    { id: 'head-of-line-blocking', p: 16, name: { en: 'head-of-line blocking', fr: 'blocage en tête de file' }, def: {
      en: 'A few slow requests at the front hold up all the quick ones behind them.',
      fr: 'Quelques requêtes lentes en tête bloquent toutes les rapides derrière elles.' } },
    { id: 'slo-sla', p: 15, name: { en: 'SLO and SLA', fr: 'SLO et SLA' }, def: {
      en: 'Service level objectives and agreements: contracts that state the performance and availability a service is expected to have.',
      fr: 'Objectifs et accords de niveau de service : des contrats qui fixent la performance et la disponibilité attendues d’un service.' } },
    { id: 'scaling-up', p: 17, name: { en: 'scaling up (vertical)', fr: 'scaling vertical' }, def: {
      en: 'Moving to one more powerful machine.', fr: 'Passer à une seule machine plus puissante.' } },
    { id: 'scaling-out', p: 17, name: { en: 'scaling out (horizontal)', fr: 'scaling horizontal' }, def: {
      en: 'Spreading the load over several smaller machines.', fr: 'Répartir la charge sur plusieurs machines plus petites.' } },
    { id: 'elastic', p: 17, name: { en: 'elastic', fr: 'élastique' }, def: {
      en: 'Said of a system that adds computing resources by itself when load rises.',
      fr: 'Se dit d’un système qui ajoute tout seul des ressources quand la charge augmente.' } },
    { id: 'accidental-complexity', p: 21, name: { en: 'accidental complexity', fr: 'complexité accidentelle' }, def: {
      en: 'Complexity that comes from how the software was built, not from the problem it solves.',
      fr: 'Complexité qui vient de la façon dont le logiciel est construit, pas du problème qu’il résout.' } },
    { id: 'abstraction', p: 21, name: { en: 'abstraction', fr: 'abstraction' }, def: {
      en: 'A clean, simple front that hides a lot of detail, so you can use a thing without thinking about its insides.',
      fr: 'Une façade simple et propre qui cache beaucoup de détails, pour utiliser une chose sans penser à son intérieur.' } },
    { id: 'evolvability', p: [19, 22], name: { en: 'evolvability', fr: 'évolutivité' }, def: {
      en: 'How easily a data system can be changed when needs change.',
      fr: 'La facilité avec laquelle un système de données peut changer quand les besoins changent.' } },
  ],
  concepts: [
    {
      id: 'data-system', p: [3, 6],
      link: { en: 'first, see what you are building', fr: 'd’abord, voir ce que l’on construit' },
      title: { en: 'Your app is a data system', fr: 'Votre application est un système de données' },
      line: {
        en: 'When you connect a database, a cache and a search index, you have built a new data system, and its promises are now your job.',
        fr: 'Quand vous reliez une base, un cache et un index de recherche, vous créez un nouveau système de données. Ses promesses sont désormais votre affaire.',
      },
      story: {
        en: ['Imagine a restaurant. Guests only see the waiter. Behind the door there is a fridge, a counter with ready dishes, and a menu that says where everything is.',
          'If the cook changes a recipe but nobody updates the menu, the guest gets a wrong answer. The fridge did nothing wrong. **Whoever organised the kitchen did.**',
          'In your app, you organise the kitchen.'],
        fr: ['Imaginez un restaurant. Les clients ne voient que le serveur. Derrière la porte, il y a un frigo, un comptoir avec des plats déjà prêts et un menu qui dit où tout se trouve.',
          'Si le cuisinier change une recette et que personne ne met le menu à jour, le client reçoit une mauvaise réponse. Le frigo n’a rien fait de mal. **Celui qui a organisé la cuisine, si.**',
          'Dans votre application, c’est vous qui organisez la cuisine.'],
      },
      terms: ['data-intensive'],
      ideas: [
        { group: { en: 'The problem', fr: 'Le problème' }, p: 3,
          label: { en: 'Data is the hard part', fr: 'Le plus dur, ce sont les données' },
          text: { en: 'For many apps the processor is not the bottleneck. The amount of data, its complexity and how fast it changes are.', fr: 'Pour beaucoup d’applications, le processeur n’est pas la limite. Ce sont la quantité de données, leur complexité et leur vitesse de changement.' },
          quote: { en: 'Raw CPU power is rarely a limiting factor for these applications', fr: 'La puissance brute du processeur est rarement un facteur limitant pour ces applications' } },
        { group: { en: 'The problem', fr: 'Le problème' }, p: 4,
          label: { en: 'One tool is not enough', fr: 'Un seul outil ne suffit plus' },
          text: { en: 'Needs are now so wide that work is split between specialised tools, and your code joins them.', fr: 'Les besoins sont si larges que le travail est réparti entre des outils spécialisés, que votre code relie.' },
          quote: { en: 'those different tools are stitched together using application code', fr: 'ces différents outils sont cousus ensemble par le code de l’application' } },
        { group: { en: 'What it means for you', fr: 'Ce que cela change pour vous' }, p: 4,
          label: { en: 'Keeping copies in sync is your job', fr: 'Garder les copies à jour est votre travail' },
          text: { en: 'A cache or a search index is a second copy of the data. When the main database changes, your code normally has to update them.', fr: 'Un cache ou un index de recherche est une deuxième copie des données. Quand la base principale change, c’est normalement à votre code de les mettre à jour.' },
          quote: { en: 'it is normally the application code’s responsibility to keep those caches and indexes in sync', fr: 'c’est normalement au code de l’application de garder ces caches et index synchronisés' } },
        { group: { en: 'What it means for you', fr: 'Ce que cela change pour vous' }, p: 5,
          label: { en: 'You are a data system designer', fr: 'Vous concevez un système de données' },
          text: { en: 'Your API hides the pieces, so clients see one system. You answer for what it guarantees.', fr: 'Votre API cache les pièces : les clients voient un seul système. Vous répondez de ce qu’il garantit.' },
          quote: { en: 'You are now not only an application developer, but also a data system designer.', fr: 'Vous n’êtes plus seulement développeur d’applications, vous êtes aussi concepteur de systèmes de données.' } },
        { group: { en: 'Three questions to ask', fr: 'Trois questions à poser' }, p: 6,
          label: { en: 'Reliable, scalable, maintainable', fr: 'Fiable, scalable, maintenable' },
          text: { en: 'Does it still work when something breaks? Can it handle growth? Can many people keep working on it productively?', fr: 'Fonctionne-t-il encore quand quelque chose casse ? Supporte-t-il la croissance ? Beaucoup de gens peuvent-ils continuer à y travailler efficacement ?' },
          quote: { en: 'we focus on three concerns that are important in most software systems', fr: 'nous nous concentrons sur trois préoccupations importantes dans la plupart des systèmes logiciels' } },
      ],
      scene: {
        title: { en: 'A write that must reach the database, the cache and the search index', fr: 'Une écriture qui doit atteindre la base, le cache et l’index de recherche' },
        setup(s) {
          const user = s.user(12, 92, { en: 'Client', fr: 'Client' });
          const app = s.box(92, 88, 84, 56, { en: 'Your\ncode', fr: 'Votre\ncode' });
          const cache = s.box(254, 14, 96, 50, 'Cache\nv1');
          const db = s.db(254, 88, 96, 58, { en: 'Database\nv1', fr: 'Base\nv1' });
          const idx = s.box(254, 172, 96, 50, { en: 'Search index\nv1', fr: 'Index\nv1' });
          s.line(user, app); s.line(app, cache); s.line(app, db); s.line(app, idx);
          let v = 1, seen = 1;
          s.say({ en: 'Change the data with and without updating the copies, then read it.', fr: 'Changez la donnée avec ou sans mise à jour des copies, puis lisez-la.' });
          const setDb = n => db.say({ en: `Database\nv${n}`, fr: `Base\nv${n}` });
          s.button({ en: 'Write everywhere', fr: 'Écrire partout' }, async () => {
            v++;
            await s.fly(user, app, `v${v}`, 500);
            await Promise.all([s.fly(app, cache, `v${v}`), s.fly(app, db, `v${v}`), s.fly(app, idx, `v${v}`)]);
            seen = v; cache.say(`Cache\nv${v}`).cls('bad', false); setDb(v); idx.say({ en: `Search index\nv${v}`, fr: `Index\nv${v}` }).cls('bad', false);
            s.say({ en: 'All three agree. Your code kept the promise.', fr: 'Les trois sont d’accord. Votre code a tenu la promesse.' });
          });
          s.button({ en: 'Write to the database only', fr: 'Écrire dans la base seulement' }, async () => {
            v++;
            await s.fly(user, app, `v${v}`, 500);
            await s.fly(app, db, `v${v}`);
            setDb(v); cache.cls('bad'); idx.cls('bad');
            s.say({ en: 'The database moved on. The cache and the index are now out of date, and nobody told them.', fr: 'La base a avancé. Le cache et l’index sont périmés, et personne ne les a prévenus.' });
          });
          s.button({ en: 'Read', fr: 'Lire' }, async () => {
            await s.fly(cache, app, `v${seen}`, 600);
            await s.fly(app, user, `v${seen}`, 500);
            s.say(seen === v ? { en: 'The client sees the latest version.', fr: 'Le client voit la dernière version.' }
              : { en: `The cache answered v${seen}, but the truth is v${v}. Tools can each work and the **system** can still be wrong.`, fr: `Le cache a répondu v${seen}, mais la vérité est v${v}. Chaque outil peut marcher et le **système** se tromper quand même.` });
          });
        },
      },
      quiz: {
        q: { en: 'Your main database is updated, but search still shows the old name. Whose job was it to prevent this?', fr: 'La base principale est à jour, mais la recherche affiche encore l’ancien nom. Qui devait l’éviter ?' },
        options: [{ en: 'The application code that joins the tools', fr: 'Le code de l’application qui relie les outils' }, { en: 'The database', fr: 'La base de données' }, { en: 'The search engine', fr: 'Le moteur de recherche' }],
        answer: 0,
        why: { en: 'When these tools are separate, your application code normally keeps them in sync.', fr: 'Quand ces outils sont séparés, c’est normalement votre code qui les garde synchronisés.' },
      },
      cards: [
        { id: 'who-syncs', q: { en: 'You add a separate cache beside your database. Who normally keeps it up to date?', fr: 'Vous ajoutez un cache séparé à côté de votre base. Qui le tient normalement à jour ?' }, a: { en: 'Your application code.', fr: 'Le code de votre application.' } },
        { id: 'three', q: { en: 'What three questions does the book ask of any data system?', fr: 'Quelles sont les trois qualités que le livre attend d’un système de données ?' }, a: { en: 'Is it reliable, scalable and maintainable?', fr: 'Fiabilité, scalabilité et maintenabilité.' } },
      ],
    },
    {
      id: 'faults', p: [6, 10],
      link: { en: 'it must survive trouble', fr: 'il doit survivre aux pannes' },
      title: { en: 'Faults are not failures', fr: 'Un défaut n’est pas une défaillance' },
      line: {
        en: 'Parts will break. A reliable system stops a broken part from becoming a broken service.',
        fr: 'Des pièces vont casser. Un système fiable empêche une pièce cassée de devenir un service cassé.',
      },
      story: {
        en: ['Picture a table with four legs. If one leg cracks and the table still stands, that is a **fault**. If your dinner is on the floor, that is a **failure**.',
          'You cannot promise that no leg will ever crack. You can build a table that stands on three.',
          'And sometimes you kick a leg on purpose, on a quiet day, to be sure it does.'],
        fr: ['Imaginez une table à quatre pieds. Si un pied se fend et que la table tient encore, c’est un **défaut**. Si votre repas est par terre, c’est une **défaillance**.',
          'Vous ne pouvez pas promettre qu’aucun pied ne se fendra jamais. Vous pouvez construire une table qui tient sur trois pieds.',
          'Et parfois, un jour calme, on donne exprès un coup dans un pied pour vérifier qu’elle tient.'],
      },
      terms: ['reliability', 'fault', 'failure', 'fault-tolerant', 'rolling-upgrade'],
      ideas: [
        { group: { en: 'The key distinction', fr: 'La distinction clé' }, p: 7,
          label: { en: 'A fault is a part, a failure is the whole', fr: 'Le défaut touche une pièce, la défaillance touche tout' },
          text: { en: 'You cannot bring faults down to zero. So you build mechanisms that keep them from reaching the user.', fr: 'On ne peut pas ramener les défauts à zéro. On construit donc des mécanismes qui les empêchent d’atteindre l’utilisateur.' },
          quote: { en: 'it is usually best to design fault-tolerance mechanisms that prevent faults from causing failures', fr: 'il est en général préférable de concevoir des mécanismes qui empêchent les défauts de provoquer des défaillances' } },
        { group: { en: 'The key distinction', fr: 'La distinction clé' }, p: 7,
          label: { en: 'Break things on purpose', fr: 'Casser exprès' },
          text: { en: 'Many critical bugs hide in error handling. Causing faults deliberately keeps that code tested. Netflix’s Chaos Monkey is the book’s example.', fr: 'Beaucoup de bugs critiques se cachent dans la gestion des erreurs. Provoquer des défauts exprès garde ce code testé. Le livre cite le Chaos Monkey de Netflix.' },
          quote: { en: 'it can make sense to increase the rate of faults by triggering them deliberately', fr: 'il peut être judicieux d’augmenter le nombre de défauts en les déclenchant volontairement' } },
        { group: { en: 'Three sources of trouble', fr: 'Trois sources de problèmes' }, p: 7,
          label: { en: 'Hardware breaks at random', fr: 'Le matériel casse au hasard' },
          text: { en: 'With disks lasting about 10 to 50 years on average, a cluster of 10,000 disks loses about one a day. The first answer is spare parts. The newer one is software that survives losing a whole machine.', fr: 'Avec des disques qui tiennent en moyenne 10 à 50 ans, un parc de 10 000 disques en perd environ un par jour. Première réponse : des pièces de secours. Réponse plus récente : un logiciel qui survit à la perte d’une machine entière.' },
          quote: { en: 'on a storage cluster with 10,000 disks, we should expect on average one disk to die per day', fr: 'sur un cluster de stockage de 10 000 disques, il faut s’attendre à ce qu’un disque meure par jour en moyenne' } },
        { group: { en: 'Three sources of trouble', fr: 'Trois sources de problèmes' }, p: 8,
          label: { en: 'Software breaks everywhere at once', fr: 'Le logiciel casse partout à la fois' },
          text: { en: 'The same bug runs on every machine, so it hits them together. On June 30, 2012, a leap second made many applications hang at the same moment because of a Linux kernel bug.', fr: 'Le même bug tourne sur toutes les machines et les frappe ensemble. Le 30 juin 2012, une seconde intercalaire a figé beaucoup d’applications au même moment, à cause d’un bug du noyau Linux.' },
          quote: { en: 'because they are correlated across nodes, they tend to cause many more system failures than uncorrelated hardware faults', fr: 'parce qu’ils sont corrélés entre les nœuds, ils causent bien plus de défaillances que les défauts matériels non corrélés' } },
        { group: { en: 'Three sources of trouble', fr: 'Trois sources de problèmes' }, p: 9,
          label: { en: 'People make mistakes', fr: 'Les humains se trompent' },
          text: { en: 'One study of large internet services found that operators’ configuration errors caused the most outages. Hardware played a role in only 10 to 25% of them.', fr: 'Une étude sur de grands services internet a montré que les erreurs de configuration des opérateurs étaient la première cause de pannes. Le matériel ne jouait un rôle que dans 10 à 25 % des cas.' },
          quote: { en: 'configuration errors by operators were the leading cause of outages', fr: 'les erreurs de configuration des opérateurs étaient la première cause de pannes' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: [9, 10],
          label: { en: 'Make mistakes hard to make and easy to undo', fr: 'Des erreurs difficiles à faire et faciles à annuler' },
          text: { en: 'Good interfaces, a safe sandbox with real data, tests at every level, quick rollback, gradual releases and clear monitoring.', fr: 'De bonnes interfaces, un bac à sable sûr avec de vraies données, des tests à tous les niveaux, un retour arrière rapide, des déploiements progressifs et une surveillance claire.' },
          quote: { en: 'Allow quick and easy recovery from human errors, to minimize the impact in the case of a failure.', fr: 'Permettre une récupération rapide et facile après une erreur humaine, pour limiter l’impact en cas de défaillance.' } },
      ],
      scene: {
        title: { en: 'Machines break one by one while users keep being served', fr: 'Des machines tombent une à une pendant que les utilisateurs restent servis' },
        setup(s) {
          const user = s.user(14, 92, { en: 'User', fr: 'Client' });
          const m = [0, 1, 2].map(i => s.box(236, 16 + i * 74, 108, 54, `Machine ${i + 1}`, 'good'));
          m.forEach(x => s.line(user, x));
          const up = [true, true, true];
          s.say({ en: 'Three machines do the same job. Break one and send a request.', fr: 'Trois machines font le même travail. Cassez-en une, puis envoyez une requête.' });
          const paint = () => m.forEach((x, i) => x.cls('good', up[i]).cls('bad', !up[i]).cls('off', !up[i]));
          s.button({ en: 'Break a machine', fr: 'Casser une machine' }, async () => {
            const i = up.indexOf(true);
            if (i < 0) return s.say({ en: 'Nothing left to break.', fr: 'Il ne reste rien à casser.' });
            up[i] = false; paint();
            s.say(up.includes(true) ? { en: 'That is a **fault**. One part broke.', fr: 'C’est un **défaut**. Une pièce a cassé.' }
              : { en: 'Every machine is down. No system tolerates every fault.', fr: 'Toutes les machines sont tombées. Aucun système ne tolère tous les défauts.' });
          });
          s.button({ en: 'Send a request', fr: 'Envoyer une requête' }, async () => {
            const i = up.indexOf(true);
            if (i < 0) {
              await s.fly(user, m[0], '?');
              return s.say({ en: 'No answer. The user gets nothing: this is a **failure**.', fr: 'Pas de réponse. L’utilisateur n’a rien : c’est une **défaillance**.' });
            }
            await s.fly(user, m[i], '?', 600);
            await s.fly(m[i], user, 'ok', 600);
            s.say(up.every(Boolean) ? { en: 'All healthy, answer received.', fr: 'Tout va bien, réponse reçue.' }
              : { en: 'Something is broken, yet the user noticed nothing. That is fault tolerance.', fr: 'Quelque chose est cassé, mais l’utilisateur n’a rien vu. C’est la tolérance aux pannes.' });
          });
          s.button({ en: 'Repair', fr: 'Réparer' }, async () => { up.fill(true); paint(); s.say({ en: 'All machines are back.', fr: 'Toutes les machines sont revenues.' }); });
        },
      },
      quiz: {
        q: { en: 'One disk dies. Customers notice nothing. What happened?', fr: 'Un disque meurt. Les clients ne remarquent rien. Que s’est-il passé ?' },
        options: [{ en: 'A failure without a fault', fr: 'Une défaillance sans défaut' }, { en: 'A fault without a failure', fr: 'Un défaut sans défaillance' }, { en: 'A failure caused by a fault', fr: 'Une défaillance causée par un défaut' }],
        answer: 1,
        why: { en: 'A part left its normal behaviour, but the service as a whole went on.', fr: 'Une pièce a quitté son comportement normal, mais le service dans son ensemble a continué.' },
      },
      cards: [
        { id: 'fault-failure', q: { en: 'What is the difference between a fault and a failure?', fr: 'Quelle est la différence entre un défaut et une défaillance ?' }, a: { en: 'A fault: one part misbehaves. A failure: the whole system stops serving the user.', fr: 'Défaut : une pièce se comporte mal. Défaillance : tout le système cesse de servir l’utilisateur.' } },
        { id: 'chaos', q: { en: 'Why would you kill processes on purpose?', fr: 'Pourquoi tuer des processus exprès ?' }, a: { en: 'To keep the fault-handling code exercised and tested, so you can trust it when real faults come.', fr: 'Pour garder testé le code qui gère les défauts, et pouvoir lui faire confiance le jour venu.' } },
        { id: 'software-worse', q: { en: 'Why do software bugs often cause more failures than broken disks?', fr: 'Pourquoi un bug logiciel cause-t-il souvent plus de défaillances qu’un disque cassé ?' }, a: { en: 'Disks break independently. The same bug hits all machines together.', fr: 'Les disques cassent indépendamment. Le même bug frappe toutes les machines ensemble.' } },
      ],
    },
    {
      id: 'load', p: [10, 13],
      link: { en: 'it must survive growth', fr: 'il doit survivre à la croissance' },
      title: { en: 'Describe the load first', fr: 'Décrire d’abord la charge' },
      line: {
        en: '“Is it scalable?” means nothing on its own. Ask: if **this number** grows, what do we do?',
        fr: '« Est-ce scalable ? » ne veut rien dire seul. Demandez : si **ce nombre** grandit, que fait-on ?',
      },
      story: {
        en: ['A lift can be “too small” in two ways: too many people, or one person with a piano. Those are different problems with different answers.',
          'So before asking whether the lift is big enough, you count. How many people? How heavy? How often?',
          'Those counts are your **load parameters**.'],
        fr: ['Un ascenseur peut être « trop petit » de deux façons : trop de gens, ou une seule personne avec un piano. Deux problèmes différents, deux réponses différentes.',
          'Avant de demander si l’ascenseur est assez grand, on compte. Combien de personnes ? Quel poids ? À quelle fréquence ?',
          'Ces chiffres sont vos **paramètres de charge**.'],
      },
      terms: ['scalability', 'load-parameter', 'throughput'],
      ideas: [
        { group: { en: 'Ask it properly', fr: 'Bien poser la question' }, p: 10,
          label: { en: '“Scalable” is not a label', fr: '« Scalable » n’est pas une étiquette' },
          text: { en: 'A system copes, or not, with one particular way of growing. Say which.', fr: 'Un système supporte, ou non, une façon précise de grandir. Dites laquelle.' },
          quote: { en: 'it is meaningless to say “X is scalable” or “Y doesn’t scale.”', fr: 'dire « X est scalable » ou « Y ne passe pas à l’échelle » n’a pas de sens' } },
        { group: { en: 'Ask it properly', fr: 'Bien poser la question' }, p: 11,
          label: { en: 'Choose a few numbers', fr: 'Choisir quelques nombres' },
          text: { en: 'Requests per second, reads versus writes, active users, cache hit rate. The right ones depend on your architecture.', fr: 'Requêtes par seconde, lectures face aux écritures, utilisateurs actifs, taux de succès du cache. Les bons dépendent de votre architecture.' },
          quote: { en: 'Load can be described with a few numbers which we call load parameters.', fr: 'La charge peut être décrite par quelques nombres que nous appelons paramètres de charge.' } },
        { group: { en: 'Ask it properly', fr: 'Bien poser la question' }, p: 11,
          label: { en: 'Averages can hide the problem', fr: 'La moyenne peut cacher le problème' },
          text: { en: 'Sometimes the average is what counts. Sometimes a handful of extreme cases decide everything.', fr: 'Parfois, c’est la moyenne qui compte. Parfois, une poignée de cas extrêmes décide de tout.' },
          quote: { en: 'perhaps your bottleneck is dominated by a small number of extreme cases', fr: 'peut-être que votre goulot d’étranglement vient d’un petit nombre de cas extrêmes' } },
        { group: { en: 'Then look at growth', fr: 'Puis regarder la croissance' }, p: 13,
          label: { en: 'Two ways to look at it', fr: 'Deux façons de regarder' },
          text: { en: 'Keep the machines the same: how much slower does it get? Or keep the speed the same: how many more machines do you need?', fr: 'Gardez les mêmes machines : de combien cela ralentit-il ? Ou gardez la même vitesse : combien de machines faut-il en plus ?' },
          quote: { en: 'how much do you need to increase the resources if you want to keep performance unchanged?', fr: 'de combien faut-il augmenter les ressources pour garder la même performance ?' } },
      ],
      quiz: {
        q: { en: 'Which question about scalability is useful?', fr: 'Quelle question sur la scalabilité est utile ?' },
        options: [{ en: 'Is this database scalable?', fr: 'Cette base est-elle scalable ?' }, { en: 'Which database scales best?', fr: 'Quelle base passe le mieux à l’échelle ?' }, { en: 'If writes per second double, what are our options?', fr: 'Si les écritures par seconde doublent, quelles sont nos options ?' }],
        answer: 2,
        why: { en: 'It names a load parameter and a way of growing, so it can be answered.', fr: 'Elle nomme un paramètre de charge et une façon de grandir : on peut donc y répondre.' },
      },
      cards: [
        { id: 'meaningless', q: { en: 'Why is “X is scalable” an empty sentence?', fr: 'Pourquoi « X est scalable » est-il une phrase vide ?' }, a: { en: 'It does not say which load grows, or how. Scalability is about one particular kind of growth.', fr: 'Elle ne dit pas quelle charge augmente, ni comment. La scalabilité concerne un type de croissance précis.' } },
        { id: 'examples', q: { en: 'Give three examples of load parameters.', fr: 'Donnez trois exemples de paramètres de charge.' }, a: { en: 'For example: requests per second, ratio of reads to writes, simultaneously active users, cache hit rate.', fr: 'Par exemple : requêtes par seconde, rapport lectures/écritures, utilisateurs actifs en même temps, taux de succès du cache.' } },
      ],
    },
    {
      id: 'twitter-timelines', kind: 'case', p: [11, 13],
      parent: 'load', link: { en: 'for example, at Twitter', fr: 'par exemple, chez Twitter' },
      title: { en: 'How Twitter builds your home timeline', fr: 'Comment Twitter construit votre fil d’accueil' },
      line: {
        en: 'Do the work when a tweet is **read**, or when it is **written**? Twitter tried one, moved to the other, and ended up mixing both.',
        fr: 'Faire le travail quand un tweet est **lu**, ou quand il est **écrit** ? Twitter a essayé l’un, est passé à l’autre, puis a mélangé les deux.',
      },
      story: {
        en: ['Figures from November 2012. People post 4,600 tweets a second on average, and over 12,000 at peak. That is not the hard part. People also open their home timeline **300,000 times a second**.',
          '**First try.** Save each tweet once. When someone opens their timeline, look up everyone they follow, collect their tweets and sort them. The system struggled to keep up with all those reads.',
          '**Second try.** Give each user a ready-made timeline, like a mailbox. A new tweet is dropped into every follower’s mailbox. Reading becomes cheap. But with about 75 followers on average, 4,600 tweets become 345,000 writes a second.',
          '**The twist.** Some people have over 30 million followers, so one tweet could mean over 30 million writes. Twitter’s goal was to deliver within five seconds.',
          '**The answer: both.** Most tweets go straight to the mailboxes. Celebrities’ tweets are fetched separately and merged in when you read.'],
        fr: ['Chiffres de novembre 2012. On publie 4 600 tweets par seconde en moyenne, et plus de 12 000 en pointe. Ce n’est pas le plus dur. On ouvre aussi son fil d’accueil **300 000 fois par seconde**.',
          '**Premier essai.** Enregistrer chaque tweet une seule fois. Quand quelqu’un ouvre son fil, chercher tous ceux qu’il suit, rassembler leurs tweets et les trier. Le système peinait à suivre toutes ces lectures.',
          '**Deuxième essai.** Donner à chacun un fil déjà prêt, comme une boîte aux lettres. Chaque nouveau tweet est déposé dans la boîte de tous les abonnés. Lire ne coûte presque rien. Mais avec 75 abonnés en moyenne, 4 600 tweets deviennent 345 000 écritures par seconde.',
          '**Le rebondissement.** Certains ont plus de 30 millions d’abonnés : un seul tweet peut donc provoquer plus de 30 millions d’écritures. Twitter visait une livraison en cinq secondes.',
          '**La réponse : les deux.** La plupart des tweets vont directement dans les boîtes. Ceux des célébrités sont cherchés à part et ajoutés au moment de la lecture.'],
      },
      terms: ['fan-out', 'load-parameter'],
      ideas: [
        { group: { en: 'What was hard', fr: 'Ce qui était difficile' }, p: 11,
          label: { en: 'Fan-out, not volume', fr: 'La démultiplication, pas le volume' },
          text: { en: 'Storing 12,000 tweets a second would be fairly easy. The trouble is that everyone follows many people and is followed by many.', fr: 'Enregistrer 12 000 tweets par seconde serait assez facile. Le problème, c’est que chacun suit beaucoup de gens et est suivi par beaucoup.' },
          quote: { en: 'Twitter’s scaling challenge is not primarily due to tweet volume, but due to fan-out', fr: 'la difficulté de Twitter ne vient pas d’abord du volume de tweets, mais du fan-out' } },
        { group: { en: 'The trade', fr: 'Le compromis' }, p: 12,
          label: { en: 'Move work to the rarer side', fr: 'Déplacer le travail du côté le plus rare' },
          text: { en: 'Tweets are read far more often than they are written, so it pays to do more when writing and less when reading.', fr: 'On lit bien plus de tweets qu’on n’en écrit. Mieux vaut donc travailler plus à l’écriture et moins à la lecture.' },
          quote: { en: 'it’s preferable to do more work at write time and less at read time', fr: 'il est préférable de faire plus de travail à l’écriture et moins à la lecture' } },
        { group: { en: 'The trade', fr: 'Le compromis' }, p: [12, 13],
          label: { en: 'The average hid the celebrities', fr: 'La moyenne cachait les célébrités' },
          text: { en: '75 followers on average sounds harmless. Over 30 million for one person is not.', fr: '75 abonnés en moyenne, cela semble inoffensif. Plus de 30 millions pour une personne, non.' },
          quote: { en: 'a single tweet may result in over 30 million writes to home timelines', fr: 'un seul tweet peut entraîner plus de 30 millions d’écritures dans les fils d’accueil' } },
        { group: { en: 'What to remember', fr: 'À retenir' }, p: 13,
          label: { en: 'Treat extreme cases differently', fr: 'Traiter à part les cas extrêmes' },
          text: { en: 'You do not need one method for everyone. The mix performs well all the time.', fr: 'Il n’est pas nécessaire d’avoir une seule méthode pour tous. Le mélange reste performant en permanence.' },
          quote: { en: 'This hybrid approach is able to deliver consistently good performance.', fr: 'Cette approche hybride offre des performances régulièrement bonnes.' } },
        { group: { en: 'What to remember', fr: 'À retenir' }, p: 13,
          label: { en: 'Find your own key number', fr: 'Trouver votre propre nombre clé' },
          text: { en: 'For Twitter it is how followers are spread across users. Yours will differ, but you can reason the same way.', fr: 'Pour Twitter, c’est la répartition des abonnés entre les utilisateurs. Le vôtre sera différent, mais le raisonnement est le même.' },
          quote: { en: 'the distribution of followers per user (maybe weighted by how often those users tweet) is a key load parameter', fr: 'la répartition des abonnés par utilisateur (peut-être pondérée par leur fréquence de tweet) est un paramètre de charge clé' } },
      ],
      scene: {
        title: { en: 'Twitter’s three designs for the home timeline', fr: 'Les trois architectures de Twitter pour le fil d’accueil' },
        setup(s) {
          const ann = s.user(10, 34, 'Ann'), star = s.user(10, 142, { en: 'Celebrity', fr: 'Célébrité' });
          const db = s.db(108, 84, 78, 62, { en: 'All\ntweets', fr: 'Tous les\ntweets' });
          const box = [0, 1, 2].map(i => s.box(214, 18 + i * 76, 74, 44, { en: 'Mailbox', fr: 'Boîte' }, 'off'));
          const read = [0, 1, 2].map(i => s.user(312, 14 + i * 76, ['Bo', 'Cy', 'Di'][i]));
          s.line(ann, db); s.line(star, db);
          box.forEach((b, i) => { s.line(db, b); s.line(b, read[i]); });
          s.steps([
            { say: { en: '**First try.** Ann tweets. It is saved once. Easy.', fr: '**Premier essai.** Ann tweete. On l’enregistre une fois. Facile.' }, run: () => s.fly(ann, db, 'tweet') },
            { say: { en: 'But each time someone opens their timeline, the database must search and merge again. 300,000 times a second.', fr: 'Mais à chaque ouverture d’un fil, la base doit tout chercher et fusionner. 300 000 fois par seconde.' },
              run: async () => { db.cls('bad'); for (let i = 0; i < 2; i++) { await Promise.all(read.map(r => s.fly(r, db, '?', 600))); await Promise.all(read.map(r => s.fly(db, r, 'tweets', 600))); } } },
            { say: { en: '**Second try.** Every reader gets a mailbox. A tweet is dropped into each follower’s mailbox in advance.', fr: '**Deuxième essai.** Chaque lecteur a une boîte. Le tweet y est déposé à l’avance.' },
              run: async () => { db.cls('bad', false); box.forEach(b => b.cls('off', false)); await s.fly(ann, db, 'tweet', 600); await Promise.all(box.map(b => s.fly(db, b, 'copy', 700))); box.forEach(b => b.cls('good')); } },
            { say: { en: 'Reading is now cheap: the answer is already waiting.', fr: 'Lire ne coûte presque plus rien : la réponse attend déjà.' }, run: () => Promise.all(box.map((b, i) => s.fly(b, read[i], 'ok', 500))) },
            { say: { en: 'Then a celebrity tweets. One tweet, over **30 million** writes.', fr: 'Puis une célébrité tweete. Un tweet, plus de **30 millions** d’écritures.' },
              run: async () => { await s.fly(star, db, 'tweet', 600); box.forEach(b => b.cls('good', false).cls('bad')); for (let i = 0; i < 4; i++) await Promise.all(box.map(b => s.fly(db, b, '×10M', 330))); } },
            { say: { en: '**Both.** Ann’s tweets go to the mailboxes. The celebrity’s tweet waits, and is merged in when you read.', fr: '**Les deux.** Les tweets d’Ann vont dans les boîtes. Celui de la célébrité attend, et s’ajoute à la lecture.' },
              run: async () => { box.forEach(b => b.cls('bad', false).cls('good')); await Promise.all(box.map((b, i) => s.fly(b, read[i], 'Ann', 700))); await Promise.all(read.map(r => s.fly(db, r, '+ star', 900))); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why did Twitter treat celebrities differently?', fr: 'Pourquoi Twitter a-t-il traité les célébrités à part ?' },
        options: [{ en: 'Their tweets are longer', fr: 'Leurs tweets sont plus longs' }, { en: 'Copying one tweet to millions of timelines is too much work', fr: 'Copier un tweet dans des millions de fils est trop de travail' }, { en: 'They tweet more often than others', fr: 'Ils tweetent plus souvent que les autres' }],
        answer: 1,
        why: { en: 'With over 30 million followers, writing in advance costs over 30 million writes. Merging at read time avoids that.', fr: 'Avec plus de 30 millions d’abonnés, écrire à l’avance coûte plus de 30 millions d’écritures. Fusionner à la lecture l’évite.' },
      },
      cards: [
        { id: 'why-write', q: { en: 'Why did Twitter move work from reading to writing?', fr: 'Pourquoi Twitter a-t-il déplacé le travail de la lecture vers l’écriture ?' }, a: { en: 'Timelines were read almost a hundred times more often than tweets were posted.', fr: 'Les fils étaient lus presque cent fois plus souvent que des tweets n’étaient publiés.' } },
        { id: 'hybrid', q: { en: 'What is Twitter’s hybrid approach?', fr: 'Quelle est l’approche hybride de Twitter ?' }, a: { en: 'Copy most tweets to followers’ timelines when posted. Fetch celebrities’ tweets when the timeline is read.', fr: 'Copier la plupart des tweets dans les fils dès la publication. Chercher ceux des célébrités à la lecture.' } },
      ],
    },
    {
      id: 'percentiles', p: [13, 17],
      parent: 'load', link: { en: 'then measure how it copes', fr: 'puis mesurer comment il tient' },
      title: { en: 'Measure the slow ones, not the average', fr: 'Mesurez les lents, pas la moyenne' },
      line: {
        en: 'An average hides the users who are waiting. **Percentiles** show them.',
        fr: 'Une moyenne cache les utilisateurs qui attendent. Les **percentiles** les montrent.',
      },
      story: {
        en: ['Ten children run a race. Nine finish in one minute. One loses a shoe and takes eleven. “On average” they took two minutes, yet **not one child** took two minutes.',
          'Instead, line them up from fastest to slowest. Look at the middle child: that is a normal run. Look near the end of the line: that is how bad it gets.',
          'The middle is the **median**. The places near the end are the **high percentiles**.'],
        fr: ['Dix enfants font une course. Neuf arrivent en une minute. Un perd sa chaussure et met onze minutes. « En moyenne », ils ont mis deux minutes, pourtant **aucun enfant** n’a mis deux minutes.',
          'Alignez-les plutôt du plus rapide au plus lent. Regardez celui du milieu : c’est une course normale. Regardez vers la fin : c’est là que ça va mal.',
          'Le milieu est la **médiane**. Les places vers la fin sont les **percentiles élevés**.'],
      },
      terms: ['response-time', 'latency', 'percentile', 'tail-latency', 'head-of-line-blocking', 'slo-sla'],
      ideas: [
        { group: { en: 'How to measure', fr: 'Comment mesurer' }, p: 14,
          label: { en: 'The mean misleads', fr: 'La moyenne trompe' },
          text: { en: 'It does not tell you how many users really waited that long.', fr: 'Elle ne dit pas combien d’utilisateurs ont vraiment attendu ce temps-là.' },
          quote: { en: 'it doesn’t tell you how many users actually experienced that delay', fr: 'elle ne dit pas combien d’utilisateurs ont réellement subi ce délai' } },
        { group: { en: 'How to measure', fr: 'Comment mesurer' }, p: 15,
          label: { en: 'The median is the typical wait', fr: 'La médiane est l’attente typique' },
          text: { en: 'Half of the requests are faster, half are slower. But a user who makes several requests will probably meet a slow one.', fr: 'La moitié des requêtes sont plus rapides, l’autre moitié plus lentes. Mais qui fait plusieurs requêtes en rencontrera sans doute une lente.' },
          quote: { en: 'the median a good metric if you want to know how long users typically have to wait', fr: 'la médiane est une bonne mesure pour savoir combien de temps les utilisateurs attendent en général' } },
        { group: { en: 'Why the tail matters', fr: 'Pourquoi la queue compte' }, p: 16,
          label: { en: 'One slow request blocks the rest', fr: 'Une requête lente bloque les autres' },
          text: { en: 'A server does only a few things at once. Quick requests wait behind slow ones, so measure from the client’s side.', fr: 'Un serveur ne fait que quelques choses à la fois. Les requêtes rapides attendent derrière les lentes. Mesurez donc côté client.' },
          quote: { en: 'it only takes a small number of slow requests to hold up the processing of subsequent requests', fr: 'il suffit d’un petit nombre de requêtes lentes pour retarder le traitement des suivantes' } },
        { group: { en: 'Why the tail matters', fr: 'Pourquoi la queue compte' }, p: 16,
          label: { en: 'More calls, more bad luck', fr: 'Plus d’appels, plus de malchance' },
          text: { en: 'If one page needs many backend calls, it waits for the slowest. The more calls, the likelier one is slow. This is tail latency amplification.', fr: 'Si une page a besoin de plusieurs appels internes, elle attend le plus lent. Plus il y en a, plus l’un d’eux risque d’être lent. C’est l’amplification de la latence de queue.' },
          quote: { en: 'It takes just one slow call to make the entire end-user request slow', fr: 'Il suffit d’un appel lent pour ralentir toute la requête de l’utilisateur' } },
        { group: { en: 'Traps', fr: 'Pièges' }, p: 16,
          label: { en: 'Never average percentiles', fr: 'Ne jamais faire la moyenne de percentiles' },
          text: { en: 'To combine several machines or minutes, add up their histograms instead.', fr: 'Pour combiner plusieurs machines ou plusieurs minutes, additionnez plutôt leurs histogrammes.' },
          quote: { en: 'the right way of aggregating response time data is to add the histograms', fr: 'la bonne façon d’agréger des temps de réponse est d’additionner les histogrammes' } },
      ],
      scene: {
        title: { en: 'Twenty requests sorted from fastest to slowest', fr: 'Vingt requêtes triées de la plus rapide à la plus lente' },
        setup(s) {
          // Illustrative times in ms, already sorted
          const base = [90, 95, 100, 105, 110, 115, 120, 125, 130, 140, 145, 150, 155, 160, 170, 180, 190, 200, 210, 230];
          const bars = base.map((v, i) => s.bar(18 + i * 16.4, 205, 11, v / 7));
          const mean = s.text(100, 22, ''), med = s.text(100, 42, '');
          s.text(180, 226, { en: 'fastest → slowest (sample times)', fr: 'rapide → lente (temps d’exemple)' });
          s.range({ en: 'Slowest two requests', fr: 'Deux requêtes les plus lentes' }, 230, 1150, 230, v => {
            const t = [...base]; t[19] = v; t[18] = Math.max(210, v * 0.8);
            t.forEach((x, i) => bars[i].set(x / 7).cls('bad', x > 400));
            const avg = Math.round(t.reduce((a, b) => a + b) / 20), m = (t[9] + t[10]) / 2;
            mean.say({ en: `Mean: ${avg} ms`, fr: `Moyenne : ${avg} ms` });
            med.say({ en: `Median: ${Math.round(m)} ms`, fr: `Médiane : ${Math.round(m)} ms` });
            s.say(v < 400 ? { en: 'Drag to slow down only the two worst requests.', fr: 'Glissez pour ralentir seulement les deux pires requêtes.' }
              : { en: 'The median has not moved: the typical user is fine. The mean drifts to a time almost nobody had. Only the high percentiles say it plainly: 1 in 10 is suffering.', fr: 'La médiane n’a pas bougé : l’utilisateur typique va bien. La moyenne glisse vers un temps que presque personne n’a eu. Seuls les percentiles élevés le disent clairement : 1 sur 10 souffre.' });
          });
        },
      },
      quiz: {
        q: { en: 'The 95th percentile is 1.5 seconds. What does that mean?', fr: 'Le 95e percentile est de 1,5 seconde. Qu’est-ce que cela veut dire ?' },
        options: [{ en: '95 requests out of 100 take less than 1.5 s', fr: '95 requêtes sur 100 prennent moins de 1,5 s' }, { en: 'Requests take 1.5 s on average', fr: 'Les requêtes prennent 1,5 s en moyenne' }, { en: '95 requests out of 100 take more than 1.5 s', fr: '95 requêtes sur 100 prennent plus de 1,5 s' }],
        answer: 0,
        why: { en: 'And the other 5 take 1.5 seconds or more.', fr: 'Et les 5 autres prennent 1,5 seconde ou plus.' },
      },
      cards: [
        { id: 'mean', q: { en: 'Why not judge speed by the average response time?', fr: 'Pourquoi ne pas juger la vitesse sur le temps de réponse moyen ?' }, a: { en: 'It does not say how many users really had that wait. Use the median for the typical case and high percentiles for the worst.', fr: 'Il ne dit pas combien d’utilisateurs ont vraiment attendu ce temps. Utilisez la médiane pour le cas typique et les percentiles élevés pour les pires.' } },
        { id: 'amplify', q: { en: 'A page makes 20 backend calls in parallel. Why is it often slow?', fr: 'Une page fait 20 appels internes en parallèle. Pourquoi est-elle souvent lente ?' }, a: { en: 'It must wait for the slowest call, and with many calls one is likely to be slow: tail latency amplification.', fr: 'Elle doit attendre l’appel le plus lent, et sur beaucoup d’appels l’un a des chances d’être lent : amplification de la latence de queue.' } },
        { id: 'client-side', q: { en: 'Where should you measure response time, and why?', fr: 'Où mesurer le temps de réponse, et pourquoi ?' }, a: { en: 'On the client side: that is where the time spent queueing shows.', fr: 'Côté client : c’est là que l’attente dans la file se voit.' } },
      ],
    },
    {
      id: 'amazon-slowest', kind: 'case', p: 15,
      parent: 'percentiles', link: { en: 'for example, at Amazon', fr: 'par exemple, chez Amazon' },
      title: { en: 'Why Amazon cares about the slowest 1 in 1,000', fr: 'Pourquoi Amazon s’occupe du plus lent sur 1 000' },
      line: {
        en: 'The slowest requests often belong to the best customers, so Amazon sets targets for them, but only up to a point.',
        fr: 'Les requêtes les plus lentes viennent souvent des meilleurs clients. Amazon se fixe donc un objectif pour elles, mais jusqu’à un certain point.',
      },
      story: {
        en: ['Amazon sets response time targets for its internal services at the **99.9th percentile**. That is about the slowest 1 request in 1,000. Why bother with so few?',
          'Because of **who** they are. The slowest requests often come from accounts with the most data, because those people have bought the most. They are the most valuable customers.',
          'Speed is also money. Amazon observed that an extra 100 milliseconds cut sales by 1%.',
          'Then they stopped. Chasing the slowest **1 in 10,000** was judged too expensive for too little gain. Up there, random events outside your control decide.'],
        fr: ['Amazon fixe les objectifs de temps de réponse de ses services internes au **99,9e percentile**. Cela concerne environ la requête la plus lente sur 1 000. Pourquoi s’occuper de si peu ?',
          'À cause de **qui** elles sont. Les requêtes les plus lentes viennent souvent des comptes qui ont le plus de données, car ces personnes ont le plus acheté. Ce sont les clients les plus précieux.',
          'La vitesse, c’est aussi de l’argent. Amazon a observé que 100 millisecondes de plus font baisser les ventes de 1 %.',
          'Puis ils se sont arrêtés. Viser la plus lente **sur 10 000** a été jugé trop cher pour trop peu de gain. À ce niveau, ce sont des événements aléatoires, hors de votre contrôle, qui décident.'],
      },
      terms: ['percentile', 'tail-latency', 'slo-sla'],
      ideas: [
        { group: { en: 'Why look at the tail', fr: 'Pourquoi regarder la queue' }, p: 15,
          label: { en: 'Slow users can be your best users', fr: 'Les plus lents peuvent être vos meilleurs clients' },
          text: { en: 'More purchases mean more data on the account, and more data means slower requests.', fr: 'Plus d’achats, c’est plus de données sur le compte, et plus de données, des requêtes plus lentes.' },
          quote: { en: 'the customers with the slowest requests are often those who have the most data on their accounts', fr: 'les clients aux requêtes les plus lentes sont souvent ceux qui ont le plus de données sur leur compte' } },
        { group: { en: 'Why look at the tail', fr: 'Pourquoi regarder la queue' }, p: 15,
          label: { en: 'Slowness costs sales', fr: 'La lenteur coûte des ventes' },
          text: { en: 'A tenth of a second was enough to be seen in the sales figures.', fr: 'Un dixième de seconde suffisait à se voir dans les ventes.' },
          quote: { en: 'a 100 ms increase in response time reduces sales by 1%', fr: 'une hausse de 100 ms du temps de réponse réduit les ventes de 1 %' } },
        { group: { en: 'Know when to stop', fr: 'Savoir s’arrêter' }, p: 15,
          label: { en: 'The last bit is not worth it', fr: 'Le dernier bout n’en vaut pas la peine' },
          text: { en: 'Very high percentiles are hard to improve, and each step brings less.', fr: 'Les percentiles très élevés sont difficiles à améliorer, et chaque pas rapporte moins.' },
          quote: { en: 'was deemed too expensive and to not yield enough benefit for Amazon’s purposes', fr: 'a été jugé trop cher et pas assez utile pour les besoins d’Amazon' } },
      ],
      scene: {
        title: { en: 'How far into the slow tail should you go?', fr: 'Jusqu’où aller dans la queue lente ?' },
        setup(s) {
          s.text(180, 20, { en: '10,000 requests, fastest to slowest', fr: '10 000 requêtes, de rapide à lente' });
          const all = s.box(20, 44, 320, 34, { en: '9,990 fast enough', fr: '9 990 assez rapides' });
          const ten = s.box(60, 116, 110, 50, { en: 'Slowest 10\n(1 in 1,000)', fr: '10 plus lentes\n(1 sur 1 000)' }, 'off');
          const one = s.box(210, 116, 120, 50, { en: 'The slowest 1\n(1 in 10,000)', fr: 'La plus lente\n(1 sur 10 000)' }, 'off');
          const who = s.text(180, 206, '');
          s.steps([
            { say: { en: 'Almost every request is fast enough.', fr: 'Presque toutes les requêtes sont assez rapides.' }, run: () => { all.cls('good'); } },
            { say: { en: 'Amazon looks further: at the slowest 1 in 1,000.', fr: 'Amazon regarde plus loin : la plus lente sur 1 000.' }, run: () => { ten.cls('off', false).cls('bad'); } },
            { say: { en: 'Those accounts hold the most data, because these people buy the most.', fr: 'Ces comptes contiennent le plus de données, car ces personnes achètent le plus.' }, run: () => { who.say({ en: 'Often the best customers', fr: 'Souvent les meilleurs clients' }); } },
            { say: { en: 'So those requests get a target too, and speed is protected for them.', fr: 'Ces requêtes ont donc aussi un objectif, et leur vitesse est protégée.' }, run: () => { ten.cls('bad', false).cls('good'); } },
            { say: { en: 'The slowest 1 in 10,000? Too expensive, too little gain. Amazon stopped there.', fr: 'La plus lente sur 10 000 ? Trop cher, trop peu de gain. Amazon s’est arrêté là.' }, run: () => { one.cls('off', false); who.say({ en: 'Mostly bad luck you cannot control', fr: 'Surtout du hasard hors de contrôle' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why did Amazon look at the slowest 1 request in 1,000?', fr: 'Pourquoi Amazon s’est-il intéressé à la requête la plus lente sur 1 000 ?' },
        options: [{ en: 'It is the easiest to fix', fr: 'C’est la plus facile à corriger' }, { en: 'A law requires it', fr: 'Une loi l’impose' }, { en: 'It often belongs to the most valuable customers', fr: 'Elle vient souvent des clients les plus précieux' }],
        answer: 2,
        why: { en: 'They have bought the most, so their accounts hold the most data.', fr: 'Ils ont le plus acheté, donc leurs comptes contiennent le plus de données.' },
      },
      cards: [
        { id: 'best', q: { en: 'At Amazon, who often gets the slowest requests?', fr: 'Chez Amazon, qui subit souvent les requêtes les plus lentes ?' }, a: { en: 'The most valuable customers: more purchases, more data, slower requests.', fr: 'Les clients les plus précieux : plus d’achats, plus de données, des requêtes plus lentes.' } },
        { id: 'stop', q: { en: 'Why did Amazon not optimise the 99.99th percentile?', fr: 'Pourquoi Amazon n’a-t-il pas optimisé le 99,99e percentile ?' }, a: { en: 'Too expensive for too little benefit. Random events outside your control dominate there.', fr: 'Trop cher pour trop peu de bénéfice. Des événements aléatoires hors de contrôle y dominent.' } },
      ],
    },
    {
      id: 'coping-with-load', p: [17, 18],
      parent: 'load', link: { en: 'once measured, you can act', fr: 'une fois mesurée, on peut agir' },
      title: { en: 'Bigger machine or more machines?', fr: 'Une plus grosse machine, ou plus de machines ?' },
      line: {
        en: 'Scale **up** (one stronger machine), **out** (many machines), or mix the two. No recipe fits everyone.',
        fr: 'Une machine **plus forte**, **plus de machines**, ou un mélange des deux. Aucune recette ne convient à tous.',
      },
      story: {
        en: ['You must move a mountain of sand. You can buy a giant truck, or call ten friends with wheelbarrows.',
          'The truck is simple: one driver, no arguing. But giant trucks get very expensive. The friends are cheaper, but someone must organise them.',
          'Moving sand is easy to share. Writing in **one shared notebook** is not. That is why databases are harder to spread out.'],
        fr: ['Vous devez déplacer une montagne de sable. Vous pouvez acheter un camion géant, ou appeler dix amis avec des brouettes.',
          'Le camion est simple : un conducteur, pas de discussion. Mais les camions géants coûtent très cher. Les amis coûtent moins, mais il faut les organiser.',
          'Le sable se partage facilement. Écrire dans **un même cahier**, non. Voilà pourquoi les bases de données sont plus difficiles à répartir.'],
      },
      terms: ['scaling-up', 'scaling-out', 'elastic'],
      ideas: [
        { group: { en: 'The choices', fr: 'Les choix' }, p: 17,
          label: { en: 'Up, out, or a mix', fr: 'Vertical, horizontal, ou les deux' },
          text: { en: 'A few fairly strong machines can be simpler and cheaper than a crowd of small ones.', fr: 'Quelques machines assez puissantes peuvent être plus simples et moins chères qu’une foule de petites.' },
          quote: { en: 'good architectures usually involve a pragmatic mixture of approaches', fr: 'les bonnes architectures reposent en général sur un mélange pragmatique d’approches' } },
        { group: { en: 'The choices', fr: 'Les choix' }, p: 17,
          label: { en: 'Automatic or by hand', fr: 'Automatique ou à la main' },
          text: { en: 'Elastic systems suit unpredictable load. Scaling by hand is simpler and may surprise you less.', fr: 'Les systèmes élastiques conviennent aux charges imprévisibles. Ajuster à la main est plus simple et peut réserver moins de surprises.' },
          quote: { en: 'manually scaled systems are simpler and may have fewer operational surprises', fr: 'les systèmes ajustés à la main sont plus simples et peuvent réserver moins de surprises en exploitation' } },
        { group: { en: 'What makes it hard', fr: 'Ce qui rend la chose difficile' }, p: 18,
          label: { en: 'Memory is the hard part', fr: 'Le plus dur, c’est la mémoire' },
          text: { en: 'Services that keep no data are easy to copy. Spreading a database adds a lot of complexity.', fr: 'Les services qui ne gardent aucune donnée se copient facilement. Répartir une base ajoute beaucoup de complexité.' },
          quote: { en: 'taking stateful data systems from a single node to a distributed setup can introduce a lot of additional complexity', fr: 'faire passer un système avec état d’un seul nœud à une installation distribuée peut ajouter beaucoup de complexité' } },
        { group: { en: 'What makes it hard', fr: 'Ce qui rend la chose difficile' }, p: 18,
          label: { en: 'There is no magic sauce', fr: 'Il n’y a pas de sauce magique' },
          text: { en: '100,000 requests a second of 1 kB, or 3 a minute of 2 GB: the same throughput, but two very different systems.', fr: '100 000 requêtes de 1 ko par seconde, ou 3 de 2 Go par minute : le même débit, mais deux systèmes très différents.' },
          quote: { en: 'there is no such thing as a generic, one-size-fits-all scalable architecture', fr: 'il n’existe pas d’architecture scalable générique qui convienne à tous' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 18,
          label: { en: 'Young product: move fast first', fr: 'Jeune produit : d’abord aller vite' },
          text: { en: 'Scaling is a bet on which operations will be common. Early on, you do not know yet.', fr: 'Passer à l’échelle, c’est parier sur les opérations qui seront fréquentes. Au début, on ne le sait pas encore.' },
          quote: { en: 'it’s usually more important to be able to iterate quickly on product features than it is to scale to some hypothetical future load', fr: 'il est en général plus important d’améliorer vite le produit que de se préparer à une charge future hypothétique' } },
      ],
      scene: {
        title: { en: 'Load grows; scale up or out', fr: 'La charge monte ; plus gros ou plus nombreux' },
        setup(s) {
          let size = 1, count = 1, load = 1, boxes = [];
          const info = s.text(180, 20, '');
          const draw = () => {
            boxes.forEach(b => b.remove());
            const w = 50 + size * 14, h = 34 + size * 14, over = load > size * count;
            const gap = Math.min(w + 8, (344 - w) / Math.max(1, count - 1));
            const start = 180 - (gap * (count - 1) + w) / 2;
            boxes = Array.from({ length: count }, (_, i) => s.box(start + i * gap, 195 - h, w, h, `×${size}`, over ? 'bad' : 'good'));
            info.say({ en: `Load ${load} · Capacity ${size * count}`, fr: `Charge ${load} · Capacité ${size * count}` });
            return over;
          };
          const tell = (ok, bad) => s.say(draw() ? bad : ok);
          tell({ en: 'One machine, happy. Now grow the load.', fr: 'Une machine, tout va bien. Augmentez la charge.' });
          const tired = { en: 'Too much work for what you have. Up or out?', fr: 'Trop de travail pour vos moyens. Plus gros ou plus nombreux ?' };
          s.button({ en: 'More load', fr: 'Plus de charge' }, async () => { load = Math.min(12, load + 1); tell({ en: 'Still fine.', fr: 'Ça tient encore.' }, tired); });
          s.button({ en: 'Scale up', fr: 'Plus gros' }, async () => {
            if (size === 4) return s.say({ en: 'The next size up is very expensive. At this point, very heavy work usually has to go **out**.', fr: 'La taille au-dessus est très chère. À ce stade, il faut en général **plus de machines**.' });
            size++; tell({ en: 'One stronger machine. Simple, but the price climbs.', fr: 'Une machine plus forte. Simple, mais le prix grimpe.' }, tired);
          });
          s.button({ en: 'Scale out', fr: 'Plus nombreux' }, async () => {
            if (count < 4) count++;
            tell({ en: 'More machines share the work. For a database, that also brings a lot of new complexity.', fr: 'Plus de machines se partagent le travail. Pour une base, cela apporte aussi beaucoup de complexité.' }, tired);
          });
        },
      },
      quiz: {
        q: { en: 'What is hardest to spread over many machines?', fr: 'Qu’est-ce qui est le plus difficile à répartir sur plusieurs machines ?' },
        options: [{ en: 'A service that keeps no data', fr: 'Un service qui ne garde aucune donnée' }, { en: 'A database', fr: 'Une base de données' }, { en: 'Both are equally hard', fr: 'Les deux sont aussi difficiles' }],
        answer: 1,
        why: { en: 'Stateless services copy fairly easily. A stateful system gains a lot of complexity when distributed.', fr: 'Les services sans état se copient assez facilement. Un système avec état devient bien plus complexe une fois réparti.' },
      },
      cards: [
        { id: 'up-out', q: { en: 'Scaling up or scaling out: what is the difference?', fr: 'Scaling vertical ou horizontal : quelle différence ?' }, a: { en: 'Up: one more powerful machine. Out: the load is shared by several smaller ones.', fr: 'Vertical : une machine plus puissante. Horizontal : la charge est partagée entre plusieurs plus petites.' } },
        { id: 'startup', q: { en: 'What matters more than scale in an unproven product?', fr: 'Pour un produit qui n’a pas fait ses preuves, qu’est-ce qui compte plus que l’échelle ?' }, a: { en: 'Being able to change the product quickly. Future load is only a guess.', fr: 'Pouvoir faire évoluer le produit vite. La charge future n’est qu’une hypothèse.' } },
      ],
    },
    {
      id: 'maintainability', p: [18, 22],
      link: { en: 'it must survive the years', fr: 'il doit survivre aux années' },
      title: { en: 'Be kind to whoever comes next', fr: 'Pensez à ceux qui viendront après' },
      line: {
        en: 'Most of the cost of software comes **after** it is built. Make it easy to run, easy to understand and easy to change.',
        fr: 'L’essentiel du coût d’un logiciel arrive **après** sa construction. Rendez-le facile à exploiter, à comprendre et à changer.',
      },
      story: {
        en: ['You build a big castle of bricks and go home. Tomorrow, another child has to fix a tower.',
          'If you hid bricks in odd places and labelled nothing, they will be scared to touch it. If each room has a clear door and a label, they can fix it, and even add a new wing.',
          'That other child is often you, a year later.'],
        fr: ['Vous construisez un grand château de briques et rentrez chez vous. Demain, un autre enfant doit réparer une tour.',
          'Si vous avez caché des briques n’importe où, sans étiquettes, il aura peur d’y toucher. Si chaque pièce a une porte claire et une étiquette, il pourra réparer, et même ajouter une aile.',
          'Cet autre enfant, c’est souvent vous, un an plus tard.'],
      },
      terms: ['accidental-complexity', 'abstraction', 'evolvability'],
      ideas: [
        { group: { en: 'Why care', fr: 'Pourquoi s’en soucier' }, p: 18,
          label: { en: 'Upkeep costs most', fr: 'L’entretien coûte le plus' },
          text: { en: 'Fixing bugs, keeping things running, adapting and adding features cost more than the first version.', fr: 'Corriger, faire tourner, adapter et ajouter des fonctions coûte plus que la première version.' },
          quote: { en: 'the majority of the cost of software is not in its initial development, but in its ongoing maintenance', fr: 'la majorité du coût d’un logiciel n’est pas dans son développement initial, mais dans sa maintenance continue' } },
        { group: { en: 'Three principles', fr: 'Trois principes' }, p: 20,
          label: { en: 'Operability: easy to run', fr: 'Exploitabilité : facile à faire tourner' },
          text: { en: 'Show what is happening inside, avoid depending on one machine, document well, behave predictably. Then the team can spend its time on work that matters.', fr: 'Montrer ce qui se passe à l’intérieur, ne pas dépendre d’une seule machine, bien documenter, rester prévisible. L’équipe peut alors se consacrer à ce qui compte.' },
          quote: { en: 'Good operability means making routine tasks easy', fr: 'Une bonne exploitabilité, c’est rendre faciles les tâches de routine' } },
        { group: { en: 'Three principles', fr: 'Trois principes' }, p: 21,
          label: { en: 'Simplicity: easy to understand', fr: 'Simplicité : facile à comprendre' },
          text: { en: 'Simple does not mean doing less. It means removing the complexity that the problem never asked for.', fr: 'Simple ne veut pas dire en faire moins. C’est retirer la complexité que le problème n’a jamais demandée.' },
          quote: { en: 'One of the best tools we have for removing accidental complexity is abstraction.', fr: 'L’un de nos meilleurs outils pour retirer la complexité accidentelle est l’abstraction.' } },
        { group: { en: 'Three principles', fr: 'Trois principes' }, p: [21, 22],
          label: { en: 'Evolvability: easy to change', fr: 'Évolutivité : facile à changer' },
          text: { en: 'Needs, laws and platforms will change. Simple systems with good abstractions adapt more easily.', fr: 'Les besoins, les lois et les plateformes changeront. Les systèmes simples, avec de bonnes abstractions, s’adaptent mieux.' },
          quote: { en: 'It’s extremely unlikely that your system’s requirements will remain unchanged forever.', fr: 'Il est extrêmement improbable que les exigences de votre système restent les mêmes pour toujours.' } },
      ],
      scene: {
        title: { en: 'A tangle hidden behind a clean abstraction', fr: 'Un enchevêtrement caché derrière une abstraction propre' },
        setup(s) {
          const user = s.user(14, 92, { en: 'You', fr: 'Vous' });
          const spots = [[130, 18], [250, 14], [178, 92], [290, 96], [126, 172], [252, 176]];
          const names = [{ en: 'Files', fr: 'Fichiers' }, { en: 'Memory', fr: 'Mémoire' }, { en: 'Locks', fr: 'Verrous' }, 'Crash', { en: 'Disk', fr: 'Disque' }, { en: 'Clients', fr: 'Clients' }];
          const parts = spots.map(([x, y], i) => s.box(x, y, 62, 42, names[i]));
          const wires = [];
          parts.forEach((a, i) => parts.forEach((b, j) => { if (j > i) wires.push(s.line(a, b)); }));
          const own = parts.map(x => s.line(user, x));
          s.steps([
            { say: { en: 'Without help, you would have to think about every part, and every link between them.', fr: 'Sans aide, il faudrait penser à chaque pièce et à chaque lien entre elles.' }, run: () => { parts.forEach(x => x.cls('bad')); } },
            { say: { en: 'A good abstraction puts a simple front before all that. In the book, SQL is an example.', fr: 'Une bonne abstraction met une façade simple devant tout cela. Dans le livre, SQL en est un exemple.' },
              run: async () => {
                own.forEach(l => l.remove());
                parts.forEach(x => x.cls('bad', false).cls('off'));
                wires.forEach(l => { l.style.opacity = 0.15; });
                const front = s.box(130, 88, 214, 66, 'SQL', 'on');
                s.line(user, front);
                await s.fly(user, front, '?', 700); await s.fly(front, user, 'ok', 700);
              } },
            { say: { en: 'The complexity still exists. You just no longer carry it in your head.', fr: 'La complexité existe toujours. Vous n’avez simplement plus à la porter dans votre tête.' } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Which is an example of accidental complexity?', fr: 'Lequel est un exemple de complexité accidentelle ?' },
        options: [{ en: 'A tax app that must follow tax rules', fr: 'Une application fiscale qui doit suivre les règles fiscales' }, { en: 'Tangled dependencies between modules', fr: 'Des dépendances emmêlées entre modules' }, { en: 'A bank that must keep balances correct', fr: 'Une banque qui doit garder des soldes justes' }],
        answer: 1,
        why: { en: 'It comes from how the software was built, not from the problem users have.', fr: 'Elle vient de la façon dont le logiciel est construit, pas du problème des utilisateurs.' },
      },
      cards: [
        { id: 'three', q: { en: 'What three principles make a system maintainable?', fr: 'Quels sont les trois principes d’un système maintenable ?' }, a: { en: 'Operability (easy to run), simplicity (easy to understand), evolvability (easy to change).', fr: 'Exploitabilité (facile à faire tourner), simplicité (facile à comprendre), évolutivité (facile à changer).' } },
        { id: 'sql', q: { en: 'What does SQL hide from you, as an abstraction?', fr: 'En tant qu’abstraction, que vous cache SQL ?' }, a: { en: 'Data structures on disk and in memory, other clients’ simultaneous requests, and inconsistencies after crashes.', fr: 'Les structures de données sur disque et en mémoire, les requêtes simultanées des autres clients et les incohérences après un crash.' } },
      ],
    },
  ],
});
