chapter('ddia', {
  id: 'ch4', n: 4, p: [111, 143],
  title: { en: 'Data that survives change', fr: 'Des données qui survivent au changement' },
  line: {
    en: 'Old and new versions of your code live side by side. The way you turn data into bytes decides whether they can still understand each other.',
    fr: 'Les anciennes et les nouvelles versions de votre code cohabitent. Votre façon de transformer les données en octets décide si elles peuvent encore se comprendre.',
  },
  story: {
    en: ['Your app will change, and its data will change with it. But the change never lands everywhere at once: servers are updated a few at a time, and users install updates when they feel like it.',
      'So old code meets new data, and new code meets old data. This chapter is about keeping that meeting peaceful. First, **how data becomes bytes**: JSON, Thrift, Protocol Buffers, Avro. Then, **where those bytes travel**: through databases, through services, and through messages.'],
    fr: ['Votre application va changer, et ses données avec elle. Mais le changement n’arrive jamais partout d’un coup : on met à jour quelques serveurs à la fois, et les utilisateurs installent les mises à jour quand ils veulent.',
      'L’ancien code rencontre donc de nouvelles données, et le nouveau code d’anciennes. Ce chapitre explique comment garder cette rencontre paisible. D’abord, **comment les données deviennent des octets** : JSON, Thrift, Protocol Buffers, Avro. Ensuite, **par où ces octets voyagent** : par des bases, par des services et par des messages.'],
  },
  terms: [
    { id: 'backward-compatibility', p: 112, name: { en: 'backward compatibility', fr: 'rétrocompatibilité (compatibilité ascendante)' }, def: {
      en: 'Newer code can read what older code wrote.',
      fr: 'Le nouveau code sait lire ce que l’ancien code a écrit.' } },
    { id: 'forward-compatibility', p: 112, name: { en: 'forward compatibility', fr: 'compatibilité vers l’avant (forward)' }, def: {
      en: 'Older code can read what newer code wrote, by ignoring the parts it does not know.',
      fr: 'L’ancien code sait lire ce que le nouveau code a écrit, en ignorant ce qu’il ne connaît pas.' } },
    { id: 'encoding', p: 113, name: { en: 'encoding (serialization)', fr: 'encodage (sérialisation)' }, def: {
      en: 'Turning data held in memory into a sequence of bytes that can be saved or sent. Nothing to do with encryption.',
      fr: 'Transformer des données en mémoire en une suite d’octets à enregistrer ou à envoyer. Rien à voir avec le chiffrement.' } },
    { id: 'decoding', p: 113, name: { en: 'decoding (parsing)', fr: 'décodage (parsing)' }, def: {
      en: 'The way back: turning bytes into objects a program can use.',
      fr: 'Le chemin inverse : retransformer des octets en objets utilisables par un programme.' } },
    { id: 'base64-text', p: 114, name: { en: 'Base64', fr: 'Base64' }, def: {
      en: 'A way to write raw bytes as text, so that formats like JSON can carry them. The data grows by 33%.',
      fr: 'Une façon d’écrire des octets bruts sous forme de texte, pour que des formats comme JSON puissent les transporter. Les données grossissent de 33 %.' } },
    { id: 'binary-encoding', p: [115, 116], name: { en: 'binary encoding', fr: 'encodage binaire' }, def: {
      en: 'A compact format made for programs. People cannot read it directly: it must be decoded first.',
      fr: 'Un format compact fait pour les programmes. On ne peut pas le lire directement : il faut d’abord le décoder.' } },
    { id: 'field-tag', p: 119, name: { en: 'field tag', fr: 'numéro de champ (field tag)' }, def: {
      en: 'A small number that stands for a field in the encoded data, instead of its full name.',
      fr: 'Un petit numéro qui désigne un champ dans les données encodées, à la place de son nom complet.' } },
    { id: 'schema-evolution', p: 120, name: { en: 'schema evolution', fr: 'évolution de schéma' }, def: {
      en: 'The way a schema changes over time as needs change.',
      fr: 'La façon dont un schéma change avec le temps, au fil des besoins.' } },
    { id: 'code-generation', p: [118, 127], name: { en: 'code generation', fr: 'génération de code' }, def: {
      en: 'A tool reads a schema and writes the classes that encode and decode it. Mostly useful in statically typed languages.',
      fr: 'Un outil lit un schéma et écrit les classes qui l’encodent et le décodent. Surtout utile dans les langages à typage statique.' } },
    { id: 'writers-schema', p: 123, name: { en: 'writer’s schema', fr: 'schéma de l’écrivain (writer’s schema)' }, def: {
      en: 'In Avro, the version of the schema used when the data was encoded.',
      fr: 'Dans Avro, la version du schéma utilisée au moment d’encoder les données.' } },
    { id: 'readers-schema', p: 123, name: { en: 'reader’s schema', fr: 'schéma du lecteur (reader’s schema)' }, def: {
      en: 'In Avro, the version of the schema that the reading code expects.',
      fr: 'Dans Avro, la version du schéma attendue par le code qui lit.' } },
    { id: 'data-outlives-code', p: 130, name: { en: 'data outlives code', fr: 'les données survivent au code' }, def: {
      en: 'New code can replace the old in minutes, but data written years ago stays in its original format unless someone rewrites it.',
      fr: 'Un nouveau code remplace l’ancien en quelques minutes, mais des données écrites il y a des années gardent leur format d’origine, sauf si on les réécrit.' } },
    { id: 'service-api', p: 131, name: { en: 'service', fr: 'service' }, def: {
      en: 'The API that a server offers to its clients over the network.',
      fr: 'L’API qu’un serveur offre à ses clients à travers le réseau.' } },
    { id: 'microservices', p: 132, name: { en: 'microservices (SOA)', fr: 'microservices (SOA)' }, def: {
      en: 'Building a large application as smaller services that call each other, each one deployable on its own.',
      fr: 'Construire une grande application avec de plus petits services qui s’appellent entre eux, chacun déployable séparément.' } },
    { id: 'rest', p: 133, name: { en: 'REST', fr: 'REST' }, def: {
      en: 'A design style for web services that leans on HTTP: simple formats, URLs to name things, and HTTP’s own features for caching and authentication.',
      fr: 'Un style de conception de services web qui s’appuie sur HTTP : des formats simples, des URL pour nommer les choses, et les fonctions de HTTP pour le cache et l’authentification.' } },
    { id: 'soap', p: 133, name: { en: 'SOAP', fr: 'SOAP' }, def: {
      en: 'An XML-based protocol for network requests. It avoids most HTTP features and relies heavily on tools and generated code.',
      fr: 'Un protocole de requêtes réseau fondé sur XML. Il évite la plupart des fonctions de HTTP et dépend beaucoup des outils et du code généré.' } },
    { id: 'rpc', p: 134, name: { en: 'RPC (remote procedure call)', fr: 'RPC (appel de procédure à distance)' }, def: {
      en: 'Making a request to another machine look like calling a function in your own program.',
      fr: 'Donner à une requête vers une autre machine l’apparence d’un appel de fonction dans votre programme.' } },
    { id: 'location-transparency', p: 134, name: { en: 'location transparency', fr: 'transparence de localisation' }, def: {
      en: 'The idea that calling something far away should look the same as calling something local.',
      fr: 'L’idée qu’appeler une chose lointaine devrait ressembler à un appel local.' } },
    { id: 'message-broker', p: 137, name: { en: 'message broker (message queue)', fr: 'broker de messages (file de messages)' }, def: {
      en: 'A go-between that stores messages for a while and delivers them to whoever should receive them.',
      fr: 'Un intermédiaire qui garde les messages un moment et les remet à ceux qui doivent les recevoir.' } },
    { id: 'actor-model', p: 138, name: { en: 'actor model', fr: 'modèle d’acteurs' }, def: {
      en: 'A way to write concurrent programs: each actor keeps its own private state, handles one message at a time, and talks only by messages.',
      fr: 'Une façon d’écrire des programmes concurrents : chaque acteur garde son état privé, traite un message à la fois et ne parle que par messages.' } },
  ],
  concepts: [
    {
      id: 'both-ways-compatibility', p: [111, 112],
      link: { en: 'since both versions run at once', fr: 'puisque les deux versions cohabitent' },
      title: { en: 'Old and new code must get along', fr: 'Ancien et nouveau code doivent s’entendre' },
      line: {
        en: 'During an update, both versions run at once. Data must be readable **in both directions**.',
        fr: 'Pendant une mise à jour, les deux versions tournent ensemble. Les données doivent être lisibles **dans les deux sens**.',
      },
      story: {
        en: ['Your family keeps a notebook on the kitchen table. You grew up with it, so you can read everything grandma wrote years ago. That is **backward** compatibility: new reads old.',
          'Now you start drawing little maps in it. Grandma has never seen such a thing. If she skips the map and reads the rest, all is well. That is **forward** compatibility: old reads new.',
          'The first is easy, because you know how grandma writes. The second is harder: grandma has to be ready for things that do not exist yet.'],
        fr: ['Votre famille a un cahier sur la table de la cuisine. Vous avez grandi avec : vous savez lire tout ce que grand-mère a écrit il y a des années. C’est la **rétrocompatibilité** : le nouveau lit l’ancien.',
          'Un jour, vous y dessinez de petits plans. Grand-mère n’a jamais vu ça. Si elle saute le plan et lit le reste, tout va bien. C’est la compatibilité **vers l’avant** : l’ancien lit le nouveau.',
          'La première est facile, car vous savez comment grand-mère écrit. La seconde l’est moins : grand-mère doit être prête pour des choses qui n’existent pas encore.'],
      },
      terms: ['backward-compatibility', 'forward-compatibility', 'rolling-upgrade'],
      ideas: [
        { group: { en: 'Why versions mix', fr: 'Pourquoi les versions se mélangent' }, p: 111,
          label: { en: 'New feature, new data', fr: 'Nouvelle fonction, nouvelles données' },
          text: { en: 'Changing what an app does usually means storing something new, or showing old data in a new way.', fr: 'Changer ce que fait une application oblige souvent à enregistrer autre chose, ou à montrer autrement les données existantes.' },
          quote: { en: 'a change to an application’s features also requires a change to data that it stores', fr: 'un changement des fonctions d’une application demande aussi un changement des données qu’elle enregistre' } },
        { group: { en: 'Why versions mix', fr: 'Pourquoi les versions se mélangent' }, p: 112,
          label: { en: 'Servers change a few at a time', fr: 'Les serveurs changent petit à petit' },
          text: { en: 'With a rolling upgrade you update some machines, check that all is well, then go on. No downtime, so you can release more often.', fr: 'Avec une mise à jour progressive, on met à jour quelques machines, on vérifie, puis on continue. Pas d’interruption : on peut livrer plus souvent.' },
          quote: { en: 'This allows new versions to be deployed without service downtime', fr: 'Cela permet de déployer de nouvelles versions sans interruption de service' } },
        { group: { en: 'Why versions mix', fr: 'Pourquoi les versions se mélangent' }, p: 112,
          label: { en: 'You do not control people’s phones', fr: 'Vous ne contrôlez pas les téléphones' },
          text: { en: 'An app on a user’s device may stay old for a long time. You cannot count on everyone updating.', fr: 'Une application installée chez l’utilisateur peut rester ancienne longtemps. Vous ne pouvez pas compter sur une mise à jour générale.' },
          quote: { en: 'you’re at the mercy of the user, who may not install the update for some time', fr: 'vous dépendez de l’utilisateur, qui peut tarder à installer la mise à jour' } },
        { group: { en: 'The two directions', fr: 'Les deux sens' }, p: 112,
          label: { en: 'Backward: new reads old', fr: 'En arrière : le nouveau lit l’ancien' },
          text: { en: 'Usually the easy one. The old format is known, so you can handle it, if need be by keeping the old reading code.', fr: 'En général la plus facile. L’ancien format est connu, donc on peut le gérer, au besoin en gardant l’ancien code de lecture.' },
          quote: { en: 'Backward compatibility is normally not hard to achieve', fr: 'La rétrocompatibilité n’est normalement pas difficile à obtenir' } },
        { group: { en: 'The two directions', fr: 'Les deux sens' }, p: 112,
          label: { en: 'Forward: old reads new', fr: 'En avant : l’ancien lit le nouveau' },
          text: { en: 'The trickier one. Code already written must step over things invented after it.', fr: 'La plus délicate. Un code déjà écrit doit passer par-dessus des choses inventées après lui.' },
          quote: { en: 'it requires older code to ignore additions made by a newer version of the code', fr: 'elle exige que l’ancien code ignore les ajouts faits par une version plus récente' } },
      ],
      scene: {
        title: { en: 'Three servers upgraded one at a time, sharing the same data', fr: 'Trois serveurs mis à jour un par un, qui partagent les mêmes données' },
        setup(s) {
          const v = [1, 1, 1];
          const m = [0, 1, 2].map(i => s.box(14 + i * 116, 18, 100, 50, { en: `Server ${i + 1}\nv1`, fr: `Serveur ${i + 1}\nv1` }));
          const db = s.db(120, 146, 120, 74, { en: 'Shared\ndata', fr: 'Données\npartagées' });
          m.forEach(x => s.line(x, db));
          let careful = false;
          const clear = () => m.forEach(x => x.cls('bad', false).cls('good', false));
          const mixed = () => {
            clear();
            if (v.includes(1) && v.includes(2)) return true;
            s.say(v[0] === 1 ? { en: 'All servers still run v1. Upgrade one first.', fr: 'Tous les serveurs sont encore en v1. Mettez-en un à jour d’abord.' }
              : { en: 'Every server runs v2 now. The mix is over, until the next release.', fr: 'Tous les serveurs sont en v2. Le mélange est fini, jusqu’à la prochaine version.' });
            return false;
          };
          s.say({ en: 'Upgrade a server, then let old and new code read each other’s data.', fr: 'Mettez un serveur à jour, puis laissez l’ancien et le nouveau code lire les données l’un de l’autre.' });
          s.button({ en: 'Upgrade a server', fr: 'Mettre un serveur à jour' }, async () => {
            clear();
            const i = v.indexOf(1);
            if (i < 0) return mixed();
            v[i] = 2; m[i].say({ en: `Server ${i + 1}\nv2`, fr: `Serveur ${i + 1}\nv2` }).cls('on');
            s.say(v.includes(1) ? { en: 'One more server on v2. The others still run v1, and users notice no stop.', fr: 'Un serveur de plus en v2. Les autres restent en v1, et personne ne voit d’arrêt.' }
              : { en: 'All upgraded, one by one, without stopping the service.', fr: 'Tous à jour, un par un, sans arrêter le service.' });
          });
          s.button({ en: 'v1 writes, v2 reads', fr: 'v1 écrit, v2 lit' }, async () => {
            if (!mixed()) return;
            const o = m[v.indexOf(1)], n = m[v.indexOf(2)];
            await s.fly(o, db, { en: 'v1 data', fr: 'v1' }); await s.fly(db, n, { en: 'v1 data', fr: 'v1' });
            n.cls('good');
            s.say({ en: '**Backward** compatibility. The author of v2 knew the v1 format, so this is normally easy.', fr: '**Rétrocompatibilité**. L’auteur de la v2 connaissait le format v1 : c’est normalement facile.' });
          });
          s.button({ en: 'v2 writes, v1 reads', fr: 'v2 écrit, v1 lit' }, async () => {
            if (!mixed()) return;
            const o = m[v.indexOf(1)], n = m[v.indexOf(2)];
            await s.fly(n, db, { en: 'v2 data', fr: 'v2' }); await s.fly(db, o, { en: 'v2 data', fr: 'v2' });
            o.cls(careful ? 'good' : 'bad');
            s.say(careful ? { en: '**Forward** compatibility. The old code steps over the part it does not know.', fr: 'Compatibilité **vers l’avant**. L’ancien code saute la partie qu’il ne connaît pas.' }
              : { en: 'The old code meets something it has never seen, and trips. It was not ready to ignore additions.', fr: 'L’ancien code rencontre une chose inconnue et trébuche. Il n’était pas prêt à ignorer les ajouts.' });
          });
          s.button({ en: 'Make v1 skip unknown parts', fr: 'Apprendre à v1 à ignorer l’inconnu' }, async () => {
            careful = true; clear();
            s.say({ en: 'From now on the old code ignores additions. Try “v2 writes, v1 reads” again.', fr: 'L’ancien code ignore désormais les ajouts. Réessayez « v2 écrit, v1 lit ».' });
          });
        },
      },
      quiz: {
        q: { en: 'An old mobile app receives data with a field added last week, and still works. What is this?', fr: 'Une vieille application mobile reçoit des données avec un champ ajouté la semaine dernière, et marche encore. Qu’est-ce que c’est ?' },
        options: [{ en: 'Backward compatibility', fr: 'De la rétrocompatibilité' }, { en: 'A rolling upgrade', fr: 'Une mise à jour progressive' }, { en: 'Forward compatibility', fr: 'De la compatibilité vers l’avant' }],
        answer: 2,
        why: { en: 'Older code is reading data written by newer code, and ignores the addition.', fr: 'Un ancien code lit des données écrites par un code plus récent, et ignore l’ajout.' },
      },
      cards: [
        { id: 'which-way', q: { en: 'Backward or forward compatibility: who reads what?', fr: 'Rétrocompatibilité ou compatibilité vers l’avant : qui lit quoi ?' }, a: { en: 'Backward: new code reads old data. Forward: old code reads new data.', fr: 'Rétrocompatibilité : le nouveau code lit les anciennes données. Vers l’avant : l’ancien code lit les nouvelles.' } },
        { id: 'harder', q: { en: 'Why is forward compatibility usually the harder one?', fr: 'Pourquoi la compatibilité vers l’avant est-elle souvent la plus difficile ?' }, a: { en: 'Old code must ignore additions made after it was written. New code, on the other hand, already knows the old format.', fr: 'L’ancien code doit ignorer des ajouts faits après lui. Le nouveau code, lui, connaît déjà l’ancien format.' } },
        { id: 'why-mix', q: { en: 'Why do old and new versions run at the same time?', fr: 'Pourquoi d’anciennes et de nouvelles versions tournent-elles en même temps ?' }, a: { en: 'Servers are upgraded a few at a time, and users may delay installing an update.', fr: 'Les serveurs sont mis à jour petit à petit, et les utilisateurs peuvent tarder à installer une mise à jour.' } },
      ],
    },
    {
      id: 'memory-to-bytes', p: [112, 114],
      link: { en: 'to travel, data becomes bytes', fr: 'pour voyager, tout devient octets' },
      title: { en: 'Data must be flattened to travel', fr: 'Pour voyager, les données doivent être mises à plat' },
      line: {
        en: 'In memory, data is a web of links. On disk or on the network, it is a line of bytes. **Encoding** goes from one to the other.',
        fr: 'En mémoire, les données sont une toile de liens. Sur disque ou sur le réseau, c’est une suite d’octets. L’**encodage** passe de l’une à l’autre.',
      },
      story: {
        en: ['You built a spaceship out of bricks and want to send it to a friend. It will not fit in an envelope. So you write building instructions, one step after another, and post those.',
          'Writing the instructions is **encoding**. Your friend rebuilding the ship is **decoding**.',
          'If you write in a secret language only your family speaks, your friend is stuck. And if your friend blindly builds whatever arrives in the post, a nasty stranger can make them build something dangerous.'],
        fr: ['Vous avez construit un vaisseau en briques et voulez l’envoyer à un ami. Il n’entre pas dans une enveloppe. Vous écrivez donc la notice, étape après étape, et vous la postez.',
          'Écrire la notice, c’est **encoder**. Votre ami qui reconstruit le vaisseau, c’est **décoder**.',
          'Si vous écrivez dans une langue secrète que seule votre famille parle, votre ami est bloqué. Et s’il construit aveuglément tout ce qui arrive par la poste, un inconnu malveillant peut lui faire construire une chose dangereuse.'],
      },
      terms: ['encoding', 'decoding'],
      ideas: [
        { group: { en: 'Two shapes of data', fr: 'Deux formes de données' }, p: 112,
          label: { en: 'In memory: linked objects', fr: 'En mémoire : des objets reliés' },
          text: { en: 'Objects, lists and trees point to each other. That suits the processor.', fr: 'Des objets, des listes et des arbres se pointent les uns les autres. Cela convient bien au processeur.' },
          quote: { en: 'optimized for efficient access and manipulation by the CPU (typically using pointers)', fr: 'optimisées pour un accès et une manipulation efficaces par le processeur (en général avec des pointeurs)' } },
        { group: { en: 'Two shapes of data', fr: 'Deux formes de données' }, p: 112,
          label: { en: 'Outside: a line of bytes', fr: 'Dehors : une suite d’octets' },
          text: { en: 'A pointer is an address in your own memory. It means nothing to another program, so everything must be written out in full.', fr: 'Un pointeur est une adresse dans votre propre mémoire. Il ne veut rien dire pour un autre programme : tout doit être écrit en entier.' },
          quote: { en: 'you have to encode it as some kind of self-contained sequence of bytes', fr: 'il faut l’encoder en une suite d’octets qui se suffit à elle-même' } },
        { group: { en: 'The built-in shortcut', fr: 'Le raccourci du langage' }, p: 113,
          label: { en: 'Handy, but it locks you in', fr: 'Pratique, mais il vous enferme' },
          text: { en: 'Java’s `Serializable`, Ruby’s `Marshal` and Python’s `pickle` save objects with very little code. Reading the result from another language is very hard.', fr: '`Serializable` en Java, `Marshal` en Ruby et `pickle` en Python enregistrent des objets avec très peu de code. Relire le résultat depuis un autre langage est très difficile.' },
          quote: { en: 'The encoding is often tied to a particular programming language', fr: 'L’encodage est souvent lié à un langage de programmation particulier' } },
        { group: { en: 'The built-in shortcut', fr: 'Le raccourci du langage' }, p: 113,
          label: { en: 'It can open the door to attackers', fr: 'Il peut ouvrir la porte aux attaquants' },
          text: { en: 'To rebuild objects, the decoder must be able to create any class. Someone who controls the bytes may end up running their own code on your machine.', fr: 'Pour reconstruire les objets, le décodeur doit pouvoir créer n’importe quelle classe. Celui qui contrôle les octets peut finir par exécuter son propre code chez vous.' },
          quote: { en: 'the decoding process needs to be able to instantiate arbitrary classes', fr: 'le décodage doit pouvoir instancier des classes arbitraires' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 114,
          label: { en: 'Keep it for short-lived things', fr: 'Le garder pour l’éphémère' },
          text: { en: 'Versioning and speed are often afterthoughts too. Use built-in encoding only for data that will not last.', fr: 'Les versions et la vitesse y sont souvent négligées aussi. N’utilisez l’encodage du langage que pour des données qui ne dureront pas.' },
          quote: { en: 'it’s generally a bad idea to use your language’s built-in encoding for anything other than very transient purposes', fr: 'utiliser l’encodage intégré à votre langage est en général une mauvaise idée, sauf pour un usage très passager' } },
      ],
      scene: {
        title: { en: 'Objects in memory become bytes and travel to another program', fr: 'Des objets en mémoire deviennent des octets et voyagent vers un autre programme' },
        setup(s) {
          s.text(66, 14, { en: 'Java, in memory', fr: 'Java, en mémoire' });
          const o = [s.box(10, 32, 58, 32, { en: 'User', fr: 'Client' }), s.box(66, 92, 58, 32, { en: 'Name', fr: 'Nom' }), s.box(10, 152, 58, 32, { en: 'Tags', fr: 'Tags' })];
          s.line(o[0], o[1]); s.line(o[0], o[2]); s.line(o[1], o[2]);
          const bytes = s.box(148, 88, 80, 40, '', 'off');
          const b = s.box(262, 78, 88, 60, 'Python');
          s.line(bytes, b);
          let bad;
          s.steps([
            { say: { en: 'In memory, objects point to each other. Those arrows mean nothing to another program.', fr: 'En mémoire, les objets se pointent les uns les autres. Ces flèches ne veulent rien dire pour un autre programme.' } },
            { say: { en: '**Encoding**: everything is written out as one line of bytes. First with the language’s own format.', fr: '**Encodage** : tout est écrit en une suite d’octets. D’abord avec le format du langage.' },
              run: async () => { await Promise.all(o.map(x => s.fly(x, bytes, '...'))); bytes.cls('off', false).say({ en: 'Java\nbytes', fr: 'Octets\nJava' }); } },
            { say: { en: 'Python receives them. Java’s private format is very hard to read from here.', fr: 'Python les reçoit. Le format privé de Java est très difficile à lire d’ici.' },
              run: async () => { await s.fly(bytes, b, { en: 'bytes', fr: 'octets' }); b.cls('bad').say('Python\n???'); } },
            { say: { en: 'With a standard format such as JSON, many languages can **decode** the same bytes.', fr: 'Avec un format standard comme JSON, beaucoup de langages peuvent **décoder** les mêmes octets.' },
              run: async () => { bytes.say('JSON'); await s.fly(bytes, b, 'JSON'); b.cls('bad', false).cls('good').say('Python\nok'); } },
            { say: { en: 'The other danger of language formats: an attacker sends crafted bytes, and the decoder creates whatever classes they ask for.', fr: 'L’autre danger des formats de langage : un attaquant envoie des octets piégés, et le décodeur crée les classes qu’il demande.' },
              run: async () => { bad = s.user(170, 178, { en: 'Attacker', fr: 'Attaquant' }); bytes.say({ en: 'Java\ndecoder', fr: 'Décodeur\nJava' }); await s.fly(bad, bytes, '!!!', 700); await s.fly(bytes, o[1], '!!!', 700); o.forEach(x => x.cls('bad')); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'You must store user profiles for years. Is Python’s `pickle` a good format?', fr: 'Vous devez garder des profils pendant des années. Le `pickle` de Python est-il un bon format ?' },
        options: [{ en: 'No: it ties you to one language, and versions are an afterthought', fr: 'Non : il vous lie à un langage, et les versions y sont négligées' }, { en: 'Yes: it is built in, so it is the safest', fr: 'Oui : il est intégré, donc le plus sûr' }, { en: 'Yes: any language can read bytes', fr: 'Oui : tous les langages savent lire des octets' }],
        answer: 0,
        why: { en: 'Built-in formats suit only very short-lived data. They are also a frequent source of security problems.', fr: 'Les formats intégrés ne conviennent qu’à des données très passagères. Ils sont aussi une source fréquente de problèmes de sécurité.' },
      },
      cards: [
        { id: 'why-encode', q: { en: 'Why can you not send an object from memory as it is?', fr: 'Pourquoi ne peut-on pas envoyer tel quel un objet en mémoire ?' }, a: { en: 'It contains pointers, which mean nothing to another process. You need a self-contained line of bytes.', fr: 'Il contient des pointeurs, qui ne veulent rien dire pour un autre processus. Il faut une suite d’octets qui se suffise à elle-même.' } },
        { id: 'four-problems', q: { en: 'What four problems come with language-specific encodings?', fr: 'Quels quatre problèmes posent les encodages propres à un langage ?' }, a: { en: 'Tied to one language, security holes when decoding, poor handling of versions, and often poor efficiency.', fr: 'Liés à un seul langage, failles de sécurité au décodage, versions mal gérées et souvent peu efficaces.' } },
      ],
    },
    {
      id: 'textual-formats', p: [114, 115],
      parent: 'memory-to-bytes', link: { en: 'one way: readable text', fr: 'une façon : du texte lisible' },
      title: { en: 'JSON, XML and CSV: good enough, with traps', fr: 'JSON, XML et CSV : suffisants, mais avec des pièges' },
      line: {
        en: 'Everyone can read them, which matters most between organisations. But they are vague about **numbers** and **raw bytes**.',
        fr: 'Tout le monde sait les lire, et c’est ce qui compte entre organisations. Mais ils sont flous sur les **nombres** et les **octets bruts**.',
      },
      story: {
        en: ['You leave a note on the fridge: “42”. Is it a number of eggs, a bus line, or a door code? The note does not say.',
          'Text formats are like that note. Easy to write, easy to read, sometimes unclear. If you agree on the meaning beforehand, the trouble goes away. That agreement is a **schema**.',
          'And a photo does not fit on a note made of letters. You can describe it dot by dot in writing, but the note gets a third longer.'],
        fr: ['Vous laissez un mot sur le frigo : « 42 ». Un nombre d’œufs, une ligne de bus, un code de porte ? Le mot ne le dit pas.',
          'Les formats texte sont comme ce mot. Faciles à écrire, faciles à lire, parfois ambigus. Si on se met d’accord avant sur le sens, le problème disparaît. Cet accord, c’est un **schéma**.',
          'Et une photo ne tient pas sur un mot fait de lettres. On peut la décrire point par point, mais le mot s’allonge d’un tiers.'],
      },
      terms: ['base64-text'],
      ideas: [
        { group: { en: 'The traps', fr: 'Les pièges' }, p: 114,
          label: { en: 'Numbers are ambiguous', fr: 'Les nombres sont ambigus' },
          text: { en: 'XML and CSV cannot tell the number 42 from the text “42”. JSON can, but it does not separate whole numbers from decimals, and says nothing of precision.', fr: 'XML et CSV ne distinguent pas le nombre 42 du texte « 42 ». JSON le fait, mais ne sépare pas les entiers des décimaux et ne dit rien de la précision.' },
          quote: { en: 'it doesn’t distinguish integers and floating-point numbers, and it doesn’t specify a precision', fr: 'il ne distingue pas les entiers des nombres à virgule flottante et ne précise pas la précision' } },
        { group: { en: 'The traps', fr: 'Les pièges' }, p: 114,
          label: { en: 'No room for raw bytes', fr: 'Pas de place pour des octets bruts' },
          text: { en: 'JSON and XML handle human text well, but not raw bytes. The usual workaround is Base64, which makes the data a third bigger.', fr: 'JSON et XML gèrent bien le texte humain, mais pas les octets bruts. On contourne avec Base64, qui grossit les données d’un tiers.' },
          quote: { en: 'This works, but it’s somewhat hacky and increases the data size by 33%.', fr: 'Cela marche, mais c’est un peu bricolé et augmente la taille des données de 33 %.' } },
        { group: { en: 'The traps', fr: 'Les pièges' }, p: 115,
          label: { en: 'CSV leaves everything to you', fr: 'CSV vous laisse tout faire' },
          text: { en: 'It has no schema. Your app must know what each column means, and a comma inside a value may confuse some parsers.', fr: 'Il n’a pas de schéma. Votre application doit savoir ce que veut dire chaque colonne, et une virgule dans une valeur peut perdre certains parseurs.' },
          quote: { en: 'it is up to the application to define the meaning of each row and column', fr: 'c’est à l’application de définir le sens de chaque ligne et de chaque colonne' } },
        { group: { en: 'When to use them', fr: 'Quand les utiliser' }, p: 115,
          label: { en: 'Great between organisations', fr: 'Très bien entre organisations' },
          text: { en: 'When two companies exchange data, agreeing on any format at all is the hard part. Beauty and speed come after.', fr: 'Quand deux entreprises échangent des données, le plus dur est de s’accorder sur un format, quel qu’il soit. L’élégance et la vitesse passent après.' },
          quote: { en: 'The difficulty of getting different organizations to agree on anything outweighs most other concerns.', fr: 'La difficulté d’obtenir un accord entre organisations dépasse la plupart des autres soucis.' } },
        { group: { en: 'When to use them', fr: 'Quand les utiliser' }, p: 115,
          label: { en: 'Inside your walls, consider binary', fr: 'Chez vous, pensez au binaire' },
          text: { en: 'For internal data you are free to pick something smaller or faster. On small data the gain hardly shows. On terabytes it can be big.', fr: 'Pour des données internes, vous êtes libre de choisir plus compact ou plus rapide. Sur peu de données, le gain se voit à peine. Sur des téraoctets, il peut être important.' },
          quote: { en: 'once you get into the terabytes, the choice of data format can have a big impact', fr: 'une fois qu’on atteint les téraoctets, le choix du format peut avoir un gros impact' } },
      ],
      scene: {
        title: { en: 'Sending a number and an image through text formats', fr: 'Envoyer un nombre et une image dans des formats texte' },
        setup(s) {
          const a = s.box(10, 56, 90, 50, { en: 'Sender', fr: 'Expéditeur' }), b = s.box(250, 56, 100, 50, { en: 'Receiver', fr: 'Destinataire' });
          const sch = s.box(125, 8, 100, 32, { en: 'No schema', fr: 'Sans schéma' }, 'off');
          s.line(a, b);
          s.text(56, 184, { en: 'Size of\nthe image', fr: 'Taille de\nl’image' });
          s.bar(116, 208, 54, 54, { en: 'raw', fr: 'brut' });
          const b64 = s.bar(196, 208, 54, 0, 'Base64'), more = s.text(290, 172, '');
          let schema = false;
          const clear = () => b.cls('bad', false).cls('good', false).say({ en: 'Receiver', fr: 'Destinataire' });
          s.say({ en: 'Send things, then add a schema and send them again.', fr: 'Envoyez des choses, puis ajoutez un schéma et recommencez.' });
          s.button({ en: 'Send “42” in CSV', fr: 'Envoyer « 42 » en CSV' }, async () => {
            clear(); await s.fly(a, b, '42');
            b.cls(schema ? 'good' : 'bad').say(schema ? { en: 'A number:\n42', fr: 'Un nombre :\n42' } : { en: 'Number?\nText?', fr: 'Nombre ?\nTexte ?' });
            s.say(schema ? { en: 'The external schema says “this column is a number”. No more doubt.', fr: 'Le schéma externe dit « cette colonne est un nombre ». Plus de doute.' }
              : { en: 'The digits arrived, but CSV does not say whether they are a number or a piece of text.', fr: 'Les chiffres sont arrivés, mais CSV ne dit pas si c’est un nombre ou un texte.' });
          });
          s.button({ en: 'Send an image in JSON', fr: 'Envoyer une image en JSON' }, async () => {
            clear(); await s.fly(a, { x: 175, y: 81 }, { en: 'raw', fr: 'brut' }); a.cls('bad'); await s.wait(500); a.cls('bad', false);
            s.say({ en: 'Blocked. JSON carries human text, not raw bytes.', fr: 'Bloqué. JSON transporte du texte humain, pas des octets bruts.' });
          });
          s.button({ en: 'Use Base64', fr: 'Utiliser Base64' }, async () => {
            clear(); b64.set(72).cls('bad'); more.say('+33%'); await s.fly(a, b, 'Base64');
            b.cls(schema ? 'good' : 'bad').say(schema ? { en: 'An image', fr: 'Une image' } : { en: 'Odd text?', fr: 'Drôle de\ntexte ?' });
            s.say(schema ? { en: 'It gets through, a third bigger, and the schema tells the receiver to turn it back into bytes.', fr: 'Cela passe, un tiers plus gros, et le schéma dit au destinataire de le reconvertir en octets.' }
              : { en: 'It gets through as text, a third bigger. But who tells the receiver it is an image and not a message?', fr: 'Cela passe sous forme de texte, un tiers plus gros. Mais qui dit au destinataire que c’est une image et non un message ?' });
          });
          s.button({ en: 'Agree on a schema', fr: 'S’accorder sur un schéma' }, async () => { schema = true; clear(); sch.cls('off', false).cls('good').say({ en: 'Schema', fr: 'Schéma' }); s.say({ en: 'Both sides now share a description of the data. Without one, each app has to hardcode it.', fr: 'Les deux côtés partagent une description des données. Sans elle, chaque application doit la coder en dur.' }); });
        },
      },
      quiz: {
        q: { en: 'Your company must exchange data with twenty other companies. Which quality matters most?', fr: 'Votre entreprise échange des données avec vingt autres. Quelle qualité compte le plus ?' },
        options: [{ en: 'The smallest possible size', fr: 'La plus petite taille possible' }, { en: 'Everyone agrees on the format', fr: 'Tout le monde est d’accord sur le format' }, { en: 'The fastest parsing', fr: 'Le parsing le plus rapide' }],
        answer: 1,
        why: { en: 'As long as people agree, elegance and efficiency often do not matter much. Agreement is the hard part.', fr: 'Tant qu’on est d’accord, l’élégance et l’efficacité importent souvent peu. C’est l’accord qui est difficile.' },
      },
      cards: [
        { id: 'numbers', q: { en: 'How do CSV, XML and JSON each treat numbers?', fr: 'Comment CSV, XML et JSON traitent-ils les nombres ?' }, a: { en: 'CSV and XML do not separate numbers from text without a schema. JSON does, but does not separate integers from decimals or give a precision.', fr: 'CSV et XML ne séparent pas nombres et texte sans schéma. JSON le fait, mais ne sépare pas entiers et décimaux et ne donne pas de précision.' } },
        { id: 'base64', q: { en: 'Why do people put Base64 in JSON, and what does it cost?', fr: 'Pourquoi met-on du Base64 dans du JSON, et à quel prix ?' }, a: { en: 'JSON has no type for raw bytes. Writing them as Base64 text works, but takes 33% more room.', fr: 'JSON n’a pas de type pour les octets bruts. Les écrire en texte Base64 marche, mais prend 33 % de place en plus.' } },
      ],
    },
    {
      id: 'twitter-tweet-ids', kind: 'case', p: 114,
      parent: 'textual-formats', link: { en: 'goes wrong with big numbers', fr: 'coince avec les grands nombres' },
      title: { en: 'Why Twitter sends every tweet’s id twice', fr: 'Pourquoi Twitter envoie deux fois l’identifiant de chaque tweet' },
      line: {
        en: 'The ids are too big for JavaScript’s numbers, so Twitter also writes them as **text**.',
        fr: 'Les identifiants sont trop grands pour les nombres de JavaScript. Twitter les écrit donc aussi sous forme de **texte**.',
      },
      story: {
        en: ['Twitter identifies each tweet with a **64-bit number**. Its API answers in JSON.',
          'JSON does not say how precise a number must be. JavaScript, for one, reads numbers as floating point, and above **2 to the power of 53** those can no longer represent every whole number exactly.',
          'Tweet ids can be larger than that. So a JavaScript app that reads the id as a number gets an **inaccurate** one.',
          'Twitter’s way around it: put the id in the JSON **twice**. Once as a number, and once as a string of digits.'],
        fr: ['Twitter identifie chaque tweet par un **nombre de 64 bits**. Son API répond en JSON.',
          'JSON ne dit pas quelle précision un nombre doit avoir. JavaScript, par exemple, lit les nombres en virgule flottante, et au-dessus de **2 puissance 53** ceux-ci ne représentent plus tous les entiers exactement.',
          'Les identifiants de tweets peuvent dépasser cette limite. Une application JavaScript qui lit l’identifiant comme un nombre en obtient donc un **inexact**.',
          'La parade de Twitter : mettre l’identifiant **deux fois** dans le JSON. Une fois comme nombre, une fois comme chaîne de chiffres.'],
      },
      terms: ['decoding'],
      ideas: [
        { group: { en: 'What went wrong', fr: 'Ce qui coinçait' }, p: 114,
          label: { en: 'Large integers lose accuracy', fr: 'Les grands entiers perdent en exactitude' },
          text: { en: 'Beyond 2 to the 53, a double-precision number cannot represent every integer exactly.', fr: 'Au-delà de 2 puissance 53, un nombre en double précision ne peut plus représenter exactement tous les entiers.' },
          quote: { en: 'such numbers become inaccurate when parsed in a language that uses floating-point numbers (such as JavaScript)', fr: 'ces nombres deviennent inexacts quand ils sont lus par un langage qui utilise des nombres à virgule flottante (comme JavaScript)' } },
        { group: { en: 'What went wrong', fr: 'Ce qui coinçait' }, p: 114,
          label: { en: 'The format never warned anyone', fr: 'Le format n’a prévenu personne' },
          text: { en: 'JSON does not specify a precision, so nothing in it says that a number may be too big for the reader.', fr: 'JSON ne fixe pas de précision : rien n’y dit qu’un nombre peut être trop grand pour le lecteur.' },
          quote: { en: 'There is a lot of ambiguity around the encoding of numbers.', fr: 'Il y a beaucoup d’ambiguïté autour de l’encodage des nombres.' } },
        { group: { en: 'The way out', fr: 'La parade' }, p: 114,
          label: { en: 'Send the id as text too', fr: 'Envoyer aussi l’identifiant en texte' },
          text: { en: 'A string keeps every digit. The number stays in the JSON, right beside it.', fr: 'Une chaîne garde tous les chiffres. Le nombre reste dans le JSON, juste à côté.' },
          quote: { en: 'includes tweet IDs twice, once as a JSON number and once as a decimal string', fr: 'contient deux fois les identifiants de tweets, une fois comme nombre JSON et une fois comme chaîne décimale' } },
      ],
      scene: {
        title: { en: 'A tweet id travels to a JavaScript app, as a number and then as text', fr: 'Un identifiant de tweet voyage vers une application JavaScript, en nombre puis en texte' },
        setup(s) {
          const tw = s.box(8, 84, 88, 60, { en: 'Twitter\n64-bit id', fr: 'Twitter\nid 64 bits' });
          const js = s.box(128, 74, 104, 80, 'JSON', 'off');
          const app = s.box(262, 84, 90, 60, { en: 'JavaScript\napp', fr: 'Appli\nJavaScript' });
          s.line(tw, js); s.line(js, app);
          const note = s.text(180, 200, '');
          s.steps([
            { say: { en: 'Every tweet has an id: a 64-bit whole number.', fr: 'Chaque tweet a un identifiant : un nombre entier de 64 bits.' } },
            { say: { en: 'The API writes it in JSON as a number. So far, so good.', fr: 'L’API l’écrit en JSON comme un nombre. Jusqu’ici, tout va bien.' },
              run: async () => { await s.fly(tw, js, 'id'); js.cls('off', false).say({ en: 'id: number', fr: 'id : nombre' }); } },
            { say: { en: 'JavaScript reads it as a floating-point number. Above 2 to the 53, whole numbers become **inaccurate**. The app may hold the wrong id.', fr: 'JavaScript le lit en virgule flottante. Au-dessus de 2 puissance 53, les entiers deviennent **inexacts**. L’application peut avoir un mauvais identifiant.' },
              run: async () => { await s.fly(js, app, 'id'); app.cls('bad').say({ en: 'about id\n(inexact)', fr: 'environ id\n(inexact)' }); note.say({ en: 'Limit: 2 to the power of 53', fr: 'Limite : 2 puissance 53' }); } },
            { say: { en: 'So Twitter sends the id twice: as a number **and** as a string of digits.', fr: 'Twitter envoie donc l’identifiant deux fois : en nombre **et** en chaîne de chiffres.' },
              run: async () => { await s.fly(tw, js, 'id, "id"'); js.say({ en: 'id: number\nid: "text"', fr: 'id : nombre\nid : "texte"' }).cls('good'); } },
            { say: { en: 'The app takes the text version. Text is copied digit by digit, so nothing is lost.', fr: 'L’application prend la version texte. Un texte se copie chiffre par chiffre : rien n’est perdu.' },
              run: async () => { await s.fly(js, app, '"id"'); app.cls('bad', false).cls('good').say({ en: 'exact id', fr: 'id exact' }); note.say(''); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What was the real cause of the wrong ids?', fr: 'Quelle était la vraie cause des mauvais identifiants ?' },
        options: [{ en: 'JavaScript’s floating-point numbers cannot hold all large integers exactly', fr: 'Les nombres flottants de JavaScript ne gardent pas exactement tous les grands entiers' }, { en: 'Twitter’s JSON was invalid', fr: 'Le JSON de Twitter était invalide' }, { en: 'The network damaged the numbers', fr: 'Le réseau abîmait les nombres' }],
        answer: 0,
        why: { en: 'Above 2 to the 53, not every integer can be represented exactly in a double-precision number.', fr: 'Au-dessus de 2 puissance 53, un nombre en double précision ne peut pas représenter exactement tous les entiers.' },
      },
      cards: [
        { id: 'twice', q: { en: 'Why does Twitter’s JSON contain each tweet id as both a number and a string?', fr: 'Pourquoi le JSON de Twitter contient-il chaque identifiant en nombre et en chaîne ?' }, a: { en: 'JavaScript does not read integers above 2 to the 53 exactly. The string keeps every digit.', fr: 'JavaScript ne lit pas exactement les entiers au-delà de 2 puissance 53. La chaîne garde tous les chiffres.' } },
        { id: 'your-api', q: { en: 'Your API returns 64-bit ids to browsers in JSON. What can you do to keep them exact?', fr: 'Votre API renvoie des identifiants de 64 bits à des navigateurs en JSON. Comment les garder exacts ?' }, a: { en: 'Do as Twitter does: send them as strings too.', fr: 'Faire comme Twitter : les envoyer aussi sous forme de chaînes.' } },
      ],
    },
    {
      id: 'record-on-a-diet', kind: 'case', p: [115, 122],
      parent: 'memory-to-bytes', link: { en: 'another way: compact binary', fr: 'une autre façon : du binaire compact' },
      title: { en: 'One record, six formats: from 81 bytes to 32', fr: 'Un enregistrement, six formats : de 81 octets à 32' },
      line: {
        en: 'The book encodes the same small record again and again. The big saving comes from **not repeating the field names**.',
        fr: 'Le livre encode le même petit enregistrement encore et encore. Le gros gain vient de **ne plus répéter les noms des champs**.',
      },
      story: {
        en: ['The book’s example: a person called Martin, a favourite number, 1337, and two interests, daydreaming and hacking.',
          'As plain **JSON** without spaces, it takes 81 bytes. **MessagePack**, a binary version of JSON, takes 66. A small gain, because the names `userName`, `favoriteNumber` and `interests` are still written inside.',
          'Thrift’s **BinaryProtocol** needs 59 bytes. A shared schema gives each field a number, so the data holds 1, 2, 3 instead of names.',
          'Thrift’s **CompactProtocol** squeezes that to 34 by packing type and number into one byte, and by using fewer bytes for small numbers. **Protocol Buffers** does nearly the same in 33.',
          '**Avro** wins with 32. It writes only the values, one after the other, with nothing to say which is which.'],
        fr: ['L’exemple du livre : une personne nommée Martin, un nombre préféré, 1337, et deux centres d’intérêt, « daydreaming » et « hacking ».',
          'En **JSON** simple, sans espaces, il prend 81 octets. **MessagePack**, une version binaire de JSON, en prend 66. Le gain est faible, car les noms `userName`, `favoriteNumber` et `interests` y sont toujours écrits.',
          'Le **BinaryProtocol** de Thrift demande 59 octets. Un schéma partagé donne un numéro à chaque champ : les données contiennent 1, 2, 3 au lieu des noms.',
          'Le **CompactProtocol** de Thrift descend à 34, en rangeant type et numéro dans un seul octet et en utilisant moins d’octets pour les petits nombres. **Protocol Buffers** fait presque pareil en 33.',
          '**Avro** gagne avec 32. Il n’écrit que les valeurs, à la suite, sans rien pour dire laquelle est laquelle.'],
      },
      terms: ['binary-encoding', 'field-tag'],
      ideas: [
        { group: { en: 'Small gains', fr: 'Petits gains' }, p: 115,
          label: { en: 'Binary JSON still carries the names', fr: 'Le JSON binaire garde les noms' },
          text: { en: 'Without a schema, each record has to spell out its own field names.', fr: 'Sans schéma, chaque enregistrement doit écrire en toutes lettres les noms de ses champs.' },
          quote: { en: 'since they don’t prescribe a schema, they need to include all the object field names within the encoded data', fr: 'comme ils n’imposent pas de schéma, ils doivent inclure tous les noms de champs dans les données encodées' } },
        { group: { en: 'Small gains', fr: 'Petits gains' }, p: 116,
          label: { en: 'Is it worth losing readability?', fr: 'Cela vaut-il la perte de lisibilité ?' },
          text: { en: 'From 81 to 66 bytes, you save little and can no longer read the data by eye. For the author, it is not clear that this is worth it.', fr: 'De 81 à 66 octets, on gagne peu et on ne peut plus lire les données à l’œil nu. Pour l’auteur, il n’est pas sûr que cela en vaille la peine.' },
          quote: { en: 'It’s not clear whether such a small space reduction (and perhaps a speedup in parsing) is worth the loss of human-readability.', fr: 'Il n’est pas évident qu’un gain de place aussi faible (et peut-être un parsing plus rapide) vaille la perte de lisibilité.' } },
        { group: { en: 'Where the big gain comes from', fr: 'D’où vient le gros gain' }, p: 119,
          label: { en: 'Numbers replace names', fr: 'Des numéros à la place des noms' },
          text: { en: 'Thrift and Protocol Buffers write a small tag. The schema says which field that tag means.', fr: 'Thrift et Protocol Buffers écrivent un petit numéro. Le schéma dit de quel champ il s’agit.' },
          quote: { en: 'they are a compact way of saying what field we’re talking about, without having to spell out the field name', fr: 'c’est une façon compacte de dire de quel champ on parle, sans écrire son nom' } },
        { group: { en: 'Where the big gain comes from', fr: 'D’où vient le gros gain' }, p: 119,
          label: { en: 'Small numbers take fewer bytes', fr: 'Les petits nombres prennent moins d’octets' },
          text: { en: 'In Thrift’s compact format, 1337 fits in two bytes instead of eight.', fr: 'Dans le format compact de Thrift, 1337 tient sur deux octets au lieu de huit.' },
          quote: { en: 'Rather than using a full eight bytes for the number 1337, it is encoded in two bytes', fr: 'Au lieu d’utiliser huit octets entiers pour le nombre 1337, il est encodé sur deux octets' } },
        { group: { en: 'Where the big gain comes from', fr: 'D’où vient le gros gain' }, p: 122,
          label: { en: 'Avro keeps only the values', fr: 'Avro ne garde que les valeurs' },
          text: { en: 'No tags, no types. The smallest result, but unreadable without the schema that wrote it.', fr: 'Ni numéros, ni types. Le plus petit résultat, mais illisible sans le schéma qui a servi à l’écrire.' },
          quote: { en: 'The encoding simply consists of values concatenated together.', fr: 'L’encodage est simplement une suite de valeurs collées les unes aux autres.' } },
      ],
      scene: {
        title: { en: 'The size of the same record in six formats, in bytes', fr: 'La taille du même enregistrement dans six formats, en octets' },
        setup(s) {
          const names = ['JSON', 'Message\nPack', 'Thrift\nBinary', 'Thrift\nCompact', 'Protocol\nBuffers', 'Avro'];
          const size = [81, 66, 59, 34, 33, 32];
          s.text(180, 14, { en: 'Bytes for the same record', fr: 'Octets pour le même enregistrement' });
          const add = async (i, c) => { s.bar(14 + i * 57, 196, 40, size[i] * 1.9, '', c); s.text(34 + i * 57, 216, names[i]); s.text(34 + i * 57, 186 - size[i] * 1.9, String(size[i])); await s.wait(250); };
          s.steps([
            { say: { en: 'Text JSON, with the spaces removed: 81 bytes.', fr: 'JSON en texte, sans les espaces : 81 octets.' }, run: () => add(0) },
            { say: { en: 'MessagePack turns JSON into binary, but still writes `userName`, `favoriteNumber` and `interests` in full.', fr: 'MessagePack passe JSON en binaire, mais écrit toujours `userName`, `favoriteNumber` et `interests` en entier.' }, run: () => add(1) },
            { say: { en: 'Thrift has a schema. Names give way to the numbers 1, 2, 3.', fr: 'Thrift a un schéma. Les noms laissent la place aux numéros 1, 2, 3.' }, run: () => add(2) },
            { say: { en: 'Pack type and number into one byte, shorten small integers, and the size falls sharply.', fr: 'On range type et numéro dans un octet, on raccourcit les petits entiers, et la taille chute.' }, run: async () => { await add(3, 'good'); await add(4, 'good'); } },
            { say: { en: 'Avro writes values only: 32 bytes. In return, the reader must hold the writer’s schema.', fr: 'Avro n’écrit que les valeurs : 32 octets. En échange, le lecteur doit avoir le schéma de l’écrivain.' }, run: () => add(5, 'good') },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why is MessagePack only a little smaller than JSON here?', fr: 'Pourquoi MessagePack n’est-il ici qu’un peu plus petit que JSON ?' },
        options: [{ en: 'It stores numbers as text', fr: 'Il enregistre les nombres en texte' }, { en: 'It still includes every field name', fr: 'Il contient toujours tous les noms de champs' }, { en: 'It includes the whole schema', fr: 'Il contient tout le schéma' }],
        answer: 1,
        why: { en: 'It has no schema, so the names must travel with the data.', fr: 'Il n’a pas de schéma : les noms doivent voyager avec les données.' },
      },
      cards: [
        { id: 'biggest-saving', q: { en: 'What do Thrift and Protocol Buffers write instead of field names?', fr: 'Qu’écrivent Thrift et Protocol Buffers à la place des noms de champs ?' }, a: { en: 'Field tags: small numbers defined in the schema.', fr: 'Des numéros de champ (field tags) définis dans le schéma.' } },
        { id: 'avro-smallest', q: { en: 'How does Avro get smaller still, and what is the catch?', fr: 'Comment Avro fait-il encore plus petit, et quel est le prix ?' }, a: { en: 'It writes only the values. You cannot decode them without knowing the exact schema used to write.', fr: 'Il n’écrit que les valeurs. On ne peut pas les décoder sans connaître le schéma exact utilisé à l’écriture.' } },
      ],
    },
    {
      id: 'field-tags', p: [117, 121],
      parent: 'record-on-a-diet', link: { en: 'if numbers replace the names', fr: 'si des numéros remplacent les noms' },
      title: { en: 'Thrift and Protocol Buffers: the number is the field', fr: 'Thrift et Protocol Buffers : le numéro, c’est le champ' },
      line: {
        en: 'Rename a field freely. But never change its **number**, never reuse one, and never add a **required** field.',
        fr: 'Renommez un champ librement. Mais ne changez jamais son **numéro**, n’en réutilisez jamais un, et n’ajoutez jamais un champ **obligatoire**.',
      },
      story: {
        en: ['At school, each child has a numbered coat hook. The coats carry only the number. A list at the door says “hook 2 is Leo”.',
          'If Leo asks to be called Leonardo, you correct the list. The coat is still on hook 2. But if you swap the numbers, everyone goes home in the wrong coat.',
          'A new child gets a **new** hook. Someone with last year’s list sees hook 9, shrugs, and carries on. When a child leaves, that hook stays empty, in case an old coat with that number turns up.'],
        fr: ['À l’école, chaque enfant a un crochet numéroté. Les manteaux ne portent que le numéro. Une liste à l’entrée dit « crochet 2 : Léo ».',
          'Si Léo veut qu’on l’appelle Léonard, on corrige la liste. Le manteau est toujours au crochet 2. Mais si vous échangez les numéros, tout le monde repart avec le mauvais manteau.',
          'Un nouvel enfant reçoit un **nouveau** crochet. Quelqu’un qui a la liste de l’an dernier voit le crochet 9, hausse les épaules et continue. Quand un enfant part, son crochet reste vide, au cas où un vieux manteau avec ce numéro referait surface.'],
      },
      terms: ['field-tag', 'schema-evolution', 'code-generation', 'forward-compatibility', 'backward-compatibility'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 117,
          label: { en: 'A schema is required', fr: 'Un schéma est obligatoire' },
          text: { en: 'Protocol Buffers comes from Google, Thrift from Facebook. In both, you describe your record first, and a tool can produce classes from it.', fr: 'Protocol Buffers vient de Google, Thrift de Facebook. Dans les deux, on décrit d’abord l’enregistrement, et un outil peut en tirer des classes.' },
          quote: { en: 'Both Thrift and Protocol Buffers require a schema for any data that is encoded.', fr: 'Thrift et Protocol Buffers exigent tous deux un schéma pour toute donnée encodée.' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 120,
          label: { en: 'Names are free, numbers are sacred', fr: 'Les noms sont libres, les numéros sacrés' },
          text: { en: 'The bytes hold only numbers. Change a number, and everything already written loses its meaning.', fr: 'Les octets ne contiennent que des numéros. Changez un numéro, et tout ce qui est déjà écrit perd son sens.' },
          quote: { en: 'you cannot change a field’s tag, since that would make all existing encoded data invalid', fr: 'on ne peut pas changer le numéro d’un champ, car cela rendrait invalides toutes les données déjà encodées' } },
        { group: { en: 'Changing the schema', fr: 'Changer le schéma' }, p: 121,
          label: { en: 'Add with a new number', fr: 'Ajouter avec un nouveau numéro' },
          text: { en: 'Old code does not know the number, but the type next to it says how many bytes to jump over.', fr: 'L’ancien code ne connaît pas le numéro, mais le type inscrit à côté dit combien d’octets sauter.' },
          quote: { en: 'The datatype annotation allows the parser to determine how many bytes it needs to skip.', fr: 'L’indication du type permet au parseur de savoir combien d’octets il doit sauter.' } },
        { group: { en: 'Changing the schema', fr: 'Changer le schéma' }, p: 121,
          label: { en: 'A new field is never required', fr: 'Un nouveau champ n’est jamais obligatoire' },
          text: { en: 'Old data does not contain it. If new code insists on it, reading old data fails. Make it optional or give it a default.', fr: 'Les anciennes données ne l’ont pas. Si le nouveau code l’exige, lire l’ancien échoue. Rendez-le optionnel ou donnez-lui une valeur par défaut.' },
          quote: { en: 'every field you add after the initial deployment of the schema must be optional or have a default value', fr: 'tout champ ajouté après le premier déploiement du schéma doit être optionnel ou avoir une valeur par défaut' } },
        { group: { en: 'Changing the schema', fr: 'Changer le schéma' }, p: 121,
          label: { en: 'Remove only optional fields', fr: 'Ne retirer que des champs optionnels' },
          text: { en: 'Then retire the number for good. Old data with that number may still be sleeping somewhere.', fr: 'Puis retirez le numéro pour toujours. Des données avec ce numéro dorment peut-être encore quelque part.' },
          quote: { en: 'you can never use the same tag number again', fr: 'vous ne pouvez jamais réutiliser le même numéro' } },
        { group: { en: 'Changing the schema', fr: 'Changer le schéma' }, p: 121,
          label: { en: 'Changing a type can cut values', fr: 'Changer un type peut tronquer' },
          text: { en: 'Go from 32 to 64 bits and new code reads old data fine. Old code, though, may cut off a value that no longer fits.', fr: 'Passez de 32 à 64 bits : le nouveau code lit bien l’ancien. Mais l’ancien code peut couper une valeur trop grande pour lui.' },
          quote: { en: 'If the decoded 64-bit value won’t fit in 32 bits, it will be truncated.', fr: 'Si la valeur de 64 bits décodée ne tient pas sur 32 bits, elle sera tronquée.' } },
      ],
      scene: {
        title: { en: 'A schema of numbered fields, the encoded data, and a reader', fr: 'Un schéma de champs numérotés, les données encodées et un lecteur' },
        setup(s) {
          s.text(52, 12, { en: 'Schema', fr: 'Schéma' }); s.text(52, 86, { en: 'Data', fr: 'Données' });
          const X = i => 8 + i * 88;
          const sch = [0, 1, 2, 3].map(i => s.box(X(i), 24, 80, 36, ''));
          const dat = [0, 1, 2, 3].map(i => s.box(X(i), 98, 80, 36, ''));
          const rd = s.box(125, 180, 110, 46, '');
          const names = [{ en: '1 = name', fr: '1 = nom' }, { en: '2 = number', fr: '2 = nombre' }, { en: '3 = hobbies', fr: '3 = loisirs' }];
          const vals = ['1: Martin', '2: 1337', '3: hacking'];
          const reset = () => {
            sch.forEach((b, i) => b.say(names[i] || '').cls('off', i === 3).cls('bad', false).cls('on', false));
            dat.forEach((b, i) => b.say(vals[i] || '').cls('off', i === 3).cls('bad', false).cls('good', false));
            rd.say({ en: 'Reader', fr: 'Lecteur' }).cls('bad', false).cls('good', false);
          };
          const read = async list => { for (const i of list) await s.fly(dat[i], rd, String(i + 1), 450); };
          reset();
          s.say({ en: 'The data holds numbers, never names. Try changing the schema.', fr: 'Les données contiennent des numéros, jamais de noms. Essayez de changer le schéma.' });
          s.button({ en: 'Rename field 1', fr: 'Renommer le champ 1' }, async () => {
            reset(); sch[0].say({ en: '1 = fullName', fr: '1 = nomUser' }).cls('on'); await read([0, 1, 2]); rd.cls('good');
            s.say({ en: 'Nothing breaks. The bytes only say “1”.', fr: 'Rien ne casse. Les octets disent seulement « 1 ».' });
          });
          s.button({ en: 'Swap numbers 1 and 2', fr: 'Échanger les numéros 1 et 2' }, async () => {
            reset(); sch[0].say({ en: '2 = name', fr: '2 = nom' }).cls('on'); sch[1].say({ en: '1 = number', fr: '1 = nombre' }).cls('on'); await read([0, 1]);
            rd.cls('bad').say({ en: 'name = 1337 ?', fr: 'nom = 1337 ?' }); dat[0].cls('bad'); dat[1].cls('bad');
            s.say({ en: 'All the data already written now means the wrong thing. Never change a number.', fr: 'Toutes les données déjà écrites ont changé de sens. Ne changez jamais un numéro.' });
          });
          s.button({ en: 'Add field 4, read with old code', fr: 'Ajouter le champ 4, lire avec l’ancien code' }, async () => {
            reset(); sch[3].say({ en: '4 = photo', fr: '4 = photo' }).cls('off', false).cls('on'); dat[3].say('4: (url)').cls('off', false); rd.say({ en: 'Old code', fr: 'Ancien code' });
            await read([0, 1, 2]); dat[3].cls('off'); rd.cls('good');
            s.say({ en: 'Old code does not know 4. It looks at the type, skips the right number of bytes, and goes on.', fr: 'L’ancien code ne connaît pas le 4. Il regarde le type, saute le bon nombre d’octets et continue.' });
          });
          s.button({ en: 'Make field 4 required, read old data', fr: 'Rendre le champ 4 obligatoire, lire l’ancien' }, async () => {
            reset(); sch[3].say({ en: '4 required', fr: '4 requis' }).cls('off', false).cls('on'); rd.say({ en: 'New code', fr: 'Nouveau code' });
            await read([0, 1, 2]); dat[3].say('?').cls('off', false).cls('bad'); rd.cls('bad').say({ en: '4 is missing!', fr: 'Le 4 manque !' });
            s.say({ en: 'Old data has no field 4, so the check fails. New fields must be optional or have a default.', fr: 'Les anciennes données n’ont pas de champ 4 : la vérification échoue. Un nouveau champ doit être optionnel ou avoir une valeur par défaut.' });
          });
        },
      },
      quiz: {
        q: { en: 'You removed optional field 5 last year. Today you need a new field. Which number?', fr: 'Vous avez retiré le champ optionnel 5 l’an dernier. Il vous faut aujourd’hui un nouveau champ. Quel numéro ?' },
        options: [{ en: '5, since it is free now', fr: 'Le 5, puisqu’il est libre' }, { en: 'Any number, tags do not matter', fr: 'N’importe lequel, les numéros importent peu' }, { en: 'A number that was never used', fr: 'Un numéro qui n’a jamais servi' }],
        answer: 2,
        why: { en: 'Old data that includes tag 5 may still exist, and new code must ignore it.', fr: 'Il peut rester d’anciennes données avec le numéro 5, et le nouveau code doit les ignorer.' },
      },
      cards: [
        { id: 'rename', q: { en: 'In Protocol Buffers, why is renaming a field safe but changing its tag is not?', fr: 'Dans Protocol Buffers, pourquoi peut-on renommer un champ sans risque, mais pas changer son numéro ?' }, a: { en: 'The bytes hold only the tag, never the name. A new tag makes existing data invalid.', fr: 'Les octets ne contiennent que le numéro, jamais le nom. Un nouveau numéro rend les données existantes invalides.' } },
        { id: 'required', q: { en: 'What breaks if a newly added field is required?', fr: 'Que se passe-t-il si un champ ajouté est obligatoire ?' }, a: { en: 'Backward compatibility: new code fails on old data, which does not have the field.', fr: 'La rétrocompatibilité casse : le nouveau code échoue sur les anciennes données, qui n’ont pas ce champ.' } },
        { id: 'skip', q: { en: 'How does old code step over a field it has never heard of?', fr: 'Comment l’ancien code passe-t-il par-dessus un champ inconnu ?' }, a: { en: 'The type stored beside the tag tells it how many bytes to skip.', fr: 'Le type enregistré à côté du numéro lui dit combien d’octets sauter.' } },
      ],
    },
    {
      id: 'avro-two-schemas', p: [122, 128],
      parent: 'record-on-a-diet', link: { en: 'if only the values remain', fr: 's’il ne reste que les valeurs' },
      title: { en: 'Avro: two schemas meet, matched by name', fr: 'Avro : deux schémas se rencontrent et s’accordent par le nom' },
      line: {
        en: 'Avro stores no names and no numbers. The reader lays the **writer’s schema** beside its own and translates.',
        fr: 'Avro n’enregistre ni noms ni numéros. Le lecteur pose le **schéma de l’écrivain** à côté du sien et traduit.',
      },
      story: {
        en: ['A friend posts you a box of chocolates with nothing written on them. Loose chocolates mean nothing. But the lid has a map: “first row, caramel. Second row, mint.”',
          'You also have a wish list: caramel and coffee. You compare the map with your list. Caramel: found. Mint: you did not ask, so you leave it. Coffee: not in the box, so you take the one you keep in the cupboard for such days.',
          'The map is the **writer’s schema**, your list is the **reader’s schema**, and the cupboard holds the **default values**.'],
        fr: ['Un ami vous envoie une boîte de chocolats sans rien d’écrit dessus. En vrac, ils ne disent rien. Mais le couvercle porte un plan : « première rangée, caramel. Deuxième rangée, menthe. »',
          'Vous avez aussi une liste d’envies : caramel et café. Vous comparez le plan et la liste. Caramel : trouvé. Menthe : vous n’en vouliez pas, vous la laissez. Café : absent, vous prenez donc celui que vous gardez au placard pour ces jours-là.',
          'Le plan est le **schéma de l’écrivain**, votre liste le **schéma du lecteur**, et le placard contient les **valeurs par défaut**.'],
      },
      terms: ['writers-schema', 'readers-schema', 'schema-evolution', 'code-generation'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 123,
          label: { en: 'Two schemas, only compatible', fr: 'Deux schémas, seulement compatibles' },
          text: { en: 'One describes how the data was written, the other what your code expects. They may differ.', fr: 'L’un décrit comment les données ont été écrites, l’autre ce que votre code attend. Ils peuvent être différents.' },
          quote: { en: 'the writer’s schema and the reader’s schema don’t have to be the same—they only need to be compatible', fr: 'le schéma de l’écrivain et celui du lecteur n’ont pas à être identiques, ils doivent seulement être compatibles' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 124,
          label: { en: 'Match, ignore, or fill in', fr: 'Associer, ignorer ou compléter' },
          text: { en: 'Fields are paired by name, in any order. Extra ones are ignored. Missing ones take the reader’s default value.', fr: 'Les champs sont associés par leur nom, dans n’importe quel ordre. Ceux en trop sont ignorés. Ceux qui manquent prennent la valeur par défaut du lecteur.' },
          quote: { en: 'it is filled in with a default value declared in the reader’s schema', fr: 'il est rempli avec une valeur par défaut déclarée dans le schéma du lecteur' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 124,
          label: { en: 'The one rule: have a default', fr: 'La règle unique : une valeur par défaut' },
          text: { en: 'Add a field without a default and new readers fail on old data. Remove one without a default and old readers fail on new data.', fr: 'Ajoutez un champ sans défaut, et les nouveaux lecteurs échouent sur l’ancien. Retirez-en un sans défaut, et les anciens lecteurs échouent sur le nouveau.' },
          quote: { en: 'you may only add or remove a field that has a default value', fr: 'on ne peut ajouter ou retirer qu’un champ qui a une valeur par défaut' } },
        { group: { en: 'Finding the writer’s schema', fr: 'Trouver le schéma de l’écrivain' }, p: [125, 126],
          label: { en: 'Three places to put it', fr: 'Trois endroits où le mettre' },
          text: { en: 'Big file: once, at the start. Database: a version number in front of each record, plus a list of versions. Network: agreed when the connection opens.', fr: 'Gros fichier : une fois, au début. Base : un numéro de version devant chaque enregistrement, et une liste des versions. Réseau : fixé à l’ouverture de la connexion.' },
          quote: { en: 'include a version number at the beginning of every encoded record', fr: 'mettre un numéro de version au début de chaque enregistrement encodé' } },
        { group: { en: 'What you gain', fr: 'Ce que l’on y gagne' }, p: 126,
          label: { en: 'Schemas made by a program', fr: 'Des schémas créés par un programme' },
          text: { en: 'Dumping database tables to files? Each column becomes a field by its name. No one has to hand out numbers when the table changes.', fr: 'Vous exportez les tables d’une base ? Chaque colonne devient un champ, par son nom. Personne n’a à distribuer des numéros quand la table change.' },
          quote: { en: 'Avro is friendlier to dynamically generated schemas', fr: 'Avro convient mieux aux schémas générés dynamiquement' } },
        { group: { en: 'What you gain', fr: 'Ce que l’on y gagne' }, p: 128,
          label: { en: 'Small, documented, checkable', fr: 'Compact, documenté, vérifiable' },
          text: { en: 'With Thrift, Protocol Buffers or Avro, data is smaller, the schema is documentation that stays true, and you can check compatibility before a release.', fr: 'Avec Thrift, Protocol Buffers ou Avro, les données sont plus petites, le schéma est une documentation toujours juste, et on peut vérifier la compatibilité avant une livraison.' },
          quote: { en: 'schema evolution allows the same kind of flexibility as schemaless/schema-on-read JSON databases provide', fr: 'l’évolution de schéma offre la même souplesse que les bases JSON sans schéma' } },
      ],
      scene: {
        title: { en: 'Avro pairs the writer’s fields with the reader’s fields', fr: 'Avro associe les champs de l’écrivain à ceux du lecteur' },
        setup(s) {
          s.text(70, 14, { en: 'Writer’s schema', fr: 'Schéma écrivain' }); s.text(290, 14, { en: 'Reader’s schema', fr: 'Schéma lecteur' });
          const w = [{ en: 'name', fr: 'nom' }, { en: 'number', fr: 'nombre' }, { en: 'photo', fr: 'photo' }].map((t, i) => s.box(14, 34 + i * 58, 112, 38, t));
          const r = [{ en: 'number', fr: 'nombre' }, { en: 'name', fr: 'nom' }, { en: 'city', fr: 'ville' }].map((t, i) => s.box(234, 34 + i * 58, 112, 38, t));
          s.text(180, 222, { en: 'made-up fields', fr: 'champs d’exemple' });
          s.steps([
            { say: { en: 'The bytes hold only values. The writer’s schema, on the left, says what they are. The reader expects the fields on the right.', fr: 'Les octets ne contiennent que des valeurs. Le schéma de l’écrivain, à gauche, dit ce qu’elles sont. Le lecteur attend les champs de droite.' } },
            { say: { en: 'The order differs. No problem: fields are matched by **name**.', fr: 'L’ordre est différent. Pas de problème : les champs sont associés par leur **nom**.' },
              run: async () => { s.line(w[0], r[1]); s.line(w[1], r[0]); await Promise.all([s.fly(w[0], r[1], 'Martin'), s.fly(w[1], r[0], '1337')]); [w[0], w[1], r[0], r[1]].forEach(x => x.cls('good')); } },
            { say: { en: 'The writer has a photo that the reader never heard of. It is **ignored**.', fr: 'L’écrivain a une photo que le lecteur ne connaît pas. Elle est **ignorée**.' }, run: () => { w[2].cls('off'); } },
            { say: { en: 'The reader wants a city, but the writer had none. With no default value, reading **fails**.', fr: 'Le lecteur veut une ville, mais l’écrivain n’en avait pas. Sans valeur par défaut, la lecture **échoue**.' }, run: () => { r[2].cls('bad').say({ en: 'city = ?', fr: 'ville = ?' }); } },
            { say: { en: 'Give the field a default, and the gap is filled. That is why you may only add or remove fields that have one.', fr: 'Donnez une valeur par défaut au champ, et le vide est comblé. Voilà pourquoi on n’ajoute ou ne retire que des champs qui en ont une.' }, run: () => { r[2].cls('bad', false).cls('good').say({ en: 'city = null', fr: 'ville = null' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'In a big Avro file of millions of records, where does the reader find the writer’s schema?', fr: 'Dans un gros fichier Avro de millions d’enregistrements, où le lecteur trouve-t-il le schéma de l’écrivain ?' },
        options: [{ en: 'Next to every record', fr: 'À côté de chaque enregistrement' }, { en: 'Once, at the beginning of the file', fr: 'Une fois, au début du fichier' }, { en: 'It guesses from the bytes', fr: 'Il le devine d’après les octets' }],
        answer: 1,
        why: { en: 'All records share one schema, so writing it once is enough. Repeating it would waste the space saved.', fr: 'Tous les enregistrements ont le même schéma : l’écrire une fois suffit. Le répéter gaspillerait la place gagnée.' },
      },
      cards: [
        { id: 'resolve', q: { en: 'What does an Avro reader do with an extra field, and with a missing one?', fr: 'Que fait un lecteur Avro d’un champ en trop ? Et d’un champ manquant ?' }, a: { en: 'Extra: it ignores it. Missing: it fills in the default value from its own schema.', fr: 'En trop : il l’ignore. Manquant : il met la valeur par défaut de son propre schéma.' } },
        { id: 'when-avro', q: { en: 'When does Avro suit better than Thrift or Protocol Buffers?', fr: 'Quand Avro convient-il mieux que Thrift ou Protocol Buffers ?' }, a: { en: 'When schemas are generated by a program, for example from database tables: no field numbers to assign.', fr: 'Quand les schémas sont générés par un programme, par exemple depuis des tables : pas de numéros de champ à attribuer.' } },
        { id: 'schema-merits', q: { en: 'Why is a schema better documentation than a page written by hand?', fr: 'Pourquoi un schéma documente-t-il mieux qu’une page écrite à la main ?' }, a: { en: 'Decoding needs it, so it has to be up to date. A page can drift from reality.', fr: 'Il est nécessaire pour décoder, donc forcément à jour. Une page peut s’éloigner de la réalité.' } },
      ],
    },
    {
      id: 'dataflow-databases', p: [128, 131],
      parent: 'both-ways-compatibility', link: { en: 'versions meet in a database', fr: 'elles se croisent dans une base' },
      title: { en: 'A database is a letter to your future self', fr: 'Une base est une lettre à votre futur vous-même' },
      line: {
        en: 'Code is replaced in minutes. Data stays for years. And old code can quietly **erase** what new code added.',
        fr: 'Le code se remplace en quelques minutes. Les données restent des années. Et l’ancien code peut **effacer** sans bruit ce que le nouveau a ajouté.',
      },
      story: {
        en: ['You and your brother share a form about the dog. You add a new line: “vaccine date”. Your brother has a photocopy of the old form, without that line.',
          'He wants to correct the dog’s weight. He copies what he recognises onto a clean old form, changes the weight, and throws your version away. The vaccine date is **gone**, and nobody shouted.',
          'A careful brother would have copied the strange line too, even without understanding it.'],
        fr: ['Votre frère et vous partagez une fiche sur le chien. Vous ajoutez une ligne : « date du vaccin ». Votre frère a une photocopie de l’ancienne fiche, sans cette ligne.',
          'Il veut corriger le poids du chien. Il recopie ce qu’il reconnaît sur une ancienne fiche vierge, change le poids et jette la vôtre. La date du vaccin a **disparu**, et personne n’a crié.',
          'Un frère soigneux aurait aussi recopié la ligne étrange, même sans la comprendre.'],
      },
      terms: ['data-outlives-code', 'backward-compatibility', 'forward-compatibility'],
      ideas: [
        { group: { en: 'Who reads whom', fr: 'Qui lit qui' }, p: 129,
          label: { en: 'A message to later', fr: 'Un message pour plus tard' },
          text: { en: 'What you store today will be read by a later version of your program. So backward compatibility is a must.', fr: 'Ce que vous enregistrez aujourd’hui sera lu par une version future de votre programme. La rétrocompatibilité est donc indispensable.' },
          quote: { en: 'you can think of storing something in the database as sending a message to your future self', fr: 'on peut voir l’enregistrement dans une base comme l’envoi d’un message à son futur soi-même' } },
        { group: { en: 'Who reads whom', fr: 'Qui lit qui' }, p: 129,
          label: { en: 'Old code reads new data too', fr: 'L’ancien code lit aussi du nouveau' },
          text: { en: 'In a rolling upgrade, old and new instances share the database. So forward compatibility is often needed as well.', fr: 'Pendant une mise à jour progressive, anciennes et nouvelles instances partagent la base. La compatibilité vers l’avant est donc souvent nécessaire aussi.' },
          quote: { en: 'Thus, forward compatibility is also often required for databases.', fr: 'La compatibilité vers l’avant est donc souvent nécessaire aussi pour les bases de données.' } },
        { group: { en: 'The hidden trap', fr: 'Le piège caché' }, p: 129,
          label: { en: 'Unknown fields can vanish', fr: 'Les champs inconnus peuvent disparaître' },
          text: { en: 'Old code turns a record into its own objects, then writes it back. What it did not understand may be lost. The good formats can keep it, if your code lets them.', fr: 'L’ancien code transforme l’enregistrement en ses propres objets, puis le réécrit. Ce qu’il n’a pas compris peut être perdu. Les bons formats savent le garder, si votre code les laisse faire.' },
          quote: { en: 'the unknown field might be lost in that translation process', fr: 'le champ inconnu pourrait être perdu dans cette traduction' } },
        { group: { en: 'Time in a database', fr: 'Le temps dans une base' }, p: 130,
          label: { en: 'Five milliseconds or five years', fr: 'Cinq millisecondes ou cinq ans' },
          text: { en: 'One table can mix very fresh and very old records, each in the format of its day.', fr: 'Une même table peut mélanger des données toutes fraîches et de très anciennes, chacune dans le format de son époque.' },
          quote: { en: 'the five-year-old data will still be there, in the original encoding, unless you have explicitly rewritten it since then', fr: 'les données vieilles de cinq ans seront toujours là, dans leur encodage d’origine, sauf si vous les avez réécrites depuis' } },
        { group: { en: 'Time in a database', fr: 'Le temps dans une base' }, p: 130,
          label: { en: 'Fill gaps rather than rewrite', fr: 'Combler plutôt que réécrire' },
          text: { en: 'Rewriting a big dataset is expensive. Most relational databases add a column without touching old rows, and return null for them. MySQL is an exception and often rewrites the table.', fr: 'Réécrire beaucoup de données coûte cher. La plupart des bases relationnelles ajoutent une colonne sans toucher aux anciennes lignes, et renvoient null pour elles. MySQL fait exception et réécrit souvent la table.' },
          quote: { en: 'it’s an expensive thing to do on a large dataset, so most databases avoid it if possible', fr: 'c’est coûteux sur un gros volume, donc la plupart des bases l’évitent si possible' } },
        { group: { en: 'Time in a database', fr: 'Le temps dans une base' }, p: 131,
          label: { en: 'Archives: one clean format', fr: 'Archives : un seul format propre' },
          text: { en: 'A snapshot copies everything anyway, so write it all with the latest schema. Avro files, or a column format such as Parquet, fit well.', fr: 'Une archive recopie tout de toute façon : écrivez donc tout avec le dernier schéma. Les fichiers Avro, ou un format en colonnes comme Parquet, conviennent bien.' },
          quote: { en: 'Since you’re copying the data anyway, you might as well encode the copy of the data consistently.', fr: 'Puisque vous copiez les données de toute façon, autant encoder la copie de façon uniforme.' } },
      ],
      scene: {
        title: { en: 'Old code updates a record that new code extended', fr: 'L’ancien code modifie un enregistrement que le nouveau a complété' },
        setup(s) {
          const nw = s.box(10, 18, 100, 50, { en: 'New code\nknows photo', fr: 'Nouveau\nconnaît photo' }), od = s.box(10, 168, 100, 50, { en: 'Old code\nno photo', fr: 'Ancien\nsans photo' });
          const db = s.db(206, 60, 144, 116);
          s.line(nw, db); s.line(od, db);
          let n = 1337, photo = false;
          const draw = () => db.say({ en: `name: Martin\nnumber: ${n}\nphoto: ${photo ? 'yes' : 'none'}`, fr: `nom : Martin\nnombre : ${n}\nphoto : ${photo ? 'oui' : 'aucune'}` });
          draw();
          s.say({ en: 'Let the new code add a photo, then let the old code change the number.', fr: 'Laissez le nouveau code ajouter une photo, puis l’ancien code changer le nombre.' });
          s.button({ en: 'New code adds a photo', fr: 'Le nouveau code ajoute une photo' }, async () => {
            db.cls('bad', false).cls('good', false); await s.fly(nw, db, 'photo'); photo = true; draw(); db.cls('good');
            s.say({ en: 'The record now has a field that the old code has never heard of.', fr: 'L’enregistrement contient maintenant un champ que l’ancien code ne connaît pas.' });
          });
          const edit = keep => async () => {
            db.cls('bad', false).cls('good', false);
            await s.fly(db, od, { en: 'record', fr: 'données' }); const had = photo; n = n === 42 ? 1337 : 42;
            await s.fly(od, db, keep ? `${n} + ?` : `${n}`); if (!keep) photo = false; draw();
            db.cls(had && !keep ? 'bad' : 'good');
            s.say(!had ? { en: 'The number changed. There was no photo to lose. Add one first.', fr: 'Le nombre a changé. Il n’y avait pas de photo à perdre. Ajoutez-en une d’abord.' }
              : keep ? { en: 'The old code did not understand the photo, but passed it along untouched. Nothing lost.', fr: 'L’ancien code n’a pas compris la photo, mais l’a transmise intacte. Rien n’est perdu.' }
              : { en: 'The number changed, and the photo is **gone**. The old code wrote back only what it understood.', fr: 'Le nombre a changé, et la photo a **disparu**. L’ancien code n’a réécrit que ce qu’il comprenait.' });
          };
          s.button({ en: 'Old code edits carelessly', fr: 'L’ancien code modifie sans soin' }, edit(false));
          s.button({ en: 'Old code keeps unknown fields', fr: 'L’ancien code garde l’inconnu' }, edit(true));
        },
      },
      quiz: {
        q: { en: 'After a rolling upgrade, some users’ new photo links have vanished. A likely cause?', fr: 'Après une mise à jour progressive, les nouveaux liens de photo de certains utilisateurs ont disparu. Cause probable ?' },
        options: [{ en: 'Old instances read the records and wrote them back without the unknown field', fr: 'Des anciennes instances ont lu puis réécrit les données sans le champ inconnu' }, { en: 'The database rewrote all rows', fr: 'La base a réécrit toutes les lignes' }, { en: 'The new code was not backward compatible', fr: 'Le nouveau code n’était pas rétrocompatible' }],
        answer: 0,
        why: { en: 'Turning a record into model objects and back may drop what those objects do not know.', fr: 'Passer un enregistrement en objets puis le réécrire peut faire perdre ce que ces objets ne connaissent pas.' },
      },
      cards: [
        { id: 'outlives', q: { en: 'What does “data outlives code” mean?', fr: 'Que veut dire « les données survivent au code » ?' }, a: { en: 'You replace code within minutes, but data written years ago is still there in its original format.', fr: 'On remplace le code en quelques minutes, mais des données écrites il y a des années sont toujours là, dans leur format d’origine.' } },
        { id: 'lost-field', q: { en: 'How can old code destroy a field it does not know?', fr: 'Comment l’ancien code peut-il détruire un champ inconnu ?' }, a: { en: 'It reads the record into its own objects, changes something, and writes it back without that field.', fr: 'Il lit l’enregistrement dans ses propres objets, change une chose et le réécrit sans ce champ.' } },
      ],
    },
    {
      id: 'network-calls', p: [131, 136],
      parent: 'both-ways-compatibility', link: { en: 'or call each other remotely', fr: 'ou s’appellent par le réseau' },
      title: { en: 'A call over the network is not a function call', fr: 'Un appel réseau n’est pas un appel de fonction' },
      line: {
        en: 'RPC tries to hide the network. But the network loses things, dawdles, and sometimes leaves you **not knowing** what happened.',
        fr: 'Le RPC essaie de cacher le réseau. Mais le réseau perd des choses, traîne, et vous laisse parfois **sans savoir** ce qui s’est passé.',
      },
      story: {
        en: ['You ask your sister, sitting beside you, to feed the cat. She does it, or she says no. Either way, you know.',
          'Now you post a letter asking your aunt to feed the cat. Days pass. No answer. Did the letter get lost? Or did she feed the cat, and her reply got lost? You cannot tell.',
          'So you write again. The cat may now have had **two dinners**. Unless you wrote on both letters: “this is the same request as before”.'],
        fr: ['Vous demandez à votre sœur, assise à côté, de nourrir le chat. Elle le fait, ou elle refuse. Dans tous les cas, vous savez.',
          'Maintenant, vous écrivez à votre tante pour lui demander de nourrir le chat. Les jours passent. Pas de réponse. La lettre s’est-elle perdue ? Ou a-t-elle nourri le chat, et c’est sa réponse qui s’est perdue ? Impossible à dire.',
          'Alors vous réécrivez. Le chat a peut-être eu **deux dîners**. Sauf si vous aviez noté sur les deux lettres : « c’est la même demande que l’autre ».'],
      },
      terms: ['service-api', 'microservices', 'rest', 'soap', 'rpc', 'location-transparency'],
      ideas: [
        { group: { en: 'Services', fr: 'Les services' }, p: 132,
          label: { en: 'Small parts that change alone', fr: 'De petites pièces qui changent seules' },
          text: { en: 'A big app is split into services, each owned by one team that releases when it wants. Old and new versions will therefore talk to each other.', fr: 'Une grande application est découpée en services, chacun à une équipe qui livre quand elle veut. Anciennes et nouvelles versions vont donc se parler.' },
          quote: { en: 'make the application easier to change and maintain by making services independently deployable and evolvable', fr: 'rendre l’application plus facile à changer et à maintenir, avec des services déployables et modifiables indépendamment' } },
        { group: { en: 'Services', fr: 'Les services' }, p: 133,
          label: { en: 'REST: lean on HTTP', fr: 'REST : s’appuyer sur HTTP' },
          text: { en: 'REST uses URLs, simple formats and what HTTP already offers. SOAP is an XML protocol that needs heavy tooling, and has lost favour in most smaller companies.', fr: 'REST utilise des URL, des formats simples et ce que HTTP offre déjà. SOAP est un protocole XML qui demande un outillage lourd, et a perdu la faveur de la plupart des petites entreprises.' },
          quote: { en: 'a design philosophy that builds upon the principles of HTTP', fr: 'une philosophie de conception qui s’appuie sur les principes de HTTP' } },
        { group: { en: 'The RPC illusion', fr: 'L’illusion du RPC' }, p: 134,
          label: { en: 'A timeout tells you nothing', fr: 'Un délai dépassé ne dit rien' },
          text: { en: 'A local call returns, fails or never ends. A network call can also stay silent, and you do not know whether it was carried out.', fr: 'Un appel local répond, échoue ou ne finit jamais. Un appel réseau peut aussi rester muet, sans que vous sachiez s’il a été exécuté.' },
          quote: { en: 'you have no way of knowing whether the request got through or not', fr: 'vous n’avez aucun moyen de savoir si la requête est passée ou non' } },
        { group: { en: 'The RPC illusion', fr: 'L’illusion du RPC' }, p: 134,
          label: { en: 'Retrying can do it twice', fr: 'Réessayer peut tout faire deux fois' },
          text: { en: 'If only the reply was lost, a retry repeats the action. The protocol needs a way to spot duplicates. That property is called idempotence.', fr: 'Si seule la réponse s’est perdue, réessayer répète l’action. Le protocole doit savoir repérer les doublons. Cette propriété s’appelle l’idempotence.' },
          quote: { en: 'retrying will cause the action to be performed multiple times, unless you build a mechanism for deduplication', fr: 'réessayer fera exécuter l’action plusieurs fois, sauf si vous prévoyez un mécanisme de déduplication' } },
        { group: { en: 'Choosing today', fr: 'Choisir aujourd’hui' }, p: [135, 136],
          label: { en: 'REST outside, RPC inside', fr: 'REST dehors, RPC dedans' },
          text: { en: 'Public APIs mostly use REST: easy to try with a browser or `curl`. RPC frameworks such as gRPC, Finagle or Rest.li serve mainly inside one organisation, and binary formats can be faster.', fr: 'Les API publiques utilisent surtout REST : on l’essaie avec un navigateur ou `curl`. Les frameworks RPC comme gRPC, Finagle ou Rest.li servent surtout au sein d’une organisation, et les formats binaires peuvent être plus rapides.' },
          quote: { en: 'REST seems to be the predominant style for public APIs', fr: 'REST semble être le style dominant pour les API publiques' } },
        { group: { en: 'Choosing today', fr: 'Choisir aujourd’hui' }, p: 136,
          label: { en: 'Servers first, clients second', fr: 'Serveurs d’abord, clients ensuite' },
          text: { en: 'You can assume servers are updated first. So requests need backward compatibility, and responses forward. With outside clients, you may have to support old versions for a very long time.', fr: 'On peut supposer que les serveurs sont mis à jour d’abord. Les requêtes doivent donc être rétrocompatibles, et les réponses compatibles vers l’avant. Avec des clients externes, il faut parfois gérer d’anciennes versions très longtemps.' },
          quote: { en: 'you only need backward compatibility on requests, and forward compatibility on responses', fr: 'il suffit de la rétrocompatibilité pour les requêtes et de la compatibilité vers l’avant pour les réponses' } },
      ],
      scene: {
        title: { en: 'A local call, a network call, and a reply that gets lost', fr: 'Un appel local, un appel réseau et une réponse qui se perd' },
        setup(s) {
          const app = s.box(12, 128, 96, 60, { en: 'Your app', fr: 'Votre appli' }), fn = s.box(12, 20, 96, 44, { en: 'Local\nfunction', fr: 'Fonction\nlocale' });
          const srv = s.box(250, 128, 100, 60), mid = { x: 178, y: 158 };
          s.line(app, fn); s.line(app, srv); const net = s.text(180, 118, { en: 'network', fr: 'réseau' });
          let done = 0, lost = false, dedup = false;
          const draw = () => srv.say({ en: `Payment\ndone: ${done}`, fr: `Paiement\nfaits : ${done}` });
          draw();
          s.say({ en: 'Call something close, then something far. Then lose a reply.', fr: 'Appelez une chose proche, puis une chose lointaine. Puis perdez une réponse.' });
          s.button({ en: 'Call the local function', fr: 'Appeler la fonction locale' }, async () => {
            await s.fly(app, fn, 'go', 350); await s.fly(fn, app, 'ok', 350);
            s.say({ en: 'Predictable: it works or it fails, and usually takes about the same time.', fr: 'Prévisible : cela marche ou échoue, et prend en général à peu près le même temps.' });
          });
          s.button({ en: 'Pay, but lose the reply', fr: 'Payer, mais perdre la réponse' }, async () => {
            srv.cls('bad', false); done = 1; lost = true; app.cls('bad', false).say({ en: 'Your app', fr: 'Votre appli' });
            await s.fly(app, srv, { en: 'pay', fr: 'payer' }); draw(); await s.fly(srv, mid, 'ok', 600); net.say({ en: 'reply lost', fr: 'réponse perdue' });
            await s.wait(400); app.cls('bad').say({ en: 'Paid or\nnot?', fr: 'Payé ou\npas ?' });
            s.say({ en: 'The payment **was** made, but your app hears nothing. From its side, a lost request would look just the same.', fr: 'Le paiement **a** eu lieu, mais votre appli n’entend rien. De son côté, une requête perdue aurait exactement le même air.' });
          });
          s.button({ en: 'Retry', fr: 'Réessayer' }, async () => {
            if (!lost) return s.say({ en: 'Nothing to retry yet. Lose a reply first.', fr: 'Rien à réessayer pour l’instant. Perdez d’abord une réponse.' });
            net.say({ en: 'network', fr: 'réseau' }); await s.fly(app, srv, dedup ? { en: 'pay #1', fr: 'payer nº1' } : { en: 'pay', fr: 'payer' });
            if (!dedup) done++; draw(); srv.cls('bad', done > 1).cls('good', done === 1); await s.fly(srv, app, 'ok'); app.cls('bad', false).say({ en: 'Your app', fr: 'Votre appli' }); lost = false;
            s.say(dedup && done === 1 ? { en: 'The service recognises the same request and does not pay again. One payment, as wanted.', fr: 'Le service reconnaît la même demande et ne paie pas de nouveau. Un seul paiement, comme voulu.' }
              : { en: 'The customer paid **more than once**. The retry was carried out as a new request.', fr: 'Le client a payé **plus d’une fois**. Le nouvel essai a été traité comme une nouvelle demande.' });
          });
          s.button({ en: 'Add deduplication', fr: 'Ajouter la déduplication' }, async () => { dedup = true; s.say({ en: 'Requests now carry an identity, so repeats can be spotted. Lose a reply and retry.', fr: 'Les requêtes ont désormais une identité : on peut repérer les répétitions. Perdez une réponse et réessayez.' }); });
        },
      },
      quiz: {
        q: { en: 'Your request to a payment service times out. What do you know?', fr: 'Votre requête à un service de paiement dépasse le délai. Que savez-vous ?' },
        options: [{ en: 'The payment failed', fr: 'Le paiement a échoué' }, { en: 'The payment went through', fr: 'Le paiement est passé' }, { en: 'Neither: it may have gone through or not', fr: 'Ni l’un ni l’autre : il est peut-être passé, peut-être pas' }],
        answer: 2,
        why: { en: 'Without a response, you cannot tell a lost request from a lost reply.', fr: 'Sans réponse, on ne peut pas distinguer une requête perdue d’une réponse perdue.' },
      },
      cards: [
        { id: 'rpc-flaw', q: { en: 'What is wrong with making a remote call look like a local one?', fr: 'Quel est le problème à déguiser un appel distant en appel local ?' }, a: { en: 'The network is unpredictable: lost messages, timeouts, very variable speed, repeated actions on retry. Hiding that does not remove it.', fr: 'Le réseau est imprévisible : messages perdus, délais dépassés, vitesse très variable, actions répétées. Le cacher ne le supprime pas.' } },
        { id: 'retry', q: { en: 'What must a service offer before you can retry safely?', fr: 'Que doit offrir un service pour que l’on puisse réessayer sans risque ?' }, a: { en: 'A way to spot duplicates (idempotence), so that a repeated request does not act twice.', fr: 'Un moyen de repérer les doublons (idempotence), pour qu’une requête répétée n’agisse pas deux fois.' } },
        { id: 'rest-public', q: { en: 'Why does REST dominate for public APIs?', fr: 'Pourquoi REST domine-t-il pour les API publiques ?' }, a: { en: 'Easy to try with a browser or curl, supported by all mainstream languages, and surrounded by a vast set of tools.', fr: 'Facile à essayer avec un navigateur ou curl, pris en charge par tous les langages courants, et entouré d’un vaste choix d’outils.' } },
      ],
    },
    {
      id: 'message-passing', p: [136, 139],
      parent: 'network-calls', link: { en: 'so nobody has to wait', fr: 'pour que personne n’attende' },
      title: { en: 'Leave a message and walk away', fr: 'Laisser un message et s’en aller' },
      line: {
        en: 'A **message broker** keeps your message until the other side is ready. Sender and receiver never need to be awake together.',
        fr: 'Un **broker de messages** garde votre message jusqu’à ce que l’autre soit prêt. Émetteur et destinataire n’ont pas besoin d’être éveillés en même temps.',
      },
      story: {
        en: ['Calling a friend only works if they pick up. A post office works differently: you hand over the letter and go and play.',
          'If your friend is away, the post office keeps the letter. If they drop it in a puddle, the post office can deliver it again. You can even ask it to give a copy to three friends.',
          'What you give up is the immediate answer. If you want one, your friend has to write back, by a separate letter.'],
        fr: ['Téléphoner à un ami ne marche que s’il décroche. La poste fonctionne autrement : vous donnez la lettre et partez jouer.',
          'Si votre ami est absent, la poste garde la lettre. S’il la fait tomber dans une flaque, elle peut la livrer de nouveau. Vous pouvez même en faire remettre une copie à trois amis.',
          'Vous renoncez à la réponse immédiate. Si vous en voulez une, votre ami doit vous écrire à son tour, par une autre lettre.'],
      },
      terms: ['message-broker', 'actor-model', 'location-transparency'],
      ideas: [
        { group: { en: 'The broker', fr: 'Le broker' }, p: 137,
          label: { en: 'Between a call and a database', fr: 'Entre l’appel et la base' },
          text: { en: 'Fast delivery, as with RPC. But the message passes through someone who stores it for a time, as a database would.', fr: 'Livraison rapide, comme en RPC. Mais le message passe par quelqu’un qui le garde un moment, comme le ferait une base.' },
          quote: { en: 'goes via an intermediary called a message broker', fr: 'passe par un intermédiaire appelé broker de messages' } },
        { group: { en: 'The broker', fr: 'Le broker' }, p: 137,
          label: { en: 'It absorbs trouble', fr: 'Il absorbe les ennuis' },
          text: { en: 'Receiver down or overloaded? Messages wait. Receiver crashed? They can be delivered again. Several receivers? Each can get a copy.', fr: 'Destinataire en panne ou débordé ? Les messages attendent. Destinataire planté ? On peut les livrer de nouveau. Plusieurs destinataires ? Chacun peut recevoir une copie.' },
          quote: { en: 'It can act as a buffer if the recipient is unavailable or overloaded, and thus improve system reliability.', fr: 'Il peut servir de tampon si le destinataire est indisponible ou débordé, et améliorer ainsi la fiabilité du système.' } },
        { group: { en: 'The broker', fr: 'Le broker' }, p: 137,
          label: { en: 'Usually one-way', fr: 'En général à sens unique' },
          text: { en: 'The sender does not wait. A reply is possible, but travels on another channel. RabbitMQ, ActiveMQ, HornetQ, NATS and Kafka are open source examples.', fr: 'L’émetteur n’attend pas. Une réponse est possible, mais par un autre canal. RabbitMQ, ActiveMQ, HornetQ, NATS et Kafka en sont des exemples open source.' },
          quote: { en: 'the sender doesn’t wait for the message to be delivered, but simply sends it and then forgets about it', fr: 'l’émetteur n’attend pas que le message soit livré : il l’envoie, puis l’oublie' } },
        { group: { en: 'Compatibility again', fr: 'La compatibilité, encore' }, p: 138,
          label: { en: 'Any format, but choose well', fr: 'Tout format, mais bien choisi' },
          text: { en: 'To a broker, a message is just bytes. If the format is compatible both ways, you can update senders and receivers in any order. When passing a message on, keep the fields you do not know.', fr: 'Pour un broker, un message n’est que des octets. Si le format est compatible dans les deux sens, on met à jour émetteurs et destinataires dans n’importe quel ordre. En relayant un message, gardez les champs inconnus.' },
          quote: { en: 'you have the greatest flexibility to change publishers and consumers independently and deploy them in any order', fr: 'vous avez toute liberté de changer producteurs et consommateurs séparément et de les déployer dans n’importe quel ordre' } },
        { group: { en: 'Actors', fr: 'Les acteurs' }, p: 138,
          label: { en: 'Little workers who only write', fr: 'De petits ouvriers qui s’écrivent' },
          text: { en: 'Each actor has private state and handles one message at a time, so no threads to worry about. The same style works on one machine or many.', fr: 'Chaque acteur a son état privé et traite un message à la fois : plus de threads à surveiller. Le même style marche sur une machine ou sur plusieurs.' },
          quote: { en: 'the actor model already assumes that messages may be lost, even within a single process', fr: 'le modèle d’acteurs suppose déjà que des messages peuvent se perdre, même au sein d’un seul processus' } },
        { group: { en: 'Actors', fr: 'Les acteurs' }, p: [138, 139],
          label: { en: 'Upgrades still need care', fr: 'Les mises à jour demandent du soin' },
          text: { en: 'By default, Akka’s encoding is not compatible across versions and Orleans needs a second cluster to upgrade. Both let you plug in another format. In Erlang OTP, rolling upgrades need careful planning.', fr: 'Par défaut, l’encodage d’Akka n’est pas compatible entre versions, et Orleans demande un second cluster pour changer de version. Tous deux acceptent un autre format. Avec Erlang OTP, une mise à jour progressive doit être bien préparée.' },
          quote: { en: 'you still have to worry about forward and backward compatibility', fr: 'vous devez toujours vous soucier de la compatibilité dans les deux sens' } },
      ],
      scene: {
        title: { en: 'A broker holds messages while a receiver is down', fr: 'Un broker garde les messages pendant qu’un destinataire est en panne' },
        setup(s) {
          const snd = s.box(8, 92, 82, 54, { en: 'Sender', fr: 'Émetteur' }), br = s.box(126, 82, 100, 74);
          const a = s.box(264, 22, 88, 52), b = s.box(264, 166, 88, 52);
          [snd, a, b].forEach(x => s.line(br, x));
          let up = true, wait = 0, na = 0, nb = 0;
          const draw = () => {
            br.say({ en: `Broker\nwaiting: ${wait}`, fr: `Broker\nen attente : ${wait}` }).cls('on', wait > 0);
            a.say(up ? { en: `Email\ngot ${na}`, fr: `E-mail\nreçus : ${na}` } : { en: 'Email\ndown', fr: 'E-mail\nen panne' }).cls('bad', !up);
            b.say({ en: `Stats\ngot ${nb}`, fr: `Stats\nreçus : ${nb}` });
          };
          draw();
          s.say({ en: 'Send a message. Then stop the email service and send more.', fr: 'Envoyez un message. Puis arrêtez le service e-mail et envoyez-en d’autres.' });
          s.button({ en: 'Send a message', fr: 'Envoyer un message' }, async () => {
            await s.fly(snd, br, 'msg', 600);
            if (!up) wait++; draw();
            await Promise.all([s.fly(br, b, 'msg', 700), up ? s.fly(br, a, 'msg', 700) : null]); nb++; if (up) na++; draw();
            s.say(up ? { en: 'One message, two receivers. The sender does not know or care who reads it.', fr: 'Un message, deux destinataires. L’émetteur ne sait pas qui le lit, et peu lui importe.' }
              : { en: 'Email is down, so the broker keeps its copy. The sender noticed nothing.', fr: 'Le service e-mail est en panne : le broker garde sa copie. L’émetteur n’a rien remarqué.' });
          });
          const t = s.button({ en: 'Stop or restart email', fr: 'Arrêter ou relancer l’e-mail' }, async () => {
            up = !up; draw();
            if (!up) return s.say({ en: 'Email is down. With a direct call, sending would now fail.', fr: 'Le service e-mail est arrêté. Avec un appel direct, l’envoi échouerait maintenant.' });
            const k = wait; for (let i = 0; i < Math.min(k, 4); i++) await s.fly(br, a, 'msg', 450);
            na += k; wait = 0; draw();
            s.say(k ? { en: 'Email is back and receives everything that was waiting. Nothing was lost.', fr: 'Le service e-mail revient et reçoit tout ce qui attendait. Rien n’est perdu.' } : { en: 'Email is back. Nothing was waiting.', fr: 'Le service e-mail est revenu. Rien n’attendait.' });
          });
        },
      },
      quiz: {
        q: { en: 'Orders must be recorded even while the invoicing service is down for ten minutes. What helps?', fr: 'Les commandes doivent être prises même si le service de facturation est en panne dix minutes. Qu’est-ce qui aide ?' },
        options: [{ en: 'A direct RPC to invoicing', fr: 'Un RPC direct vers la facturation' }, { en: 'A message broker between the two', fr: 'Un broker de messages entre les deux' }, { en: 'A more compact encoding', fr: 'Un encodage plus compact' }],
        answer: 1,
        why: { en: 'The broker acts as a buffer and delivers the messages when invoicing returns.', fr: 'Le broker sert de tampon et livre les messages quand la facturation revient.' },
      },
      cards: [
        { id: 'versus-rpc', q: { en: 'What does a broker give you that a direct call does not?', fr: 'Qu’apporte un broker qu’un appel direct n’a pas ?' }, a: { en: 'It stores messages while the receiver is away, can redeliver, can serve several receivers, and hides who they are.', fr: 'Il garde les messages si le destinataire est absent, peut relivrer, peut servir plusieurs destinataires, et cache qui ils sont.' } },
        { id: 'actors-remote', q: { en: 'Why does hiding the network work better for actors than for RPC?', fr: 'Pourquoi cacher le réseau marche-t-il mieux avec des acteurs qu’en RPC ?' }, a: { en: 'Actors already accept that a message may be lost, even on one machine.', fr: 'Les acteurs acceptent déjà qu’un message puisse se perdre, même sur une seule machine.' } },
      ],
    },
  ],
});
