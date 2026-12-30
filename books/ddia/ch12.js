chapter('ddia', {
  id: 'ch12', n: 12, p: [489, 552],
  title: { en: 'The future of data systems', fr: 'L’avenir des systèmes de données' },
  line: {
    en: 'How to join many tools into one system you can trust, and how to stay fair to the people inside the data.',
    fr: 'Comment réunir plusieurs outils en un système fiable, et rester juste envers les personnes qui se trouvent dans les données.',
  },
  story: {
    en: ['Until now the book described systems as they are. Here the author says how he thinks they **should be**. These are his opinions, and he invites you to disagree.',
      'First, a way to build: write each change once, in order, and let everything else follow from it. Then, a way to stay correct when messages are lost, repeated or late.',
      'Last comes the question that matters most when machines decide about people. Who is helped, who is hurt, and who gets to choose?'],
    fr: ['Jusqu’ici, le livre décrivait les systèmes tels qu’ils sont. Ici, l’auteur dit comment, selon lui, ils **devraient être**. Ce sont ses opinions, et il vous invite à ne pas être d’accord.',
      'D’abord, une façon de construire : écrire chaque changement une seule fois, dans l’ordre, et laisser tout le reste en découler. Ensuite, une façon de rester juste quand des messages se perdent, se répètent ou arrivent en retard.',
      'Enfin vient la question la plus importante quand des machines décident du sort des gens. Qui est aidé, qui est blessé, et qui a le choix ?'],
  },
  terms: [
    { id: 'data-integration', p: [490, 494], name: { en: 'data integration', fr: 'intégration de données' }, def: {
      en: 'Making sure data ends up in the right form in all the right places, across several tools.',
      fr: 'Faire en sorte que les données arrivent sous la bonne forme à tous les bons endroits, à travers plusieurs outils.' } },
    { id: 'reprocessing-data', p: 496, name: { en: 'reprocessing', fr: 'retraitement' }, def: {
      en: 'Running existing data through new code to build a new view of it, even with a completely different structure.',
      fr: 'Repasser des données existantes dans un nouveau code pour en tirer une nouvelle vue, même avec une structure toute différente.' } },
    { id: 'lambda-architecture', p: 497, name: { en: 'lambda architecture', fr: 'architecture lambda' }, def: {
      en: 'Two systems side by side on the same events: a stream processor gives a quick approximate view, a batch processor later gives the corrected one.',
      fr: 'Deux systèmes côte à côte sur les mêmes événements : un traitement de flux donne vite une vue approximative, un traitement par lots donne plus tard la version corrigée.' } },
    { id: 'federated-database', p: 501, name: { en: 'federated database (polystore)', fr: 'base de données fédérée (polystore)' }, def: {
      en: 'One query interface placed over many different storage engines. It unifies reads.',
      fr: 'Une seule interface de requête posée sur plusieurs moteurs de stockage différents. Elle unifie les lectures.' } },
    { id: 'unbundled-database', p: 501, name: { en: 'unbundled database', fr: 'base de données dégroupée (unbundled)' }, def: {
      en: 'The jobs of one database, such as keeping indexes up to date, spread over separate tools that are reliably plugged together. It unifies writes.',
      fr: 'Les tâches d’une base, comme tenir les index à jour, confiées à des outils séparés et reliés de façon fiable. Cela unifie les écritures.' } },
    { id: 'derivation-function', p: 505, name: { en: 'derivation function', fr: 'fonction de dérivation' }, def: {
      en: 'The code that turns one dataset into another, such as the one that builds an index from a table.',
      fr: 'Le code qui transforme un jeu de données en un autre, comme celui qui construit un index à partir d’une table.' } },
    { id: 'polling', p: 506, name: { en: 'polling', fr: 'interrogation périodique (polling)' }, def: {
      en: 'Repeating a query from time to time to find out whether something has changed.',
      fr: 'Répéter une requête de temps en temps pour savoir si quelque chose a changé.' } },
    { id: 'write-path', p: [509, 510], name: { en: 'write path', fr: 'chemin d’écriture' }, def: {
      en: 'The work done in advance, as soon as data comes in, whether or not anyone asks for it.',
      fr: 'Le travail fait à l’avance, dès que la donnée arrive, que quelqu’un la demande ou non.' } },
    { id: 'read-path', p: [509, 510], name: { en: 'read path', fr: 'chemin de lecture' }, def: {
      en: 'The work done only when someone asks for the data.',
      fr: 'Le travail fait seulement quand quelqu’un demande la donnée.' } },
    { id: 'offline-first', p: 511, name: { en: 'offline-first', fr: 'offline-first (hors ligne d’abord)' }, def: {
      en: 'An app that does as much as it can with a local database on the device, and syncs with servers in the background when a network is there.',
      fr: 'Une application qui fait le plus possible avec une base locale sur l’appareil, et se synchronise en arrière-plan quand il y a du réseau.' } },
    { id: 'operation-identifier', p: 518, name: { en: 'operation identifier', fr: 'identifiant d’opération' }, def: {
      en: 'A unique ID given to one user action and carried all the way to the database, so that a repeat can be recognised.',
      fr: 'Un identifiant unique donné à une action de l’utilisateur et transporté jusqu’à la base, pour reconnaître une répétition.' } },
    { id: 'end-to-end-argument', p: 519, name: { en: 'end-to-end argument', fr: 'argument de bout en bout' }, def: {
      en: 'Some guarantees can only be complete with the help of the application at both ends. The layers in between can only help a little.',
      fr: 'Certaines garanties ne sont complètes qu’avec l’aide de l’application aux deux extrémités. Les couches du milieu ne peuvent qu’aider un peu.' } },
    { id: 'timeliness', p: 524, name: { en: 'timeliness', fr: 'actualité des données (timeliness)' }, def: {
      en: 'Users see an up-to-date state. When it is broken, waiting and trying again fixes it.',
      fr: 'Les utilisateurs voient un état à jour. Quand elle manque, il suffit d’attendre et de réessayer.' } },
    { id: 'data-integrity', p: [524, 525], name: { en: 'integrity', fr: 'intégrité' }, def: {
      en: 'Nothing lost, nothing false, nothing contradictory. When it is broken, waiting usually does not help: you must check and repair.',
      fr: 'Rien de perdu, rien de faux, rien de contradictoire. Quand elle est rompue, attendre ne suffit en général pas : il faut vérifier et réparer.' } },
    { id: 'compensating-transaction', p: 526, name: { en: 'compensating transaction', fr: 'transaction compensatoire' }, def: {
      en: 'A change made afterwards to correct a mistake, such as an apology and another seat.',
      fr: 'Un changement fait après coup pour corriger une erreur, comme des excuses et un autre siège.' } },
    { id: 'coordination-avoiding', p: 528, name: { en: 'coordination-avoiding system', fr: 'système qui évite la coordination' }, def: {
      en: 'A system that keeps strong integrity without making its parts stop and agree each time.',
      fr: 'Un système qui garde une forte intégrité sans obliger ses parties à s’arrêter pour se mettre d’accord à chaque fois.' } },
    { id: 'auditing', p: 530, name: { en: 'auditing', fr: 'audit' }, def: {
      en: 'Checking the integrity of data: finding out whether it has been corrupted.',
      fr: 'Vérifier l’intégrité des données : découvrir si elles ont été corrompues.' } },
    { id: 'merkle-tree', p: 532, name: { en: 'Merkle tree', fr: 'arbre de Merkle' }, def: {
      en: 'A tree of hashes that can efficiently prove that a record is in a dataset.',
      fr: 'Un arbre de hachages qui permet de prouver efficacement qu’un enregistrement est dans un jeu de données.' } },
    { id: 'predictive-analytics', p: [533, 535], name: { en: 'predictive analytics', fr: 'analyse prédictive' }, def: {
      en: 'Using data analysis to predict something, from the weather to whether a person will repay a loan.',
      fr: 'Utiliser l’analyse de données pour prédire quelque chose, de la météo au remboursement d’un prêt par une personne.' } },
    { id: 'algorithmic-prison', p: 534, name: { en: 'algorithmic prison', fr: 'prison algorithmique' }, def: {
      en: 'Being shut out of jobs, travel, insurance, housing and more because algorithms keep labelling you as risky.',
      fr: 'Être exclu d’emplois, de voyages, d’assurances, de logements et plus encore, parce que des algorithmes vous classent sans cesse « à risque ».' } },
    { id: 'echo-chamber', p: 536, name: { en: 'echo chamber', fr: 'chambre d’écho' }, def: {
      en: 'A place where people are only shown opinions they already share.',
      fr: 'Un lieu où l’on ne montre aux gens que des opinions qu’ils partagent déjà.' } },
    { id: 'feedback-loop', p: 536, name: { en: 'self-reinforcing feedback loop', fr: 'boucle qui se renforce elle-même' }, def: {
      en: 'A result that feeds back into its own cause and makes it stronger, such as a bad score that leads to an even worse one.',
      fr: 'Un résultat qui revient nourrir sa propre cause et la renforce, comme un mauvais score qui en entraîne un pire.' } },
    { id: 'systems-thinking', p: 536, name: { en: 'systems thinking', fr: 'pensée systémique' }, def: {
      en: 'Thinking about the whole system, including the people who interact with it and not just the computers.',
      fr: 'Penser le système entier, y compris les personnes qui interagissent avec lui et pas seulement les ordinateurs.' } },
    { id: 'privacy', p: 539, name: { en: 'privacy', fr: 'vie privée' }, def: {
      en: 'The freedom to choose what you reveal and to whom. It does not require keeping everything secret.',
      fr: 'La liberté de choisir ce que l’on révèle et à qui. Elle n’oblige pas à tout garder secret.' } },
    { id: 'data-broker', p: 541, name: { en: 'data broker', fr: 'courtier en données' }, def: {
      en: 'A business that buys, combines, analyses and resells personal data about people, mostly for marketing.',
      fr: 'Une entreprise qui achète, combine, analyse et revend des données personnelles, surtout pour le marketing.' } },
  ],
  concepts: [
    {
      id: 'derive-from-one-source', p: [490, 498],
      link: { en: 'first, make many tools agree', fr: 'd’abord, accorder plusieurs outils' },
      title: { en: 'Keep one source, rebuild the rest', fr: 'Gardez une source, reconstruisez le reste' },
      line: {
        en: 'Write each change once, in one order. Every other copy is **derived** from it, so you can rebuild it differently whenever you need to.',
        fr: 'Écrivez chaque changement une seule fois, dans un seul ordre. Toute autre copie en est **dérivée**, et peut donc être reconstruite autrement au besoin.',
      },
      story: {
        en: ['A grandmother keeps one recipe notebook. She only ever adds to the end. From it, her children make a poster for the kitchen, a list for the shop and an album with pictures.',
          'If the poster gets stained, nobody cries. You make it again from the notebook. If someone wants it in another shape, you make a new one and keep the old one on the wall until everybody likes the new one.',
          'If people wrote straight on the poster **and** on the list, they would soon disagree.'],
        fr: ['Une grand-mère tient un seul cahier de recettes. Elle n’écrit qu’à la suite. À partir de lui, ses enfants font une affiche pour la cuisine, une liste pour les courses et un album avec des images.',
          'Si l’affiche est tachée, personne ne pleure. On la refait à partir du cahier. Si quelqu’un la veut sous une autre forme, on en fait une nouvelle et on laisse l’ancienne au mur jusqu’à ce que tout le monde aime la nouvelle.',
          'Si chacun écrivait directement sur l’affiche **et** sur la liste, elles finiraient vite par se contredire.'],
      },
      terms: ['data-integration', 'reprocessing-data', 'lambda-architecture'],
      ideas: [
        { group: { en: 'One source of order', fr: 'Une seule source d’ordre' }, p: 490,
          label: { en: 'You will combine several tools', fr: 'Vous combinerez plusieurs outils' },
          text: { en: 'Each tool is made for a certain use, and one application uses its data in several ways. A common pair is a transactional database plus a search index.', fr: 'Chaque outil est fait pour un certain usage, et une application se sert de ses données de plusieurs façons. Un duo courant : une base transactionnelle et un index de recherche.' },
          quote: { en: 'you inevitably end up having to cobble together several different pieces of software', fr: 'vous finissez inévitablement par devoir assembler tant bien que mal plusieurs logiciels différents' } },
        { group: { en: 'One source of order', fr: 'Une seule source d’ordre' }, p: 491,
          label: { en: 'Let one place decide the order', fr: 'Un seul endroit décide de l’ordre' },
          text: { en: 'If the app writes to the database and to the index itself, two writes can arrive in opposite orders and the two may disagree forever. Send every write through one system first.', fr: 'Si l’application écrit elle-même dans la base et dans l’index, deux écritures peuvent arriver dans un ordre inverse, et les deux risquent de se contredire pour toujours. Faites d’abord passer chaque écriture par un seul système.' },
          quote: { en: 'it becomes much easier to derive other representations of the data by processing the writes in the same order', fr: 'il devient beaucoup plus facile de dériver d’autres représentations des données en traitant les écritures dans le même ordre' } },
        { group: { en: 'One source of order', fr: 'Une seule source d’ordre' }, p: 492,
          label: { en: 'Log or distributed transaction?', fr: 'Journal ou transaction distribuée ?' },
          text: { en: 'Transactions usually let you read your own write at once. A log is often updated later, so by default it does not promise that. The author still prefers the log between different tools, since he finds XA transactions fragile and slow.', fr: 'Les transactions permettent en général de relire tout de suite sa propre écriture. Avec un journal, la mise à jour vient souvent plus tard : par défaut, ce n’est pas promis. Entre outils différents, l’auteur préfère quand même le journal, car il juge les transactions XA fragiles et peu performantes.' },
          quote: { en: 'log-based derived data is the most promising approach for integrating different data systems', fr: 'les données dérivées d’un journal sont l’approche la plus prometteuse pour intégrer différents systèmes de données' } },
        { group: { en: 'Change without fear', fr: 'Changer sans peur' }, p: 496,
          label: { en: 'Run old data through new code', fr: 'Du nouveau code sur les anciennes données' },
          text: { en: 'Streams keep views fresh. Batch jobs can go over years of history again. Without that, you can only make small schema changes, like adding an optional field.', fr: 'Les flux gardent les vues fraîches. Les traitements par lots peuvent reprendre des années d’historique. Sans cela, on ne peut faire que de petits changements de schéma, comme ajouter un champ optionnel.' },
          quote: { en: 'with reprocessing it is possible to restructure a dataset into a completely different model', fr: 'avec le retraitement, il est possible de restructurer un jeu de données selon un modèle complètement différent' } },
        { group: { en: 'Change without fear', fr: 'Changer sans peur' }, p: 497,
          label: { en: 'Old and new live side by side', fr: 'L’ancien et le nouveau cohabitent' },
          text: { en: 'Keep both views, move a few users to the new one, watch for bugs, then move more. Drop the old view last.', fr: 'Gardez les deux vues, envoyez quelques utilisateurs sur la nouvelle, cherchez les bugs, puis envoyez-en plus. Supprimez l’ancienne vue en dernier.' },
          quote: { en: 'every stage of the process is easily reversible if something goes wrong', fr: 'chaque étape du processus est facilement réversible si quelque chose tourne mal' } },
        { group: { en: 'Change without fear', fr: 'Changer sans peur' }, p: [497, 498],
          label: { en: 'Two engines, then one', fr: 'Deux moteurs, puis un seul' },
          text: { en: 'The lambda architecture runs a fast stream system and an exact batch system together, so the same logic must live twice. Newer systems do both jobs. They need to replay old events, give a correct result despite faults, and sort events by when they happened.', fr: 'L’architecture lambda fait tourner ensemble un système de flux rapide et un système par lots exact : la même logique doit exister deux fois. Des systèmes plus récents font les deux. Ils doivent rejouer les anciens événements, donner un résultat juste malgré les pannes et classer les événements selon leur date réelle.' },
          quote: { en: 'the operational complexity of debugging, tuning, and maintaining two different systems remains', fr: 'la complexité de déboguer, régler et entretenir deux systèmes différents demeure' } },
      ],
      scene: {
        title: { en: 'Changing the width of a railway without stopping the trains', fr: 'Changer l’écartement des rails sans arrêter les trains' },
        setup(s) {
          const all = [];
          const rail = (y, v) => { const r = s.box(12, y, 336, 5), t = s.text(300, y + 25, v); all.push(r, t); return [r, t]; };
          rail(62, ''); const old = rail(156, { en: 'old rail', fr: 'ancien rail' });
          const head = s.text(180, 18, { en: '19th-century England (simplified drawing)', fr: 'Angleterre, XIXe siècle (dessin simplifié)' });
          const oldT = s.box(16, 56, 84, 111, { en: 'Old\ntrain', fr: 'Ancien\ntrain' }); all.push(oldT);
          let newT, wide, data, oldV, newV, wire;
          s.steps([
            { say: { en: 'Early railways used different **gauges**: different distances between the two rails. This train fits this track only.', fr: 'Les premiers chemins de fer avaient des **écartements** différents : la distance entre les deux rails variait. Ce train ne va que sur cette voie.' },
              run: () => oldT.move(200, 111.5, 1500) },
            { say: { en: 'In 1846 one standard is chosen. A standard train cannot use this track: one side has no rail. Close the line for months or years?', fr: 'En 1846, un standard est choisi. Un train standard ne peut pas rouler ici : un côté n’a pas de rail. Fermer la ligne pendant des mois ou des années ?' },
              run: async () => { await oldT.move(290, 111.5, 700); newT = s.box(16, 56, 84, 66, { en: 'New\ntrain', fr: 'Nouveau\ntrain' }, 'bad'); all.push(newT); } },
            { say: { en: 'Better: add a **third rail**, bit by bit. Now both kinds of train can run, each on two of the three rails.', fr: 'Mieux : ajouter un **troisième rail**, petit à petit. Les deux types de trains roulent alors, chacun sur deux des trois rails.' },
              run: async () => { oldT.remove(); newT.remove(); wide = rail(111, { en: 'new rail', fr: 'nouveau rail' }); wide[0].cls('good');
                const o2 = s.box(16, 56, 84, 111, { en: 'Old\ntrain', fr: 'Ancien\ntrain' }); all.push(o2); await o2.move(200, 111.5, 1000); await o2.move(400, 111.5, 700); o2.remove();
                newT = s.box(16, 56, 84, 66, { en: 'New\ntrain', fr: 'Nouveau\ntrain' }, 'good'); all.push(newT); await newT.move(200, 89, 1200); } },
            { say: { en: 'Once every train has been converted, the old rail can go. The line never closed.', fr: 'Une fois tous les trains convertis, l’ancien rail peut partir. La ligne n’a jamais fermé.' },
              run: async () => { old.forEach(x => x.remove()); await newT.move(240, 89, 800); } },
            { say: { en: 'Software can do the same. Build the new view beside the old one, from the same data, and send it a few users. (Sample numbers.)', fr: 'Un logiciel peut faire pareil. Construisez la nouvelle vue à côté de l’ancienne, à partir des mêmes données, et envoyez-y quelques utilisateurs. (Nombres d’exemple.)' },
              run: async () => { all.forEach(x => x.remove()); head.say({ en: 'The same idea in software', fr: 'La même idée dans un logiciel' });
                data = s.db(14, 88, 88, 66, { en: 'Same\ndata', fr: 'Mêmes\ndonnées' }); oldV = s.box(206, 44, 140, 56, { en: 'Old view\n9 users of 10', fr: 'Ancienne vue\n9 clients sur 10' }); newV = s.box(206, 142, 140, 56, { en: 'New view\n1 user of 10', fr: 'Nouvelle vue\n1 client sur 10' }, 'good');
                wire = s.line(data, oldV); s.line(data, newV); await Promise.all([s.fly(data, oldV, 'data'), s.fly(data, newV, 'data')]); } },
            { say: { en: 'It works? Move everybody and drop the old view. A bug? Go back: the old view is still there until you remove it.', fr: 'Ça marche ? Déplacez tout le monde et supprimez l’ancienne vue. Un bug ? Revenez en arrière : l’ancienne vue reste là tant que vous ne la retirez pas.' },
              run: async () => { oldV.say({ en: 'Old view\n5 users of 10', fr: 'Ancienne vue\n5 clients sur 10' }); newV.say({ en: 'New view\n5 users of 10', fr: 'Nouvelle vue\n5 clients sur 10' }); await s.wait(1200); oldV.remove(); wire.remove(); newV.say({ en: 'New view\neveryone', fr: 'Nouvelle vue\ntout le monde' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'You need a database and a search index to agree. What is the safest plan?', fr: 'Vous voulez qu’une base et un index de recherche soient d’accord. Quel est le plan le plus sûr ?' },
        options: [{ en: 'The app writes to both, at the same time', fr: 'L’application écrit dans les deux en même temps' }, { en: 'The app writes to one, and its changes feed the other in order', fr: 'L’application écrit dans l’une, et ses changements alimentent l’autre dans l’ordre' }, { en: 'Users choose which one to write to', fr: 'Les utilisateurs choisissent où écrire' }],
        answer: 1,
        why: { en: 'With two direct writes, nobody is in charge of the order, so the copies may drift apart for good.', fr: 'Avec deux écritures directes, personne ne décide de l’ordre : les copies peuvent diverger pour de bon.' },
      },
      cards: [
        { id: 'gradual', q: { en: 'How do you change a dataset’s structure without one risky switch?', fr: 'Comment changer la structure d’un jeu de données sans bascule brutale et risquée ?' }, a: { en: 'Derive the old and the new view side by side from the same data, move users little by little, then drop the old one.', fr: 'Dériver l’ancienne et la nouvelle vue côte à côte à partir des mêmes données, déplacer les utilisateurs peu à peu, puis supprimer l’ancienne.' } },
        { id: 'lambda-pain', q: { en: 'What is the main pain of the lambda architecture?', fr: 'Quelle est la principale difficulté de l’architecture lambda ?' }, a: { en: 'The same logic runs in two different systems, stream and batch. You maintain both and merge their outputs.', fr: 'La même logique tourne dans deux systèmes différents, flux et lots. Il faut entretenir les deux et fusionner leurs résultats.' } },
        { id: 'log-vs-tx', q: { en: 'What do you usually lose when you replace a distributed transaction with a log?', fr: 'Que perd-on en général en remplaçant une transaction distribuée par un journal ?' }, a: { en: 'Timing guarantees such as reading your own writes, because copies are often updated later.', fr: 'Des garanties de délai, comme relire ses propres écritures, car les copies sont souvent mises à jour plus tard.' } },
      ],
    },
    {
      id: 'unfriend-notification', kind: 'case', p: [493, 494],
      parent: 'derive-from-one-source', link: { en: 'goes wrong when order is lost', fr: 'échoue quand l’ordre se perd' },
      title: { en: 'The ex who got the message', fr: 'L’ex qui a reçu le message' },
      line: {
        en: 'Two actions in the right order, stored in two places. The system loses the order, and the wrong person gets a notification.',
        fr: 'Deux actions dans le bon ordre, rangées à deux endroits. Le système perd l’ordre, et la mauvaise personne reçoit une notification.',
      },
      story: {
        en: ['This is the book’s example. On a social network, two people have just broken up. One of them **removes the other as a friend**. Then they **send a message** to their remaining friends, complaining about the ex.',
          'The order matters. The message came after the unfriending, so the ex should never see it.',
          'But friendships are stored in one place and messages in another. The service that sends notifications may handle the message **before** the unfriending. The ex gets a notification.',
          'No simple answer seems to exist. The book only gives places to start looking.'],
        fr: ['C’est l’exemple du livre. Sur un réseau social, deux personnes viennent de se séparer. L’une **retire l’autre de ses amis**. Puis elle **envoie un message** aux amis qui restent, pour se plaindre de son ex.',
          'L’ordre compte. Le message est venu après le retrait, donc l’ex ne devrait jamais le voir.',
          'Mais les amitiés sont rangées à un endroit et les messages à un autre. Le service de notifications peut traiter le message **avant** le retrait. L’ex reçoit une notification.',
          'Il ne semble pas exister de réponse simple. Le livre ne donne que des pistes.'],
      },
      terms: ['data-integration'],
      ideas: [
        { group: { en: 'Why order gets lost', fr: 'Pourquoi l’ordre se perd' }, p: 493,
          label: { en: 'One queue for all does not scale', fr: 'Une seule file pour tous ne suffit plus' },
          text: { en: 'A total order usually needs one leader that sees everything. With several partitions, several datacenters, separate services or offline clients, there are several queues, and no order between them.', fr: 'Un ordre total demande en général un leader unique qui voit tout. Avec plusieurs partitions, plusieurs datacenters, des services séparés ou des clients hors ligne, il y a plusieurs files, et aucun ordre entre elles.' },
          quote: { en: 'The order of events in two different partitions is then ambiguous.', fr: 'L’ordre des événements dans deux partitions différentes est alors ambigu.' } },
        { group: { en: 'Why order gets lost', fr: 'Pourquoi l’ordre se perd' }, p: 494,
          label: { en: 'The link was only in the user’s head', fr: 'Le lien n’était que dans sa tête' },
          text: { en: 'The person knew the message depended on the unfriending. The two stores did not.', fr: 'La personne savait que le message dépendait du retrait. Les deux systèmes de stockage, non.' },
          quote: { en: 'that ordering dependency between the unfriend event and the message-send event may be lost', fr: 'cette dépendance d’ordre entre l’événement de retrait et l’envoi du message peut être perdue' } },
        { group: { en: 'What can help', fr: 'Ce qui peut aider' }, p: 493,
          label: { en: 'The easy cases', fr: 'Les cas faciles' },
          text: { en: 'Events with no link can go in any order. Updates to one same object can all go to the same partition, which keeps them in line.', fr: 'Des événements sans lien peuvent passer dans n’importe quel ordre. Les modifications d’un même objet peuvent toutes aller dans la même partition, qui les garde en file.' },
          quote: { en: 'when there are multiple updates of the same object, they can be totally ordered by routing all updates', fr: 'quand il y a plusieurs mises à jour du même objet, on peut les ordonner totalement en les acheminant toutes' } },
        { group: { en: 'What can help', fr: 'Ce qui peut aider' }, p: 494,
          label: { en: 'Write down what the user had seen', fr: 'Noter ce que l’utilisateur avait vu' },
          text: { en: 'Give an ID to the state the user saw before acting. Later events can point to that ID, so the link is recorded.', fr: 'Donnez un identifiant à l’état que l’utilisateur a vu avant d’agir. Les événements suivants peuvent y renvoyer : le lien est alors écrit.' },
          quote: { en: 'any later events can reference that event identifier in order to record the causal dependency', fr: 'tout événement ultérieur peut faire référence à cet identifiant pour enregistrer la dépendance causale' } },
        { group: { en: 'What can help', fr: 'Ce qui peut aider' }, p: 494,
          label: { en: 'Each option has a limit', fr: 'Chaque piste a sa limite' },
          text: { en: 'Logical timestamps still leave you with events that arrive out of order. Conflict resolution can repair stored data, but it cannot call back a notification already sent.', fr: 'Avec des horodatages logiques, il faut encore gérer des événements reçus dans le désordre. La résolution de conflits peut réparer des données, mais pas rattraper une notification déjà partie.' },
          quote: { en: 'there does not seem to be a simple answer to this problem', fr: 'il ne semble pas y avoir de réponse simple à ce problème' } },
      ],
      scene: {
        title: { en: 'Unfriend first, then write: the order that got lost', fr: 'Retirer d’abord, écrire ensuite : l’ordre qui s’est perdu' },
        setup(s) {
          const you = s.user(8, 92, { en: 'You', fr: 'Vous' });
          const fr = s.box(92, 26, 92, 52, { en: 'Friend list\nBo, Ex', fr: 'Amis\nBo, Ex' });
          const ms = s.box(92, 162, 92, 52, { en: 'Messages', fr: 'Messages' });
          const no = s.box(212, 92, 76, 54, { en: 'Notifier', fr: 'Notifi-\ncations' });
          const ex = s.user(314, 26, 'Ex'), bo = s.user(314, 158, 'Bo');
          [[you, fr], [you, ms], [fr, no], [ms, no], [no, ex], [no, bo]].forEach(([a, b]) => s.line(a, b));
          s.steps([
            { say: { en: 'First, you remove your ex from your friends. It is saved in the friend list.', fr: 'D’abord, vous retirez votre ex de vos amis. C’est enregistré dans la liste d’amis.' },
              run: async () => { await s.fly(you, fr, '– Ex'); fr.say({ en: 'Friend list\nBo', fr: 'Amis\nBo' }).cls('good'); } },
            { say: { en: 'Then you write to your remaining friends. The message is saved somewhere else.', fr: 'Ensuite, vous écrivez aux amis qui restent. Le message est enregistré ailleurs.' },
              run: async () => { await s.fly(you, ms, 'msg'); ms.cls('good'); } },
            { say: { en: 'The notifier hears about the message first. The news about the friend list is late.', fr: 'Le service de notifications apprend d’abord l’existence du message. La nouvelle sur la liste d’amis est en retard.' },
              run: () => s.fly(ms, no, 'msg') },
            { say: { en: 'It still believes that your ex is a friend. Both get the notification.', fr: 'Il croit encore que votre ex est un ami. Les deux reçoivent la notification.' },
              run: async () => { await Promise.all([s.fly(no, ex, 'msg'), s.fly(no, bo, 'msg')]); ex.cls('bad'); } },
            { say: { en: 'Now the unfriending arrives. Too late: a notification cannot be unsent.', fr: 'Le retrait arrive enfin. Trop tard : une notification envoyée ne se reprend pas.' },
              run: () => s.fly(fr, no, '– Ex') },
            { say: { en: 'One place to start: the message carries a note, “sent after event 7”. The link between the two actions is now written down.', fr: 'Une piste : le message porte une note, « envoyé après l’événement 7 ». Le lien entre les deux actions est maintenant écrit.' },
              run: async () => { ex.cls('bad', false); fr.say({ en: 'Friend list\nevent 7', fr: 'Amis\névénement 7' }); ms.say({ en: 'Message\nafter 7', fr: 'Message\naprès 7' }); await s.fly(ms, no, { en: 'after 7', fr: 'après 7' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why did the ex get the notification?', fr: 'Pourquoi l’ex a-t-il reçu la notification ?' },
        options: [{ en: 'The unfriending was never saved', fr: 'Le retrait n’a jamais été enregistré' }, { en: 'The user did things in the wrong order', fr: 'L’utilisateur a agi dans le mauvais ordre' }, { en: 'The order between two separate stores was not kept', fr: 'L’ordre entre deux stockages séparés n’a pas été gardé' }],
        answer: 2,
        why: { en: 'Both events were saved. Nothing told the notifier that one came before the other.', fr: 'Les deux événements ont été enregistrés. Rien ne disait au service de notifications que l’un venait avant l’autre.' },
      },
      cards: [
        { id: 'where-lost', q: { en: 'Name situations where two events have no defined order.', fr: 'Citez des situations où deux événements n’ont pas d’ordre défini.' }, a: { en: 'Different partitions, different datacenters with their own leaders, different microservices, or a client that works offline.', fr: 'Des partitions différentes, des datacenters qui ont chacun leur leader, des microservices différents, ou un client qui travaille hors ligne.' } },
        { id: 'side-effect', q: { en: 'Why does conflict resolution not save the unfriend example?', fr: 'Pourquoi la résolution de conflits ne sauve-t-elle pas l’exemple de l’ex ?' }, a: { en: 'It can repair stored state, but a notification is an outside effect that has already happened.', fr: 'Elle peut réparer un état stocké, mais une notification est un effet extérieur qui a déjà eu lieu.' } },
      ],
    },
    {
      id: 'one-big-database', p: [499, 504],
      parent: 'derive-from-one-source', link: { en: 'the same idea, company-wide', fr: 'la même idée, dans toute l’entreprise' },
      title: { en: 'Your whole company is one big database', fr: 'Toute votre entreprise est une grande base de données' },
      line: {
        en: 'A database keeps its own indexes up to date. Between separate tools, an **event log** can do that job.',
        fr: 'Une base tient ses propres index à jour. Entre des outils séparés, un **journal d’événements** peut faire ce travail.',
      },
      story: {
        en: ['One child can play every instrument at once, with cymbals on the knees and a drum on the back. That is one database doing everything.',
          'An orchestra has many musicians, each good at one thing. But somebody must give them all the same sheet of music. If the flute player drops out for a minute, the others play on, and the flute finds its place on the sheet again.',
          'That sheet of music is the **event log**. And if one child with a guitar is enough for your party, do not hire an orchestra.'],
        fr: ['Un enfant peut jouer de tous les instruments à la fois, des cymbales aux genoux et un tambour dans le dos. C’est la base unique qui fait tout.',
          'Un orchestre a beaucoup de musiciens, chacun bon dans un domaine. Mais il faut leur donner à tous la même partition. Si la flûte s’arrête une minute, les autres continuent, et elle retrouve ensuite sa place sur la partition.',
          'Cette partition, c’est le **journal d’événements**. Et si un enfant avec une guitare suffit pour votre fête, n’engagez pas un orchestre.'],
      },
      terms: ['unbundled-database', 'federated-database'],
      ideas: [
        { group: { en: 'The idea', fr: 'L’idée' }, p: 500,
          label: { en: '`CREATE INDEX`, but for a company', fr: '`CREATE INDEX`, à l’échelle d’une entreprise' },
          text: { en: 'To create an index, a database reads a snapshot, sorts it, then follows new writes. Jobs that carry data from one tool to another do much the same thing.', fr: 'Pour créer un index, une base lit un instantané, le trie, puis suit les nouvelles écritures. Les traitements qui portent des données d’un outil à l’autre font à peu près la même chose.' },
          quote: { en: 'the dataflow across an entire organization starts looking like one huge database', fr: 'le flux de données d’une organisation entière commence à ressembler à une immense base de données' } },
        { group: { en: 'The idea', fr: 'L’idée' }, p: 501,
          label: { en: 'Join the reads, or join the writes', fr: 'Unir les lectures, ou unir les écritures' },
          text: { en: 'A federated database puts one query interface over many stores, like PostgreSQL’s foreign data wrappers. An unbundled one makes sure each write reaches every store, with small tools joined in the spirit of Unix.', fr: 'Une base fédérée pose une seule interface de requête sur plusieurs stockages, comme les foreign data wrappers de PostgreSQL. Une base dégroupée veille à ce que chaque écriture atteigne tous les stockages, avec de petits outils reliés dans l’esprit d’Unix.' },
          quote: { en: 'It is possible to provide a unified query interface to a wide variety of underlying storage engines', fr: 'Il est possible d’offrir une interface de requête unifiée à une grande variété de moteurs de stockage' } },
        { group: { en: 'Making it work', fr: 'Le faire marcher' }, p: 502,
          label: { en: 'A log with writes that are safe to repeat', fr: 'Un journal et des écritures sûres à répéter' },
          text: { en: 'Keeping writes in sync is the harder half. The author thinks transactions are fine inside one system, and a log is better between different ones.', fr: 'Garder les écritures synchronisées est la moitié la plus difficile. Selon l’auteur, les transactions vont bien à l’intérieur d’un système, et le journal est meilleur entre systèmes différents.' },
          quote: { en: 'an asynchronous event log with idempotent writes is a much more robust and practical approach', fr: 'un journal d’événements asynchrone avec des écritures idempotentes est une approche bien plus robuste et pratique' } },
        { group: { en: 'Making it work', fr: 'Le faire marcher' }, p: 502,
          label: { en: 'One broken tool stays alone', fr: 'Un outil en panne reste seul' },
          text: { en: 'The log keeps messages for the tool that is down while the others go on. Teams gain too: each can work on its part without waiting for the rest.', fr: 'Le journal garde les messages pour l’outil en panne pendant que les autres continuent. Les équipes y gagnent aussi : chacune travaille sur sa partie sans attendre les autres.' },
          quote: { en: 'The faulty consumer can catch up when it is fixed, so it doesn’t miss any data', fr: 'Le consommateur en panne peut rattraper son retard une fois réparé, il ne manque donc aucune donnée' } },
        { group: { en: 'When to use it', fr: 'Quand s’en servir' }, p: 503,
          label: { en: 'One tool is enough? Keep one tool', fr: 'Un seul outil suffit ? Gardez-le' },
          text: { en: 'Every extra tool must be learned, configured and run. Combining tools gives breadth. It is not meant to beat a single database at its own job.', fr: 'Chaque outil de plus doit être appris, configuré et exploité. Combiner des outils apporte de la largeur. Le but n’est pas de battre une base sur son propre terrain.' },
          quote: { en: 'if there is a single technology that does everything you need, you’re most likely best off simply using that product', fr: 's’il existe une seule technologie qui fait tout ce dont vous avez besoin, le mieux est très probablement d’utiliser simplement ce produit' } },
        { group: { en: 'When to use it', fr: 'Quand s’en servir' }, p: 503,
          label: { en: 'The missing piece', fr: 'La pièce manquante' },
          text: { en: 'The author dreams of writing `mysql | elasticsearch` and getting an index that keeps itself up to date, with no custom code.', fr: 'L’auteur rêve d’écrire `mysql | elasticsearch` et d’obtenir un index qui se tient à jour tout seul, sans code maison.' },
          quote: { en: 'we don’t yet have the unbundled-database equivalent of the Unix shell', fr: 'nous n’avons pas encore l’équivalent du shell Unix pour les bases de données dégroupées' } },
      ],
      scene: {
        title: { en: 'One tool breaks: event log or all-or-nothing transaction?', fr: 'Un outil tombe : journal d’événements ou transaction tout ou rien ?' },
        setup(s) {
          const app = s.box(8, 92, 60, 54, { en: 'App', fr: 'Appli' });
          const log = s.box(118, 92, 78, 54, '');
          const names = [{ en: 'Search', fr: 'Recherche' }, { en: 'Cache', fr: 'Cache' }, { en: 'Analytics', fr: 'Analyses' }];
          const t = names.map((_, i) => s.box(258, 14 + i * 78, 94, 52, ''));
          s.line(app, log); t.forEach(x => s.line(log, x));
          let n = 0, logged = 0, down = false; const has = [0, 0, 0];
          const draw = () => {
            log.say({ en: `Event log\n${logged} event${logged === 1 ? '' : 's'}`, fr: `Journal\n${logged} évén.` });
            t.forEach((x, i) => x.say({ en: `${names[i].en}\n${has[i]} of ${n}`, fr: `${names[i].fr}\n${has[i]} sur ${n}` }));
            t[0].cls('bad', down);
          };
          draw();
          s.say({ en: 'Send a few writes. Then break the search tool and try both ways.', fr: 'Envoyez quelques écritures. Puis cassez l’outil de recherche et essayez les deux façons.' });
          const fill = async from => { while (has.some((h, i) => h < n && !(down && i === 0))) { await Promise.all(t.map((x, i) => has[i] < n && !(down && i === 0) ? s.fly(from, x, `n° ${has[i] + 1}`, 600).then(() => { has[i]++; }) : null)); draw(); } };
          s.button({ en: 'Write with the log', fr: 'Écrire avec le journal' }, async () => {
            await s.fly(app, log, `n° ${n + 1}`, 600); n++; logged++; draw(); await fill(log);
            s.say(down ? { en: 'Search is down, yet the write is safe in the log and the other tools go on.', fr: 'La recherche est en panne, mais l’écriture est à l’abri dans le journal et les autres outils continuent.' }
              : { en: 'Written once in the log. Every tool reads it in the same order.', fr: 'Écrit une fois dans le journal. Chaque outil le lit dans le même ordre.' });
          });
          s.button({ en: 'All-or-nothing write', fr: 'Écriture tout ou rien' }, async () => {
            await Promise.all(t.map(x => s.fly(app, x, `n° ${n + 1}`, 700)));
            if (down) { await Promise.all(t.map(x => s.fly(x, app, 'stop', 600))); return s.say({ en: 'One tool did not answer, so the whole transaction is cancelled for **everyone**.', fr: 'Un outil n’a pas répondu : toute la transaction est annulée pour **tout le monde**.' }); }
            n++; has.forEach((_, i) => has[i]++); draw();
            s.say({ en: 'All three said yes, so the write counts.', fr: 'Les trois ont dit oui : l’écriture compte.' });
          });
          s.button({ en: 'Break / repair search', fr: 'Casser / réparer la recherche' }, async () => {
            down = !down; draw();
            if (down) return s.say({ en: 'The search tool is down. Now write.', fr: 'L’outil de recherche est en panne. Écrivez maintenant.' });
            const late = n - has[0]; await fill(log);
            s.say(late ? { en: 'Repaired. It read what it had missed and caught up.', fr: 'Réparé. Il a lu ce qu’il avait manqué et rattrapé son retard.' } : { en: 'Repaired. It had missed nothing.', fr: 'Réparé. Il n’avait rien manqué.' });
          });
        },
      },
      quiz: {
        q: { en: 'Your search tool is down for an hour. With an event log between your tools, what happens?', fr: 'Votre outil de recherche est en panne pendant une heure. Avec un journal d’événements entre vos outils, que se passe-t-il ?' },
        options: [{ en: 'The others go on, and search catches up later', fr: 'Les autres continuent, et la recherche se rattrape ensuite' }, { en: 'All writes stop until it is repaired', fr: 'Toutes les écritures s’arrêtent jusqu’à la réparation' }, { en: 'Search loses an hour of data', fr: 'La recherche perd une heure de données' }],
        answer: 0,
        why: { en: 'The log buffers the messages, so the fault stays in one place.', fr: 'Le journal garde les messages en attente : la panne reste à un seul endroit.' },
      },
      cards: [
        { id: 'read-write', q: { en: 'Federated or unbundled: which one joins reads, which one joins writes?', fr: 'Base fédérée ou dégroupée : laquelle unit les lectures, laquelle unit les écritures ?' }, a: { en: 'Federated joins reads with one query interface. Unbundled joins writes, so every change reaches all the right stores.', fr: 'La fédérée unit les lectures avec une seule interface de requête. La dégroupée unit les écritures : chaque changement atteint tous les bons stockages.' } },
        { id: 'when-not', q: { en: 'When should you not combine several data tools?', fr: 'Quand ne faut-il pas combiner plusieurs outils de données ?' }, a: { en: 'When one product already does all you need. Each extra tool has a cost, and building for scale you do not need is wasted effort.', fr: 'Quand un seul produit fait déjà tout ce qu’il vous faut. Chaque outil de plus a un coût, et prévoir une échelle inutile est un effort perdu.' } },
        { id: 'loose', q: { en: 'What does “loose coupling” give you here?', fr: 'Que vous apporte ici le « couplage faible » ?' }, a: { en: 'A fault in one part stays in that part, and teams can improve their parts independently.', fr: 'La panne d’une partie reste dans cette partie, et les équipes peuvent améliorer la leur indépendamment.' } },
      ],
    },
    {
      id: 'write-path-read-path', p: [504, 515],
      parent: 'one-big-database', link: { en: 'so when is the work done?', fr: 'alors, quand faire le travail ?' },
      title: { en: 'Prepare in advance, or work on demand?', fr: 'Préparer à l’avance ou travailler à la demande ?' },
      line: {
        en: 'Indexes, caches and views all answer one question: how much work do you do when data is **written**, and how much when it is **read**?',
        fr: 'Index, caches et vues répondent tous à une question : quelle part du travail faire à **l’écriture**, et quelle part à la **lecture** ?',
      },
      story: {
        en: ['A sandwich shop can wait for you and then slice, spread and wrap. Easy mornings, long queues. Or it can make every possible sandwich before opening. No queue, but an endless morning.',
          'A clever shop slices the bread and tomatoes early, and wraps only the most popular sandwiches in advance.',
          'And the best shop calls **you** when a fresh one is ready, so you need not come back every hour to ask.'],
        fr: ['Une sandwicherie peut vous attendre, puis couper, tartiner et emballer. Matinée tranquille, longue file. Ou elle peut préparer tous les sandwichs possibles avant d’ouvrir. Pas de file, mais une matinée sans fin.',
          'Une boutique maligne coupe tôt le pain et les tomates, et n’emballe à l’avance que les sandwichs les plus demandés.',
          'Et la meilleure boutique **vous** appelle quand un sandwich frais est prêt. Plus besoin de repasser toutes les heures pour demander.'],
      },
      terms: ['derivation-function', 'write-path', 'read-path', 'polling', 'offline-first'],
      ideas: [
        { group: { en: 'React to changes', fr: 'Réagir aux changements' }, p: 505,
          label: { en: 'Even a machine learning model is derived', fr: 'Même un modèle de machine learning est dérivé' },
          text: { en: 'An index comes from a table. A model comes from its training data, and its answers come from the model plus the new input. When the function is unusual, you need your own code, and databases are not good at running that.', fr: 'Un index vient d’une table. Un modèle vient de ses données d’entraînement, et ses réponses viennent du modèle et de la nouvelle entrée. Si la fonction sort de l’ordinaire, il faut votre propre code, et les bases ne sont pas douées pour l’exécuter.' },
          quote: { en: 'we can consider the model as being derived from the training data', fr: 'on peut considérer le modèle comme dérivé des données d’entraînement' } },
        { group: { en: 'React to changes', fr: 'Réagir aux changements' }, p: 507,
          label: { en: 'Do as a spreadsheet does', fr: 'Faire comme un tableur' },
          text: { en: 'In a spreadsheet, change a cell and the total updates itself. Most databases wait for you to ask again. Dataflow means your code runs when the data changes. Here order matters, and one lost message leaves the copy wrong.', fr: 'Dans un tableur, changez une cellule et le total se met à jour. La plupart des bases attendent que vous reposiez la question. Avec le dataflow, votre code s’exécute quand la donnée change. L’ordre compte alors, et un seul message perdu rend la copie fausse.' },
          quote: { en: 'Application code responds to state changes in one place by triggering state changes in another place.', fr: 'Le code de l’application répond aux changements d’état à un endroit en déclenchant des changements d’état ailleurs.' } },
        { group: { en: 'React to changes', fr: 'Réagir aux changements' }, p: [508, 509],
          label: { en: 'Keep a local copy instead of calling', fr: 'Garder une copie locale au lieu d’appeler' },
          text: { en: 'To price a purchase in another currency, you can call an exchange-rate service each time. Or you subscribe to rate changes and keep the latest rate at hand. That is faster and survives the other service failing.', fr: 'Pour un achat dans une autre devise, vous pouvez appeler un service de taux de change à chaque fois. Ou vous abonner aux changements et garder le dernier taux sous la main. C’est plus rapide, et cela survit à une panne de l’autre service.' },
          quote: { en: 'The fastest and most reliable network request is no network request at all!', fr: 'La requête réseau la plus rapide et la plus fiable, c’est l’absence de requête réseau !' } },
        { group: { en: 'Move the meeting point', fr: 'Déplacer le point de rencontre' }, p: [510, 511],
          label: { en: 'Caches and indexes move the line', fr: 'Caches et index déplacent la limite' },
          text: { en: 'No index: writing is easy, searching is slow. Everything prepared: searching is instant, writing is impossible. An index sits in between, and a cache of common searches a little further. Twitter’s timelines, in chapter 1, were the same choice.', fr: 'Sans index : écrire est facile, chercher est lent. Tout préparé : chercher est immédiat, écrire devient impossible. L’index est entre les deux, et un cache des recherches courantes un peu plus loin. Les fils de Twitter, au chapitre 1, posaient le même choix.' },
          quote: { en: 'they shift the boundary between the read path and the write path', fr: 'ils déplacent la limite entre le chemin de lecture et le chemin d’écriture' } },
        { group: { en: 'Move the meeting point', fr: 'Déplacer le point de rencontre' }, p: 512,
          label: { en: 'Push changes right to the screen', fr: 'Pousser les changements jusqu’à l’écran' },
          text: { en: 'A normal web page shows old data until you reload it. With WebSockets or server-sent events, the server can push changes. The device keeps its own copy, can work offline, and catches up later.', fr: 'Une page web classique montre d’anciennes données jusqu’au rechargement. Avec les WebSockets ou les server-sent events, le serveur peut pousser les changements. L’appareil garde sa copie, peut travailler hors ligne et se rattrape ensuite.' },
          quote: { en: 'extending the write path all the way to the end user', fr: 'prolonger le chemin d’écriture jusqu’à l’utilisateur final' } },
        { group: { en: 'Move the meeting point', fr: 'Déplacer le point de rencontre' }, p: 514,
          label: { en: 'Reads can be events too', fr: 'Une lecture peut aussi être un événement' },
          text: { en: 'Save what the shop showed a customer, such as the delivery date and the stock, and you can study why they bought. It costs extra storage. Sending queries through a stream can also join data from many partitions, as in fraud checks.', fr: 'Enregistrez ce que la boutique a montré au client, comme la date de livraison et le stock, et vous pourrez étudier pourquoi il a acheté. Cela coûte du stockage. Faire passer des requêtes dans un flux permet aussi de joindre des données de plusieurs partitions, comme pour détecter la fraude.' },
          quote: { en: 'it would allow you to reconstruct what the user saw before they made a particular decision', fr: 'cela permettrait de reconstituer ce que l’utilisateur a vu avant de prendre une décision donnée' } },
      ],
      scene: {
        title: { en: 'Slide the work between writing and reading', fr: 'Faire glisser le travail entre écriture et lecture' },
        setup(s) {
          const doc = s.box(6, 22, 62, 46, { en: 'New\npage', fr: 'Nouvelle\npage' });
          const you = s.user(316, 20, { en: 'Reader', fr: 'Lecteur' });
          const rail = s.line(doc, { x: 316, y: 45 });
          const meet = s.box(80, 20, 92, 50, '', 'on');
          const w = s.bar(84, 208, 56, 10, { en: 'Work at write', fr: 'À l’écriture' });
          const r = s.bar(220, 208, 56, 10, { en: 'Work at read', fr: 'À la lecture' });
          s.text(180, 88, { en: 'Effort (illustrative)', fr: 'Effort (illustration)' });
          const at = [
            [126, { en: 'No index', fr: 'Pas\nd’index' }, 4, 104, { en: '**No index.** Writing costs almost nothing. Each search must scan every page.', fr: '**Pas d’index.** Écrire ne coûte presque rien. Chaque recherche doit parcourir toutes les pages.' }],
            [172, 'Index', 46, 46, { en: '**Index.** Each new page updates the index. Each search looks up its words there. Both sides do some work.', fr: '**Index.** Chaque nouvelle page met l’index à jour. Chaque recherche y cherche ses mots. Chaque côté travaille un peu.' }],
            [216, { en: 'Index +\ncache', fr: 'Index +\ncache' }, 62, 20, { en: '**Cache of common searches.** The popular answers are ready. Rare searches still use the index.', fr: '**Cache des recherches courantes.** Les réponses populaires sont prêtes. Les recherches rares passent encore par l’index.' }],
            [258, { en: 'Every\nanswer', fr: 'Toutes les\nréponses' }, 108, 4, { en: '**Every answer prepared.** Reading is instant, but possible searches are endless, so writing would need infinite time and space.', fr: '**Toutes les réponses prêtes.** Lire est immédiat, mais les recherches possibles sont infinies : écrire demanderait un temps et un espace infinis.' }],
          ];
          s.range({ en: 'Prepare more in advance', fr: 'Préparer davantage à l’avance' }, 0, 3, 0, v => {
            const [x, name, a, b, say] = at[Math.round(v)];
            meet.say(name); meet.move(x, 45, 400).catch(() => {});
            w.set(a); r.set(b); w.cls('bad', a > 90); r.cls('bad', b > 90); s.say(say);
          });
        },
      },
      quiz: {
        q: { en: 'What do an index, a cache and a materialized view have in common?', fr: 'Qu’ont en commun un index, un cache et une vue matérialisée ?' },
        options: [{ en: 'They remove work without any cost', fr: 'Ils suppriment du travail sans aucun coût' }, { en: 'They do more work at write time to save work at read time', fr: 'Ils travaillent plus à l’écriture pour travailler moins à la lecture' }, { en: 'They do more work at read time to make writes faster', fr: 'Ils travaillent plus à la lecture pour accélérer les écritures' }],
        answer: 1,
        why: { en: 'They move the boundary. The work is prepared before anyone asks.', fr: 'Ils déplacent la limite. Le travail est préparé avant que quelqu’un ne le demande.' },
      },
      cards: [
        { id: 'boundary', q: { en: 'What is the write path, and what is the read path?', fr: 'Qu’est-ce que le chemin d’écriture, et le chemin de lecture ?' }, a: { en: 'Write path: work done as soon as data arrives. Read path: work done only when someone asks. They meet at the derived dataset.', fr: 'Chemin d’écriture : le travail fait dès l’arrivée des données. Chemin de lecture : celui fait seulement à la demande. Ils se rencontrent au jeu de données dérivé.' } },
        { id: 'subscribe', q: { en: 'Why subscribe to exchange rates instead of asking for them at each purchase?', fr: 'Pourquoi s’abonner aux taux de change au lieu de les demander à chaque achat ?' }, a: { en: 'The latest rate is already in your local database: faster, and still there if the rate service fails.', fr: 'Le dernier taux est déjà dans votre base locale : c’est plus rapide, et il reste disponible si le service de taux tombe.' } },
        { id: 'model-derived', q: { en: 'In what sense is a machine learning model “derived data”?', fr: 'En quoi un modèle de machine learning est-il une « donnée dérivée » ?' }, a: { en: 'It is made from training data by functions. So its outputs come, indirectly, from that training data.', fr: 'Il est fabriqué à partir des données d’entraînement par des fonctions. Ses résultats viennent donc, indirectement, de ces données.' } },
      ],
    },
    {
      id: 'money-sent-twice', kind: 'case', p: [515, 520],
      link: { en: 'then, stay correct despite faults', fr: 'ensuite, rester juste malgré les pannes' },
      title: { en: 'The $11 that became $22', fr: 'Les 11 $ devenus 22 $' },
      line: {
        en: 'A perfect transaction can still run twice. Only an ID that travels **from the user to the database** stops it.',
        fr: 'Une transaction parfaite peut quand même s’exécuter deux fois. Seul un identifiant qui voyage **de l’utilisateur à la base** l’empêche.',
      },
      story: {
        en: ['This is the book’s worked example. A transaction moves **$11** from account 4321 to account 1234. It is a textbook transaction: both accounts change, or neither does.',
          'The client sends `COMMIT`. The network drops before the answer comes back. Did it work? **The client cannot know.** So it connects again and retries. If the first try had worked, $22 has now moved.',
          'TCP removes duplicates, but only inside one connection. Two-phase commit helps between the database client and the server. Neither helps the person on a weak phone signal who sees an error and presses the button again. For the server, that is a brand new request.',
          '**The fix.** Create a unique ID in the form itself. Carry it all the way to the database. A table of requests accepts each ID only once, so the second attempt is refused.',
          'The book adds that real banks do not work like the simple version.'],
        fr: ['C’est l’exemple détaillé du livre. Une transaction déplace **11 $** du compte 4321 vers le compte 1234. C’est une transaction modèle : les deux comptes changent, ou aucun.',
          'Le client envoie `COMMIT`. Le réseau coupe avant le retour de la réponse. Est-ce passé ? **Le client ne peut pas le savoir.** Il se reconnecte et réessaie. Si le premier essai avait marché, 22 $ sont partis.',
          'TCP retire les doublons, mais seulement au sein d’une même connexion. Le commit en deux phases aide entre le client de la base et le serveur. Ni l’un ni l’autre n’aide la personne qui, avec un mauvais réseau mobile, voit une erreur et appuie de nouveau. Pour le serveur, c’est une toute nouvelle requête.',
          '**La solution.** Créer un identifiant unique dans le formulaire lui-même. Le transporter jusqu’à la base. Une table de requêtes n’accepte chaque identifiant qu’une fois : la deuxième tentative est refusée.',
          'Le livre précise que les vraies banques ne fonctionnent pas comme la version simple.'],
      },
      terms: ['operation-identifier', 'end-to-end-argument'],
      ideas: [
        { group: { en: 'The trap', fr: 'Le piège' }, p: 515,
          label: { en: 'Safety labels can mislead', fr: 'Les garanties affichées peuvent tromper' },
          text: { en: 'Transactions have been the main tool for correctness for about forty years, yet their settings confuse people. The Jepsen experiments showed that some products do not behave as safely as they claim.', fr: 'Les transactions sont l’outil principal de la justesse depuis une quarantaine d’années, mais leurs réglages embrouillent. Les expériences Jepsen ont montré que certains produits ne se comportent pas aussi sûrement qu’ils le prétendent.' },
          quote: { en: 'it is very difficult to determine whether it is safe to run a particular application at a particular transaction isolation level', fr: 'il est très difficile de déterminer s’il est sûr de faire tourner une application donnée à un niveau d’isolation donné' } },
        { group: { en: 'The trap', fr: 'Le piège' }, p: 516,
          label: { en: 'Doing it twice is corruption', fr: 'Le faire deux fois, c’est corrompre' },
          text: { en: 'After an error you can give up and lose the work, or retry and risk doing it twice. Charging a customer twice is damage too.', fr: 'Après une erreur, on peut abandonner et perdre le travail, ou réessayer et risquer de le faire deux fois. Facturer un client deux fois, c’est aussi un dégât.' },
          quote: { en: 'Processing twice is a form of data corruption', fr: 'Traiter deux fois est une forme de corruption des données' } },
        { group: { en: 'The trap', fr: 'Le piège' }, p: 517,
          label: { en: 'TCP only sees its own connection', fr: 'TCP ne voit que sa propre connexion' },
          text: { en: 'Connect again, and TCP has no memory of the first attempt.', fr: 'Reconnectez-vous, et TCP n’a aucun souvenir du premier essai.' },
          quote: { en: 'this duplicate suppression only works within the context of a single TCP connection', fr: 'cette suppression des doublons ne marche que dans le cadre d’une seule connexion TCP' } },
        { group: { en: 'The fix', fr: 'La solution' }, p: [518, 519],
          label: { en: 'One ID per user action', fr: 'Un identifiant par action' },
          text: { en: 'Put a UUID in a hidden form field, or hash the form’s contents. In the database, a uniqueness constraint rejects the ID the second time.', fr: 'Mettez un UUID dans un champ caché du formulaire, ou hachez son contenu. Dans la base, une contrainte d’unicité rejette l’identifiant la deuxième fois.' },
          quote: { en: 'a transaction identifier that is passed all the way from the end-user client to the database', fr: 'un identifiant de transaction transmis depuis le client de l’utilisateur final jusqu’à la base' } },
        { group: { en: 'The bigger lesson', fr: 'La leçon plus large' }, p: 520,
          label: { en: 'Lower layers help, but cannot finish the job', fr: 'Les couches basses aident, sans suffire' },
          text: { en: 'The end-to-end argument dates from 1984. It also covers checksums and encryption: Wi-Fi passwords and TLS each protect one stretch of the road, not the whole trip.', fr: 'L’argument de bout en bout date de 1984. Il vaut aussi pour les sommes de contrôle et le chiffrement : le mot de passe Wi-Fi et TLS protègent chacun un bout de la route, pas tout le trajet.' },
          quote: { en: 'the low-level reliability features are not by themselves sufficient to ensure end-to-end correctness', fr: 'les mécanismes de fiabilité de bas niveau ne suffisent pas, à eux seuls, à garantir la justesse de bout en bout' } },
        { group: { en: 'The bigger lesson', fr: 'La leçon plus large' }, p: 520,
          label: { en: 'A safe database is not a safe app', fr: 'Base sûre ne veut pas dire appli sûre' },
          text: { en: 'The strongest transactions will not save you from a repeated click or from your own bug. The author would like a better ready-made tool for this, and fears nobody has found it yet.', fr: 'Les transactions les plus fortes ne vous sauvent ni d’un double clic, ni de votre propre bug. L’auteur aimerait un meilleur outil tout prêt, et craint que personne ne l’ait encore trouvé.' },
          quote: { en: 'The application itself needs to take end-to-end measures, such as duplicate suppression, as well.', fr: 'L’application elle-même doit aussi prendre des mesures de bout en bout, comme la suppression des doublons.' } },
      ],
      scene: {
        title: { en: 'A lost answer, a second try, and an ID that saves the day', fr: 'Une réponse perdue, un deuxième essai, et un identifiant qui sauve la mise' },
        setup(s) {
          const you = s.user(8, 92, { en: 'You', fr: 'Vous' });
          const srv = s.box(104, 92, 70, 54, { en: 'Server', fr: 'Serveur' });
          const db = s.db(244, 76, 108, 78, '');
          const ids = s.box(244, 180, 108, 44, { en: 'No ID check', fr: 'Pas de contrôle' }, 'off');
          s.text(298, 40, { en: 'Account 1234\n(starts at $0)', fr: 'Compte 1234\n(part de 0 $)' });
          s.line(you, srv); s.line(srv, db);
          const bal = v => db.say({ en: `Received\n$${v}`, fr: `Reçu\n${v} $` }); bal(0);
          const lost = async () => { await s.fly(db, srv, 'ok', 600); const mid = { x: 88, y: 119 }; await s.fly(srv, mid, 'ok', 450); const x = s.text(88, 78, { en: '✗ lost', fr: '✗ perdu' }); await s.wait(700); x.remove(); };
          s.steps([
            { say: { en: 'You send **$11**. The database does it correctly.', fr: 'Vous envoyez **11 $**. La base fait le travail correctement.' },
              run: async () => { await s.fly(you, srv, '11 $', 700); await s.fly(srv, db, '11 $', 700); bal(11); db.cls('good'); } },
            { say: { en: 'The answer gets lost on the way back. You see an error. Did it work? You cannot tell.', fr: 'La réponse se perd sur le chemin du retour. Vous voyez une erreur. Est-ce passé ? Impossible à dire.' }, run: lost },
            { say: { en: 'So you try again. For the server this is a new request, and the money moves twice: **$22**.', fr: 'Alors vous réessayez. Pour le serveur, c’est une nouvelle requête, et l’argent part deux fois : **22 $**.' },
              run: async () => { await s.fly(you, srv, '11 $', 700); await s.fly(srv, db, '11 $', 700); bal(22); db.cls('good', false).cls('bad'); } },
            { say: { en: 'Start over, with an ID made in the form. The database notes the ID and moves the money in one transaction.', fr: 'On recommence, avec un identifiant créé dans le formulaire. La base note l’identifiant et déplace l’argent dans une même transaction.' },
              run: async () => { db.cls('bad', false); bal(0); ids.cls('off', false).say({ en: 'IDs seen:\nnone', fr: 'Déjà vus :\naucun' }); await s.fly(you, srv, 'ID A7', 700); await s.fly(srv, db, 'ID A7', 700); bal(11); db.cls('good'); ids.say({ en: 'IDs seen:\nA7', fr: 'Déjà vus :\nA7' }).cls('good'); } },
            { say: { en: 'The answer is lost again.', fr: 'La réponse se perd encore.' }, run: lost },
            { say: { en: 'You retry with the **same ID**. The database has already seen A7 and refuses. Still $11, as it should be.', fr: 'Vous réessayez avec le **même identifiant**. La base a déjà vu A7 et refuse. Toujours 11 $, comme il se doit.' },
              run: async () => { await s.fly(you, srv, 'ID A7', 700); await s.fly(srv, db, 'ID A7', 700); ids.cls('on'); await s.wait(500); await s.fly(db, srv, { en: 'seen', fr: 'déjà vu' }, 600); ids.cls('on', false); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Where should the ID that prevents a double payment be created?', fr: 'Où faut-il créer l’identifiant qui empêche un double paiement ?' },
        options: [{ en: 'In the database, for each transaction it receives', fr: 'Dans la base, pour chaque transaction reçue' }, { en: 'In the network, for each connection', fr: 'Dans le réseau, pour chaque connexion' }, { en: 'In the user’s client, for each action', fr: 'Dans le client de l’utilisateur, pour chaque action' }],
        answer: 2,
        why: { en: 'If the ID is created further along, a retry gets a new ID and looks like a new request.', fr: 'Si l’identifiant est créé plus loin, un nouvel essai reçoit un autre identifiant et passe pour une nouvelle demande.' },
      },
      cards: [
        { id: 'unknown', q: { en: 'The network drops just after `COMMIT`. What does the client know?', fr: 'Le réseau coupe juste après `COMMIT`. Que sait le client ?' }, a: { en: 'Nothing certain: the transaction may have been committed or aborted.', fr: 'Rien de sûr : la transaction a pu être validée ou annulée.' } },
        { id: 'end-to-end', q: { en: 'Explain the end-to-end argument in one sentence.', fr: 'Expliquez l’argument de bout en bout en une phrase.' }, a: { en: 'Some functions, such as removing duplicates, can only be complete with the help of the application at the endpoints.', fr: 'Certaines fonctions, comme retirer les doublons, ne sont complètes qu’avec l’aide de l’application aux extrémités.' } },
        { id: 'still-useful', q: { en: 'If TCP cannot stop double payments, why is it still useful?', fr: 'Si TCP n’empêche pas les doubles paiements, pourquoi est-il quand même utile ?' }, a: { en: 'Low-level protections make problems rarer higher up. They are just not enough alone.', fr: 'Les protections de bas niveau rendent les problèmes plus rares au-dessus. Elles ne suffisent simplement pas seules.' } },
      ],
    },
    {
      id: 'late-is-not-wrong', p: [521, 528],
      parent: 'money-sent-twice', link: { en: 'which mistakes matter most?', fr: 'quelles erreurs comptent le plus ?' },
      title: { en: 'Late is annoying, wrong is a disaster', fr: 'En retard, c’est agaçant ; faux, c’est grave' },
      line: {
        en: '“Consistency” mixes two promises: **timeliness** (up to date) and **integrity** (never false). For most applications, the author holds that the second matters far more.',
        fr: 'La « cohérence » mélange deux promesses : **l’actualité** (être à jour) et **l’intégrité** (ne jamais être faux). Pour l’auteur, la seconde compte bien plus dans la plupart des applications.',
      },
      story: {
        en: ['Grandma sends you a birthday card with a banknote inside. If the card arrives two days late, you grumble a little. You wait, and it comes.',
          'If the card comes and the banknote has vanished, waiting will not bring it back. Somebody has to search, and put it right.',
          'So protect the banknote first. And when a small promise is broken, like a gift that is out of stock, a quick “sorry” and another gift is often enough.'],
        fr: ['Mamie vous envoie une carte d’anniversaire avec un billet dedans. Si la carte arrive deux jours en retard, vous râlez un peu. Vous attendez, et elle arrive.',
          'Si la carte arrive et que le billet a disparu, attendre ne le fera pas revenir. Quelqu’un doit chercher et réparer.',
          'Protégez donc d’abord le billet. Et quand une petite promesse est rompue, comme un cadeau en rupture de stock, un « pardon » rapide et un autre cadeau suffisent souvent.'],
      },
      terms: ['timeliness', 'data-integrity', 'compensating-transaction', 'coordination-avoiding'],
      ideas: [
        { group: { en: 'Rules without a big lock', fr: 'Des règles sans gros verrou' }, p: [521, 522],
          label: { en: 'Rivals join the same queue', fr: 'Les rivaux passent par la même file' },
          text: { en: 'A strict “only one” rule needs an agreement on who came first. Send all requests for the username “ana” to the same partition, and one processor handles them in turn: the first gets yes, the next gets no. Add partitions to handle more requests.', fr: 'Une règle stricte « un seul » exige de s’accorder sur le premier arrivé. Envoyez toutes les demandes du nom « ana » dans la même partition, et un seul processeur les traite à la suite : la première obtient oui, la suivante non. Ajoutez des partitions pour traiter plus de demandes.' },
          quote: { en: 'any writes that may conflict are routed to the same partition and processed sequentially', fr: 'toutes les écritures qui peuvent entrer en conflit vont dans la même partition et sont traitées à la suite' } },
        { group: { en: 'Rules without a big lock', fr: 'Des règles sans gros verrou' }, p: 523,
          label: { en: 'One request, then two instructions', fr: 'Une demande, puis deux instructions' },
          text: { en: 'For a transfer, first save the request as a single message. Then derive “take from A” and “give to B” from it. After a crash the same instructions are made again, and the request ID removes repeats.', fr: 'Pour un virement, enregistrez d’abord la demande en un seul message. Tirez-en ensuite « retirer à A » et « donner à B ». Après un crash, les mêmes instructions sont refaites, et l’identifiant de la demande élimine les répétitions.' },
          quote: { en: 'we first durably log the request as a single message, and then derive the credit and debit instructions from that first message', fr: 'on inscrit d’abord durablement la demande dans le journal en un seul message, puis on en dérive les instructions de crédit et de débit' } },
        { group: { en: 'Two kinds of promise', fr: 'Deux sortes de promesses' }, p: 525,
          label: { en: 'Know which promise you broke', fr: 'Savoir quelle promesse est rompue' },
          text: { en: 'A card payment missing from today’s statement is normal. A statement whose sums are wrong, or money that never reached the shop, is very bad. Streams do not promise the first by default, but they can keep the second.', fr: 'Un paiement absent du relevé du jour, c’est normal. Un relevé aux additions fausses, ou de l’argent qui n’arrive jamais au commerçant, c’est très grave. Les flux ne garantissent pas la première promesse par défaut, mais ils peuvent tenir la seconde.' },
          quote: { en: 'Violations of timeliness can be annoying and confusing, but violations of integrity can be catastrophic.', fr: 'Un manque d’actualité peut agacer et dérouter, mais une atteinte à l’intégrité peut être catastrophique.' } },
        { group: { en: 'Two kinds of promise', fr: 'Deux sortes de promesses' }, p: [526, 527],
          label: { en: 'Saying sorry can be good design', fr: 'S’excuser peut être un bon choix' },
          text: { en: 'Airlines overbook on purpose. Shops order more stock and offer a discount. If the apology costs little, you can write first and check the rule after. Whether that cost is fine is a business decision.', fr: 'Des compagnies aériennes surréservent exprès. Des boutiques recommandent du stock et offrent une remise. Si les excuses coûtent peu, on peut écrire d’abord et vérifier la règle ensuite. Accepter ce coût est une décision commerciale.' },
          quote: { en: 'it is actually acceptable to temporarily violate a constraint and fix it up later by apologizing', fr: 'il est en réalité acceptable d’enfreindre temporairement une contrainte et de corriger ensuite en s’excusant' } },
        { group: { en: 'Finding the balance', fr: 'Trouver l’équilibre' }, p: 528,
          label: { en: 'You will apologise either way', fr: 'Vous vous excuserez dans tous les cas' },
          text: { en: 'More coordination means fewer inconsistencies, but it may also mean more outages. Use it only where a mistake cannot be undone.', fr: 'Plus de coordination, c’est moins d’incohérences, mais peut-être aussi plus de pannes. Réservez-la aux erreurs qu’on ne peut pas réparer.' },
          quote: { en: 'You cannot reduce the number of apologies to zero, but you can aim to find the best trade-off', fr: 'Vous ne pouvez pas réduire à zéro le nombre d’excuses, mais vous pouvez viser le meilleur compromis' } },
      ],
      scene: {
        title: { en: 'A late payment and a lost payment', fr: 'Un paiement en retard et un paiement perdu' },
        setup(s) {
          const st = s.box(10, 26, 118, 60, ''), bank = s.box(146, 134, 72, 50, { en: 'Bank', fr: 'Banque' }), shop = s.box(232, 26, 118, 60, '');
          s.line(st, bank); s.line(bank, shop);
          const sum = s.text(180, 216, '');
          let mine = 100, theirs = 0, late = false, lost = false;
          const draw = () => {
            st.say({ en: `Your statement\n$${mine}`, fr: `Votre relevé\n${mine} $` }); shop.say({ en: `Shop received\n$${theirs}`, fr: `Boutique : reçu\n${theirs} $` });
            st.cls('bad', late); shop.cls('bad', lost);
            sum.say(late ? { en: 'Statement is behind (sample values)', fr: 'Relevé en retard (valeurs d’exemple)' } : lost ? { en: '$20 has disappeared (sample values)', fr: '20 $ ont disparu (valeurs d’exemple)' } : { en: 'The sums add up (sample values)', fr: 'Les comptes sont justes (valeurs d’exemple)' });
          };
          draw();
          const reset = () => { mine = 100; theirs = 0; late = lost = false; draw(); };
          s.say({ en: 'Pay $20 in two ways, then try waiting.', fr: 'Payez 20 $ de deux façons, puis essayez d’attendre.' });
          s.button({ en: 'Pay (slow update)', fr: 'Payer (mise à jour lente)' }, async () => {
            reset(); await s.fly(bank, shop, '+20 $'); theirs = 20; late = true; draw();
            s.say({ en: 'The shop has its money. Your statement still shows the old amount. This breaks **timeliness**.', fr: 'La boutique a son argent. Votre relevé montre encore l’ancien montant. C’est un manque d’**actualité**.' });
          });
          s.button({ en: 'Pay (money lost)', fr: 'Payer (argent perdu)' }, async () => {
            reset(); await s.fly(bank, st, '–20 $'); mine = 80; lost = true; draw();
            s.say({ en: 'You were charged, but the shop got nothing. This breaks **integrity**.', fr: 'Vous avez été débité, mais la boutique n’a rien reçu. C’est une atteinte à l’**intégrité**.' });
          });
          s.button({ en: 'Wait', fr: 'Attendre' }, async () => {
            if (late) { await s.fly(bank, st, '–20 $'); mine = 80; late = false; draw(); return s.say({ en: 'The statement caught up by itself. Waiting was enough.', fr: 'Le relevé s’est mis à jour tout seul. Attendre suffisait.' }); }
            await s.wait(700);
            s.say(lost ? { en: 'Still missing. Time does not repair broken integrity.', fr: 'Toujours manquant. Le temps ne répare pas une intégrité rompue.' } : { en: 'Nothing to wait for.', fr: 'Rien à attendre.' });
          });
          s.button({ en: 'Check and repair', fr: 'Vérifier et réparer' }, async () => {
            if (!lost) return s.say({ en: 'Nothing is lost, so there is nothing to repair.', fr: 'Rien n’est perdu, il n’y a donc rien à réparer.' });
            await s.fly(bank, shop, '+20 $'); theirs = 20; lost = false; draw();
            s.say({ en: 'Someone checked the sums, found the gap and fixed it. That is what integrity needs.', fr: 'Quelqu’un a vérifié les comptes, trouvé l’écart et corrigé. C’est ce qu’il faut pour l’intégrité.' });
          });
        },
      },
      quiz: {
        q: { en: 'Which problem breaks integrity?', fr: 'Quel problème porte atteinte à l’intégrité ?' },
        options: [{ en: 'You were charged but the shop was never paid', fr: 'Vous avez été débité, mais la boutique n’a jamais été payée' }, { en: 'Yesterday’s purchase is not on your statement yet', fr: 'L’achat d’hier n’est pas encore sur votre relevé' }, { en: 'A page shows data from a slightly old copy', fr: 'Une page montre les données d’une copie un peu ancienne' }],
        answer: 0,
        why: { en: 'Money has disappeared, and waiting will not bring it back. The other two solve themselves with time.', fr: 'De l’argent a disparu, et attendre ne le ramènera pas. Les deux autres se règlent avec le temps.' },
      },
      cards: [
        { id: 'wait-test', q: { en: 'What quick question separates a timeliness problem from an integrity problem?', fr: 'Quelle question rapide distingue un problème d’actualité d’un problème d’intégrité ?' }, a: { en: 'Does waiting and trying again fix it? Yes: timeliness. No: integrity.', fr: 'Suffit-il d’attendre et de réessayer ? Oui : actualité. Non : intégrité.' } },
        { id: 'username', q: { en: 'How can a log make sure only one person gets a username?', fr: 'Comment un journal peut-il garantir qu’une seule personne obtient un nom d’utilisateur ?' }, a: { en: 'All requests for that name go to the same partition, and one processor handles them in order: the first is accepted, the rest rejected.', fr: 'Toutes les demandes de ce nom vont dans la même partition, et un processeur les traite dans l’ordre : la première est acceptée, les autres rejetées.' } },
        { id: 'apology', q: { en: 'When is it fine to break a rule for a moment and apologise later?', fr: 'Quand peut-on enfreindre une règle un moment et s’excuser ensuite ?' }, a: { en: 'When the business finds the cost of the apology acceptable, and no data is lost or falsified.', fr: 'Quand l’entreprise juge le coût des excuses acceptable, et qu’aucune donnée n’est perdue ou faussée.' } },
      ],
    },
    {
      id: 'trust-but-verify', p: [528, 533],
      parent: 'late-is-not-wrong', link: { en: 'to protect integrity, keep checking', fr: 'pour protéger l’intégrité, vérifier' },
      title: { en: 'Trust your data, but check it', fr: 'Faites confiance à vos données, mais vérifiez' },
      line: {
        en: 'Disks, memory and code are right almost all the time. Read your data back regularly, so you find the exceptions **before** they hurt.',
        fr: 'Les disques, la mémoire et le code ont raison presque tout le temps. Relisez régulièrement vos données pour trouver les exceptions **avant** qu’elles ne fassent mal.',
      },
      story: {
        en: ['You put a box of apples in the cellar for winter. The cellar is good. Still, one apple may go bad, and nobody hears an apple rot.',
          'If you go down each week and look, you throw out one apple. If you wait until the day of the big pie, you may find out too late.',
          'Looking costs a few minutes. That is **auditing**.'],
        fr: ['Vous rangez une caisse de pommes à la cave pour l’hiver. La cave est bonne. Pourtant, une pomme peut s’abîmer, et une pomme qui pourrit ne fait aucun bruit.',
          'Si vous descendez regarder chaque semaine, vous jetez une pomme. Si vous attendez le jour de la grande tarte, vous risquez de le découvrir trop tard.',
          'Regarder prend quelques minutes. C’est cela, **l’audit**.'],
      },
      terms: ['auditing', 'merkle-tree', 'data-integrity', 'end-to-end-argument'],
      ideas: [
        { group: { en: 'Unlikely things happen', fr: 'L’improbable arrive' }, p: 529,
          label: { en: 'Hardware can flip a bit', fr: 'Le matériel peut inverser un bit' },
          text: { en: 'It is very rare. Yet the author once worked on an app whose crash reports could sometimes only be explained by random bit flips in the devices’ memory.', fr: 'C’est très rare. Pourtant, l’auteur a travaillé sur une application dont certains rapports de crash ne s’expliquaient que par des bits inversés au hasard dans la mémoire des appareils.' },
          quote: { en: 'if you have enough devices running your software, even very unlikely things do happen', fr: 'si assez d’appareils font tourner votre logiciel, même des choses très improbables se produisent' } },
        { group: { en: 'Unlikely things happen', fr: 'L’improbable arrive' }, p: 529,
          label: { en: 'Good databases have bugs too', fr: 'Les bonnes bases ont aussi des bugs' },
          text: { en: 'The author has seen MySQL break a uniqueness constraint and PostgreSQL’s serializable isolation let an anomaly through. Expect many more bugs in your own code, which is tested far less.', fr: 'L’auteur a vu MySQL ne pas respecter une contrainte d’unicité, et l’isolation sérialisable de PostgreSQL laisser passer une anomalie. Attendez-vous à bien plus de bugs dans votre propre code, beaucoup moins testé.' },
          quote: { en: 'Despite considerable efforts in careful design, testing, and review, bugs still creep in.', fr: 'Malgré des efforts considérables de conception, de test et de relecture, des bugs se glissent quand même.' } },
        { group: { en: 'Check regularly', fr: 'Vérifier régulièrement' }, p: 530,
          label: { en: 'Read it back, or you do not know', fr: 'Relire, sinon on ne sait pas' },
          text: { en: 'HDFS and Amazon S3 keep reading files in the background and compare the copies. Do the same with backups: try to restore one from time to time.', fr: 'HDFS et Amazon S3 relisent sans cesse les fichiers en arrière-plan et comparent les copies. Faites de même avec les sauvegardes : essayez d’en restaurer une de temps en temps.' },
          quote: { en: 'If you want to be sure that your data is still there, you have to actually read it and check.', fr: 'Si vous voulez être sûr que vos données sont toujours là, il faut vraiment les lire et vérifier.' } },
        { group: { en: 'Check regularly', fr: 'Vérifier régulièrement' }, p: 532,
          label: { en: 'Checking lets you move faster', fr: 'Vérifier permet d’aller plus vite' },
          text: { en: 'Like automated tests, checks catch damage early, so changing the system is less scary. Check the whole chain at once, from start to end, so that every part is covered.', fr: 'Comme les tests automatiques, les contrôles repèrent tôt les dégâts : changer le système fait moins peur. Vérifiez toute la chaîne d’un coup, du début à la fin, pour couvrir chaque pièce.' },
          quote: { en: 'auditing increases the chances that bugs will be found quickly', fr: 'l’audit augmente les chances de trouver les bugs rapidement' } },
        { group: { en: 'Build to be checked', fr: 'Construire pour vérifier' }, p: 531,
          label: { en: 'Events explain the why', fr: 'Les événements expliquent le pourquoi' },
          text: { en: 'Changed rows do not say why they changed. If you keep the user’s action as an event, you can run it again, compare the result, and see how something odd came about.', fr: 'Des lignes modifiées ne disent pas pourquoi elles l’ont été. Si vous gardez l’action de l’utilisateur comme événement, vous pouvez la rejouer, comparer le résultat et voir comment une bizarrerie est née.' },
          quote: { en: 'running the same log of events through the same version of the derivation code will result in the same state updates', fr: 'faire passer le même journal d’événements dans la même version du code de dérivation donnera les mêmes mises à jour d’état' } },
        { group: { en: 'Build to be checked', fr: 'Construire pour vérifier' }, p: [532, 533],
          label: { en: 'Proof with hashes', fr: 'Prouver avec des hachages' },
          text: { en: 'Blockchains let organisations that do not trust each other check one another’s copies. The author doubts parts of them and finds Bitcoin mining very wasteful, but likes the checking idea. Certificate transparency uses it for TLS certificates.', fr: 'Les blockchains permettent à des organisations qui ne se font pas confiance de vérifier leurs copies entre elles. L’auteur doute de certains aspects et juge le minage de Bitcoin très gaspilleur, mais l’idée du contrôle lui plaît. Certificate transparency l’utilise pour les certificats TLS.' },
          quote: { en: 'trees of hashes that can be used to efficiently prove that a record appears in some dataset', fr: 'des arbres de hachages qui permettent de prouver efficacement qu’un enregistrement figure dans un jeu de données' } },
      ],
      scene: {
        title: { en: 'A silent error on one of three disks', fr: 'Une erreur silencieuse sur l’un des trois disques' },
        setup(s) {
          const disks = [0, 1, 2].map(i => { const x = 18 + i * 114; s.box(x, 34, 96, 150, ''); s.text(x + 48, 50, { en: `Disk ${i + 1}`, fr: `Disque ${i + 1}` }); return [0, 1, 2].map(j => s.box(x + 14, 66 + j * 38, 68, 30, { en: `File ${'ABC'[j]}`, fr: `Fich. ${'ABC'[j]}` })); });
          s.text(180, 18, { en: 'Three copies of the same files', fr: 'Trois copies des mêmes fichiers' });
          const you = s.text(180, 212, '');
          let hurt = null, k = 0;
          const clear = () => disks.flat().forEach(f => f.cls('bad', false).cls('on', false).cls('good', false));
          s.say({ en: 'Let time pass, then either use a file or check them all.', fr: 'Laissez le temps passer, puis utilisez un fichier ou vérifiez-les tous.' });
          s.button({ en: 'Let time pass', fr: 'Laisser passer le temps' }, async () => {
            clear(); you.say({ en: 'Months go by…', fr: 'Les mois passent…' }); await s.wait(800); you.say('');
            if (!hurt) hurt = [[1, 2], [0, 1], [2, 0]][k++ % 3];
            s.say({ en: 'One copy has just been damaged. Can you see which? Neither can anyone else. Nothing raised an alarm.', fr: 'Une copie vient d’être abîmée. Voyez-vous laquelle ? Personne d’autre non plus. Aucune alarme n’a sonné.' });
          });
          s.button({ en: 'Use the file', fr: 'Utiliser le fichier' }, async () => {
            clear(); if (!hurt) return s.say({ en: 'All copies are fine for now.', fr: 'Toutes les copies sont bonnes pour l’instant.' });
            const f = disks[hurt[0]][hurt[1]]; await s.fly(f, you, '?!', 900); f.cls('bad');
            s.say({ en: 'You find the damage at the moment you need the file. Later still, the good copies might be gone too.', fr: 'Vous découvrez le dégât au moment où vous avez besoin du fichier. Plus tard encore, les bonnes copies pourraient avoir disparu aussi.' });
          });
          s.button({ en: 'Run an audit', fr: 'Lancer un audit' }, async () => {
            clear();
            for (let j = 0; j < 3; j++) {
              disks.forEach(d => d[j].cls('on')); await s.wait(450); disks.forEach(d => d[j].cls('on', false));
              if (hurt && hurt[1] === j) { const bad = disks[hurt[0]][j].cls('bad'); await s.wait(500); await s.fly(disks[(hurt[0] + 1) % 3][j], bad, 'copy', 800); bad.cls('bad', false).cls('good'); }
            }
            s.say(hurt ? { en: 'The audit read every copy, compared them, found the odd one and replaced it with a good one.', fr: 'L’audit a lu chaque copie, les a comparées, a trouvé l’intruse et l’a remplacée par une bonne.' } : { en: 'Every copy was read and they all match. Now you know, instead of hoping.', fr: 'Chaque copie a été lue et toutes concordent. Maintenant vous savez, au lieu d’espérer.' });
            hurt = null;
          });
        },
      },
      quiz: {
        q: { en: 'What tells you that your backup really works?', fr: 'Qu’est-ce qui vous dit que votre sauvegarde fonctionne vraiment ?' },
        options: [{ en: 'The backup job ended without an error', fr: 'La sauvegarde s’est terminée sans erreur' }, { en: 'You restored it recently and it worked', fr: 'Vous l’avez restaurée récemment et cela a marché' }, { en: 'The storage provider promises durability', fr: 'Le fournisseur de stockage promet la durabilité' }],
        answer: 1,
        why: { en: 'The other two are promises. Trying to restore is the actual check.', fr: 'Les deux autres sont des promesses. Essayer de restaurer est la vraie vérification.' },
      },
      cards: [
        { id: 'why-audit', q: { en: 'Your database is well known and well tested. Why audit your data anyway?', fr: 'Votre base est réputée et bien testée. Pourquoi auditer quand même vos données ?' }, a: { en: 'Hardware and well-tested databases still fail now and then, and your own code has more bugs. Unchecked damage is found late and costs more to trace.', fr: 'Le matériel et les bases bien testées échouent encore parfois, et votre propre code a plus de bugs. Un dégât non contrôlé se découvre tard et coûte plus cher à retracer.' } },
        { id: 'event-audit', q: { en: 'Why are event-based systems easier to audit?', fr: 'Pourquoi les systèmes à base d’événements sont-ils plus faciles à auditer ?' }, a: { en: 'The user’s action is kept as an unchangeable event. You can run it again and compare the results.', fr: 'L’action de l’utilisateur est gardée comme un événement immuable. On peut la rejouer et comparer les résultats.' } },
      ],
    },
    {
      id: 'learned-bias', p: [533, 535],
      link: { en: 'above all, do right by people', fr: 'surtout, bien agir envers les gens' },
      title: { en: 'A model repeats the past, unfairness included', fr: 'Un modèle répète le passé, injustices comprises' },
      line: {
        en: 'When software decides about jobs, loans or freedom, biased data most likely gives biased decisions, and it becomes hard to ask why.',
        fr: 'Quand un logiciel décide d’un emploi, d’un prêt ou d’une liberté, des données biaisées donnent très probablement des décisions biaisées, et il devient difficile de demander pourquoi.',
      },
      story: {
        en: ['A new teacher must choose the football team. She does not know the children, so she studies the old team lists. For years, the old teacher never picked anyone from the blue house.',
          'She learns the rule without noticing it: blue house, no. Nobody told her to be unfair. **The old lists did.**',
          'And when a child asks “why not me?”, she can only answer: “the lists say so”.'],
        fr: ['Une nouvelle maîtresse doit choisir l’équipe de football. Elle ne connaît pas les enfants, alors elle étudie les anciennes listes. Pendant des années, l’ancien maître n’a jamais pris personne de la maison bleue.',
          'Elle apprend la règle sans s’en rendre compte : maison bleue, non. Personne ne lui a dit d’être injuste. **Les anciennes listes, si.**',
          'Et quand un enfant demande « pourquoi pas moi ? », elle ne peut que répondre : « c’est ce que disent les listes ».'],
      },
      terms: ['predictive-analytics', 'algorithmic-prison'],
      ideas: [
        { group: { en: 'What is at stake', fr: 'Ce qui est en jeu' }, p: 533,
          label: { en: 'Predicting rain is not judging a person', fr: 'Prévoir la pluie n’est pas juger quelqu’un' },
          text: { en: 'Will this convict reoffend? Will this applicant repay? Those guesses change someone’s life. The author says engineers share the responsibility for how their technology is used.', fr: 'Ce condamné va-t-il récidiver ? Ce candidat va-t-il rembourser ? Ces paris changent une vie. Pour l’auteur, les ingénieurs partagent la responsabilité de l’usage de leur technologie.' },
          quote: { en: 'The latter have a direct effect on individual people’s lives.', fr: 'Ces dernières ont un effet direct sur la vie des personnes.' } },
        { group: { en: 'What is at stake', fr: 'Ce qui est en jeu' }, p: 534,
          label: { en: 'Many small “no” make a prison', fr: 'Beaucoup de petits « non » font une prison' },
          text: { en: 'For one company, saying no when in doubt is cheap. For the person refused everywhere, it can close off work, travel, housing and insurance, without proof and with little chance to appeal.', fr: 'Pour une entreprise, dire non en cas de doute coûte peu. Pour la personne refusée partout, cela peut fermer l’accès au travail, aux voyages, au logement et à l’assurance, sans preuve et presque sans recours.' },
          quote: { en: 'someone who has (accurately or falsely) been labeled as risky by some algorithm may suffer a large number of those “no” decisions', fr: 'une personne classée (à tort ou à raison) à risque par un algorithme peut subir un grand nombre de ces décisions « non »' } },
        { group: { en: 'How bias gets in', fr: 'Comment le biais entre' }, p: 534,
          label: { en: 'Bias in, more bias out', fr: 'Du biais entre, encore plus de biais sort' },
          text: { en: 'Data could make decisions fairer than human instinct, and there is hope for that. But nobody writes the rules here: they are learned from past examples, and we may not know why a pattern is there.', fr: 'Les données pourraient rendre les décisions plus justes que l’instinct humain, et c’est un espoir. Mais ici, personne n’écrit les règles : elles sont apprises d’exemples passés, et l’on ne sait pas toujours pourquoi un motif existe.' },
          quote: { en: 'the system will most likely learn and amplify that bias in its output', fr: 'le système va très probablement apprendre ce biais et l’amplifier dans ses résultats' } },
        { group: { en: 'How bias gets in', fr: 'Comment le biais entre' }, p: 534,
          label: { en: 'Hiding a trait may not remove it', fr: 'Cacher un critère ne suffit pas toujours' },
          text: { en: 'The law may forbid using ethnicity or age. Another field can still give it away. In racially segregated neighbourhoods, an address is a strong clue.', fr: 'La loi peut interdire d’utiliser l’origine ou l’âge. Un autre champ peut quand même les trahir. Dans des quartiers où règne la ségrégation raciale, une adresse est un indice fort.' },
          quote: { en: 'a person’s postal code or even their IP address is a strong predictor of race', fr: 'le code postal d’une personne, ou même son adresse IP, prédit fortement son origine' } },
        { group: { en: 'Who answers for it', fr: 'Qui en répond' }, p: 535,
          label: { en: 'Who do you appeal to?', fr: 'Auprès de qui faire appel ?' },
          text: { en: 'With an algorithm it is not clear who is to blame. Could you explain to a judge how your model decided?', fr: 'Avec un algorithme, on ne sait pas clairement qui est responsable. Sauriez-vous expliquer à un juge comment votre modèle a décidé ?' },
          quote: { en: 'If a human makes a mistake, they can be held accountable, and the person affected by the decision can appeal.', fr: 'Si un humain se trompe, il peut en être tenu responsable, et la personne concernée peut faire appel.' } },
        { group: { en: 'Who answers for it', fr: 'Qui en répond' }, p: 535,
          label: { en: 'Right on average, wrong about you', fr: 'Juste en moyenne, faux pour vous' },
          text: { en: 'If people live 80 years on average, you will not drop dead on your 80th birthday. A prediction about a group can be wrong for one person. The author wants data and models to be our tools, never our masters.', fr: 'Si l’on vit 80 ans en moyenne, vous ne tomberez pas raide mort le jour de vos 80 ans. Une prédiction sur un groupe peut être fausse pour une personne. L’auteur veut que données et modèles soient nos outils, jamais nos maîtres.' },
          quote: { en: 'the output of a prediction system is probabilistic and may well be wrong in individual cases', fr: 'le résultat d’un système de prédiction est probabiliste et peut très bien être faux dans des cas individuels' } },
      ],
      scene: {
        title: { en: 'Train a model on unfair decisions', fr: 'Entraîner un modèle sur des décisions injustes' },
        setup(s) {
          s.text(76, 16, { en: 'Past decisions', fr: 'Décisions passées' }); s.text(290, 16, { en: 'Model decisions', fr: 'Décisions du modèle' });
          s.text(180, 230, { en: '“Yes” answers for equally good people (sample values)', fr: '« Oui » à profils égaux (valeurs d’exemple)' });
          const lab = { a: { en: 'Area A', fr: 'Zone A' }, b: { en: 'Area B', fr: 'Zone B' } };
          s.bar(24, 190, 44, 112, lab.a); s.bar(88, 190, 44, 56, lab.b);
          s.text(46, 66, '8/10'); s.text(110, 122, '4/10');
          const m = s.box(150, 88, 72, 58, { en: 'Model\n(empty)', fr: 'Modèle\n(vide)' });
          const a = s.bar(238, 190, 44, 0, lab.a), b = s.bar(302, 190, 44, 0, lab.b);
          const ta = s.text(260, 51, ''), tb = s.text(324, 150, '');
          const past = { x: 78, y: 140 }, out = { x: 292, y: 118 };
          let hidden = false, trained = false;
          const learn = async () => {
            await s.fly(past, m, { en: 'examples', fr: 'exemples' }, 800); m.say({ en: 'Model\ntrained', fr: 'Modèle\nentraîné' }); await s.fly(m, out, { en: 'yes / no', fr: 'oui / non' }, 700);
            a.set(126); b.set(28); b.cls('bad'); ta.say('9/10'); tb.say('2/10'); trained = true;
          };
          s.say({ en: 'People in both areas are just as good, but past decisions favoured area A. Train a model on them.', fr: 'Dans les deux zones, les gens se valent, mais les décisions passées ont favorisé la zone A. Entraînez un modèle dessus.' });
          s.button({ en: 'Train the model', fr: 'Entraîner le modèle' }, async () => {
            await learn();
            s.say(hidden ? { en: 'Without the ethnicity column, the result is the same. The postal code gave it away.', fr: 'Sans la colonne « origine », le résultat est le même. Le code postal l’a trahie.' }
              : { en: 'Nobody typed an unfair rule. The model found it in the examples, and here it even made the gap wider.', fr: 'Personne n’a écrit de règle injuste. Le modèle l’a trouvée dans les exemples et, ici, il a même creusé l’écart.' });
          });
          s.button({ en: 'Hide ethnicity', fr: 'Cacher l’origine' }, async () => {
            hidden = true; m.say({ en: 'Model\n(empty)', fr: 'Modèle\n(vide)' }); a.set(0); b.set(0); ta.say(''); tb.say(''); trained = false; await s.wait(300);
            s.say({ en: 'You deleted the ethnicity column. The postal code is still there, and in this segregated town it is a strong hint. Train again.', fr: 'Vous avez supprimé la colonne « origine ». Le code postal reste, et dans cette ville où règne la ségrégation, il en dit long. Entraînez de nouveau.' });
          });
          s.button({ en: 'Ask the model why', fr: 'Demander pourquoi au modèle' }, async () => {
            if (!trained) return s.say({ en: 'Train it first.', fr: 'Entraînez-le d’abord.' });
            await s.fly(out, m, { en: 'why?', fr: 'pourquoi ?' }, 800); await s.fly(m, out, '…', 800);
            s.say({ en: 'What it learned is opaque. The refused person gets no reason, and has almost nobody to appeal to.', fr: 'Ce qu’il a appris est opaque. La personne refusée n’obtient aucune raison, et n’a presque personne auprès de qui faire appel.' });
          });
        },
      },
      quiz: {
        q: { en: 'You delete the “ethnicity” column before training. Is the model now fair?', fr: 'Vous supprimez la colonne « origine ethnique » avant l’entraînement. Le modèle est-il devenu juste ?' },
        options: [{ en: 'Yes, it can no longer see ethnicity', fr: 'Oui, il ne voit plus l’origine' }, { en: 'Yes, because computers have no opinions', fr: 'Oui, car les ordinateurs n’ont pas d’opinions' }, { en: 'Not necessarily: other fields can reveal it', fr: 'Pas forcément : d’autres champs peuvent la révéler' }],
        answer: 2,
        why: { en: 'A postal code can strongly predict race in segregated areas, and the past decisions still carry their bias.', fr: 'Un code postal peut fortement prédire l’origine dans des zones de ségrégation, et les décisions passées gardent leur biais.' },
      },
      cards: [
        { id: 'learns-bias', q: { en: 'How does bias get into a model if nobody writes an unfair rule?', fr: 'Comment un biais entre-t-il dans un modèle si personne n’écrit de règle injuste ?' }, a: { en: 'The rules are inferred from past data. If that data is biased, the model most likely learns the bias and amplifies it.', fr: 'Les règles sont déduites des données passées. Si elles sont biaisées, le modèle apprend très probablement le biais et l’amplifie.' } },
        { id: 'proxy', q: { en: 'What does the postal code example teach?', fr: 'Que nous apprend l’exemple du code postal ?' }, a: { en: 'A harmless-looking field can stand in for a protected trait, so removing the trait is not enough.', fr: 'Un champ d’apparence anodine peut remplacer un critère protégé. Retirer ce critère ne suffit donc pas.' } },
        { id: 'group-person', q: { en: 'A model is right for the group as a whole. Can you trust it about one person?', fr: 'Un modèle est juste pour l’ensemble du groupe. Peut-on s’y fier pour une personne ?' }, a: { en: 'Not blindly. Its answer is a probability and may well be wrong for that person.', fr: 'Pas aveuglément. Sa réponse est une probabilité et peut très bien être fausse pour cette personne.' } },
      ],
    },
    {
      id: 'credit-score-spiral', kind: 'case', p: [535, 536],
      parent: 'learned-bias', link: { en: 'worse, the harm feeds itself', fr: 'pire, le mal se nourrit lui-même' },
      title: { en: 'The credit score that keeps you down', fr: 'Le score de crédit qui vous tire vers le bas' },
      line: {
        en: 'Employers look at credit scores. No job lowers the score, and a low score makes a job harder to get. The prediction helps make itself true.',
        fr: 'Des employeurs regardent le score de crédit. Sans emploi, le score baisse, et un score bas rend l’emploi plus difficile à trouver. La prédiction aide à se réaliser.',
      },
      story: {
        en: ['The book’s example. Some employers use **credit scores** to judge people who apply for a job.',
          'You are a good worker with a good score. Then a misfortune you could not control hits your finances. You miss some bills, and your score falls.',
          'With a lower score, you are less likely to find work. Without work, you slide toward poverty. That makes the score worse, and a job even harder to find.',
          'The author calls it a downward spiral built on poisonous assumptions, hidden behind the look of mathematics and data.'],
        fr: ['L’exemple du livre. Certains employeurs utilisent le **score de crédit** pour juger les candidats à un emploi.',
          'Vous êtes un bon travailleur avec un bon score. Puis un malheur indépendant de votre volonté frappe vos finances. Vous manquez quelques factures, et votre score baisse.',
          'Avec un score plus bas, vous avez moins de chances de trouver du travail. Sans travail, vous glissez vers la pauvreté. Le score empire encore, et l’emploi devient plus difficile à trouver.',
          'L’auteur parle d’une spirale vers le bas, bâtie sur des hypothèses empoisonnées et cachée derrière une apparence de mathématiques et de données.'],
      },
      terms: ['feedback-loop', 'systems-thinking', 'echo-chamber'],
      ideas: [
        { group: { en: 'From old scores to new ones', fr: 'Des anciens scores aux nouveaux' }, p: 535,
          label: { en: 'A classic score can be corrected', fr: 'Un score classique peut être corrigé' },
          text: { en: 'It is normally based on your own borrowing history, and mistakes can be fixed, even if the agencies do not make it easy.', fr: 'Il repose normalement sur votre propre historique d’emprunt, et les erreurs peuvent être corrigées, même si les agences ne facilitent pas la chose.' },
          quote: { en: 'any errors in the record can be corrected (although the agencies normally do not make this easy)', fr: 'toute erreur dans le dossier peut être corrigée (même si les agences ne facilitent en général pas la chose)' } },
        { group: { en: 'From old scores to new ones', fr: 'Des anciens scores aux nouveaux' }, p: 535,
          label: { en: 'A predictive score judges your lookalikes', fr: 'Un score prédictif juge vos semblables' },
          text: { en: 'A credit score asks how you behaved. Predictive systems usually ask how people like you behaved. That is stereotyping, and if the decision rests on wrong data, getting it corrected is almost impossible.', fr: 'Un score de crédit demande comment vous vous êtes comporté. Les systèmes prédictifs demandent en général comment des gens comme vous se sont comportés. C’est raisonner par stéréotypes, et si la décision repose sur des données fausses, la faire corriger est presque impossible.' },
          quote: { en: 'Who is similar to you, and how did people like you behave in the past?', fr: 'Qui vous ressemble, et comment les gens comme vous se sont-ils comportés par le passé ?' } },
        { group: { en: 'The loop', fr: 'La boucle' }, p: 536,
          label: { en: 'The result feeds the cause', fr: 'Le résultat nourrit la cause' },
          text: { en: 'Each turn makes the next one worse. Yet the story began with a good worker, and with bad luck outside their control.', fr: 'Chaque tour aggrave le suivant. Pourtant, tout a commencé avec un bon travailleur et une malchance hors de son contrôle.' },
          quote: { en: 'Joblessness pushes you toward poverty, which further worsens your scores, making it even harder to find employment', fr: 'Le chômage vous pousse vers la pauvreté, ce qui dégrade encore vos scores et rend l’emploi encore plus difficile à trouver' } },
        { group: { en: 'The loop', fr: 'La boucle' }, p: 536,
          label: { en: 'Recommendations loop too', fr: 'Les recommandations bouclent aussi' },
          text: { en: 'Services that get good at guessing what you like can trap you with people who agree with you. In such echo chambers, stereotypes and false information can grow.', fr: 'Des services doués pour deviner vos goûts peuvent vous enfermer avec des gens de votre avis. Dans ces chambres d’écho, stéréotypes et fausses informations peuvent grandir.' },
          quote: { en: 'they may end up showing people only opinions they already agree with', fr: 'ils peuvent finir par ne montrer aux gens que des opinions qu’ils partagent déjà' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 536,
          label: { en: 'Think about people, not just code', fr: 'Penser aux gens, pas qu’au code' },
          text: { en: 'Ask how your system changes the people it measures. Does it widen the gap between rich and poor, or fight injustice? Not every loop can be foreseen, but many can.', fr: 'Demandez-vous comment votre système change les personnes qu’il mesure. Creuse-t-il l’écart entre riches et pauvres, ou combat-il l’injustice ? On ne peut pas prévoir toutes les boucles, mais beaucoup, si.' },
          quote: { en: 'many consequences can be predicted by thinking about the entire system', fr: 'beaucoup de conséquences peuvent être prévues en pensant au système entier' } },
      ],
      scene: {
        title: { en: 'A downward spiral, one turn at a time', fr: 'Une spirale vers le bas, tour après tour' },
        setup(s) {
          const bills = s.box(12, 20, 108, 48, { en: 'Bills\nmissed', fr: 'Factures\nmanquées' }), score = s.box(240, 20, 108, 48, { en: 'Credit score\nfalls', fr: 'Le score\nbaisse' });
          const job = s.box(240, 172, 108, 48, { en: 'Job\nrefused', fr: 'Emploi\nrefusé' }), poor = s.box(12, 172, 108, 48, { en: 'Less\nmoney', fr: 'Moins\nd’argent' });
          s.line(bills, score); s.line(score, job); s.line(job, poor); s.line(poor, bills);
          const all = [bills, score, job, poor]; all.forEach(x => x.cls('off'));
          const bar = s.bar(158, 164, 44, 90, { en: 'score', fr: 'score' }, 'good'), num = s.text(180, 63, '90');
          s.text(180, 216, { en: '(sample values)', fr: '(exemple)' });
          let v = 90;
          const down = n => { v = n; bar.set(v).cls('good', v > 60).cls('bad', v < 50); num.say(`${v}`); };
          const turn = async (n, ms) => {
            bills.cls('off', false); await s.fly(bills, score, '!', ms); score.cls('off', false).cls('bad'); down(n);
            await s.fly(score, job, `${n}`, ms); job.cls('off', false).cls('bad');
            await s.fly(job, poor, { en: 'no', fr: 'non' }, ms); poor.cls('off', false).cls('bad');
            await s.fly(poor, bills, { en: 'less $', fr: 'moins $' }, ms); bills.cls('bad');
          };
          s.steps([
            { say: { en: 'You are a good worker, with a good credit score.', fr: 'Vous êtes un bon travailleur, avec un bon score de crédit.' } },
            { say: { en: 'A misfortune you did not cause: you miss some bills. Your score falls.', fr: 'Un malheur dont vous n’êtes pas responsable : vous manquez des factures. Votre score baisse.' },
              run: async () => { bills.cls('off', false).cls('bad'); await s.wait(500); await s.fly(bills, score, '!', 800); score.cls('off', false).cls('bad'); down(65); } },
            { say: { en: 'Employers look at the score. You are less likely to get the job, even though you are a good worker.', fr: 'Les employeurs regardent le score. Vous avez moins de chances d’avoir le poste, alors que vous êtes un bon travailleur.' },
              run: async () => { await s.fly(score, job, '65', 900); job.cls('off', false).cls('bad'); } },
            { say: { en: 'No job, less money. So more bills are missed. The circle is closed.', fr: 'Pas d’emploi, moins d’argent. D’autres factures sont donc manquées. Le cercle est fermé.' },
              run: async () => { await s.fly(job, poor, { en: 'no', fr: 'non' }, 800); poor.cls('off', false).cls('bad'); await s.fly(poor, bills, { en: 'less $', fr: 'moins $' }, 800); } },
            { say: { en: 'Now it runs by itself, and each turn is worse than the last.', fr: 'Maintenant, le cercle tourne tout seul, et chaque tour est pire que le précédent.' },
              run: async () => { await turn(42, 350); await turn(20, 280); } },
            { say: { en: 'The score measured you **and** changed your life. To see that, you must look at the whole circle and not only at the computer’s part.', fr: 'Le score vous a mesuré **et** a changé votre vie. Pour le voir, il faut regarder tout le cercle et pas seulement la part de l’ordinateur.' },
              run: () => { all.forEach(x => x.cls('bad', false).cls('on')); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What makes this a feedback loop?', fr: 'Qu’est-ce qui en fait une boucle ?' },
        options: [{ en: 'The score affects your life, and that changes the score', fr: 'Le score touche votre vie, et cela change le score' }, { en: 'The score is calculated every month', fr: 'Le score est calculé tous les mois' }, { en: 'Employers share their scores with each other', fr: 'Les employeurs partagent leurs scores entre eux' }],
        answer: 0,
        why: { en: 'The output returns as an input. A low score costs you the job, and having no job lowers the score.', fr: 'La sortie revient comme entrée. Un score bas vous coûte l’emploi, et l’absence d’emploi fait baisser le score.' },
      },
      cards: [
        { id: 'similar', q: { en: 'What question does a credit score answer, and what question does predictive analytics usually answer?', fr: 'À quelle question répond un score de crédit, et à laquelle répond en général l’analyse prédictive ?' }, a: { en: 'Credit score: how did you behave? Predictive analytics: who is like you, and how did they behave?', fr: 'Score de crédit : comment vous êtes-vous comporté ? Analyse prédictive : qui vous ressemble, et comment se sont-ils comportés ?' } },
        { id: 'spot-loop', q: { en: 'How can you spot a harmful feedback loop before you launch?', fr: 'Comment repérer une boucle nuisible avant le lancement ?' }, a: { en: 'Look at the entire system, people included. Ask whether its results change the data it will later measure. You will not catch them all.', fr: 'Regardez le système entier, personnes comprises. Demandez-vous si ses résultats changent les données qu’il mesurera ensuite. Vous ne les trouverez pas toutes.' } },
      ],
    },
    {
      id: 'tracking-and-consent', p: [536, 540],
      parent: 'learned-bias', link: { en: 'even collecting data raises questions', fr: 'même la collecte pose question' },
      title: { en: 'Who is the service really for?', fr: 'Pour qui travaille vraiment le service ?' },
      line: {
        en: 'When you ask to save something, you are the customer. When you are followed so that ads can be sold, the book calls it **surveillance**.',
        fr: 'Quand vous demandez d’enregistrer quelque chose, vous êtes le client. Quand on vous suit pour vendre de la publicité, le livre parle de **surveillance**.',
      },
      story: {
        en: ['You give a neighbour your bike to look after. Lovely: he works for you.',
          'Now a man offers you free ice cream every day. In exchange he follows you, writes down where you go and who you talk to, and sells the notebook. You did say yes to ice cream. Did you say yes to the notebook?',
          'You could refuse the ice cream. But all your friends meet at his stand.'],
        fr: ['Vous confiez votre vélo à un voisin. C’est gentil : il travaille pour vous.',
          'Maintenant, un homme vous offre une glace gratuite tous les jours. En échange, il vous suit, note où vous allez et à qui vous parlez, et vend le carnet. Vous avez dit oui à la glace. Avez-vous dit oui au carnet ?',
          'Vous pourriez refuser la glace. Mais tous vos amis se retrouvent à son stand.'],
      },
      terms: ['privacy'],
      ideas: [
        { group: { en: 'Following people', fr: 'Suivre les gens' }, p: [536, 537],
          label: { en: 'Some tracking does help users', fr: 'Un certain suivi aide les utilisateurs' },
          text: { en: 'Clicks improve search ranking, and “people who liked X” helps you discover things. The doubt starts when you are recorded as a side effect of doing something else.', fr: 'Les clics améliorent le classement des recherches, et « ceux qui ont aimé X » vous fait découvrir des choses. Le doute commence quand vous êtes enregistré comme effet secondaire d’une autre action.' },
          quote: { en: 'the system is performing a service for the user: the user is the customer', fr: 'le système rend un service à l’utilisateur : l’utilisateur est le client' } },
        { group: { en: 'Following people', fr: 'Suivre les gens' }, p: 537,
          label: { en: 'Follow the money', fr: 'Regarder d’où vient l’argent' },
          text: { en: 'If advertising pays, tracking gets more detailed, data is kept longer, and a profile of each person is built.', fr: 'Si la publicité paie, le suivi devient plus détaillé, les données sont gardées plus longtemps, et un profil de chaque personne se construit.' },
          quote: { en: 'the advertisers are the actual customers, and the users’ interests take second place', fr: 'les annonceurs sont les vrais clients, et les intérêts des utilisateurs passent au second plan' } },
        { group: { en: 'Following people', fr: 'Suivre les gens' }, p: [537, 538],
          label: { en: 'Swap one word and listen', fr: 'Changez un mot et écoutez' },
          text: { en: '“We store data in our data warehouse” becomes “we store surveillance in our surveillance warehouse”. It is less harmless once it sets your car or health insurance. Not all data collection is surveillance, but the test is useful.', fr: '« Nous stockons des données dans notre entrepôt de données » devient « nous stockons de la surveillance dans notre entrepôt de surveillance ». C’est moins innocent quand cela fixe votre assurance auto ou santé. Toute collecte n’est pas de la surveillance, mais le test est utile.' },
          quote: { en: 'try replacing the word data with surveillance, and observe if common phrases still sound so good', fr: 'essayez de remplacer le mot données par surveillance, et voyez si les phrases courantes sonnent toujours aussi bien' } },
        { group: { en: 'Is it a real choice?', fr: 'Est-ce un vrai choix ?' }, p: 538,
          label: { en: 'You cannot agree to what you cannot see', fr: 'On ne peut pas accepter ce qu’on ne voit pas' },
          text: { en: 'Most privacy policies hide more than they explain. Your data also says things about people who never signed up.', fr: 'La plupart des politiques de confidentialité cachent plus qu’elles n’expliquent. Vos données parlent aussi de gens qui ne se sont jamais inscrits.' },
          quote: { en: 'Without understanding what happens to their data, users cannot give any meaningful consent.', fr: 'Sans comprendre ce qu’il advient de leurs données, les utilisateurs ne peuvent donner aucun consentement qui ait un sens.' } },
        { group: { en: 'Is it a real choice?', fr: 'Est-ce un vrai choix ?' }, p: 539,
          label: { en: 'Leaving has a price', fr: 'Partir a un prix' },
          text: { en: 'When nearly everybody uses a service, refusing it can cost you friends or work. Only a few people can afford that.', fr: 'Quand presque tout le monde utilise un service, le refuser peut vous coûter des amis ou du travail. Peu de gens peuvent se le permettre.' },
          quote: { en: 'For people in a less privileged position, there is no meaningful freedom of choice', fr: 'Pour les personnes moins privilégiées, il n’y a pas de véritable liberté de choix' } },
        { group: { en: 'What privacy means', fr: 'Ce que veut dire vie privée' }, p: [539, 540],
          label: { en: 'Privacy is the right to decide', fr: 'La vie privée est le droit de décider' },
          text: { en: 'You may tell one friend and not another. With tracking, that decision moves to the company. Settings can hide things from other users, but the service itself still sees everything.', fr: 'Vous pouvez le dire à un ami et pas à un autre. Avec le suivi, cette décision passe à l’entreprise. Des réglages peuvent cacher des choses aux autres utilisateurs, mais le service, lui, voit toujours tout.' },
          quote: { en: 'it enables each person to decide where they want to be on the spectrum between secrecy and transparency', fr: 'il permet à chacun de décider où il veut se placer entre le secret et la transparence' } },
      ],
      scene: {
        title: { en: 'What the service learns, and who gets it', fr: 'Ce que le service apprend, et qui en profite' },
        setup(s) {
          const you = s.user(10, 92, { en: 'You', fr: 'Vous' });
          const svc = s.box(118, 82, 104, 72, ''), adv = s.box(262, 20, 92, 48, { en: 'Advertiser', fr: 'Annonceur' }), oth = s.user(290, 160, { en: 'Others', fr: 'Autres' });
          s.line(you, svc); s.line(svc, adv); const link = s.line(svc, oth);
          let n = 0, priv = false;
          const draw = () => svc.say({ en: `Service\nprofile:\n${n} fact${n === 1 ? '' : 's'}`, fr: `Service\nprofil :\n${n} info${n > 1 ? 's' : ''}` }); draw();
          s.say({ en: 'Use the service and watch where your data goes.', fr: 'Utilisez le service et regardez où vont vos données.' });
          s.button({ en: 'Save a photo', fr: 'Enregistrer une photo' }, async () => {
            await s.fly(you, svc, 'photo'); n++; draw(); if (!priv) await s.fly(svc, oth, 'photo');
            s.say(priv ? { en: 'Hidden from other users. The service still has the photo.', fr: 'Cachée aux autres utilisateurs. Le service, lui, a toujours la photo.' } : { en: 'You asked for this. The service works for you: **you are the customer**.', fr: 'Vous l’avez demandé. Le service travaille pour vous : **vous êtes le client**.' });
          });
          s.button({ en: 'Just look around', fr: 'Juste se promener' }, async () => {
            for (const w of [{ en: 'clicks', fr: 'clics' }, { en: 'place', fr: 'lieu' }, { en: 'time', fr: 'heure' }]) { await s.fly(you, svc, w, 550); n++; draw(); }
            s.say({ en: 'You typed nothing, yet the profile grew. This was recorded as a side effect.', fr: 'Vous n’avez rien saisi, mais le profil a grandi. Tout cela a été noté comme effet secondaire.' });
          });
          s.button({ en: 'Show an ad', fr: 'Afficher une pub' }, async () => {
            if (!n) return s.say({ en: 'The profile is still empty. Use the service first.', fr: 'Le profil est encore vide. Utilisez d’abord le service.' });
            await s.fly(adv, svc, '$'); svc.cls('on'); await s.fly(svc, you, { en: 'ad', fr: 'pub' }); svc.cls('on', false);
            s.say({ en: 'The advertiser pays, and your profile decides which ad you see. Who is the customer now?', fr: 'L’annonceur paie, et votre profil décide de la pub que vous voyez. Qui est le client, maintenant ?' });
          });
          s.button({ en: 'Privacy setting on / off', fr: 'Réglage de confidentialité' }, async () => {
            priv = !priv; link.style.opacity = priv ? 0.15 : 1; oth.cls('off', priv);
            s.say(priv ? { en: 'Other users can no longer look. The service sees as much as before.', fr: 'Les autres utilisateurs ne voient plus rien. Le service en voit autant qu’avant.' } : { en: 'Other users can look again.', fr: 'Les autres utilisateurs voient de nouveau.' });
          });
        },
      },
      quiz: {
        q: { en: 'You set your profile to “private”. Who can still use your data?', fr: 'Vous passez votre profil en « privé ». Qui peut encore utiliser vos données ?' },
        options: [{ en: 'Nobody', fr: 'Personne' }, { en: 'The service itself, within its own policy', fr: 'Le service lui-même, dans le cadre de sa politique' }, { en: 'All the other users', fr: 'Tous les autres utilisateurs' }],
        answer: 1,
        why: { en: 'Settings control what other users see. The service keeps full access to the data.', fr: 'Les réglages décident de ce que voient les autres utilisateurs. Le service garde un accès complet aux données.' },
      },
      cards: [
        { id: 'not-secret', q: { en: 'Someone posts their life online. Have they given up privacy?', fr: 'Quelqu’un raconte sa vie en ligne. A-t-il renoncé à sa vie privée ?' }, a: { en: 'No. Privacy is the freedom to choose what to reveal and to whom, so choosing to share is part of it.', fr: 'Non. La vie privée est la liberté de choisir quoi révéler et à qui : choisir de partager en fait partie.' } },
        { id: 'consent', q: { en: 'Why does clicking “I accept” often fail as consent?', fr: 'Pourquoi cliquer sur « J’accepte » n’est-il souvent pas un vrai consentement ?' }, a: { en: 'Users do not know what is collected or how it is used, cannot negotiate, and may have no real alternative.', fr: 'Les utilisateurs ne savent pas ce qui est collecté ni pourquoi, ne peuvent pas négocier et n’ont parfois pas d’autre option.' } },
        { id: 'swap', q: { en: 'What is the book’s one-word test for a data project?', fr: 'Quel est le test en un mot que le livre propose pour un projet de données ?' }, a: { en: 'Replace “data” with “surveillance” and see whether the sentence still sounds good.', fr: 'Remplacer « données » par « surveillance » et voir si la phrase sonne toujours bien.' } },
      ],
    },
    {
      id: 'data-is-power', p: [540, 543],
      parent: 'tracking-and-consent', link: { en: 'and once stored, it is dangerous', fr: 'et une fois stockées, elles menacent' },
      title: { en: 'Stored data is power, and a danger', fr: 'Les données gardées sont un pouvoir, et un danger' },
      line: {
        en: 'What you collect today can be stolen, sold or seized tomorrow. Treat it like a hazardous material: keep it only while you need it, and respect the people in it.',
        fr: 'Ce que vous collectez aujourd’hui peut être volé, vendu ou saisi demain. Traitez-le comme une matière dangereuse : ne le gardez que le temps utile, et respectez les personnes concernées.',
      },
      story: {
        en: ['A factory makes lovely toys, and leaves barrels of sticky waste behind the building. “We might need it one day,” says the owner.',
          'The barrels pile up. One leaks. One is stolen. Then the factory is sold, and the barrels go with it, to somebody nobody knows.',
          'The safest barrel is the one you emptied when you had finished with it.'],
        fr: ['Une usine fabrique de beaux jouets et laisse des barils de déchets collants derrière le bâtiment. « Ça pourra servir un jour », dit le patron.',
          'Les barils s’entassent. L’un fuit. Un autre est volé. Puis l’usine est vendue, et les barils partent avec, chez quelqu’un que personne ne connaît.',
          'Le baril le plus sûr est celui qu’on a vidé dès qu’on n’en avait plus besoin.'],
      },
      terms: ['data-broker', 'privacy'],
      ideas: [
        { group: { en: 'Why everyone wants it', fr: 'Pourquoi tout le monde en veut' }, p: [540, 541],
          label: { en: 'It is called exhaust, but it is the treasure', fr: 'On parle de résidu, mais c’est le trésor' },
          text: { en: 'If targeted ads pay for the service, what people do on it is the main product. Whole businesses, the data brokers, buy and resell personal data mostly out of sight.', fr: 'Si la publicité ciblée paie le service, ce que les gens y font est le vrai produit. Des entreprises entières, les courtiers en données, achètent et revendent des données personnelles, surtout dans l’ombre.' },
          quote: { en: 'behavioral data about people is the service’s core asset', fr: 'les données sur le comportement des gens sont l’actif central du service' } },
        { group: { en: 'Why everyone wants it', fr: 'Pourquoi tout le monde en veut' }, p: 541,
          label: { en: 'It can fall into the wrong hands', fr: 'Il peut tomber entre de mauvaises mains' },
          text: { en: 'Criminals, insiders, spies, new owners after a bankruptcy. Breaches are disconcertingly common, so critics call data a “toxic asset”.', fr: 'Criminels, employés, espions, nouveaux propriétaires après une faillite. Les fuites sont d’une fréquence déconcertante : des critiques parlent d’un « actif toxique ».' },
          quote: { en: 'whenever we collect data, we need to balance the benefits with the risk of it falling into the wrong hands', fr: 'chaque fois que nous collectons des données, il faut peser les avantages face au risque qu’elles tombent entre de mauvaises mains' } },
        { group: { en: 'Think long term', fr: 'Penser à long terme' }, p: 541,
          label: { en: 'Think of future governments', fr: 'Penser aux gouvernements futurs' },
          text: { en: 'Nothing guarantees that the next ones will respect human rights. Watching others while staying unseen is a form of power.', fr: 'Rien ne garantit que les prochains respecteront les droits humains. Observer les autres en restant invisible est une forme de pouvoir.' },
          quote: { en: 'we need to consider not just today’s political environment, but all possible future governments', fr: 'il faut tenir compte non seulement du contexte politique actuel, mais de tous les gouvernements futurs possibles' } },
        { group: { en: 'Think long term', fr: 'Penser à long terme' }, p: 542,
          label: { en: 'Like smoke in the Industrial Revolution', fr: 'Comme la fumée de la révolution industrielle' },
          text: { en: 'Factories brought wealth, but also filthy air and child labour. Rules came late, and few people would go back. The words quoted are Bruce Schneier’s.', fr: 'Les usines ont apporté la richesse, mais aussi un air sale et le travail des enfants. Les règles sont venues tard, et peu de gens voudraient revenir en arrière. Les mots cités sont de Bruce Schneier.' },
          quote: { en: 'Data is the pollution problem of the information age, and protecting privacy is the environmental challenge.', fr: 'Les données sont le problème de pollution de l’ère de l’information, et protéger la vie privée est le défi environnemental.' } },
        { group: { en: 'What you can do', fr: 'Ce que vous pouvez faire' }, p: [542, 543],
          label: { en: 'Collect for a reason, then delete', fr: 'Collecter pour une raison, puis effacer' },
          text: { en: 'A 1995 European directive already asked for clear purposes and no excess. The author doubts that it works well on today’s internet. He also warns that too many rules could block good uses, such as medical research.', fr: 'Une directive européenne de 1995 demandait déjà des buts clairs et rien d’excessif. L’auteur doute de son efficacité sur l’internet actuel. Il prévient aussi que trop de règles pourraient bloquer de bons usages, comme la recherche médicale.' },
          quote: { en: 'we should not retain data forever, but purge it as soon as it is no longer needed', fr: 'nous ne devrions pas garder les données pour toujours, mais les purger dès qu’elles ne sont plus nécessaires' } },
        { group: { en: 'What you can do', fr: 'Ce que vous pouvez faire' }, p: 543,
          label: { en: 'Users are people, not numbers', fr: 'Des personnes, pas des chiffres' },
          text: { en: 'Tell them how their data is used, and leave them in control of it. The author says surveillance everywhere can still be stopped.', fr: 'Expliquez-leur l’usage de leurs données et laissez-leur le contrôle. Pour l’auteur, la surveillance généralisée peut encore être arrêtée.' },
          quote: { en: 'remember that they are humans who deserve respect, dignity, and agency', fr: 'souvenons-nous que ce sont des humains qui méritent le respect, la dignité et la maîtrise de leur vie' } },
      ],
      scene: {
        title: { en: 'Collect, keep, purge, and see what a bad day costs', fr: 'Collecter, garder, purger, et voir ce que coûte un mauvais jour' },
        setup(s) {
          const ppl = [0, 1, 2].map(i => s.user(6, 14 + i * 74, ['Ana', 'Bo', 'Cy'][i]));
          const db = s.db(108, 78, 100, 84, '');
          const thief = s.box(266, 20, 86, 48, { en: 'Thief', fr: 'Voleur' }), buyer = s.box(266, 96, 86, 48, { en: 'Buyer', fr: 'Acheteur' }), gov = s.box(266, 172, 86, 48, { en: 'Future\nregime', fr: 'Futur\nrégime' });
          ppl.forEach(p => s.line(p, db)); [thief, buyer, gov].forEach(x => s.line(db, x));
          let used = 0, old = 0, k = 0;
          const draw = () => { db.say({ en: `In use: ${used}\nOld: ${old}`, fr: `Utiles : ${used}\nVieilles : ${old}` }); db.cls('bad', old > 5); }; draw();
          s.say({ en: 'Collect a few times, then try a bad day. Then purge and compare. (Sample numbers.)', fr: 'Collectez plusieurs fois, puis essayez un mauvais jour. Ensuite, purgez et comparez. (Nombres d’exemple.)' });
          s.button({ en: 'Collect', fr: 'Collecter' }, async () => {
            await Promise.all(ppl.map(p => s.fly(p, db, { en: 'data', fr: 'infos' }, 700))); old += used; used = 3; draw();
            s.say(old ? { en: 'New data arrives. Yesterday’s data is no longer needed, but it stays there.', fr: 'De nouvelles données arrivent. Celles d’hier ne servent plus, mais elles restent là.' } : { en: 'Three facts, needed today.', fr: 'Trois informations, utiles aujourd’hui.' });
          });
          s.button({ en: 'A bad day', fr: 'Un mauvais jour' }, async () => {
            if (!used) return s.say({ en: 'Nothing was collected, so nothing can leak.', fr: 'Rien n’a été collecté, donc rien ne peut fuir.' });
            const [who, en, fr] = [[thief, 'A breach', 'Une fuite'], [buyer, 'The company goes bankrupt and its data is sold', 'L’entreprise fait faillite et ses données sont vendues'], [gov, 'A new government demands everything', 'Un nouveau gouvernement exige tout']][k++ % 3];
            const n = used + old; await s.fly(db, who, { en: `${n} facts`, fr: `${n} infos` }, 1000); who.cls('bad');
            s.say({ en: `${en}: **${n} facts** about people are out.${old ? ' Some of it was no longer needed.' : ''}`, fr: `${fr} : **${n} informations** sur des gens sont dehors.${old ? ' Une partie ne servait plus à rien.' : ''}` });
          });
          s.button({ en: 'Purge old data', fr: 'Purger les vieilles données' }, async () => {
            old = 0; [thief, buyer, gov].forEach(x => x.cls('bad', false)); draw(); await s.wait(300);
            s.say({ en: 'Only what is needed remains. A bad day would now cost people less.', fr: 'Il ne reste que l’utile. Un mauvais jour coûterait maintenant moins cher aux gens.' });
          });
        },
      },
      quiz: {
        q: { en: 'You no longer need last year’s location data. What does the author suggest?', fr: 'Vous n’avez plus besoin des données de localisation de l’an dernier. Que suggère l’auteur ?' },
        options: [{ en: 'Keep it, storage is cheap', fr: 'Les garder, le stockage est bon marché' }, { en: 'Sell it before it loses its value', fr: 'Les vendre avant qu’elles ne perdent leur valeur' }, { en: 'Delete it', fr: 'Les effacer' }],
        answer: 2,
        why: { en: 'Data can be stolen, sold or seized. Purging it as soon as it is not needed removes that risk.', fr: 'Des données peuvent être volées, vendues ou saisies. Les purger dès qu’elles ne servent plus supprime ce risque.' },
      },
      cards: [
        { id: 'toxic', q: { en: 'Why do some critics call personal data a “toxic asset”?', fr: 'Pourquoi des critiques appellent-ils les données personnelles un « actif toxique » ?' }, a: { en: 'It is valuable, but it can leak, be sold or be seized, and then it harms people.', fr: 'Elles ont de la valeur, mais elles peuvent fuir, être vendues ou saisies, et alors nuire à des gens.' } },
        { id: 'pollution', q: { en: 'What does the comparison with the Industrial Revolution say about data?', fr: 'Que dit la comparaison avec la révolution industrielle à propos des données ?' }, a: { en: 'Great progress also came with serious harm that needed rules. The collection and misuse of data is the harm of our age.', fr: 'Un grand progrès est aussi venu avec de graves dégâts, qu’il a fallu encadrer. La collecte et l’abus de données sont les dégâts de notre époque.' } },
        { id: 'your-move', q: { en: 'Name three things a developer can do with personal data to respect people.', fr: 'Citez trois choses qu’un développeur peut faire avec des données personnelles pour respecter les gens.' }, a: { en: 'For example: explain how it is used, leave users in control, and purge it when it is no longer needed.', fr: 'Par exemple : expliquer leur usage, laisser le contrôle aux utilisateurs et les effacer quand elles ne servent plus.' } },
      ],
    },
  ],
});
