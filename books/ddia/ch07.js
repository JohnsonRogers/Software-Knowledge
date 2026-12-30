chapter('ddia', {
  id: 'ch7', n: 7, p: [221, 272],
  title: { en: 'Transactions', fr: 'Les transactions' },
  line: {
    en: 'All or nothing, and nobody stepping on your toes: what databases promise, and the bugs that slip through when they promise less than you think.',
    fr: 'Tout ou rien, et personne ne vous marche sur les pieds : ce que les bases promettent, et les bugs qui passent quand elles promettent moins que vous ne croyez.',
  },
  story: {
    en: ['Machines crash halfway through a job. Networks cut out. Two people change the same thing at the same moment. A **transaction** wraps several reads and writes into one unit, so that your code can stop worrying about much of that.',
      'But there is a catch. Many databases use weaker protection than you might expect, because full protection costs speed. This chapter shows the bugs that get through, one by one, and three ways to stop them all.'],
    fr: ['Des machines tombent au milieu d’un travail. Le réseau coupe. Deux personnes modifient la même chose au même moment. Une **transaction** regroupe plusieurs lectures et écritures en un seul bloc, pour que votre code n’ait plus à se soucier d’une bonne partie de tout cela.',
      'Mais il y a un piège. Beaucoup de bases protègent moins qu’on ne le croit, car la protection totale coûte en vitesse. Ce chapitre montre les bugs qui passent, un par un, et trois façons de les arrêter tous.'],
  },
  terms: [
    { id: 'transaction', p: 222, name: { en: 'transaction', fr: 'transaction' }, def: {
      en: 'Several reads and writes grouped into one unit that either succeeds entirely or fails entirely.',
      fr: 'Plusieurs lectures et écritures regroupées en un bloc qui réussit entièrement ou échoue entièrement.' } },
    { id: 'commit-abort', p: 222, name: { en: 'commit and abort (rollback)', fr: 'commit et abandon (rollback)' }, def: {
      en: 'The two ways a transaction can end. Commit: everything is kept. Abort: everything is discarded.',
      fr: 'Les deux fins possibles d’une transaction. Commit : tout est gardé. Abandon : tout est annulé.' } },
    { id: 'acid', p: 223, name: { en: 'ACID', fr: 'ACID' }, def: {
      en: 'Atomicity, Consistency, Isolation, Durability: the safety guarantees of transactions. Databases do not all mean the same thing by it.',
      fr: 'Atomicité, cohérence, isolation, durabilité : les garanties des transactions. Toutes les bases n’y mettent pas le même sens.' } },
    { id: 'atomicity', p: 224, name: { en: 'atomicity', fr: 'atomicité' }, def: {
      en: 'If a fault stops a transaction partway, all the writes it had made are discarded.',
      fr: 'Si un défaut arrête une transaction en chemin, toutes les écritures déjà faites sont annulées.' } },
    { id: 'acid-consistency', p: 225, name: { en: 'consistency (in ACID)', fr: 'cohérence (dans ACID)' }, def: {
      en: 'Statements about your data that must always be true stay true. This depends mainly on the application, not on the database.',
      fr: 'Les règles qui doivent toujours être vraies sur vos données le restent. Cela dépend surtout de l’application, pas de la base.' } },
    { id: 'isolation', p: 225, name: { en: 'isolation', fr: 'isolation' }, def: {
      en: 'Transactions running at the same time do not interfere with one another.',
      fr: 'Des transactions exécutées en même temps ne se gênent pas.' } },
    { id: 'durability', p: 226, name: { en: 'durability', fr: 'durabilité' }, def: {
      en: 'Once a transaction has committed, its data is not forgotten, even after a crash. Perfect durability does not exist.',
      fr: 'Une fois la transaction validée, ses données ne sont pas oubliées, même après un crash. La durabilité parfaite n’existe pas.' } },
    { id: 'race-condition', p: 225, name: { en: 'race condition', fr: 'situation de concurrence (race condition)' }, def: {
      en: 'A bug that appears when several clients touch the same records at the same time.',
      fr: 'Un bug qui apparaît quand plusieurs clients touchent les mêmes enregistrements en même temps.' } },
    { id: 'dirty-read', p: 234, name: { en: 'dirty read', fr: 'lecture sale (dirty read)' }, def: {
      en: 'Seeing data that another transaction has written but not yet committed.',
      fr: 'Voir des données qu’une autre transaction a écrites sans les avoir encore validées.' } },
    { id: 'dirty-write', p: 235, name: { en: 'dirty write', fr: 'écriture sale (dirty write)' }, def: {
      en: 'Overwriting data that another transaction has written but not yet committed.',
      fr: 'Écraser des données qu’une autre transaction a écrites sans les avoir encore validées.' } },
    { id: 'read-committed', p: 234, name: { en: 'read committed', fr: 'read committed' }, def: {
      en: 'The most basic isolation level: no dirty reads and no dirty writes.',
      fr: 'Le niveau d’isolation le plus simple : ni lecture sale, ni écriture sale.' } },
    { id: 'read-skew', p: 238, name: { en: 'read skew (nonrepeatable read)', fr: 'read skew (lecture non répétable)' }, def: {
      en: 'Seeing different parts of the database at different points in time, so the whole makes no sense.',
      fr: 'Voir différentes parties de la base à des moments différents, si bien que l’ensemble n’a pas de sens.' } },
    { id: 'snapshot-isolation', p: 238, name: { en: 'snapshot isolation', fr: 'isolation par instantané (snapshot)' }, def: {
      en: 'Each transaction reads the database as it was when the transaction started, frozen at that moment.',
      fr: 'Chaque transaction lit la base telle qu’elle était à son démarrage, figée à cet instant.' } },
    { id: 'mvcc', p: 239, name: { en: 'multi-version concurrency control (MVCC)', fr: 'contrôle de concurrence multiversion (MVCC)' }, def: {
      en: 'Keeping several versions of an object side by side, so each transaction can see the one that fits its moment.',
      fr: 'Garder plusieurs versions d’un objet côte à côte, pour que chaque transaction voie celle de son moment.' } },
    { id: 'lost-update', p: 243, name: { en: 'lost update', fr: 'mise à jour perdue' }, def: {
      en: 'Two clients read a value, change it and write it back. The second write erases the first change.',
      fr: 'Deux clients lisent une valeur, la modifient et la réécrivent. La seconde écriture efface la première modification.' } },
    { id: 'compare-and-set', p: 245, name: { en: 'compare-and-set', fr: 'compare-and-set (comparer puis écrire)' }, def: {
      en: 'A write that only happens if the value has not changed since you last read it.',
      fr: 'Une écriture qui n’a lieu que si la valeur n’a pas changé depuis votre dernière lecture.' } },
    { id: 'write-skew', p: [247, 248], name: { en: 'write skew', fr: 'write skew (décision périmée)' }, def: {
      en: 'Two transactions read the same data, then each changes something different. Together they break a rule that each one had checked.',
      fr: 'Deux transactions lisent les mêmes données, puis chacune modifie autre chose. Ensemble, elles brisent une règle que chacune avait vérifiée.' } },
    { id: 'phantom', p: 251, name: { en: 'phantom', fr: 'fantôme (phantom)' }, def: {
      en: 'A write in one transaction changes the result of a search made by another.',
      fr: 'Une écriture dans une transaction change le résultat d’une recherche faite par une autre.' } },
    { id: 'materializing-conflicts', p: 251, name: { en: 'materializing conflicts', fr: 'matérialiser les conflits' }, def: {
      en: 'Creating rows in advance just so there is something to lock. A last resort.',
      fr: 'Créer des lignes à l’avance dans le seul but d’avoir quelque chose à verrouiller. Un dernier recours.' } },
    { id: 'serializable', p: 252, name: { en: 'serializable isolation', fr: 'isolation sérialisable' }, def: {
      en: 'The strongest level: transactions may run in parallel, but the result is the same as if they had run one at a time.',
      fr: 'Le niveau le plus fort : les transactions peuvent tourner en parallèle, mais le résultat est le même que si elles étaient passées une par une.' } },
    { id: 'stored-procedure', p: 254, name: { en: 'stored procedure', fr: 'procédure stockée' }, def: {
      en: 'The whole code of a transaction, sent to the database ahead of time and run there without going back and forth.',
      fr: 'Tout le code d’une transaction, envoyé d’avance à la base et exécuté sur place, sans allers-retours.' } },
    { id: 'two-phase-locking', p: [257, 258], name: { en: 'two-phase locking (2PL)', fr: 'verrouillage en deux phases (2PL)' }, def: {
      en: 'Locks are taken while the transaction runs and all released at its end. Writers block readers and readers block writers. Not the same as two-phase commit.',
      fr: 'Les verrous sont pris pendant la transaction et tous rendus à la fin. Les écritures bloquent les lectures, et inversement. À ne pas confondre avec le commit en deux phases.' } },
    { id: 'shared-exclusive-lock', p: 258, name: { en: 'shared and exclusive lock', fr: 'verrou partagé et verrou exclusif' }, def: {
      en: 'A shared lock is for reading, and several transactions can hold it. An exclusive lock is for writing, and only one can.',
      fr: 'Le verrou partagé sert à lire, et plusieurs transactions peuvent le tenir. L’exclusif sert à écrire, et une seule peut l’avoir.' } },
    { id: 'deadlock', p: 258, name: { en: 'deadlock', fr: 'interblocage (deadlock)' }, def: {
      en: 'Two transactions each wait for a lock that the other holds. The database aborts one of them.',
      fr: 'Deux transactions attendent chacune un verrou que l’autre détient. La base en abandonne une.' } },
    { id: 'index-range-lock', p: 260, name: { en: 'index-range lock', fr: 'verrou de plage d’index' }, def: {
      en: 'A lock on a part of an index. It also covers rows that do not exist yet, so it stops phantoms.',
      fr: 'Un verrou posé sur une partie d’un index. Il couvre aussi les lignes qui n’existent pas encore, et arrête donc les fantômes.' } },
    { id: 'ssi', p: 261, name: { en: 'serializable snapshot isolation (SSI)', fr: 'isolation sérialisable par instantané (SSI)' }, def: {
      en: 'Transactions run on snapshots without blocking. At commit, the database aborts those that acted on outdated information.',
      fr: 'Les transactions travaillent sur des instantanés sans se bloquer. Au commit, la base abandonne celles qui ont agi sur une information périmée.' } },
    { id: 'optimistic-concurrency', p: 261, name: { en: 'pessimistic and optimistic', fr: 'pessimiste et optimiste' }, def: {
      en: 'Pessimistic control waits whenever something might go wrong. Optimistic control carries on and checks at the end.',
      fr: 'Le contrôle pessimiste attend dès que quelque chose pourrait mal tourner. L’optimiste continue et vérifie à la fin.' } },
  ],
  concepts: [
    {
      id: 'acid-promises', p: [221, 227],
      link: { en: 'what does a database promise?', fr: 'que promet une base ?' },
      title: { en: 'ACID: four letters, three real promises', fr: 'ACID : quatre lettres, trois vraies promesses' },
      line: {
        en: 'A transaction lets your code ignore many failures. But the word “ACID” on a box does not tell you **which** ones.',
        fr: 'Une transaction permet à votre code d’ignorer beaucoup de problèmes. Mais « ACID » sur l’emballage ne vous dit pas **lesquels**.',
      },
      story: {
        en: ['You play a game with a magic notebook, and it makes promises.',
          '**A**: if you trip in the middle of a move, the move never happened. **I**: when two of you play at once, it is as if you had taken turns. **D**: what is written stays written, even if you drop the notebook.',
          'And **C**: “the rules of the game are always respected”. But the notebook does not know your rules! If you write a cheating move, it writes it down neatly. That promise is up to **you**.'],
        fr: ['Vous jouez avec un cahier magique, et il fait des promesses.',
          '**A** : si vous trébuchez au milieu d’un coup, le coup n’a jamais eu lieu. **I** : quand vous jouez à deux en même temps, c’est comme si chacun avait attendu son tour. **D** : ce qui est écrit reste écrit, même si le cahier tombe.',
          'Et **C** : « les règles du jeu sont toujours respectées ». Mais le cahier ne connaît pas vos règles ! Si vous écrivez un coup interdit, il le note bien proprement. Cette promesse-là dépend de **vous**.'],
      },
      terms: ['transaction', 'commit-abort', 'acid', 'atomicity', 'acid-consistency', 'isolation', 'durability', 'race-condition'],
      ideas: [
        { group: { en: 'Why transactions', fr: 'Pourquoi des transactions' }, p: 222,
          label: { en: 'They make errors simple', fr: 'Elles simplifient les erreurs' },
          text: { en: 'Everything works, or nothing happened and you can retry. Not every application needs this, and giving some of it up can bring speed or availability.', fr: 'Tout marche, ou rien ne s’est passé et vous pouvez réessayer. Toutes les applications n’en ont pas besoin, et y renoncer en partie peut apporter de la vitesse ou de la disponibilité.' },
          quote: { en: 'either the entire transaction succeeds (commit) or it fails (abort, rollback)', fr: 'soit la transaction entière réussit (commit), soit elle échoue (abandon, rollback)' } },
        { group: { en: 'Why transactions', fr: 'Pourquoi des transactions' }, p: 223,
          label: { en: 'Beware of slogans', fr: 'Méfiez-vous des slogans' },
          text: { en: '“Transactions cannot scale” and “serious applications need them” are both exaggerations. And two databases that say ACID may guarantee different things.', fr: '« Les transactions ne passent pas à l’échelle » et « toute application sérieuse en a besoin » sont deux exagérations. Et deux bases dites ACID peuvent garantir des choses différentes.' },
          quote: { en: 'ACID has unfortunately become mostly a marketing term.', fr: 'ACID est malheureusement devenu surtout un terme marketing.' } },
        { group: { en: 'The letters', fr: 'Les lettres' }, p: 224,
          label: { en: 'A: undo when it fails', fr: 'A : annuler en cas d’échec' },
          text: { en: 'It says nothing about several people at once. It is about failing halfway: the writes already made are thrown away. “Abortability” might have been a better name.', fr: 'Cela ne parle pas de plusieurs personnes à la fois, mais d’un échec à mi-chemin : les écritures déjà faites sont jetées. « Abandonnabilité » aurait peut-être été un meilleur nom.' },
          quote: { en: 'if a transaction was aborted, the application can be sure that it didn’t change anything, so it can safely be retried', fr: 'si une transaction a été abandonnée, l’application peut être sûre qu’elle n’a rien changé, elle peut donc réessayer sans risque' } },
        { group: { en: 'The letters', fr: 'Les lettres' }, p: 225,
          label: { en: 'C: this one is your job', fr: 'C : celle-ci dépend de vous' },
          text: { en: 'The database can check a few kinds of rules, such as unique values or foreign keys. In general, only your application knows what is valid.', fr: 'La base sait vérifier quelques règles, comme l’unicité ou les clés étrangères. En général, seule votre application sait ce qui est valide.' },
          quote: { en: 'if you write bad data that violates your invariants, the database can’t stop you', fr: 'si vous écrivez de mauvaises données qui violent vos invariants, la base ne peut pas vous en empêcher' } },
        { group: { en: 'The letters', fr: 'Les lettres' }, p: 225,
          label: { en: 'I: as if one at a time', fr: 'I : comme si on passait un par un' },
          text: { en: 'That is the textbook meaning, called serializability. In practice it is rarely used, because it slows things down. Oracle’s “serializable” level is actually something weaker.', fr: 'C’est la définition des manuels, la sérialisabilité. En pratique elle est rarement utilisée, car elle ralentit. Le niveau « serializable » d’Oracle est en réalité plus faible.' },
          quote: { en: 'each transaction can pretend that it is the only transaction running on the entire database', fr: 'chaque transaction peut faire comme si elle était la seule à s’exécuter sur toute la base' } },
        { group: { en: 'The letters', fr: 'Les lettres' }, p: 227,
          label: { en: 'D: use several safety nets', fr: 'D : plusieurs filets de sécurité' },
          text: { en: 'Disks fail, a bug can crash every replica at once, and an unpowered SSD can start losing data within a few weeks. Combine disk, replicas and backups.', fr: 'Les disques lâchent, un bug peut faire tomber toutes les répliques à la fois, et un SSD débranché peut commencer à perdre des données en quelques semaines. Combinez disque, répliques et sauvegardes.' },
          quote: { en: 'In practice, there is no one technique that can provide absolute guarantees.', fr: 'En pratique, aucune technique ne peut à elle seule offrir de garantie absolue.' } },
      ],
      scene: {
        title: { en: 'Press each letter to see what it promises', fr: 'Appuyez sur chaque lettre pour voir ce qu’elle promet' },
        setup(s) {
          const a = s.user(14, 24, 'Client 1'), b = s.user(14, 160, 'Client 2');
          const db = s.db(196, 50, 144, 130);
          s.line(a, db); s.line(b, db);
          const show = (n, x = '') => db.say({ en: `Counter\n${n}\n${x && x.en}`, fr: `Compteur\n${n}\n${x && x.fr}` });
          const reset = () => { show(42); db.cls('bad', false).cls('good', false).cls('off', false); };
          reset();
          s.say({ en: 'A counter holds 42. Try each letter.', fr: 'Un compteur vaut 42. Essayez chaque lettre.' });
          s.button({ en: 'A: atomicity', fr: 'A : atomicité' }, async () => {
            reset();
            await s.fly(a, db, { en: 'write 1', fr: 'écrit 1' }, 700); show(43, { en: '(not final)', fr: '(provisoire)' });
            await s.fly(a, db, { en: 'write 2', fr: 'écrit 2' }, 700); db.cls('bad'); show('?', { en: 'crash!', fr: 'crash !' });
            s.say({ en: 'Two writes were planned. The second one fails.', fr: 'Deux écritures étaient prévues. La seconde échoue.' });
            await s.wait(1400); reset(); db.cls('good');
            s.say({ en: 'The first write is undone too. Nothing happened, so the client can safely try again.', fr: 'La première est annulée aussi. Rien ne s’est passé : le client peut réessayer sans risque.' });
          });
          s.button({ en: 'C: consistency', fr: 'C : cohérence' }, async () => {
            reset(); await s.fly(a, db, '-999'); show(-999, { en: 'saved', fr: 'enregistré' });
            s.say({ en: 'Your rule says “never below zero”, but nobody told the database. It saves the bad value. This letter depends on **your code**.', fr: 'Votre règle dit « jamais sous zéro », mais personne ne l’a dit à la base. Elle enregistre la mauvaise valeur. Cette lettre dépend de **votre code**.' });
          });
          s.button({ en: 'I: isolation', fr: 'I : isolation' }, async () => {
            reset(); await Promise.all([s.fly(a, db, '+1', 800), s.fly(b, db, '+1', 1100)]);
            show(43); await s.wait(700); show(44); db.cls('good');
            s.say({ en: 'Both add 1 at the same moment. The result is the same as if they had taken turns: 44.', fr: 'Les deux ajoutent 1 au même moment. Le résultat est le même que s’ils étaient passés l’un après l’autre : 44.' });
          });
          s.button({ en: 'D: durability', fr: 'D : durabilité' }, async () => {
            reset(); await s.fly(a, db, '+1', 700); show(43); await s.fly(db, a, 'commit', 700);
            db.cls('off'); s.say({ en: 'Committed. Then the database crashes.', fr: 'Validé. Puis la base plante.' }); await s.wait(1300);
            db.cls('off', false).cls('good');
            s.say({ en: 'It restarts, and 43 is still there. A promise worth a lot, though never absolutely perfect.', fr: 'Elle redémarre, et 43 est toujours là. Une promesse précieuse, mais jamais absolument parfaite.' });
          });
        },
      },
      quiz: {
        q: { en: 'What does atomicity in ACID protect you from?', fr: 'De quoi l’atomicité, dans ACID, vous protège-t-elle ?' },
        options: [{ en: 'Two clients changing the same record at once', fr: 'Deux clients qui modifient le même enregistrement en même temps' }, { en: 'Losing committed data in a crash', fr: 'La perte de données validées lors d’un crash' }, { en: 'Being left with half of your changes after a failure', fr: 'Se retrouver avec la moitié de ses modifications après un échec' }],
        answer: 2,
        why: { en: 'It is about failing partway through. Several clients at once is the job of isolation, and keeping committed data is durability.', fr: 'Elle concerne l’échec en cours de route. Plusieurs clients à la fois, c’est l’isolation, et garder les données validées, c’est la durabilité.' },
      },
      cards: [
        { id: 'c-odd', q: { en: 'Why does the book say the C does not really belong in ACID?', fr: 'Pourquoi le livre dit-il que le C n’a pas vraiment sa place dans ACID ?' }, a: { en: 'Atomicity, isolation and durability are properties of the database. Consistency depends on rules that only the application knows.', fr: 'Atomicité, isolation et durabilité sont des propriétés de la base. La cohérence dépend de règles que seule l’application connaît.' } },
        { id: 'claims', q: { en: 'A vendor says “ACID compliant”. What should you ask?', fr: 'Un éditeur annonce « conforme ACID ». Que faut-il demander ?' }, a: { en: 'Exactly which guarantees, above all which isolation level. The word means different things in different databases.', fr: 'Quelles garanties exactement, et surtout quel niveau d’isolation. Le mot change de sens d’une base à l’autre.' } },
        { id: 'disk-replica', q: { en: 'Is writing to disk or copying to replicas the safer way to keep data?', fr: 'Pour garder les données, vaut-il mieux écrire sur disque ou copier sur des répliques ?' }, a: { en: 'Neither is perfect. Each fails in its own way, so use both, along with backups.', fr: 'Aucun n’est parfait. Chacun a ses propres faiblesses : utilisez les deux, avec des sauvegardes.' } },
      ],
    },
    {
      id: 'all-or-nothing', p: [228, 232],
      parent: 'acid-promises', link: { en: 'in practice, with several writes', fr: 'en pratique, avec plusieurs écritures' },
      title: { en: 'Several changes, one single step', fr: 'Plusieurs modifications, un seul geste' },
      line: {
        en: 'When two pieces of data must agree, change them in **one transaction**. If it fails, **try again**, but with care.',
        fr: 'Quand deux données doivent être d’accord, modifiez-les dans **une transaction**. Si elle échoue, **réessayez**, mais avec prudence.',
      },
      story: {
        en: ['You have a box of letters and a sign that says “unread: 0”. A letter arrives. Two things to do: put it in the box, change the sign.',
          'If someone looks between the two, they see a letter and a sign that says zero. If you are called away between the two, the sign stays wrong **for good**.',
          'So you close the curtain, do both, and open it again. Nobody sees the middle. And if something goes wrong, you put everything back.'],
        fr: ['Vous avez une boîte à lettres et un panneau « non lues : 0 ». Une lettre arrive. Deux gestes : la mettre dans la boîte, changer le panneau.',
          'Si quelqu’un regarde entre les deux, il voit une lettre et un panneau qui dit zéro. Si on vous appelle entre les deux, le panneau reste faux **pour de bon**.',
          'Alors vous tirez le rideau, faites les deux gestes, et rouvrez. Personne ne voit le milieu. Et si quelque chose tourne mal, vous remettez tout comme avant.'],
      },
      terms: ['transaction', 'atomicity', 'isolation', 'commit-abort', 'compare-and-set'],
      ideas: [
        { group: { en: 'More than one object', fr: 'Plus d’un objet' }, p: 228,
          label: { en: 'See all of it, or none of it', fr: 'Tout voir, ou ne rien voir' },
          text: { en: 'In the book’s mail example, a reader sees the new email while the unread counter still says zero. Isolation hides that halfway point.', fr: 'Dans l’exemple de messagerie du livre, un lecteur voit le nouvel e-mail alors que le compteur dit encore zéro. L’isolation cache cet état intermédiaire.' },
          quote: { en: 'another transaction should see either all or none of those writes, but not some subset', fr: 'une autre transaction doit voir toutes ces écritures ou aucune, mais pas une partie' } },
        { group: { en: 'More than one object', fr: 'Plus d’un objet' }, p: 231,
          label: { en: 'When you need it', fr: 'Quand vous en avez besoin' },
          text: { en: 'Rows that refer to one another, information copied in several documents, secondary indexes. You can do without transactions, but handling errors becomes much harder.', fr: 'Des lignes qui se réfèrent les unes aux autres, une information copiée dans plusieurs documents, des index secondaires. On peut s’en passer, mais gérer les erreurs devient bien plus difficile.' },
          quote: { en: 'in many other cases writes to several different objects need to be coordinated', fr: 'dans beaucoup d’autres cas, les écritures sur plusieurs objets différents doivent être coordonnées' } },
        { group: { en: 'Just one object', fr: 'Un seul objet' }, p: 230,
          label: { en: 'Almost always protected', fr: 'Presque toujours protégé' },
          text: { en: 'Nearly every storage engine tries to make sure you never see half a document. A log helps after a crash, a lock keeps others away.', fr: 'Presque tous les moteurs de stockage cherchent à garantir qu’on ne voie jamais la moitié d’un document. Un journal sert après un crash, un verrou tient les autres à distance.' },
          quote: { en: 'storage engines almost universally aim to provide atomicity and isolation on the level of a single object', fr: 'les moteurs de stockage visent presque tous l’atomicité et l’isolation au niveau d’un seul objet' } },
        { group: { en: 'Just one object', fr: 'Un seul objet' }, p: 230,
          label: { en: 'Do not call that a transaction', fr: 'N’appelez pas cela une transaction' },
          text: { en: '“Lightweight transactions” are often marketing words for operations on one object. The real thing groups several operations on several objects.', fr: 'Les « transactions légères » sont souvent un mot de marketing pour des opérations sur un seul objet. La vraie regroupe plusieurs opérations sur plusieurs objets.' },
          quote: { en: 'A transaction is usually understood as a mechanism for grouping multiple operations on multiple objects into one unit of execution.', fr: 'On entend en général par transaction un mécanisme qui regroupe plusieurs opérations sur plusieurs objets en une seule unité d’exécution.' } },
        { group: { en: 'When it fails', fr: 'Quand ça échoue' }, p: 232,
          label: { en: 'Retry: that is what aborts are for', fr: 'Réessayer : les abandons servent à cela' },
          text: { en: 'Yet popular tools such as Rails’s ActiveRecord and Django do not retry. The user gets an error and loses what they typed.', fr: 'Pourtant, des outils populaires comme ActiveRecord de Rails et Django ne réessaient pas. L’utilisateur reçoit une erreur et perd sa saisie.' },
          quote: { en: 'the whole point of aborts is to enable safe retries', fr: 'tout l’intérêt des abandons est de permettre de réessayer sans risque' } },
        { group: { en: 'When it fails', fr: 'Quand ça échoue' }, p: 232,
          label: { en: 'Retry wisely', fr: 'Réessayer intelligemment' },
          text: { en: 'The first try may have worked without your knowing. Overload gets worse if everyone retries. A broken rule will fail again. And emails already sent cannot be undone.', fr: 'Le premier essai a peut-être réussi à votre insu. Une surcharge empire si tout le monde réessaie. Une règle violée échouera encore. Et un e-mail parti ne s’annule pas.' },
          quote: { en: 'you can limit the number of retries, use exponential backoff, and handle overload-related errors differently from other errors', fr: 'vous pouvez limiter le nombre d’essais, espacer les essais de façon exponentielle et traiter les erreurs de surcharge différemment des autres' } },
      ],
      scene: {
        title: { en: 'A new email and its unread counter', fr: 'Un nouvel e-mail et son compteur de non-lus' },
        setup(s) {
          const sender = s.user(12, 92, { en: 'Sender', fr: 'Envoi' }), reader = s.user(314, 92, { en: 'Reader', fr: 'Lecteur' });
          const frame = s.box(108, 30, 144, 180);
          const mail = s.box(120, 44, 120, 64), count = s.box(120, 130, 120, 64);
          let tx = false;
          const mode = s.text(180, 15, '');
          const draw = (m, c) => { mail.say({ en: `Mailbox\n${m} unread`, fr: `Boîte\n${m} non lu` }); count.say({ en: `Counter\n${c}`, fr: `Compteur\n${c}` }); };
          const label = () => { mode.say({ en: `Transaction: ${tx ? 'on' : 'off'}`, fr: `Transaction : ${tx ? 'oui' : 'non'}` }); frame.cls('good', tx); };
          const clean = () => { draw(0, 0); [mail, count].forEach(x => x.cls('bad', false).cls('off', false)); };
          label(); clean();
          s.say({ en: 'Two writes for one email. First try **without** a transaction.', fr: 'Deux écritures pour un e-mail. Essayez d’abord **sans** transaction.' });
          s.button({ en: 'Transaction on / off', fr: 'Transaction oui / non' }, async () => { tx = !tx; label(); clean(); s.say(tx ? { en: 'Both writes now belong to one transaction.', fr: 'Les deux écritures font maintenant partie d’une même transaction.' } : { en: 'Each write stands alone.', fr: 'Chaque écriture est isolée.' }); });
          s.button({ en: 'Deliver an email', fr: 'Livrer un e-mail' }, async () => {
            clean();
            await s.fly(sender, mail, { en: 'email', fr: 'e-mail' }, 700); draw(1, 0); if (tx) mail.cls('off');
            await Promise.all([s.fly(mail, reader, tx ? '0' : '1', 800), s.fly(count, reader, '0', 800)]);
            s.say(tx ? { en: 'The reader looks too early. The change is still hidden: no mail, counter at 0. That agrees.', fr: 'Le lecteur regarde trop tôt. Le changement est encore caché : pas de mail, compteur à 0. C’est cohérent.' }
              : { en: 'The reader looks too early and sees **1 unread email** but a counter at **0**. Strange!', fr: 'Le lecteur regarde trop tôt et voit **1 e-mail non lu** mais un compteur à **0**. Étrange !' });
            await s.wait(1200); await s.fly(sender, count, '+1', 700); draw(1, 1); mail.cls('off', false);
            s.say(tx ? { en: 'The early reader saw no mail and a counter at 0, which agrees. Then the commit showed both changes at once.', fr: 'Le lecteur pressé a vu zéro mail et un compteur à 0 : c’est cohérent. Puis le commit a montré les deux changements d’un coup.' }
              : { en: 'The early reader saw **1 unread email** and a counter at **0**. The counter only caught up afterwards.', fr: 'Le lecteur pressé a vu **1 e-mail non lu** et un compteur à **0**. Le compteur ne s’est mis à jour qu’après.' });
          });
          s.button({ en: 'Deliver, but fail halfway', fr: 'Livrer, mais échouer au milieu' }, async () => {
            clean();
            await s.fly(sender, mail, { en: 'email', fr: 'e-mail' }, 700); draw(1, 0);
            await s.fly(sender, count, '+1', 700); count.cls('bad'); await s.wait(700);
            if (tx) { clean(); s.say({ en: 'The counter failed, so the email was rolled back too. Both agree, and you can retry.', fr: 'Le compteur a échoué, donc l’e-mail est annulé aussi. Les deux sont d’accord, et on peut réessayer.' }); }
            else { mail.cls('bad'); s.say({ en: 'The email is there, the counter never moved. They are now out of sync.', fr: 'L’e-mail est là, le compteur n’a pas bougé. Ils ne sont plus d’accord.' }); }
          });
        },
      },
      quiz: {
        q: { en: 'Which error is worth retrying?', fr: 'Quelle erreur vaut la peine d’être réessayée ?' },
        options: [{ en: 'The transaction was aborted because of a deadlock', fr: 'La transaction a été abandonnée à cause d’un interblocage' }, { en: 'The username breaks a uniqueness rule', fr: 'Le nom d’utilisateur viole une règle d’unicité' }, { en: 'Any error: aborted transactions are always safe to retry', fr: 'N’importe laquelle : réessayer est toujours sans risque' }],
        answer: 0,
        why: { en: 'A deadlock is temporary. A broken rule would fail again. And a retry can still do the work twice, if the first attempt succeeded and only the reply was lost.', fr: 'Un interblocage est temporaire. Une règle violée échouerait encore. Et réessayer peut faire le travail deux fois, si le premier essai avait réussi et que seule la réponse s’est perdue.' },
      },
      cards: [
        { id: 'multi-put', q: { en: 'A store offers a “multi-put” that writes several keys at once. Is that a transaction?', fr: 'Une base propose un « multi-put » qui écrit plusieurs clés d’un coup. Est-ce une transaction ?' }, a: { en: 'Not necessarily. It may succeed for some keys and fail for others, leaving a partial update.', fr: 'Pas forcément. Il peut réussir pour certaines clés et échouer pour d’autres, et laisser une mise à jour partielle.' } },
        { id: 'twice', q: { en: 'How can retrying a failed transaction execute it twice?', fr: 'Comment réessayer une transaction « échouée » peut-il l’exécuter deux fois ?' }, a: { en: 'It had committed, but the network failed before the client heard. You need a way to detect duplicates in the application.', fr: 'Elle avait été validée, mais le réseau a lâché avant que le client le sache. Il faut détecter les doublons dans l’application.' } },
        { id: 'both-letters', q: { en: 'In the email example, which bug does isolation prevent, and which one does atomicity prevent?', fr: 'Dans l’exemple de l’e-mail, quel bug l’isolation évite-t-elle, et lequel l’atomicité ?' }, a: { en: 'Isolation: a reader seeing the email before the counter changes. Atomicity: the email staying although the counter update failed.', fr: 'Isolation : un lecteur voit l’e-mail avant le changement du compteur. Atomicité : l’e-mail reste alors que la mise à jour du compteur a échoué.' } },
      ],
    },
    {
      id: 'reading-committed-data', p: [233, 237],
      link: { en: 'but isolation is often weak', fr: 'mais l’isolation est souvent faible' },
      title: { en: 'Read committed: never touch unfinished work', fr: 'Read committed : ne jamais toucher au travail en cours' },
      line: {
        en: 'The basic level of isolation, and a common default: you only **see** committed data, and you only **overwrite** committed data.',
        fr: 'Le niveau d’isolation de base, souvent réglé par défaut : vous ne **voyez** que des données validées, et vous n’**écrasez** que des données validées.',
      },
      story: {
        en: ['A painter works behind a sheet. Until she says “done”, visitors see the **old** picture. That is no dirty reads.',
          'And nobody else may paint on her canvas until she has finished. They wait their turn. That is no dirty writes.',
          'It is a good, simple rule. But it only protects while the paint is wet. Later we will meet the tricks it cannot stop.'],
        fr: ['Une peintre travaille derrière un drap. Tant qu’elle n’a pas dit « fini », les visiteurs voient l’**ancien** tableau. C’est l’absence de lecture sale.',
          'Et personne d’autre ne peut peindre sur sa toile avant qu’elle ait terminé. On attend son tour. C’est l’absence d’écriture sale.',
          'C’est une règle simple et utile. Mais elle ne protège que tant que la peinture est fraîche. Nous verrons plus loin les pièges qu’elle n’arrête pas.'],
      },
      terms: ['read-committed', 'dirty-read', 'dirty-write', 'race-condition'],
      ideas: [
        { group: { en: 'Why weak isolation exists', fr: 'Pourquoi une isolation faible' }, p: 233,
          label: { en: 'Full safety costs speed', fr: 'La sécurité totale coûte en vitesse' },
          text: { en: 'So many databases use weaker levels that stop only some problems. Even databases called “ACID” do.', fr: 'Beaucoup de bases utilisent donc des niveaux plus faibles, qui n’arrêtent que certains problèmes. Même des bases dites « ACID ».' },
          quote: { en: 'It’s therefore common for systems to use weaker levels of isolation, which protect against some concurrency issues, but not all.', fr: 'Il est donc courant que les systèmes utilisent des niveaux d’isolation plus faibles, qui protègent contre certains problèmes de concurrence, mais pas tous.' } },
        { group: { en: 'Why weak isolation exists', fr: 'Pourquoi une isolation faible' }, p: 233,
          label: { en: 'These bugs cost real money', fr: 'Ces bugs coûtent de l’argent réel' },
          text: { en: 'They have led to financial losses, audits and corrupted customer data. And tests rarely find them, since they need unlucky timing.', fr: 'Ils ont entraîné des pertes financières, des audits et des données clients corrompues. Et les tests les trouvent rarement, car il faut tomber sur le mauvais moment.' },
          quote: { en: 'Concurrency bugs caused by weak transaction isolation are not just a theoretical problem.', fr: 'Les bugs de concurrence dus à une isolation faible ne sont pas qu’un problème théorique.' } },
        { group: { en: 'The two promises', fr: 'Les deux promesses' }, p: 234,
          label: { en: 'No dirty reads', fr: 'Pas de lecture sale' },
          text: { en: 'Others see your writes only when you commit, and then all at once. They never see something that may be undone later.', fr: 'Les autres ne voient vos écritures qu’au commit, et toutes d’un coup. Ils ne voient jamais une chose qui pourrait être annulée.' },
          quote: { en: 'you will only see data that has been committed (no dirty reads)', fr: 'vous ne verrez que des données validées (pas de lecture sale)' } },
        { group: { en: 'The two promises', fr: 'Les deux promesses' }, p: 235,
          label: { en: 'No dirty writes', fr: 'Pas d’écriture sale' },
          text: { en: 'Without this, two buyers can each win half of a sale: one gets the car, the other the invoice.', fr: 'Sans cela, deux acheteurs peuvent gagner chacun la moitié d’une vente : l’un a la voiture, l’autre la facture.' },
          quote: { en: 'the sale is awarded to Bob (because he performs the winning update to the listings table), but the invoice is sent to Alice', fr: 'la vente est attribuée à Bob (car sa mise à jour l’emporte dans la table des annonces), mais la facture est envoyée à Alice' } },
        { group: { en: 'How it is built', fr: 'Comment c’est fait' }, p: [236, 237],
          label: { en: 'Lock for writers, old copy for readers', fr: 'Un verrou pour écrire, l’ancienne copie pour lire' },
          text: { en: 'A writer holds a lock on the row until the end. Making readers wait too would let one long write block many reads, so most databases just give them the old value.', fr: 'Celui qui écrit garde un verrou sur la ligne jusqu’à la fin. Faire aussi attendre les lecteurs laisserait une longue écriture bloquer beaucoup de lectures. La plupart des bases leur donnent donc l’ancienne valeur.' },
          quote: { en: 'the database remembers both the old committed value and the new value', fr: 'la base retient à la fois l’ancienne valeur validée et la nouvelle' } },
        { group: { en: 'How it is built', fr: 'Comment c’est fait' }, p: 236,
          label: { en: 'A very common default', fr: 'Un réglage par défaut très répandu' },
          text: { en: 'Oracle 11g, PostgreSQL, SQL Server 2012 and MemSQL among others. But it does not stop two people from each adding 1 to a counter and losing one of the two.', fr: 'Oracle 11g, PostgreSQL, SQL Server 2012 et MemSQL, entre autres. Mais cela n’empêche pas deux personnes d’ajouter 1 à un compteur et d’en perdre un.' },
          quote: { en: 'Read committed is a very popular isolation level.', fr: 'Read committed est un niveau d’isolation très répandu.' } },
      ],
      scene: {
        title: { en: 'Alice and Bob buy the same used car', fr: 'Alice et Bob achètent la même voiture d’occasion' },
        setup(s) {
          const alice = s.user(14, 24, 'Alice'), bob = s.user(14, 158, 'Bob');
          const list = s.db(228, 18, 122, 76), inv = s.db(228, 146, 122, 76);
          const set = (l, i) => { list.say({ en: `Car sold to\n${l}`, fr: `Vendue à\n${l}` }); inv.say({ en: `Invoice for\n${i}`, fr: `Facture pour\n${i}` }); };
          const lock = s.text(120, 120, '');
          const clean = () => { set('...', '...'); lock.say(''); [list, inv].forEach(x => x.cls('bad', false).cls('good', false)); };
          clean();
          s.say({ en: 'Buying takes two writes: the listing and the invoice. Both people click at once.', fr: 'Acheter demande deux écritures : l’annonce et la facture. Les deux cliquent en même temps.' });
          s.button({ en: 'Allow dirty writes', fr: 'Autoriser les écritures sales' }, async () => {
            clean();
            await s.fly(alice, list, 'Alice', 700); set('Alice', '...');
            await s.fly(bob, list, 'Bob', 700); set('Bob', '...');
            await s.fly(bob, inv, 'Bob', 700); set('Bob', 'Bob');
            await s.fly(alice, inv, 'Alice', 700); set('Bob', 'Alice');
            list.cls('bad'); inv.cls('bad');
            s.say({ en: 'Bob gets the car, Alice gets the bill. The two purchases were mixed up.', fr: 'Bob a la voiture, Alice reçoit la facture. Les deux achats se sont mélangés.' });
          });
          s.button({ en: 'Read committed', fr: 'Read committed' }, async () => {
            clean();
            await s.fly(alice, list, 'Alice', 600); set('Alice', '...'); lock.say({ en: 'locked by Alice', fr: 'verrou : Alice' });
            await s.fly(bob, lock, 'Bob', 500);
            s.say({ en: 'Bob must wait: Alice has written here and is not finished.', fr: 'Bob doit attendre : Alice a écrit ici et n’a pas fini.' });
            await s.fly(alice, inv, 'Alice', 700); set('Alice', 'Alice'); lock.say({ en: 'Alice commits', fr: 'Alice valide' }); await s.wait(500);
            await s.fly(bob, list, 'Bob', 600); set('Bob', 'Alice'); await s.fly(bob, inv, 'Bob', 500); set('Bob', 'Bob'); lock.say({ en: 'Bob commits', fr: 'Bob valide' });
            list.cls('good'); inv.cls('good');
            s.say({ en: 'Alice finished first, then Bob replaced both. The car and the invoice agree.', fr: 'Alice a fini, puis Bob a tout remplacé. La voiture et la facture sont d’accord.' });
          });
          s.button({ en: 'Read during a purchase', fr: 'Lire pendant un achat' }, async () => {
            clean();
            await s.fly(alice, list, 'Alice', 600); lock.say({ en: 'not committed yet', fr: 'pas encore validé' });
            await s.fly(bob, list, '?', 600); await s.fly(list, bob, { en: 'free', fr: 'libre' }, 600);
            s.say({ en: 'Bob only reads. Alice has not committed, so he gets the **old** value, without waiting.', fr: 'Bob ne fait que lire. Alice n’a pas validé : il reçoit l’**ancienne** valeur (libre), sans attendre.' });
            await s.wait(1300); await s.fly(alice, inv, 'Alice', 600); set('Alice', 'Alice'); lock.say({ en: 'Alice commits', fr: 'Alice valide' });
            s.say({ en: 'Before the commit, Bob got the **old** value without waiting. Now that Alice has committed, everyone sees both changes.', fr: 'Avant la validation, Bob a reçu l’**ancienne** valeur sans attendre. Maintenant qu’Alice a validé, tout le monde voit les deux changements.' });
          });
        },
      },
      quiz: {
        q: { en: 'Under read committed, a row is being changed by an unfinished transaction. You want to read it. What do most databases do?', fr: 'En read committed, une ligne est modifiée par une transaction non terminée. Vous voulez la lire. Que font la plupart des bases ?' },
        options: [{ en: 'Make you wait until it finishes', fr: 'Elles vous font attendre la fin' }, { en: 'Give you the old committed value', fr: 'Elles vous donnent l’ancienne valeur validée' }, { en: 'Give you the new value', fr: 'Elles vous donnent la nouvelle valeur' }],
        answer: 1,
        why: { en: 'Making readers wait would let one slow write hold up many reads. And the new value might still be rolled back.', fr: 'Faire attendre les lecteurs laisserait une écriture lente bloquer beaucoup de lectures. Et la nouvelle valeur pourrait encore être annulée.' },
      },
      cards: [
        { id: 'two', q: { en: 'What two things does read committed forbid?', fr: 'Quelles sont les deux choses qu’interdit read committed ?' }, a: { en: 'Dirty reads (seeing uncommitted data) and dirty writes (overwriting uncommitted data).', fr: 'Les lectures sales (voir des données non validées) et les écritures sales (écraser des données non validées).' } },
        { id: 'testing', q: { en: 'Why do tests rarely catch concurrency bugs?', fr: 'Pourquoi les tests attrapent-ils rarement les bugs de concurrence ?' }, a: { en: 'They only appear with unlucky timing, may be very rare, and are hard to reproduce.', fr: 'Ils n’apparaissent qu’au mauvais moment, peuvent être très rares et sont difficiles à reproduire.' } },
        { id: 'counter', q: { en: 'Two clients each read 42 and write 43. Why does read committed not prevent this?', fr: 'Deux clients lisent 42 et écrivent 43. Pourquoi read committed ne l’empêche-t-il pas ?' }, a: { en: 'The second write comes after the first has committed, so it is not a dirty write. It is a lost update.', fr: 'La seconde écriture arrive après la validation de la première : ce n’est pas une écriture sale, mais une mise à jour perdue.' } },
      ],
    },
    {
      id: 'alice-missing-money', kind: 'case', p: [237, 238],
      parent: 'reading-committed-data', link: { en: 'readers can still be fooled', fr: 'un lecteur peut encore être trompé' },
      title: { en: 'Alice’s bank account is $100 short', fr: 'Il manque 100 $ sur les comptes d’Alice' },
      line: {
        en: 'Every number she saw was true, just not **at the same moment**.',
        fr: 'Chaque chiffre qu’elle a vu était vrai, mais pas **au même moment**.',
      },
      story: {
        en: ['The book’s example. Alice has $1,000, split into two accounts of $500. The bank’s database uses **read committed**.',
          'She opens her accounts at the very moment a transfer moves $100 from account 2 to account 1. She reads account 1 **before** the money arrives: $500. She reads account 2 **after** it has left: $400.',
          'Total: **$900**. $100 seems to have vanished. Yet each value had been committed when she read it, so read committed allows this. It is called **read skew**.',
          'For Alice it is only a scare: a few seconds later, she will most likely see the right figures. For a **backup** it is serious. Copying a large database can take hours while writes continue. Restore that copy, and the missing money is missing for good. Long analytic queries and integrity checks can return nonsense for the same reason.'],
        fr: ['L’exemple du livre. Alice a 1 000 $, répartis sur deux comptes de 500 $. La base de la banque est en **read committed**.',
          'Elle ouvre ses comptes à l’instant même où un virement déplace 100 $ du compte 2 vers le compte 1. Elle lit le compte 1 **avant** l’arrivée de l’argent : 500 $. Elle lit le compte 2 **après** son départ : 400 $.',
          'Total : **900 $**. 100 $ semblent avoir disparu. Pourtant, chaque valeur était validée quand elle l’a lue : read committed le permet donc. Cela s’appelle un **read skew**.',
          'Pour Alice, ce n’est qu’une frayeur : quelques secondes plus tard, elle verra très probablement les bons chiffres. Pour une **sauvegarde**, c’est grave. Copier une grande base peut prendre des heures, pendant que les écritures continuent. Si l’on restaure cette copie, l’argent manquant l’est pour de bon. De longues requêtes d’analyse et des contrôles d’intégrité peuvent aussi donner des résultats absurdes.'],
      },
      terms: ['read-skew', 'read-committed', 'snapshot-isolation'],
      ideas: [
        { group: { en: 'What happened', fr: 'Ce qui s’est passé' }, p: 238,
          label: { en: 'Two true readings, one false picture', fr: 'Deux lectures vraies, une image fausse' },
          text: { en: 'She looked at two parts of the database at two different times. No dirty data was involved.', fr: 'Elle a regardé deux parties de la base à deux moments différents. Aucune donnée sale en cause.' },
          quote: { en: 'the account balances that Alice saw were indeed committed at the time when she read them', fr: 'les soldes qu’Alice a vus étaient bien validés au moment où elle les a lus' } },
        { group: { en: 'Why it matters', fr: 'Pourquoi c’est important' }, p: 238,
          label: { en: 'In a backup, it becomes permanent', fr: 'Dans une sauvegarde, cela devient définitif' },
          text: { en: 'One part of the copy is older than another. Restoring it brings the mismatch back to life.', fr: 'Une partie de la copie est plus ancienne qu’une autre. La restaurer redonne vie au décalage.' },
          quote: { en: 'the inconsistencies (such as disappearing money) become permanent', fr: 'les incohérences (comme l’argent qui disparaît) deviennent permanentes' } },
        { group: { en: 'The fix', fr: 'La solution' }, p: 238,
          label: { en: 'Read from a frozen picture', fr: 'Lire dans une photo figée' },
          text: { en: 'With snapshot isolation, all of Alice’s reads would come from one single moment: $500 and $500.', fr: 'Avec l’isolation par instantané, toutes les lectures d’Alice viendraient d’un seul et même moment : 500 $ et 500 $.' },
          quote: { en: 'each transaction reads from a consistent snapshot of the database', fr: 'chaque transaction lit dans un instantané cohérent de la base' } },
      ],
      scene: {
        title: { en: 'Alice reads her two accounts during a transfer', fr: 'Alice lit ses deux comptes pendant un virement' },
        setup(s) {
          const alice = s.user(16, 92, 'Alice');
          const a1 = s.db(150, 16, 112, 72), a2 = s.db(150, 152, 112, 72);
          const move = s.box(286, 98, 68, 44, { en: 'Transfer\n$100', fr: 'Virement\n100 $' });
          const m = v => ({ en: `$${v}`, fr: `${v} $` });
          const set = (o, n, v) => o.say({ en: `Account ${n}\n$${v}`, fr: `Compte ${n}\n${v} $` });
          set(a1, 1, 500); set(a2, 2, 500);
          const sum = s.text(82, 180, ''), tell = (en, fr) => sum.say({ en, fr });
          s.steps([
            { say: { en: 'Alice has $1,000 in two accounts. She asks for account 1 first.', fr: 'Alice a 1 000 $ sur deux comptes. Elle demande d’abord le compte 1.' }, run: async () => { await s.fly(alice, a1, '?', 600); await s.fly(a1, alice, m(500), 700); tell('$500 + ...', '500 $ + ...'); } },
            { say: { en: 'Right then, a transfer adds $100 to account 1 and takes $100 from account 2. It commits.', fr: 'À cet instant, un virement ajoute 100 $ au compte 1 et retire 100 $ du compte 2. Il est validé.' },
              run: async () => { move.cls('on'); await s.fly(move, a1, '+100', 700); set(a1, 1, 600); await s.fly(move, a2, '-100', 700); set(a2, 2, 400); move.cls('on', false); } },
            { say: { en: 'Alice now reads account 2. She adds up what she saw: **$900**. Where is the rest?', fr: 'Alice lit maintenant le compte 2. Elle additionne ce qu’elle a vu : **900 $**. Où est le reste ?' },
              run: async () => { await s.fly(alice, a2, '?', 600); await s.fly(a2, alice, m(400), 700); tell('$500 + $400\n= $900 ?!', '500 $ + 400 $\n= 900 $ ?!'); } },
            { say: { en: 'If she reloads a few seconds later, the total is right again. A backup that caught this moment would keep the error.', fr: 'Si elle recharge quelques secondes plus tard, le total est juste. Une sauvegarde prise à ce moment garderait l’erreur.' },
              run: async () => { await Promise.all([s.fly(a1, alice, m(600)), s.fly(a2, alice, m(400))]); tell('$600 + $400\n= $1,000', '600 $ + 400 $\n= 1 000 $'); } },
            { say: { en: 'With **snapshot isolation**, the first visit would have shown both accounts as they were when she started.', fr: 'Avec l’**isolation par instantané**, la première visite aurait montré les deux comptes tels qu’ils étaient au départ.' },
              run: async () => { set(a1, 1, 500); set(a2, 2, 500); a1.cls('good'); a2.cls('good'); await Promise.all([s.fly(a1, alice, m(500)), s.fly(a2, alice, m(500))]); tell('$500 + $500\n= $1,000', '500 $ + 500 $\n= 1 000 $'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why did read committed not protect Alice?', fr: 'Pourquoi read committed n’a-t-il pas protégé Alice ?' },
        options: [{ en: 'She saw data that was later rolled back', fr: 'Elle a vu des données annulées ensuite' }, { en: 'The transfer lost $100', fr: 'Le virement a perdu 100 $' }, { en: 'Each value was committed, but they came from different moments', fr: 'Chaque valeur était validée, mais elles venaient de moments différents' }],
        answer: 2,
        why: { en: 'Read committed checks each value on its own. It does not promise that several reads show the same moment.', fr: 'Read committed garantit chaque valeur prise seule. Il ne promet pas que plusieurs lectures montrent le même instant.' },
      },
      cards: [
        { id: 'skew-two-meanings', q: { en: 'What does “skew” mean in read skew, compared with partitioning?', fr: 'Que veut dire « skew » dans read skew, par rapport au partitionnement ?' }, a: { en: 'Here, a timing anomaly. In partitioning, an unbalanced load.', fr: 'Ici, une anomalie de temps. En partitionnement, une charge déséquilibrée.' } },
        { id: 'backup', q: { en: 'Why is read skew worse for a backup than for Alice?', fr: 'Pourquoi le read skew est-il plus grave pour une sauvegarde que pour Alice ?' }, a: { en: 'Alice can reload the page. A backup mixes old and new data, and if you restore it the inconsistency becomes permanent.', fr: 'Alice peut recharger la page. Une sauvegarde mélange ancien et nouveau, et si on la restaure, l’incohérence devient permanente.' } },
      ],
    },
    {
      id: 'frozen-snapshots', p: [238, 242],
      parent: 'alice-missing-money', link: { en: 'the cure: freeze the picture', fr: 'le remède : figer la photo' },
      title: { en: 'Give each transaction its own frozen picture', fr: 'Donner à chaque transaction sa photo figée' },
      line: {
        en: 'Never erase: **add a new version**. Each reader sees the versions that existed when it started.',
        fr: 'On n’efface jamais : on **ajoute une version**. Chaque lecteur voit celles qui existaient à son démarrage.',
      },
      story: {
        en: ['In this classroom, nobody uses an eraser. To change a number, you cross it out, sign your name, and write the new one next to it, signed too.',
          'Everyone gets a ticket number when they walk in. If your ticket is 12, you ignore everything signed 13 or later, including their crossings out. For you, the old number still stands.',
          'So those who read never disturb those who write. And once nobody needs the old numbers, the cleaner wipes them away.'],
        fr: ['Dans cette classe, personne n’utilise de gomme. Pour changer un nombre, on le barre, on signe, et on écrit le nouveau à côté, signé lui aussi.',
          'Chacun reçoit un ticket numéroté en entrant. Avec le ticket 12, vous ignorez tout ce qui est signé 13 ou plus, même leurs ratures. Pour vous, l’ancien nombre tient toujours.',
          'Ceux qui lisent ne dérangent donc jamais ceux qui écrivent. Et quand plus personne n’a besoin des anciens nombres, l’équipe de ménage les efface.'],
      },
      terms: ['snapshot-isolation', 'mvcc', 'read-skew'],
      ideas: [
        { group: { en: 'What you get', fr: 'Ce que vous obtenez' }, p: 239,
          label: { en: 'Readers and writers do not block', fr: 'Lire et écrire ne se bloquent pas' },
          text: { en: 'Long reads such as backups and analytics can run while writes go on normally. Two writers on the same object still wait for each other.', fr: 'De longues lectures, comme une sauvegarde ou une analyse, tournent pendant que les écritures continuent. Deux écritures sur le même objet s’attendent toujours.' },
          quote: { en: 'readers never block writers, and writers never block readers', fr: 'les lecteurs ne bloquent jamais les écrivains, et les écrivains ne bloquent jamais les lecteurs' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 239,
          label: { en: 'Several versions side by side', fr: 'Plusieurs versions côte à côte' },
          text: { en: 'Each transaction gets an ever-growing number, and everything it writes carries that number.', fr: 'Chaque transaction reçoit un numéro toujours croissant, et tout ce qu’elle écrit porte ce numéro.' },
          quote: { en: 'The database must potentially keep several different committed versions of an object', fr: 'La base doit potentiellement garder plusieurs versions validées différentes d’un objet' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 240,
          label: { en: 'An update is a delete plus a create', fr: 'Modifier, c’est supprimer puis créer' },
          text: { en: 'The old row is only marked as deleted. A cleanup process removes it once no transaction can need it.', fr: 'L’ancienne ligne est seulement marquée comme supprimée. Un nettoyage l’enlève quand plus aucune transaction ne peut en avoir besoin.' },
          quote: { en: 'An update is internally translated into a delete and a create.', fr: 'En interne, une mise à jour est traduite en une suppression et une création.' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 241,
          label: { en: 'What you may see', fr: 'Ce que vous pouvez voir' },
          text: { en: 'You ignore writes from transactions that were still running when you started, that were aborted, or that started after you. Everything else is visible.', fr: 'Vous ignorez les écritures des transactions encore en cours à votre démarrage, abandonnées, ou commencées après vous. Tout le reste est visible.' },
          quote: { en: 'the transaction that created the object had already committed', fr: 'la transaction qui a créé l’objet avait déjà été validée' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 242,
          label: { en: 'Another way: copy the tree', fr: 'Autre méthode : copier l’arbre' },
          text: { en: 'CouchDB, Datomic and LMDB never overwrite a page of their B-tree. Each write makes a new root, and each root is a complete snapshot.', fr: 'CouchDB, Datomic et LMDB n’écrasent jamais une page de leur B-tree. Chaque écriture crée une nouvelle racine, et chaque racine est un instantané complet.' },
          quote: { en: 'a particular root is a consistent snapshot of the database at the point in time when it was created', fr: 'une racine donnée est un instantané cohérent de la base au moment où elle a été créée' } },
        { group: { en: 'Trap', fr: 'Piège' }, p: 242,
          label: { en: 'The names are a mess', fr: 'Les noms sont un fouillis' },
          text: { en: 'Oracle calls it “serializable”. PostgreSQL and MySQL call it “repeatable read”. IBM DB2 uses “repeatable read” for serializability. Read the documentation, not the label.', fr: 'Oracle l’appelle « serializable ». PostgreSQL et MySQL, « repeatable read ». IBM DB2 emploie « repeatable read » pour la sérialisabilité. Ne vous fiez pas à l’étiquette.' },
          quote: { en: 'nobody really knows what repeatable read means', fr: 'personne ne sait vraiment ce que repeatable read veut dire' } },
      ],
      scene: {
        title: { en: 'Two versions of each account, and who sees which', fr: 'Deux versions de chaque compte, et qui voit quoi' },
        setup(s) {
          const x = [8, 186];
          s.text(91, 14, { en: 'Account 1', fr: 'Compte 1' }); s.text(269, 14, { en: 'Account 2', fr: 'Compte 2' });
          const old = [3, 5], amount = [600, 400];
          const v1 = x.map(a => s.box(a, 28, 166, 46)), v2 = x.map(a => s.box(a, 84, 166, 46, '', 'off'));
          const t12 = s.box(40, 178, 100, 44, { en: 'Transaction\n12', fr: 'Transaction\n12' }), t14 = s.box(220, 178, 100, 44, { en: 'Transaction\n14', fr: 'Transaction\n14' }, 'off');
          let done = false, ended = false;
          const row = (v, by, del) => ({ en: `$${v}, made by ${by}\n${del ? 'deleted by 13' : 'current'}`, fr: `${v} $, créé par ${by}\n${del ? 'supprimé par 13' : 'actuel'}` });
          const plain = () => [...v1, ...v2].forEach(b => b.cls('good', false));
          const start = () => { done = ended = false; plain(); v1.forEach((b, i) => b.say(row(500, old[i])).cls('off', false)); v2.forEach(b => b.say('').cls('off')); t12.cls('off', false); t14.cls('off'); };
          start();
          s.say({ en: 'Transaction 12 has started. Now let transaction 13 move $100.', fr: 'La transaction 12 a commencé. Laissez maintenant la 13 déplacer 100 $.' });
          const read = async (t, set) => { plain(); await Promise.all(set.map(b => s.fly(t, b, '?', 700))); set.forEach(b => b.cls('good')); };
          s.button({ en: '13 moves $100', fr: 'La 13 déplace 100 $' }, async () => {
            if (done) start();
            await s.wait(300); done = true;
            v1.forEach((b, i) => b.say(row(500, old[i], true)));
            v2.forEach((b, i) => b.cls('off', false).say(row(amount[i], 13)));
            t14.cls('off', false);
            s.say({ en: 'Nothing was erased. The old rows are marked, and new ones are added beside them.', fr: 'Rien n’est effacé. Les anciennes lignes sont marquées, et de nouvelles s’ajoutent à côté.' });
          });
          s.button({ en: '12 reads', fr: 'La 12 lit' }, async () => {
            if (ended) return s.say({ en: 'Transaction 12 is over. Move $100 to start again.', fr: 'La transaction 12 est terminée. Déplacez 100 $ pour recommencer.' });
            await read(t12, v1);
            s.say(done ? { en: '12 ignores all the work of 13, which started later: neither the deletions nor the new rows. It still sees $500 and $500.', fr: 'La 12 ignore tout le travail de la 13, commencée après elle : ni les suppressions, ni les nouvelles lignes. Elle voit toujours 500 $ et 500 $.' }
              : { en: '12 sees $500 and $500.', fr: 'La 12 voit 500 $ et 500 $.' });
          });
          s.button({ en: '14 reads', fr: 'La 14 lit' }, async () => {
            if (!done) return s.say({ en: 'Transaction 14 has not started yet. Let 13 finish first.', fr: 'La transaction 14 n’a pas commencé. Laissez d’abord la 13 finir.' });
            await read(t14, v2);
            s.say({ en: '14 started after 13 committed. It sees $600 and $400. Same database, another moment, and the total is right too.', fr: 'La 14 a commencé après la validation de la 13. Elle voit 600 $ et 400 $. Même base, autre moment, et le total est juste aussi.' });
          });
          s.button({ en: 'End 12, clean up', fr: 'Finir la 12, nettoyer' }, async () => {
            if (!done) return s.say({ en: 'Nothing to clean yet.', fr: 'Rien à nettoyer pour l’instant.' });
            plain(); ended = true; t12.cls('off'); await s.wait(500); v1.forEach(b => b.say('').cls('off'));
            s.say({ en: 'Nobody can need the old rows any more, so they are removed.', fr: 'Plus personne ne peut avoir besoin des anciennes lignes : elles sont supprimées.' });
          });
        },
      },
      quiz: {
        q: { en: 'A backup has been running for an hour under snapshot isolation. Someone changes a row now. What happens?', fr: 'Une sauvegarde tourne depuis une heure avec l’isolation par instantané. Quelqu’un modifie une ligne. Que se passe-t-il ?' },
        options: [{ en: 'The change goes through, and the backup keeps seeing the old version', fr: 'La modification passe, et la sauvegarde voit toujours l’ancienne version' }, { en: 'The change waits until the backup is done', fr: 'La modification attend la fin de la sauvegarde' }, { en: 'The backup includes the new value', fr: 'La sauvegarde contient la nouvelle valeur' }],
        answer: 0,
        why: { en: 'Readers never block writers. A new version is added, and the backup ignores it because it was written after its snapshot.', fr: 'Les lecteurs ne bloquent jamais les écrivains. Une nouvelle version est ajoutée, et la sauvegarde l’ignore car elle est postérieure à son instantané.' },
      },
      cards: [
        { id: 'per-query', q: { en: 'With MVCC, what is the typical difference between read committed and snapshot isolation?', fr: 'Avec MVCC, quelle est la différence typique entre read committed et l’isolation par instantané ?' }, a: { en: 'Read committed takes a new snapshot for each query. Snapshot isolation keeps one for the whole transaction.', fr: 'Read committed prend un nouvel instantané à chaque requête. L’isolation par instantané garde le même pour toute la transaction.' } },
        { id: 'delete', q: { en: 'In an MVCC database, what happens when a transaction deletes a row?', fr: 'Dans une base MVCC, que se passe-t-il quand une transaction supprime une ligne ?' }, a: { en: 'The row is marked with that transaction’s ID. It is removed later, when no transaction can still see it.', fr: 'La ligne est marquée avec le numéro de la transaction. Elle est enlevée plus tard, quand plus aucune transaction ne peut la voir.' } },
        { id: 'names', q: { en: 'What do PostgreSQL and MySQL call snapshot isolation?', fr: 'Comment PostgreSQL et MySQL appellent-ils l’isolation par instantané ?' }, a: { en: '“Repeatable read”. Oracle calls it “serializable”, though it is weaker than true serializability.', fr: '« Repeatable read ». Oracle dit « serializable », alors que c’est plus faible que la vraie sérialisabilité.' } },
      ],
    },
    {
      id: 'lost-updates', p: [242, 246],
      parent: 'reading-committed-data', link: { en: 'writers can still collide', fr: 'deux écritures peuvent encore se heurter' },
      title: { en: 'Read, change, write back: someone’s work disappears', fr: 'Lire, modifier, réécrire : le travail de quelqu’un disparaît' },
      line: {
        en: 'Two people start from the same old value. The last to save wins, and the other’s change is **gone**.',
        fr: 'Deux personnes partent de la même ancienne valeur. Le dernier à enregistrer gagne, et l’autre modification est **perdue**.',
      },
      story: {
        en: ['Two children count marbles in the same jar. Both look: 42. Each drops one in. Each goes to the board, thinks “42 plus one”, and writes **43**. There are 44 marbles.',
          'How could they avoid it? Use a machine that adds one by itself. Or let one child hold the chalk from looking to writing. Or let a grown-up notice and say: “The number has changed since you looked. Do it again.”'],
        fr: ['Deux enfants comptent les billes d’un même bocal. Tous deux regardent : 42. Chacun en ajoute une. Chacun va au tableau, pense « 42 plus un » et écrit **43**. Il y a 44 billes.',
          'Comment l’éviter ? Utiliser une machine qui ajoute un toute seule. Ou laisser un seul enfant tenir la craie, du premier regard jusqu’à l’écriture. Ou demander à un adulte de surveiller : « Le nombre a changé depuis que tu as regardé. Recommence. »'],
      },
      terms: ['lost-update', 'compare-and-set', 'race-condition'],
      ideas: [
        { group: { en: 'The trap', fr: 'Le piège' }, p: 243,
          label: { en: 'The read-modify-write cycle', fr: 'Le cycle lire, modifier, écrire' },
          text: { en: 'It happens with counters and balances, with an item added to a list inside a JSON document, and with two people editing one wiki page.', fr: 'Cela arrive avec un compteur ou un solde, avec un élément ajouté à une liste dans un document JSON, ou avec deux personnes sur la même page de wiki.' },
          quote: { en: 'one of the modifications can be lost, because the second write does not include the first modification', fr: 'l’une des modifications peut être perdue, car la seconde écriture n’inclut pas la première modification' } },
        { group: { en: 'Four defences', fr: 'Quatre défenses' }, p: 243,
          label: { en: 'Let the database do the sum', fr: 'Laisser la base faire le calcul' },
          text: { en: '`SET value = value + 1` is safe in most relational databases. Take this first when it fits. Careful: ORM tools make it easy to write the unsafe version by accident.', fr: '`SET value = value + 1` est sûr dans la plupart des bases relationnelles. À choisir d’abord quand c’est possible. Attention : avec un ORM, on écrit facilement la version dangereuse sans le vouloir.' },
          quote: { en: 'in situations where atomic operations can be used, they are usually the best choice', fr: 'quand on peut utiliser des opérations atomiques, c’est en général le meilleur choix' } },
        { group: { en: 'Four defences', fr: 'Quatre défenses' }, p: 244,
          label: { en: 'Lock it yourself', fr: 'Verrouiller soi-même' },
          text: { en: '`SELECT ... FOR UPDATE` makes the others wait. Useful when your code must check rules first, as in a multiplayer game. One forgotten lock and the bug is back.', fr: '`SELECT ... FOR UPDATE` fait attendre les autres. Utile quand votre code doit d’abord vérifier des règles, comme dans un jeu à plusieurs. Un verrou oublié, et le bug revient.' },
          quote: { en: 'It’s easy to forget to add a necessary lock somewhere in the code, and thus introduce a race condition.', fr: 'Il est facile d’oublier un verrou nécessaire quelque part dans le code, et de créer ainsi une situation de concurrence.' } },
        { group: { en: 'Four defences', fr: 'Quatre défenses' }, p: 245,
          label: { en: 'Let the database catch it', fr: 'Laisser la base le détecter' },
          text: { en: 'PostgreSQL, Oracle and SQL Server do so at their snapshot isolation levels: they abort the transaction, which must retry. MySQL with InnoDB does not.', fr: 'PostgreSQL, Oracle et SQL Server le font dans leurs niveaux par instantané : ils abandonnent la transaction, qui doit réessayer. MySQL avec InnoDB, non.' },
          quote: { en: 'lost update detection happens automatically and is thus less error-prone', fr: 'la détection des mises à jour perdues est automatique et donc moins sujette aux erreurs' } },
        { group: { en: 'Four defences', fr: 'Quatre défenses' }, p: 245,
          label: { en: 'Write only if nothing changed', fr: 'Écrire seulement si rien n’a changé' },
          text: { en: 'Compare-and-set does nothing if the value is no longer the one you read. Check that your database does not make the comparison on an old snapshot.', fr: 'Compare-and-set ne fait rien si la valeur n’est plus celle que vous avez lue. Vérifiez que votre base ne compare pas avec un vieil instantané.' },
          quote: { en: 'allowing an update to happen only if the value has not changed since you last read it', fr: 'en n’autorisant une mise à jour que si la valeur n’a pas changé depuis votre dernière lecture' } },
        { group: { en: 'With several copies', fr: 'Avec plusieurs copies' }, p: 246,
          label: { en: 'Locks are not enough, so merge', fr: 'Les verrous ne suffisent pas : il faut fusionner' },
          text: { en: 'With multi-leader or leaderless replication, there may be no single up-to-date copy to lock. Keep the conflicting versions and merge them. “Last write wins” tends to lose updates.', fr: 'Avec une réplication multi-leader ou sans leader, il n’y a pas forcément une copie unique et à jour à verrouiller. Gardez les versions en conflit et fusionnez-les. « La dernière écriture gagne » a tendance à perdre des mises à jour.' },
          quote: { en: 'Unfortunately, LWW is the default in many replicated databases.', fr: 'Malheureusement, LWW est le réglage par défaut de nombreuses bases répliquées.' } },
      ],
      scene: {
        title: { en: 'Two clients add 1 to the same counter', fr: 'Deux clients ajoutent 1 au même compteur' },
        setup(s) {
          const a = s.user(16, 92, 'Ana'), b = s.user(310, 92, 'Ben');
          const db = s.db(126, 74, 108, 92), note = s.text(180, 30, ''), res = s.text(180, 200, '');
          const set = n => db.say({ en: `Counter\n${n}`, fr: `Compteur\n${n}` });
          const start = (en, fr) => { set(42); db.cls('bad', false).cls('good', false); note.say({ en, fr }); res.say(''); };
          const end = ok => { db.cls(ok ? 'good' : 'bad'); res.say(ok ? '42 + 1 + 1 = 44' : '42 + 1 + 1 = 43 ?!'); };
          start('', '');
          s.say({ en: 'Two clicks should turn 42 into 44. Start with the naive way.', fr: 'Deux clics devraient transformer 42 en 44. Commencez par la façon naïve.' });
          s.button({ en: 'Naive', fr: 'Naïf' }, async () => {
            start('read, add in your code, write', 'lire, ajouter dans le code, écrire');
            await Promise.all([s.fly(db, a, '42', 800), s.fly(db, b, '42', 800)]);
            await s.fly(a, db, '43', 700); set(43); await s.fly(b, db, '43', 700); set(43); end(false);
            s.say({ en: 'Both read 42, both wrote 43. One click vanished without any error.', fr: 'Les deux ont lu 42, les deux ont écrit 43. Un clic a disparu, sans la moindre erreur.' });
          });
          s.button({ en: 'Atomic', fr: 'Atomique' }, async () => {
            start('value = value + 1', 'value = value + 1');
            await Promise.all([s.fly(a, db, '+1', 700), s.fly(b, db, '+1', 900)]);
            set(43); await s.wait(500); set(44); end(true);
            s.say({ en: 'The clients send the operation, not the result. The database applies both.', fr: 'Les clients envoient l’opération, pas le résultat. La base applique les deux.' });
          });
          s.button({ en: 'Lock', fr: 'Verrou' }, async () => {
            start('locked by Ana', 'verrou : Ana');
            await s.fly(db, a, '42', 600); await s.fly(b, db, '?', 600);
            s.say({ en: 'Ana holds the lock from reading to writing. Ben has to wait.', fr: 'Ana garde le verrou de la lecture à l’écriture. Ben doit attendre.' });
            await s.wait(500); await s.fly(a, db, '43', 600); set(43); note.say({ en: 'locked by Ben', fr: 'verrou : Ben' });
            await s.fly(db, b, '43', 600); await s.fly(b, db, '44', 600); set(44); note.say(''); end(true);
            s.say({ en: 'Ben waited, then read 43 and wrote 44. The two cycles ran one after the other.', fr: 'Ben a attendu, puis lu 43 et écrit 44. Les deux cycles sont passés l’un après l’autre.' });
          });
          s.button({ en: 'Detect', fr: 'Détecter' }, async () => {
            start('the database keeps watch', 'la base surveille');
            await Promise.all([s.fly(db, a, '42', 600), s.fly(db, b, '42', 600)]);
            await s.fly(a, db, '43', 500); set(43); await s.fly(b, db, '43', 500); await s.fly(db, b, { en: 'abort', fr: 'abandon' }, 600);
            s.say({ en: 'Ben’s write would have erased Ana’s. The database aborts it, and Ben starts over.', fr: 'L’écriture de Ben aurait effacé celle d’Ana. La base l’abandonne (abort), et Ben recommence.' });
            await s.fly(db, b, '43', 600); await s.fly(b, db, '44', 600); set(44); end(true);
          });
        },
      },
      quiz: {
        q: { en: 'You need to add 1 to a “likes” counter. What is usually the best option?', fr: 'Vous devez ajouter 1 à un compteur de « j’aime ». Quelle est en général la meilleure option ?' },
        options: [{ en: 'Read the value, add 1 in your code, save it', fr: 'Lire la valeur, ajouter 1 dans votre code, enregistrer' }, { en: '`UPDATE ... SET value = value + 1`', fr: '`UPDATE ... SET value = value + 1`' }, { en: 'Keep the version from whoever wrote last', fr: 'Garder la version du dernier qui a écrit' }],
        answer: 1,
        why: { en: 'An atomic operation has no gap between reading and writing. The two others can lose an update.', fr: 'Une opération atomique ne laisse aucun intervalle entre lecture et écriture. Les deux autres peuvent perdre une mise à jour.' },
      },
      cards: [
        { id: 'cycle', q: { en: 'What three steps create the risk of a lost update?', fr: 'Quelles trois étapes créent le risque d’une mise à jour perdue ?' }, a: { en: 'Read a value, modify it in the application, write it back. Two clients doing it at once can erase each other’s change.', fr: 'Lire une valeur, la modifier dans l’application, la réécrire. Deux clients à la fois peuvent s’effacer l’un l’autre.' } },
        { id: 'game', q: { en: 'When is an explicit lock better than an atomic operation?', fr: 'Quand un verrou explicite convient-il mieux qu’une opération atomique ?' }, a: { en: 'When your code must check rules that a query cannot sensibly express, such as whether a game move is allowed.', fr: 'Quand votre code doit vérifier des règles qu’une requête exprime mal, par exemple si un coup est permis dans un jeu.' } },
        { id: 'replicas', q: { en: 'Why do locks and compare-and-set not work with multi-leader or leaderless replication?', fr: 'Pourquoi les verrous et compare-and-set ne marchent-ils pas en réplication multi-leader ou sans leader ?' }, a: { en: 'They assume one single up-to-date copy of the data, which these databases cannot guarantee.', fr: 'Ils supposent une seule copie à jour des données, ce que ces bases ne peuvent pas garantir.' } },
      ],
    },
    {
      id: 'doctors-on-call', kind: 'case', p: [246, 251],
      parent: 'lost-updates', link: { en: 'subtler: two different rows', fr: 'plus subtil : deux lignes différentes' },
      title: { en: 'Two sick doctors, and nobody on call', fr: 'Deux médecins malades, et plus personne de garde' },
      line: {
        en: 'Each transaction followed the rule. Together, they broke it. This is **write skew**.',
        fr: 'Chaque transaction a respecté la règle. Ensemble, elles l’ont brisée. C’est le **write skew**.',
      },
      story: {
        en: ['The book’s example. A hospital must always have **at least one doctor on call**. A doctor may give up a shift only if a colleague stays.',
          'Alice and Bob are the two on call. Both feel ill. By bad luck, both click “go off call” at about the same time.',
          'Each transaction checks: how many are on call? With snapshot isolation, both see **2**. So each concludes: fine, one can leave. Alice updates her own row, Bob updates his. Both commit. **Nobody** is on call.',
          'No row was written twice, so no lost update is detected. The best answer is **serializable** isolation. Failing that, lock the rows you relied on with `FOR UPDATE`.',
          'The same pattern can hit meeting room bookings, game moves, usernames and spending points. Those are harder: you check that something is **absent**, and you cannot lock a row that does not exist.'],
        fr: ['L’exemple du livre. Un hôpital doit toujours avoir **au moins un médecin de garde**. Un médecin ne peut quitter sa garde que si un collègue reste.',
          'Alice et Bob sont les deux de garde. Tous deux se sentent mal. Par malchance, ils cliquent sur « quitter la garde » à peu près au même moment.',
          'Chaque transaction vérifie : combien sont de garde ? Avec l’isolation par instantané, les deux voient **2**. Chacune en conclut qu’un médecin peut partir. Alice modifie sa ligne, Bob la sienne. Les deux sont validées. **Plus personne** n’est de garde.',
          'Aucune ligne n’a été écrite deux fois : aucune mise à jour perdue n’est donc détectée. La meilleure réponse est l’isolation **sérialisable**. À défaut, verrouillez avec `FOR UPDATE` les lignes sur lesquelles repose la décision.',
          'Le même schéma peut toucher la réservation de salles, les coups d’un jeu, les noms d’utilisateur et la dépense de points. C’est plus difficile : on vérifie qu’une chose est **absente**, et on ne peut pas verrouiller une ligne qui n’existe pas.'],
      },
      terms: ['write-skew', 'phantom', 'materializing-conflicts', 'snapshot-isolation', 'serializable'],
      ideas: [
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 247,
          label: { en: 'Both checked, then both acted', fr: 'Les deux ont vérifié, puis agi' },
          text: { en: 'One after the other, the second doctor would have been refused. Only the overlap made it possible.', fr: 'L’un après l’autre, le second aurait été refusé. Seul le chevauchement a rendu cela possible.' },
          quote: { en: 'both checks return 2, so both transactions proceed to the next stage', fr: 'les deux vérifications renvoient 2, donc les deux transactions passent à l’étape suivante' } },
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 247,
          label: { en: 'Two different rows', fr: 'Deux lignes différentes' },
          text: { en: 'So it is not a lost update, and the automatic detection in PostgreSQL, MySQL, Oracle and SQL Server snapshots misses it.', fr: 'Ce n’est donc pas une mise à jour perdue, et la détection automatique des instantanés de PostgreSQL, MySQL, Oracle et SQL Server ne la voit pas.' },
          quote: { en: 'It is neither a dirty write nor a lost update, because the two transactions are updating two different objects', fr: 'Ce n’est ni une écriture sale ni une mise à jour perdue, car les deux transactions modifient deux objets différents' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 248,
          label: { en: 'Go serializable, or lock what you read', fr: 'Passer en sérialisable, ou verrouiller ce qu’on lit' },
          text: { en: 'Locking works here because the rows exist. A plain database constraint rarely can, since the rule covers several rows.', fr: 'Verrouiller marche ici, car les lignes existent. Une simple contrainte de base y arrive rarement, puisque la règle porte sur plusieurs lignes.' },
          quote: { en: 'the second-best option in this case is probably to explicitly lock the rows that the transaction depends on', fr: 'la deuxième meilleure option est ici sans doute de verrouiller explicitement les lignes dont dépend la transaction' } },
        { group: { en: 'The same trap elsewhere', fr: 'Le même piège ailleurs' }, p: 250,
          label: { en: 'Check, decide, write', fr: 'Vérifier, décider, écrire' },
          text: { en: 'Is the room free? Is the name taken? Is there enough money? Your own write changes the answer you relied on. For usernames, a unique constraint solves it simply.', fr: 'La salle est-elle libre ? Le nom est-il pris ? Reste-t-il assez d’argent ? Votre écriture change la réponse sur laquelle vous comptiez. Pour les noms, une contrainte d’unicité suffit.' },
          quote: { en: 'The effect of this write changes the precondition of the decision of step 2.', fr: 'L’effet de cette écriture change la condition préalable de la décision de l’étape 2.' } },
        { group: { en: 'The same trap elsewhere', fr: 'Le même piège ailleurs' }, p: 251,
          label: { en: 'Phantoms: nothing there to lock', fr: 'Fantômes : rien à verrouiller' },
          text: { en: 'You looked for bookings and found none. Then someone else adds one. There was no row to attach a lock to.', fr: 'Vous cherchez des réservations et n’en trouvez aucune. Puis quelqu’un en ajoute une. Il n’y avait aucune ligne où poser un verrou.' },
          quote: { en: 'a write in one transaction changes the result of a search query in another transaction', fr: 'une écriture dans une transaction change le résultat d’une recherche dans une autre transaction' } },
        { group: { en: 'The same trap elsewhere', fr: 'Le même piège ailleurs' }, p: 251,
          label: { en: 'Last resort: invent rows to lock', fr: 'Dernier recours : inventer des lignes' },
          text: { en: 'Create in advance one row per room and time slot, used only as locks. It works, but it is hard to get right and clutters your data model.', fr: 'Créer d’avance une ligne par salle et par créneau, qui ne sert que de verrou. Cela marche, mais c’est difficile à réussir et cela encombre votre modèle de données.' },
          quote: { en: 'materializing conflicts should be considered a last resort if no alternative is possible', fr: 'matérialiser les conflits doit être vu comme un dernier recours, si aucune autre solution n’est possible' } },
      ],
      scene: {
        title: { en: 'Alice and Bob leave their shift at the same moment', fr: 'Alice et Bob quittent leur garde au même moment' },
        setup(s) {
          const a = s.user(16, 90, 'Alice'), b = s.user(310, 90, 'Bob');
          const ra = s.box(112, 44, 136, 44), rb = s.box(112, 152, 136, 44), total = s.text(180, 120, '');
          s.text(180, 24, { en: 'Rule: at least 1 on call', fr: 'Règle : au moins 1 de garde' });
          const set = (x, y) => {
            ra.say({ en: `Alice: ${x ? 'on call' : 'off'}`, fr: `Alice : ${x ? 'de garde' : 'absente'}` }).cls('good', !!x);
            rb.say({ en: `Bob: ${y ? 'on call' : 'off'}`, fr: `Bob : ${y ? 'de garde' : 'absent'}` }).cls('good', !!y);
            total.say({ en: `On call: ${x + y}`, fr: `De garde : ${x + y}` });
          };
          set(1, 1);
          s.steps([
            { say: { en: 'Alice and Bob are on call. Both feel ill and want to leave.', fr: 'Alice et Bob sont de garde. Tous deux sont malades et veulent partir.' } },
            { say: { en: 'Both click at once. Each transaction asks: how many are on call? Each gets **2**.', fr: 'Ils cliquent ensemble. Chaque transaction demande : combien sont de garde ? Chacune reçoit **2**.' },
              run: async () => { await Promise.all([s.fly(a, total, '?', 700), s.fly(b, total, '?', 700)]); await Promise.all([s.fly(total, a, '2', 700), s.fly(total, b, '2', 700)]); } },
            { say: { en: 'Two is enough for one to go. Each changes **their own** row. Different rows, so no alarm goes off.', fr: 'Deux, c’est assez pour que l’un parte. Chacun modifie **sa propre** ligne. Lignes différentes : aucune alarme.' },
              run: async () => { await Promise.all([s.fly(a, ra, { en: 'off', fr: 'absent' }, 800), s.fly(b, rb, { en: 'off', fr: 'absent' }, 800)]); set(0, 0); } },
            { say: { en: 'Nobody is on call. Each transaction was right on its own, and the result is wrong.', fr: 'Plus personne n’est de garde. Chaque transaction avait raison, et le résultat est faux.' }, run: () => { ra.cls('bad'); rb.cls('bad'); } },
            { say: { en: 'Once more, with a lock. Alice reads the rows with `FOR UPDATE`. Bob must wait.', fr: 'On recommence, avec un verrou. Alice lit les lignes avec `FOR UPDATE`. Bob doit attendre.' },
              run: async () => { ra.cls('bad', false); rb.cls('bad', false); set(1, 1); await s.fly(a, total, { en: 'lock', fr: 'verrou' }, 700); ra.cls('on'); rb.cls('on'); await s.fly(b, total, '?', 600); await s.fly(total, b, { en: 'wait', fr: 'attente' }, 600); await s.fly(a, ra, { en: 'off', fr: 'absent' }, 600); set(0, 1); ra.cls('on', false); rb.cls('on', false); } },
            { say: { en: 'Now Bob counts: only **1** left, himself. He cannot leave, and the rule holds.', fr: 'Bob compte maintenant : il n’en reste qu’**1**, lui. Il ne peut pas partir, et la règle tient.' },
              run: async () => { await s.fly(b, total, '?', 700); await s.fly(total, b, '1', 700); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Two people book the same free room at the same time. Why does `SELECT ... FOR UPDATE` on the existing bookings not help?', fr: 'Deux personnes réservent la même salle libre en même temps. Pourquoi `SELECT ... FOR UPDATE` sur les réservations existantes n’aide-t-il pas ?' },
        options: [{ en: 'Locks only work for reading', fr: 'Les verrous ne servent qu’à lire' }, { en: 'The two people use different rooms', fr: 'Les deux personnes utilisent des salles différentes' }, { en: 'The search finds no rows, so there is nothing to lock', fr: 'La recherche ne trouve aucune ligne : il n’y a rien à verrouiller' }],
        answer: 2,
        why: { en: 'Both check for the **absence** of a booking. The row that will cause the clash does not exist yet: it is a phantom.', fr: 'Les deux vérifient l’**absence** de réservation. La ligne qui créera le conflit n’existe pas encore : c’est un fantôme.' },
      },
      cards: [
        { id: 'versus-lost', q: { en: 'How does write skew differ from a lost update?', fr: 'En quoi le write skew diffère-t-il d’une mise à jour perdue ?' }, a: { en: 'In a lost update, both write the same object. In write skew, they read the same data but write different objects.', fr: 'Dans une mise à jour perdue, les deux écrivent le même objet. Dans le write skew, ils lisent les mêmes données mais écrivent des objets différents.' } },
        { id: 'pattern', q: { en: 'What three-step pattern should make you suspect write skew?', fr: 'Quel schéma en trois étapes doit vous faire penser au write skew ?' }, a: { en: 'Check a condition with a query, decide in the code, then make a write that changes the answer to that query.', fr: 'Vérifier une condition par une requête, décider dans le code, puis faire une écriture qui change la réponse à cette requête.' } },
        { id: 'username', q: { en: 'Two users claim the same username at once. What is the simple fix?', fr: 'Deux personnes demandent le même nom d’utilisateur en même temps. Quelle est la solution simple ?' }, a: { en: 'A unique constraint: the second transaction breaks it and is aborted.', fr: 'Une contrainte d’unicité : la seconde transaction la viole et est abandonnée.' } },
      ],
    },
    {
      id: 'one-at-a-time', p: [251, 256],
      link: { en: 'to stop every race condition', fr: 'pour arrêter tous les conflits' },
      title: { en: 'Serial execution: really do them one by one', fr: 'Exécution en série : vraiment une par une' },
      line: {
        en: 'No overlap, no race. It works if every transaction is **tiny**, in **memory**, and sent as a whole.',
        fr: 'Pas de chevauchement, pas de conflit. Cela marche si chaque transaction est **minuscule**, en **mémoire** et envoyée d’un bloc.',
      },
      story: {
        en: ['A baker serves one customer at a time. No two hands ever reach for the same cake, so no argument is possible.',
          'But if a customer says “a croissant... hmm, let me call my wife... and maybe...”, the whole queue waits. So the baker makes a rule: **hand over your complete list**. He reads it, fills the bag, next!',
          'With short lists and everything within arm’s reach, one baker can serve a surprising number of people. One very long list, though, and everyone waits.'],
        fr: ['Un boulanger sert un client à la fois. Deux mains ne se tendent jamais vers le même gâteau : aucune dispute possible.',
          'Mais si un client dit « un croissant... attendez, j’appelle ma femme... et peut-être... », toute la file attend. Le boulanger fixe donc une règle : **donnez-moi votre liste complète**. Il la lit, remplit le sac, au suivant !',
          'Avec des listes courtes et tout à portée de main, un seul boulanger peut servir beaucoup de monde. Mais une seule liste interminable, et tout le monde attend.'],
      },
      terms: ['serializable', 'stored-procedure'],
      ideas: [
        { group: { en: 'The goal', fr: 'Le but' }, p: 252,
          label: { en: 'Serializable: no more race conditions', fr: 'Sérialisable : plus aucun conflit' },
          text: { en: 'Weak levels are hard to understand and to test. If your transactions are right alone, this level keeps them right together. There are three ways to build it.', fr: 'Les niveaux faibles sont difficiles à comprendre et à tester. Si vos transactions sont justes seules, ce niveau les garde justes ensemble. Il y a trois façons de le construire.' },
          quote: { en: 'the end result is the same as if they had executed one at a time', fr: 'le résultat final est le même que si elles s’étaient exécutées une par une' } },
        { group: { en: 'The simplest way', fr: 'La façon la plus simple' }, p: 253,
          label: { en: 'One thread, once thought too slow', fr: 'Un seul thread, longtemps jugé trop lent' },
          text: { en: 'Around 2007 it became realistic: memory was cheap enough to hold the active data, and everyday transactions are short. VoltDB/H-Store, Redis and Datomic do it.', fr: 'Vers 2007, c’est devenu réaliste : la mémoire était assez bon marché pour contenir les données actives, et les transactions courantes sont courtes. VoltDB/H-Store, Redis et Datomic le font.' },
          quote: { en: 'RAM became cheap enough that for many use cases is now feasible to keep the entire active dataset in memory', fr: 'la RAM est devenue assez bon marché pour que, dans bien des cas, tout le jeu de données actif tienne en mémoire' } },
        { group: { en: 'The simplest way', fr: 'La façon la plus simple' }, p: 254,
          label: { en: 'Send the whole transaction at once', fr: 'Envoyer toute la transaction d’un coup' },
          text: { en: 'If the database had to wait for your application between two steps, it would spend its life waiting. So the code runs inside it, as a stored procedure.', fr: 'Si la base devait attendre votre application entre deux étapes, elle passerait sa vie à attendre. Le code s’exécute donc chez elle, dans une procédure stockée.' },
          quote: { en: 'the application must submit the entire transaction code to the database ahead of time, as a stored procedure', fr: 'l’application doit soumettre d’avance tout le code de la transaction à la base, sous forme de procédure stockée' } },
        { group: { en: 'The simplest way', fr: 'La façon la plus simple' }, p: 255,
          label: { en: 'Stored procedures, reborn', fr: 'Les procédures stockées, version moderne' },
          text: { en: 'The old kind had odd languages and were hard to debug, test and deploy. Newer systems use ordinary ones: Java or Groovy in VoltDB, Java or Clojure in Datomic, Lua in Redis.', fr: 'Les anciennes avaient des langages étranges et étaient difficiles à déboguer, tester et déployer. Les systèmes récents utilisent des langages courants : Java ou Groovy pour VoltDB, Java ou Clojure pour Datomic, Lua pour Redis.' },
          quote: { en: 'With stored procedures and in-memory data, executing all transactions on a single thread becomes feasible.', fr: 'Avec des procédures stockées et des données en mémoire, exécuter toutes les transactions sur un seul thread devient possible.' } },
        { group: { en: 'The limits', fr: 'Les limites' }, p: 256,
          label: { en: 'Everything must be small and fast', fr: 'Tout doit être petit et rapide' },
          text: { en: 'The active data must fit in memory, and one processor core must be enough for all the writes.', fr: 'Les données actives doivent tenir en mémoire, et un seul cœur de processeur doit suffire pour toutes les écritures.' },
          quote: { en: 'it takes only one slow transaction to stall all transaction processing', fr: 'il suffit d’une transaction lente pour bloquer tout le traitement des transactions' } },
        { group: { en: 'The limits', fr: 'Les limites' }, p: 256,
          label: { en: 'Partition, but stay in one partition', fr: 'Partitionner, mais rester dans une partition' },
          text: { en: 'With one thread per partition, throughput grows with the number of cores. But crossing partitions is slow: VoltDB reports about 1,000 such writes per second.', fr: 'Avec un thread par partition, le débit grandit avec le nombre de cœurs. Mais traverser plusieurs partitions est lent : VoltDB annonce environ 1 000 écritures de ce type par seconde.' },
          quote: { en: 'Since cross-partition transactions have additional coordination overhead, they are vastly slower than single-partition transactions.', fr: 'Comme les transactions entre partitions demandent une coordination supplémentaire, elles sont bien plus lentes que celles d’une seule partition.' } },
      ],
      scene: {
        title: { en: 'One thread, and a queue of transactions', fr: 'Un seul thread, et une file de transactions' },
        setup(s) {
          const app = s.box(10, 60, 84, 60, 'Application'), db = s.db(250, 50, 100, 80, { en: 'Database\n1 thread', fr: 'Base\n1 thread' });
          s.line(app, db);
          s.text(180, 24, { en: 'network', fr: 'réseau' });
          const q = [0, 1, 2, 3].map(i => s.box(10 + i * 88, 166, 80, 36));
          const info = s.text(180, 222, '');
          const reset = () => { q.forEach((x, i) => x.say(`T${i + 1}`).cls('good', false).cls('on', false)); info.say(''); db.cls('bad', false).cls('on', false); };
          const ok = (x, i) => x.cls('on', false).cls('good').say(`T${i + 1} ok`);
          reset();
          s.say({ en: 'Four transactions wait. Only one can run at a time. How should they talk to the database?', fr: 'Quatre transactions attendent. Une seule s’exécute à la fois. Comment doivent-elles parler à la base ?' });
          s.button({ en: 'Step by step', fr: 'Étape par étape' }, async () => {
            reset(); q[0].cls('on');
            for (const [m, r] of [['select', '2'], ['update', 'ok']]) { await s.fly(app, db, m, 750); await s.fly(db, app, r, 750); }
            ok(q[0], 0); info.say({ en: '4 network trips, 1 transaction done', fr: '4 trajets réseau, 1 transaction faite' });
            s.say({ en: 'The database spent nearly all its time waiting for the next message. T2, T3 and T4 are still queueing.', fr: 'La base a passé presque tout son temps à attendre le message suivant. T2, T3 et T4 patientent toujours.' });
          });
          s.button({ en: 'Stored procedures', fr: 'Procédures stockées' }, async () => {
            reset(); await s.fly(app, db, { en: 'T1 to T4', fr: 'T1 à T4' }, 750); db.cls('on');
            for (let i = 0; i < 4; i++) { q[i].cls('on'); await s.wait(260); ok(q[i], i); }
            db.cls('on', false); await s.fly(db, app, 'ok', 750);
            info.say({ en: '4 transactions done', fr: '4 transactions faites' });
            s.say({ en: 'The complete code of each one is already there. With the data in memory, they run one after another at once.', fr: 'Le code complet de chacune est déjà sur place. Avec les données en mémoire, elles s’enchaînent aussitôt.' });
          });
          s.button({ en: 'One is slow', fr: 'L’une est lente' }, async () => {
            reset(); await s.fly(app, db, { en: 'T1 to T4', fr: 'T1 à T4' }, 650); q[0].cls('on'); await s.wait(250); ok(q[0], 0);
            q[1].cls('on').say({ en: 'T2: slow', fr: 'T2 : lente' }); db.cls('bad');
            s.say({ en: 'T2 takes forever. T3 and T4 are quick, but there is only one lane, so everyone waits.', fr: 'T2 n’en finit pas. T3 et T4 sont rapides, mais il n’y a qu’une voie : tout le monde attend.' });
            info.say({ en: 'T3 and T4 are stuck', fr: 'T3 et T4 sont bloquées' }); await s.wait(1500);
          });
        },
      },
      quiz: {
        q: { en: 'Your transactions are short, but your application talks to the database one statement at a time. What spoils serial execution?', fr: 'Vos transactions sont courtes, mais l’application parle à la base une instruction à la fois. Qu’est-ce qui gâche l’exécution en série ?' },
        options: [{ en: 'The single thread sits idle during each network trip', fr: 'Le thread unique ne fait rien pendant chaque trajet réseau' }, { en: 'The locks take too long to acquire', fr: 'Les verrous sont trop longs à obtenir' }, { en: 'Two transactions may change the same row at once', fr: 'Deux transactions peuvent modifier la même ligne en même temps' }],
        answer: 0,
        why: { en: 'There are no locks and no overlap here. The waste is waiting for the next statement. A stored procedure removes it.', fr: 'Il n’y a ici ni verrou ni chevauchement. Le gaspillage, c’est d’attendre l’instruction suivante. Une procédure stockée le supprime.' },
      },
      cards: [
        { id: 'conditions', q: { en: 'When is serial execution a good choice?', fr: 'Quand l’exécution en série est-elle un bon choix ?' }, a: { en: 'Transactions are small and fast, active data fits in memory, and one core can handle the writes, or each transaction stays in one partition.', fr: 'Les transactions sont petites et rapides, les données actives tiennent en mémoire, et un cœur suffit aux écritures, ou chaque transaction reste dans une partition.' } },
        { id: 'faster', q: { en: 'How can one thread sometimes beat a system with many?', fr: 'Comment un seul thread peut-il parfois battre un système qui en a plusieurs ?' }, a: { en: 'It avoids the cost of coordinating with locks.', fr: 'Il évite le coût de la coordination par des verrous.' } },
        { id: 'what-changed', q: { en: 'What two changes made single-threaded databases realistic?', fr: 'Quels sont les deux changements qui ont rendu réalistes les bases à un seul thread ?' }, a: { en: 'Memory became cheap enough for the active data, and designers realised that everyday transactions are short.', fr: 'La mémoire est devenue assez bon marché pour les données actives, et on a compris que les transactions courantes sont courtes.' } },
      ],
    },
    {
      id: 'locks-that-wait', p: [257, 261],
      parent: 'one-at-a-time', link: { en: 'allow overlap, but make them wait', fr: 'permettre le parallèle, mais faire attendre' },
      title: { en: 'Two-phase locking: when in doubt, wait', fr: 'Verrouillage en deux phases : dans le doute, attendre' },
      line: {
        en: 'Read together, write alone, and keep every lock until the end. Very safe, and often **slow**.',
        fr: 'Lire ensemble, écrire seul, et garder chaque verrou jusqu’à la fin. Très sûr, et souvent **lent**.',
      },
      story: {
        en: ['A single big book lies on a table. Several children may read it together. But if one wants to **write** in it, everyone else must step back, even the readers. And while someone is reading, nobody may write.',
          'Everyone keeps what they hold until they have completely finished. No surprises are possible.',
          'The trouble: a slow reader blocks a writer, who blocks the next ones. And sometimes Ana holds the book and wants the pen, while Ben holds the pen and wants the book. They would wait for ever, so a grown-up sends one of them away to start over.'],
        fr: ['Un seul grand livre est posé sur la table. Plusieurs enfants peuvent le lire ensemble. Mais si l’un veut **écrire** dedans, tous les autres doivent reculer, même les lecteurs. Et tant que quelqu’un lit, personne n’écrit.',
          'Chacun garde ce qu’il tient jusqu’à avoir complètement fini. Aucune surprise possible.',
          'L’ennui : un lecteur lent bloque celui qui veut écrire, qui bloque les suivants. Et parfois Ana tient le livre et veut le stylo, pendant que Ben tient le stylo et veut le livre. Ils attendraient pour toujours : un adulte en renvoie un, qui devra recommencer.'],
      },
      terms: ['two-phase-locking', 'shared-exclusive-lock', 'deadlock', 'index-range-lock', 'phantom'],
      ideas: [
        { group: { en: 'The rule', fr: 'La règle' }, p: 257,
          label: { en: 'Readers and writers block each other', fr: 'Lecteurs et écrivains se bloquent' },
          text: { en: 'The opposite of snapshot isolation. In exchange, it stops every race condition in this chapter, lost updates and write skew included.', fr: 'Le contraire de l’isolation par instantané. En échange, cela arrête tous les conflits de ce chapitre, mises à jour perdues et write skew compris.' },
          quote: { en: 'In 2PL, writers don’t just block other writers; they also block readers and vice versa.', fr: 'En 2PL, les écrivains ne bloquent pas seulement les autres écrivains ; ils bloquent aussi les lecteurs, et inversement.' } },
        { group: { en: 'The rule', fr: 'La règle' }, p: 258,
          label: { en: 'Two phases: collect, then release', fr: 'Deux phases : prendre, puis rendre' },
          text: { en: 'Shared locks for reading, an exclusive one for writing. It has nothing to do with two-phase commit, despite the name.', fr: 'Des verrous partagés pour lire, un verrou exclusif pour écrire. Rien à voir avec le commit en deux phases, malgré le nom.' },
          quote: { en: 'it must continue to hold the lock until the end of the transaction', fr: 'elle doit garder le verrou jusqu’à la fin de la transaction' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 259,
          label: { en: 'One slow transaction can stop everyone', fr: 'Une transaction lente peut tout arrêter' },
          text: { en: 'There is no limit on how long you may wait. Response times become unstable, and very slow at the high percentiles when many want the same data.', fr: 'Rien ne limite la durée d’attente. Les temps de réponse deviennent instables, et très lents aux percentiles élevés quand beaucoup veulent les mêmes données.' },
          quote: { en: 'databases running 2PL can have quite unstable latencies, and they can be very slow at high percentiles', fr: 'les bases en 2PL peuvent avoir des latences assez instables et être très lentes aux percentiles élevés' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 258,
          label: { en: 'Deadlocks', fr: 'Les interblocages' },
          text: { en: 'The database spots them and aborts one transaction. Your application must retry it, so the work is done all over again.', fr: 'La base les repère et abandonne une transaction. Votre application doit la relancer : tout le travail est à refaire.' },
          quote: { en: 'transaction A is stuck waiting for transaction B to release its lock, and vice versa', fr: 'la transaction A est bloquée en attendant que la transaction B rende son verrou, et inversement' } },
        { group: { en: 'Catching phantoms', fr: 'Attraper les fantômes' }, p: 260,
          label: { en: 'Lock what does not exist yet', fr: 'Verrouiller ce qui n’existe pas encore' },
          text: { en: 'A predicate lock covers everything that matches a search, such as “room 123 between noon and 1 p.m.”, even future rows. But checking these locks is slow.', fr: 'Un verrou de prédicat couvre tout ce qui correspond à une recherche, comme « salle 123 entre midi et 13 h », même les lignes futures. Mais vérifier ces verrous est lent.' },
          quote: { en: 'a predicate lock applies even to objects that do not yet exist in the database', fr: 'un verrou de prédicat s’applique même aux objets qui n’existent pas encore dans la base' } },
        { group: { en: 'Catching phantoms', fr: 'Attraper les fantômes' }, p: [260, 261],
          label: { en: 'In practice, lock a bit too much', fr: 'En pratique, verrouiller un peu trop' },
          text: { en: 'So most databases with 2PL lock a stretch of an index instead: all of room 123, or all rooms at noon. Less precise, much cheaper. With no suitable index, they can lock the whole table.', fr: 'La plupart des bases en 2PL verrouillent donc une plage d’index : toute la salle 123, ou toutes les salles à midi. Moins précis, bien moins cher. Sans index adapté, elles peuvent verrouiller toute la table.' },
          quote: { en: 'It’s safe to simplify a predicate by making it match a greater set of objects.', fr: 'On peut sans risque simplifier un prédicat en lui faisant couvrir un plus grand ensemble d’objets.' } },
      ],
      scene: {
        title: { en: 'Two transactions, two rooms and their locks', fr: 'Deux transactions, deux salles et leurs verrous' },
        setup(s) {
          const a = s.user(16, 90, 'Ana'), b = s.user(310, 90, 'Ben');
          const r1 = s.box(108, 30, 144, 66), r2 = s.box(108, 144, 144, 66);
          const set = (r, n, en, fr) => r.say({ en: `Room ${n}\n${en}`, fr: `Salle ${n}\n${fr}` });
          const reset = () => { set(r1, 123, 'free', 'libre'); set(r2, 124, 'free', 'libre'); [r1, r2].forEach(r => r.cls('on', false).cls('bad', false).cls('good', false)); };
          reset();
          s.say({ en: 'Each box is an entry in the index of rooms. Locks attach to it, even with no booking inside.', fr: 'Chaque case est une entrée de l’index des salles. On y pose les verrous, même sans aucune réservation.' });
          s.button({ en: 'Both read', fr: 'Les deux lisent' }, async () => {
            reset(); await Promise.all([s.fly(a, r1, { en: 'read', fr: 'lire' }), s.fly(b, r1, { en: 'read', fr: 'lire' })]);
            set(r1, 123, 'shared: Ana, Ben', 'partagé : Ana, Ben'); r1.cls('good');
            s.say({ en: 'Both look for bookings in room 123. A **shared** lock can be held by several readers. Nobody waits.', fr: 'Les deux cherchent les réservations de la salle 123. Un verrou **partagé** peut être tenu par plusieurs lecteurs. Personne n’attend.' });
          });
          s.button({ en: 'Ana reads, Ben books', fr: 'Ana lit, Ben réserve' }, async () => {
            reset(); await s.fly(a, r1, { en: 'read', fr: 'lire' }, 600); set(r1, 123, 'shared: Ana', 'partagé : Ana'); r1.cls('on');
            await s.fly(b, r1, { en: 'book', fr: 'réserver' }, 600); await s.fly(r1, b, { en: 'wait', fr: 'attente' }, 600);
            s.say({ en: 'Ben wants to add a booking. He hits Ana’s lock and must wait. His phantom cannot slip in.', fr: 'Ben veut ajouter une réservation. Il tombe sur le verrou d’Ana et doit attendre. Son fantôme ne peut pas se glisser.' });
            await s.wait(1300); await s.fly(a, r1, 'commit', 600); set(r1, 123, 'exclusive: Ben', 'exclusif : Ben');
            await s.fly(b, r1, { en: 'book', fr: 'réserver' }, 600); r1.cls('on', false).cls('good');
            s.say({ en: 'Ben hit Ana’s lock and had to wait for her commit. His phantom could not slip in while she was deciding.', fr: 'Ben est tombé sur le verrou d’Ana et a dû attendre sa validation. Son fantôme n’a pas pu se glisser pendant qu’elle décidait.' });
          });
          s.button({ en: 'Deadlock', fr: 'Interblocage' }, async () => {
            reset(); await Promise.all([s.fly(a, r1, { en: 'book', fr: 'réserver' }, 700), s.fly(b, r2, { en: 'book', fr: 'réserver' }, 700)]);
            set(r1, 123, 'exclusive: Ana', 'exclusif : Ana'); set(r2, 124, 'exclusive: Ben', 'exclusif : Ben'); r1.cls('on'); r2.cls('on');
            await Promise.all([s.fly(a, r2, { en: 'book', fr: 'réserver' }, 800), s.fly(b, r1, { en: 'book', fr: 'réserver' }, 800)]); r1.cls('bad'); r2.cls('bad');
            s.say({ en: 'Each now wants the room the other holds. Neither will ever let go.', fr: 'Chacun veut maintenant la salle que l’autre tient. Aucun ne lâchera jamais.' });
            await s.wait(1300); await s.fly(r2, b, { en: 'abort', fr: 'abandon' }, 600);
            [r1, r2].forEach(r => r.cls('bad', false)); set(r2, 124, 'exclusive: Ana', 'exclusif : Ana');
            s.say({ en: 'The database notices and aborts one of them. Ana goes on. Ben’s application must retry.', fr: 'La base s’en aperçoit et en abandonne une (abort). Ana continue. L’application de Ben doit réessayer.' });
          });
        },
      },
      quiz: {
        q: { en: 'Under 2PL, a long report is reading a table. You want to update a row it has read. What happens?', fr: 'En 2PL, un long rapport lit une table. Vous voulez modifier une ligne qu’il a lue. Que se passe-t-il ?' },
        options: [{ en: 'You write a new version straight away', fr: 'Vous écrivez tout de suite une nouvelle version' }, { en: 'You wait until the report’s transaction ends', fr: 'Vous attendez la fin de la transaction du rapport' }, { en: 'The report is aborted', fr: 'Le rapport est abandonné' }],
        answer: 1,
        why: { en: 'The report holds shared locks until it ends, and you need an exclusive one. Writing a new version beside the old is what snapshot isolation does.', fr: 'Le rapport garde ses verrous partagés jusqu’à la fin, et il vous en faut un exclusif. Écrire une nouvelle version à côté, c’est l’isolation par instantané.' },
      },
      cards: [
        { id: 'names-differ', q: { en: 'Are two-phase locking and two-phase commit related?', fr: 'Le verrouillage en deux phases et le commit en deux phases sont-ils liés ?' }, a: { en: 'No, they are completely different things with similar names.', fr: 'Non, ce sont deux choses complètement différentes aux noms proches.' } },
        { id: 'compare', q: { en: 'What is the key difference between 2PL and snapshot isolation?', fr: 'Quelle est la différence clé entre 2PL et l’isolation par instantané ?' }, a: { en: 'In 2PL, readers and writers block each other. In snapshot isolation, they never do.', fr: 'En 2PL, lecteurs et écrivains se bloquent. Avec l’isolation par instantané, jamais.' } },
        { id: 'range', q: { en: 'Why do databases use index-range locks rather than predicate locks?', fr: 'Pourquoi les bases utilisent-elles des verrous de plage d’index plutôt que des verrous de prédicat ?' }, a: { en: 'Predicate locks are slow to check. Index-range locks cover a little more than needed, but cost much less.', fr: 'Les verrous de prédicat sont lents à vérifier. Ceux de plage d’index couvrent un peu trop, mais coûtent bien moins.' } },
      ],
    },
    {
      id: 'check-at-the-end', p: [261, 266],
      parent: 'locks-that-wait', link: { en: 'the same safety without waiting', fr: 'la même sécurité sans attendre' },
      title: { en: 'SSI: go ahead, and check at the end', fr: 'SSI : avancer, puis vérifier à la fin' },
      line: {
        en: 'Nobody waits. When you commit, the database asks: **was what you relied on still true?** If not, start again.',
        fr: 'Personne n’attend. Au commit, la base demande : **ce sur quoi vous comptiez est-il encore vrai ?** Sinon, recommencez.',
      },
      story: {
        en: ['There are two kinds of teachers. The worried one lets only one child at a time near the glue, just in case. That is **pessimistic**.',
          'The trusting one lets everybody work at once. When a child brings the finished picture, she checks: “You left room for the sun because the sky was empty. Is it still empty?” If someone has painted there meanwhile, the child does it again. That is **optimistic**.',
          'With few children per picture, trust is faster. With thirty children on the same picture, almost everybody starts over.'],
        fr: ['Il y a deux sortes de maîtresses. L’inquiète ne laisse approcher de la colle qu’un enfant à la fois, au cas où. C’est l’approche **pessimiste**.',
          'La confiante laisse tout le monde travailler. Quand un enfant apporte son dessin fini, elle vérifie : « Tu as mis le soleil là parce que le ciel était vide. L’est-il encore ? » Si quelqu’un y a peint entre-temps, l’enfant recommence. C’est l’approche **optimiste**.',
          'Avec peu d’enfants par dessin, la confiance va plus vite. Avec trente enfants sur le même dessin, presque tout le monde recommence.'],
      },
      terms: ['ssi', 'optimistic-concurrency', 'serializable', 'snapshot-isolation', 'write-skew'],
      ideas: [
        { group: { en: 'The idea', fr: 'L’idée' }, p: 261,
          label: { en: 'Full safety for a small price', fr: 'La sécurité totale à petit prix' },
          text: { en: 'It was first described in 2008. PostgreSQL uses it for its serializable level since version 9.1, and FoundationDB uses a similar algorithm.', fr: 'L’algorithme a été décrit pour la première fois en 2008. PostgreSQL l’utilise pour son niveau serializable depuis la version 9.1, et FoundationDB emploie un algorithme similaire.' },
          quote: { en: 'It provides full serializability, but has only a small performance penalty compared to snapshot isolation.', fr: 'Il offre une sérialisabilité complète, avec seulement une petite perte de performance par rapport à l’isolation par instantané.' } },
        { group: { en: 'The idea', fr: 'L’idée' }, p: 261,
          label: { en: 'Hope for the best, then verify', fr: 'Espérer que tout ira bien, puis vérifier' },
          text: { en: '2PL waits at the slightest risk. SSI lets everyone carry on, and only checks when a transaction wants to commit.', fr: '2PL attend au moindre risque. SSI laisse tout le monde continuer et ne vérifie que lorsqu’une transaction veut être validée.' },
          quote: { en: 'transactions continue anyway, in the hope that everything will turn out all right', fr: 'les transactions continuent quand même, en espérant que tout se passera bien' } },
        { group: { en: 'How it notices', fr: 'Comment elle s’en aperçoit' }, p: 262,
          label: { en: 'It looks for outdated premises', fr: 'Elle cherche les prémisses périmées' },
          text: { en: 'You decided because “two doctors are on call”. The database cannot know how you used that answer, so any change to it counts as suspicious.', fr: 'Vous avez décidé parce que « deux médecins sont de garde ». La base ne sait pas ce que vous avez fait de cette réponse : tout changement de celle-ci est donc suspect.' },
          quote: { en: 'the transaction is taking an action based on a premise', fr: 'la transaction agit sur la base d’une prémisse' } },
        { group: { en: 'How it notices', fr: 'Comment elle s’en aperçoit' }, p: 265,
          label: { en: 'A tripwire, not a wall', fr: 'Un fil d’alarme, pas un mur' },
          text: { en: 'It remembers who read what. When someone changes that data, the readers are notified but not stopped. It also watches for writes that your snapshot had ignored.', fr: 'Elle retient qui a lu quoi. Quand quelqu’un modifie ces données, les lecteurs sont prévenus mais pas arrêtés. Elle surveille aussi les écritures que votre instantané avait ignorées.' },
          quote: { en: 'it simply notifies the transactions that the data they read may no longer be up to date', fr: 'il prévient simplement les transactions que les données qu’elles ont lues ne sont peut-être plus à jour' } },
        { group: { en: 'When to choose it', fr: 'Quand la choisir' }, p: 262,
          label: { en: 'Good with spare capacity, bad in a crowd', fr: 'Bien avec de la marge, mal dans la foule' },
          text: { en: 'If many transactions fight over the same objects, many abort, and retries add load to a busy system.', fr: 'Si beaucoup de transactions se disputent les mêmes objets, beaucoup sont abandonnées, et les nouveaux essais chargent un système déjà occupé.' },
          quote: { en: 'It performs badly if there is high contention', fr: 'Cela fonctionne mal s’il y a une forte contention' } },
        { group: { en: 'When to choose it', fr: 'Quand la choisir' }, p: [265, 266],
          label: { en: 'Steady reads, short writes', fr: 'Lectures régulières, écritures courtes' },
          text: { en: 'Reads need no locks, so response times are more predictable, and it is not limited to one core. But transactions that read and write should be fairly short.', fr: 'Les lectures n’ont pas besoin de verrou : les temps de réponse sont plus prévisibles, et on n’est pas limité à un cœur. Mais les transactions qui lisent et écrivent doivent être assez courtes.' },
          quote: { en: 'This design principle makes query latency much more predictable and less variable.', fr: 'Ce principe rend la latence des requêtes bien plus prévisible et moins variable.' } },
      ],
      scene: {
        title: { en: 'The two doctors again, this time with SSI', fr: 'Encore les deux médecins, cette fois avec SSI' },
        setup(s) {
          const t42 = s.box(8, 34, 92, 52, { en: 'Alice\ntx 42', fr: 'Alice\ntx 42' }), t43 = s.box(8, 158, 92, 52, { en: 'Bob\ntx 43', fr: 'Bob\ntx 43' });
          const db = s.db(236, 20, 114, 86), wire = s.box(212, 146, 140, 76, '', 'off');
          const on = n => db.say({ en: `On call:\n${n}`, fr: `De garde :\n${n}` });
          on(2); wire.say({ en: 'Who read\nshift 1234?', fr: 'Qui a lu la\ngarde 1234 ?' });
          s.steps([
            { say: { en: 'Both transactions count the doctors on call. Both get 2. The database **notes who read what**.', fr: 'Les deux transactions comptent les médecins de garde. Les deux obtiennent 2. La base **note qui a lu quoi**.' },
              run: async () => { await Promise.all([s.fly(db, t42, '2'), s.fly(db, t43, '2')]); wire.cls('off', false).say({ en: 'Shift 1234\nread by 42, 43', fr: 'Garde 1234\nlue par 42, 43' }); } },
            { say: { en: 'Alice writes “off call”. Bob is **notified** that what he read may be out of date. He is not blocked.', fr: 'Alice écrit « absente ». Bob est **prévenu** que ce qu’il a lu est peut-être périmé. Il n’est pas bloqué.' },
              run: async () => { await s.fly(t42, db, { en: 'off', fr: 'absent' }, 800); await s.fly(wire, t43, { en: 'alert', fr: 'alerte' }, 800); } },
            { say: { en: 'Bob writes too, and Alice is notified in turn. Still nobody waits.', fr: 'Bob écrit aussi, et Alice est prévenue à son tour. Toujours personne qui attend.' },
              run: async () => { await s.fly(t43, db, { en: 'off', fr: 'absent' }, 800); await s.fly(wire, t42, { en: 'alert', fr: 'alerte' }, 800); } },
            { say: { en: 'Alice commits first. Bob’s write has not taken effect yet, so what she relied on still holds. Accepted.', fr: 'Alice valide la première. L’écriture de Bob n’a pas encore pris effet : ce sur quoi elle comptait tient toujours. Accepté.' },
              run: async () => { await s.fly(t42, db, 'commit', 800); on(1); await s.fly(db, t42, 'ok', 700); t42.cls('good'); } },
            { say: { en: 'Bob wants to commit. But Alice’s change is now real, and his “2” is no longer true. **Abort.**', fr: 'Bob veut valider. Mais le changement d’Alice est désormais réel, et son « 2 » n’est plus vrai. **Abandon.**' },
              run: async () => { await s.fly(t43, db, 'commit', 800); await s.fly(db, t43, { en: 'abort', fr: 'abandon' }, 800); t43.cls('bad'); } },
            { say: { en: 'Bob’s transaction is retried. It now counts 1, so he stays. The hospital still has a doctor.', fr: 'La transaction de Bob recommence. Elle compte maintenant 1 : il reste. L’hôpital a toujours un médecin.' },
              run: async () => { await s.fly(t43, db, '?', 700); await s.fly(db, t43, '1', 700); t43.cls('bad', false).cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'In which situation does SSI work badly?', fr: 'Dans quelle situation SSI fonctionne-t-elle mal ?' },
        options: [{ en: 'Many long read-only reports', fr: 'Beaucoup de longs rapports en lecture seule' }, { en: 'Data spread over several machines', fr: 'Des données réparties sur plusieurs machines' }, { en: 'Many transactions changing the same few objects', fr: 'Beaucoup de transactions qui modifient les mêmes objets' }],
        answer: 2,
        why: { en: 'With high contention, many must abort and retry. Read-only queries run on a snapshot without locks, and FoundationDB spreads conflict detection over several machines.', fr: 'Avec une forte contention, beaucoup doivent être abandonnées et relancées. Les lectures seules utilisent un instantané sans verrou, et FoundationDB répartit la détection des conflits sur plusieurs machines.' },
      },
      cards: [
        { id: 'pess-opt', q: { en: 'Pessimistic or optimistic: which are 2PL, serial execution and SSI?', fr: 'Pessimiste ou optimiste : où ranger 2PL, l’exécution en série et SSI ?' }, a: { en: '2PL is pessimistic, serial execution is pessimistic to the extreme, SSI is optimistic.', fr: '2PL est pessimiste, l’exécution en série l’est à l’extrême, SSI est optimiste.' } },
        { id: 'why-wait', q: { en: 'Why does SSI wait until commit before aborting a transaction that read stale data?', fr: 'Pourquoi SSI attend-elle le commit avant d’abandonner une transaction qui a lu une donnée périmée ?' }, a: { en: 'It may turn out to be read-only, or the other transaction may abort or still be unfinished. Waiting avoids needless aborts.', fr: 'Elle n’écrira peut-être rien, ou l’autre transaction sera abandonnée ou pas encore finie. Attendre évite des abandons inutiles.' } },
        { id: 'three-roads', q: { en: 'What are the three ways to get serializable isolation, and the weak point of each?', fr: 'Quelles sont les trois façons d’obtenir l’isolation sérialisable, et le point faible de chacune ?' }, a: { en: 'Serial execution: limited to one core. Two-phase locking: slow, unstable waiting. SSI: aborts when contention is high.', fr: 'Exécution en série : limitée à un cœur. Verrouillage en deux phases : attentes lentes et instables. SSI : abandons quand la contention est forte.' } },
      ],
    },
  ],
});
