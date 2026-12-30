chapter('ddia', {
  id: 'ch5', n: 5, p: [151, 197],
  title: { en: 'Copies that must agree', fr: 'Des copies qui doivent s’accorder' },
  line: {
    en: 'Keeping the same data on several machines is easy, until the data changes. This chapter is about that “until”.',
    fr: 'Garder les mêmes données sur plusieurs machines est facile, jusqu’à ce qu’elles changent. Ce chapitre parle de ce « jusqu’à ce que ».',
  },
  story: {
    en: ['Until now, all the data sat on one machine. Part II of the book moves to **many machines**. Why go there? Because the load outgrows one machine, because machines break, and because your users live all over the world.',
      'You could buy one huge machine, but its price climbs faster than its power. So the book looks at ordinary machines, called **nodes**, each with its own processor, memory and disk, that cooperate over the network. The price of that freedom is extra complexity, and the database cannot magically hide it from you.',
      'There are two ways to spread data, often used together: **replication** keeps the same data on several nodes, and **partitioning** splits it into pieces. This chapter is about copies. Three families answer the question “who may write?”: one leader, several leaders, or no leader at all.'],
    fr: ['Jusqu’ici, toutes les données étaient sur une seule machine. La partie II du livre passe à **plusieurs machines**. Pourquoi ? Parce que la charge dépasse une machine, parce que les machines tombent en panne, et parce que vos utilisateurs vivent partout dans le monde.',
      'Vous pourriez acheter une machine énorme, mais son prix grimpe plus vite que sa puissance. Le livre s’intéresse donc à des machines ordinaires, les **nœuds**, chacune avec son processeur, sa mémoire et son disque, qui coopèrent par le réseau. Cette liberté se paie en complexité, et la base ne peut pas vous la cacher par magie.',
      'Il y a deux façons de répartir les données, souvent combinées : la **réplication** garde les mêmes données sur plusieurs nœuds, et le **partitionnement** les coupe en morceaux. Ce chapitre parle des copies. Trois familles répondent à la question « qui a le droit d’écrire ? » : un leader, plusieurs leaders, ou aucun.'],
  },
  terms: [
    { id: 'replication', p: 151, name: { en: 'replication', fr: 'réplication' }, def: {
      en: 'Keeping a copy of the same data on several machines connected by a network. Each copy is called a replica.',
      fr: 'Garder une copie des mêmes données sur plusieurs machines reliées par un réseau. Chaque copie s’appelle un réplica.' } },
    { id: 'leader', p: 152, name: { en: 'leader (primary, master)', fr: 'leader (primaire, maître)' }, def: {
      en: 'The one replica that accepts writes. It then passes every change on to the others.',
      fr: 'Le réplica qui accepte les écritures. Il transmet ensuite chaque changement aux autres.' } },
    { id: 'follower', p: 152, name: { en: 'follower (read replica, secondary)', fr: 'follower (réplica de lecture, secondaire)' }, def: {
      en: 'A replica that copies the leader’s changes in the same order. Clients can read from it, but not write to it.',
      fr: 'Un réplica qui applique les changements du leader dans le même ordre. Les clients peuvent y lire, mais pas y écrire.' } },
    { id: 'synchronous-replication', p: 154, name: { en: 'synchronous replication', fr: 'réplication synchrone' }, def: {
      en: 'The leader waits until the follower confirms it has the write before telling the client it succeeded.',
      fr: 'Le leader attend que le follower confirme avoir reçu l’écriture avant d’annoncer le succès au client.' } },
    { id: 'asynchronous-replication', p: 154, name: { en: 'asynchronous replication', fr: 'réplication asynchrone' }, def: {
      en: 'The leader sends the change but does not wait for the follower’s answer.',
      fr: 'Le leader envoie le changement sans attendre la réponse du follower.' } },
    { id: 'failover', p: 157, name: { en: 'failover', fr: 'bascule (failover)' }, def: {
      en: 'Replacing a failed leader: a follower is promoted, and clients and other followers turn to it.',
      fr: 'Remplacer un leader en panne : un follower est promu, et les clients et les autres followers se tournent vers lui.' } },
    { id: 'split-brain', p: 158, name: { en: 'split brain', fr: 'split brain (double leader)' }, def: {
      en: 'Two nodes both believe they are the leader. If both accept writes, data can be lost or corrupted.',
      fr: 'Deux nœuds se croient tous deux leader. S’ils acceptent tous deux des écritures, des données peuvent être perdues ou corrompues.' } },
    { id: 'wal-shipping', p: [159, 160], name: { en: 'write-ahead log (WAL) shipping', fr: 'envoi du WAL (journal d’écriture)' }, def: {
      en: 'Replicating by sending the storage engine’s own low-level log, which says which bytes changed in which disk blocks.',
      fr: 'Répliquer en envoyant le journal bas niveau du moteur de stockage, qui dit quels octets ont changé dans quels blocs du disque.' } },
    { id: 'logical-log', p: 160, name: { en: 'logical (row-based) log', fr: 'journal logique (par ligne)' }, def: {
      en: 'A replication log that describes which rows changed, independently of how the engine stores them on disk.',
      fr: 'Un journal de réplication qui décrit les lignes modifiées, sans dépendre de la façon dont le moteur les range sur disque.' } },
    { id: 'replication-lag', p: 162, name: { en: 'replication lag', fr: 'retard de réplication' }, def: {
      en: 'The time between a write on the leader and its arrival on a follower.',
      fr: 'Le temps entre une écriture sur le leader et son arrivée sur un follower.' } },
    { id: 'eventual-consistency', p: 162, name: { en: 'eventual consistency', fr: 'cohérence à terme' }, def: {
      en: 'If writing stops, all replicas end up the same after a while. How long “a while” is, nobody promises.',
      fr: 'Si l’on arrête d’écrire, tous les réplicas finissent par être identiques au bout d’un moment. Personne ne promet la durée de ce « moment ».' } },
    { id: 'read-after-write', p: 163, name: { en: 'read-after-write (read-your-writes) consistency', fr: 'cohérence de lecture après écriture (read-your-writes)' }, def: {
      en: 'You always see your own updates when you reload. It promises nothing about other people’s.',
      fr: 'Vous voyez toujours vos propres modifications en rechargeant la page. Rien n’est promis pour celles des autres.' } },
    { id: 'monotonic-reads', p: 165, name: { en: 'monotonic reads', fr: 'lectures monotones' }, def: {
      en: 'Once you have seen some data, later reads never show you an older state.',
      fr: 'Une fois une donnée vue, vos lectures suivantes ne vous montrent jamais un état plus ancien.' } },
    { id: 'consistent-prefix-reads', p: 166, name: { en: 'consistent prefix reads', fr: 'lectures à préfixe cohérent' }, def: {
      en: 'If writes happened in a certain order, everyone reads them in that order.',
      fr: 'Si des écritures ont eu lieu dans un certain ordre, tout le monde les lit dans cet ordre.' } },
    { id: 'multi-leader-replication', p: 168, name: { en: 'multi-leader replication', fr: 'réplication multi-leader' }, def: {
      en: 'Several nodes accept writes, and each forwards its changes to all the others.',
      fr: 'Plusieurs nœuds acceptent des écritures, et chacun transmet ses changements à tous les autres.' } },
    { id: 'last-write-wins', p: [173, 186], name: { en: 'last write wins (LWW)', fr: 'la dernière écriture gagne (LWW)' }, def: {
      en: 'Settling a conflict by keeping the write with the biggest timestamp and throwing the others away.',
      fr: 'Régler un conflit en gardant l’écriture au plus grand horodatage et en jetant les autres.' } },
    { id: 'crdt', p: 174, name: { en: 'CRDT', fr: 'CRDT' }, def: {
      en: 'Conflict-free replicated datatypes: sets, maps, lists or counters that several people can edit at once and that merge by themselves in sensible ways.',
      fr: 'Types de données répliqués sans conflit : des ensembles, dictionnaires, listes ou compteurs que plusieurs personnes modifient en même temps et qui fusionnent seuls de façon sensée.' } },
    { id: 'leaderless-replication', p: 177, name: { en: 'leaderless (Dynamo-style) replication', fr: 'réplication sans leader (style Dynamo)' }, def: {
      en: 'Any replica accepts writes directly. Clients write to several nodes and read from several nodes.',
      fr: 'Tout réplica accepte directement des écritures. Les clients écrivent sur plusieurs nœuds et lisent sur plusieurs nœuds.' } },
    { id: 'quorum', p: 179, name: { en: 'quorum', fr: 'quorum' }, def: {
      en: 'The minimum number of nodes that must confirm a write (w) or answer a read (r) for it to count.',
      fr: 'Le nombre minimal de nœuds qui doivent confirmer une écriture (w) ou répondre à une lecture (r) pour qu’elle soit valable.' } },
    { id: 'read-repair', p: 179, name: { en: 'read repair', fr: 'réparation à la lecture' }, def: {
      en: 'While reading several replicas, the client spots an old value and writes the newer one back to that replica.',
      fr: 'En lisant plusieurs réplicas, le client repère une valeur ancienne et y réécrit la plus récente.' } },
    { id: 'anti-entropy', p: 179, name: { en: 'anti-entropy process', fr: 'processus d’anti-entropie' }, def: {
      en: 'A background task that keeps comparing replicas and copies whatever is missing.',
      fr: 'Une tâche de fond qui compare sans cesse les réplicas et copie ce qui manque.' } },
    { id: 'sloppy-quorum', p: [183, 184], name: { en: 'sloppy quorum and hinted handoff', fr: 'quorum souple et hinted handoff' }, def: {
      en: 'When a value’s usual nodes cannot be reached, other nodes accept the write for them. Later they hand it over to its home nodes: that is hinted handoff.',
      fr: 'Quand les nœuds habituels d’une valeur sont injoignables, d’autres acceptent l’écriture à leur place. Ils la rendent ensuite aux nœuds d’origine : c’est le hinted handoff.' } },
    { id: 'happens-before', p: 187, name: { en: 'happens before, concurrent', fr: 'arrivé avant, concurrent' }, def: {
      en: 'A happens before B if B knows about A or builds on it. If neither knows about the other, they are concurrent, whatever the clock says.',
      fr: 'A arrive avant B si B connaît A ou s’appuie dessus. Si aucun ne connaît l’autre, ils sont concurrents, quelle que soit l’heure.' } },
    { id: 'siblings', p: 190, name: { en: 'siblings', fr: 'valeurs sœurs (siblings)' }, def: {
      en: 'Riak’s word for several values written concurrently under the same key, which the application must merge.',
      fr: 'Le mot de Riak pour plusieurs valeurs écrites de façon concurrente sous une même clé, que l’application doit fusionner.' } },
    { id: 'version-vector', p: 191, name: { en: 'version vector', fr: 'vecteur de versions' }, def: {
      en: 'One version number per replica, kept together for each key. It tells an overwrite apart from a concurrent write.',
      fr: 'Un numéro de version par réplica, gardés ensemble pour chaque clé. Il distingue un remplacement d’une écriture concurrente.' } },
  ],
  concepts: [
    {
      id: 'one-leader', p: [151, 155],
      link: { en: 'simplest: one node takes the writes', fr: 'au plus simple : un seul écrit' },
      title: { en: 'One leader writes, the others copy', fr: 'Un leader écrit, les autres copient' },
      line: {
        en: 'All writes go through one node. The big choice: does it **wait** for the copies, or not?',
        fr: 'Toutes les écritures passent par un nœud. Le grand choix : **attend-il** les copies, ou non ?',
      },
      story: {
        en: ['A teacher writes on the board, and the children copy it into their notebooks. You may read the board or any notebook, but only the teacher writes. That is one **leader** and many **followers**.',
          'The careful teacher waits until Zoe says “I’ve got it” before going on. If the board falls down, Zoe has everything. But if Zoe goes to the toilet, the whole class stops. That is **synchronous**.',
          'The quick teacher never waits. The lesson flies. But if the board falls, the last lines may be in nobody’s notebook. That is **asynchronous**.'],
        fr: ['Une maîtresse écrit au tableau, et les enfants recopient dans leurs cahiers. On peut lire le tableau ou n’importe quel cahier, mais seule la maîtresse écrit. Voilà un **leader** et plusieurs **followers**.',
          'La maîtresse prudente attend que Zoé dise « c’est noté » avant de continuer. Si le tableau tombe, Zoé a tout. Mais si Zoé va aux toilettes, toute la classe s’arrête. C’est **synchrone**.',
          'La maîtresse pressée n’attend jamais. La leçon file. Mais si le tableau tombe, les dernières lignes ne sont peut-être dans aucun cahier. C’est **asynchrone**.'],
      },
      terms: ['replication', 'leader', 'follower', 'synchronous-replication', 'asynchronous-replication'],
      ideas: [
        { group: { en: 'Why copy', fr: 'Pourquoi copier' }, p: 151,
          label: { en: 'Closer, safer, more reads', fr: 'Plus près, plus sûr, plus de lectures' },
          text: { en: 'Copies near users cut the wait, survive broken machines, and share out the reading.', fr: 'Des copies proches des utilisateurs réduisent l’attente, résistent aux pannes et se partagent les lectures.' },
          quote: { en: 'To allow the system to continue working even if some of its parts have failed', fr: 'Pour permettre au système de continuer à fonctionner même si certaines de ses pièces sont en panne' } },
        { group: { en: 'Why copy', fr: 'Pourquoi copier' }, p: 151,
          label: { en: 'Change is the hard part', fr: 'Le difficile, c’est le changement' },
          text: { en: 'If data never changed, you would copy it once and be done.', fr: 'Si les données ne changeaient jamais, on les copierait une fois et ce serait fini.' },
          quote: { en: 'All of the difficulty in replication lies in handling changes to replicated data', fr: 'Toute la difficulté de la réplication est de gérer les changements des données répliquées' } },
        { group: { en: 'The leader’s job', fr: 'Le travail du leader' }, p: [152, 153],
          label: { en: 'Write in one place, read anywhere', fr: 'Écrire à un endroit, lire partout' },
          text: { en: 'The leader stores the write, then streams it to followers, which apply it in the same order. PostgreSQL, MySQL, MongoDB and even Kafka use this.', fr: 'Le leader enregistre l’écriture, puis l’envoie aux followers, qui l’appliquent dans le même ordre. PostgreSQL, MySQL, MongoDB et même Kafka font ainsi.' },
          quote: { en: 'by applying all writes in the same order as they were processed on the leader', fr: 'en appliquant toutes les écritures dans l’ordre où le leader les a traitées' } },
        { group: { en: 'Wait or not', fr: 'Attendre ou non' }, p: 154,
          label: { en: 'Synchronous: safe but fragile', fr: 'Synchrone : sûr mais fragile' },
          text: { en: 'The follower surely has the latest data. But if it stops answering, no write can go through.', fr: 'Le follower a forcément les dernières données. Mais s’il ne répond plus, aucune écriture ne passe.' },
          quote: { en: 'The leader must block all writes and wait until the synchronous replica is available again.', fr: 'Le leader doit bloquer toutes les écritures et attendre que le réplica synchrone soit de nouveau disponible.' } },
        { group: { en: 'Wait or not', fr: 'Attendre ou non' }, p: 154,
          label: { en: 'The usual middle way', fr: 'Le compromis habituel' },
          text: { en: 'Usually, one follower is synchronous and the rest are not. If it slows down, another takes its place. This is called semi-synchronous.', fr: 'En général, un seul follower est synchrone. S’il ralentit, un autre prend sa place. On parle de semi-synchrone.' },
          quote: { en: 'one of the followers is synchronous, and the others are asynchronous', fr: 'l’un des followers est synchrone, et les autres sont asynchrones' } },
        { group: { en: 'Wait or not', fr: 'Attendre ou non' }, p: 155,
          label: { en: 'Asynchronous: fast, may forget', fr: 'Asynchrone : rapide, peut oublier' },
          text: { en: 'Writes go on even if every follower is behind. But if the leader is lost, so are the writes that nobody copied. It is still very common, especially with many or distant followers.', fr: 'Les écritures continuent même si tous les followers sont en retard. Mais si le leader est perdu, les écritures non copiées le sont aussi. C’est pourtant très courant, surtout avec des followers nombreux ou éloignés.' },
          quote: { en: 'a write is not guaranteed to be durable, even if it has been confirmed to the client', fr: 'une écriture n’est pas garantie durable, même si elle a été confirmée au client' } },
      ],
      scene: {
        title: { en: 'A leader, two followers, and a leader that may crash', fr: 'Un leader, deux followers et un leader qui peut tomber' },
        setup(s) {
          const u = s.user(12, 94, { en: 'Client', fr: 'Client' });
          const l = s.db(100, 82, 90, 76), f = [s.db(252, 14, 100, 72), s.db(252, 152, 100, 72)];
          s.line(u, l); f.forEach(x => s.line(l, x));
          let v = 1, c = [1, 1], sync = false, dead = false;
          const draw = () => {
            l.say(dead ? { en: 'Leader\ncrashed', fr: 'Leader\nen panne' } : `Leader\nv${v}`).cls('bad', dead);
            f.forEach((x, i) => x.say(`Follower ${i + 1}\nv${c[i]}${i === 0 && sync ? ' (sync)' : ''}`));
          };
          draw();
          s.say({ en: 'Write, then crash the leader before the copies arrive. Then try with a synchronous follower.', fr: 'Écrivez, puis faites tomber le leader avant l’arrivée des copies. Réessayez avec un follower synchrone.' });
          s.button({ en: 'Write', fr: 'Écrire' }, async () => {
            if (dead) { dead = false; v = Math.max(...c); f.forEach(x => x.cls('good', false)); draw(); }
            await s.fly(u, l, `v${v + 1}`, 600); v++; draw();
            if (sync) { await s.fly(l, f[0], `v${v}`, 700); c[0] = v; draw(); await s.fly(f[0], l, 'ok', 600); }
            await s.fly(l, u, 'ok', 500);
            s.say(sync ? { en: 'The client waited for follower 1. It is safe there. But if follower 1 were down, every write would be stuck.', fr: 'Le client a attendu le follower 1. La donnée y est à l’abri. Mais si le follower 1 était en panne, toutes les écritures seraient bloquées.' }
              : { en: 'The client already heard “ok”, yet no follower has the write. It is still on its way.', fr: 'Le client a déjà reçu « ok », mais aucun follower n’a l’écriture. Elle est encore en route.' });
          });
          s.button({ en: 'Let the copies arrive', fr: 'Laisser arriver les copies' }, async () => {
            if (dead) return s.say({ en: 'The leader is down. Nothing more will arrive.', fr: 'Le leader est en panne. Plus rien n’arrivera.' });
            await Promise.all(f.map(x => s.fly(l, x, `v${v}`))); c = [v, v]; draw();
            s.say({ en: 'Everyone agrees. Usually this takes less than a second, but there is no guarantee.', fr: 'Tout le monde est d’accord. Cela prend en général moins d’une seconde, mais rien ne le garantit.' });
          });
          s.button({ en: 'Crash the leader', fr: 'Faire tomber le leader' }, async () => {
            if (dead) return; dead = true; draw(); const best = c[0] >= c[1] ? 0 : 1; f[best].cls('good');
            s.say(c[best] === v ? { en: `Follower ${best + 1} has v${v}. It can take over and nothing is lost.`, fr: `Le follower ${best + 1} a la v${v}. Il peut prendre la suite, rien n’est perdu.` }
              : { en: `The client was told v${v} was saved, but the best copy is v${c[best]}. The rest is **lost**.`, fr: `On avait dit au client que la v${v} était enregistrée, mais la meilleure copie est la v${c[best]}. Le reste est **perdu**.` });
          });
          s.button({ en: 'Follower 1: sync or async', fr: 'Follower 1 : sync ou async' }, async () => {
            sync = !sync; draw();
            s.say(sync ? { en: 'From now on, the leader waits for follower 1 before saying “ok”.', fr: 'Désormais, le leader attend le follower 1 avant de dire « ok ».' } : { en: 'The leader no longer waits for anyone.', fr: 'Le leader n’attend plus personne.' });
          });
        },
      },
      quiz: {
        q: { en: 'Why not make every follower synchronous?', fr: 'Pourquoi ne pas rendre tous les followers synchrones ?' },
        options: [{ en: 'They would hold different data', fr: 'Ils auraient des données différentes' }, { en: 'One broken follower would stop all writes', fr: 'Un seul follower en panne bloquerait toutes les écritures' }, { en: 'Clients could no longer read from them', fr: 'Les clients ne pourraient plus y lire' }],
        answer: 1,
        why: { en: 'The leader waits for each of them. The more there are, the likelier it is that one is down.', fr: 'Le leader attend chacun d’eux. Plus il y en a, plus il est probable que l’un soit en panne.' },
      },
      cards: [
        { id: 'sync-async', q: { en: 'What do you gain and lose with asynchronous replication?', fr: 'Que gagne-t-on et que perd-on avec la réplication asynchrone ?' }, a: { en: 'Gain: writes continue even if followers lag. Loss: if the leader dies, recent confirmed writes may vanish.', fr: 'Gain : les écritures continuent même si les followers traînent. Perte : si le leader meurt, des écritures récentes et confirmées peuvent disparaître.' } },
        { id: 'semi-sync', q: { en: 'What does “semi-synchronous” guarantee?', fr: 'Que garantit le « semi-synchrone » ?' }, a: { en: 'At least two nodes have the latest data: the leader and one synchronous follower.', fr: 'Au moins deux nœuds ont les dernières données : le leader et un follower synchrone.' } },
        { id: 'who-writes', q: { en: 'With one leader, where can clients write and where can they read?', fr: 'Avec un seul leader, où les clients peuvent-ils écrire et lire ?' }, a: { en: 'Write only on the leader. Read from the leader or any follower.', fr: 'Écrire seulement sur le leader. Lire sur le leader ou n’importe quel follower.' } },
      ],
    },
    {
      id: 'node-outages', p: [155, 158],
      parent: 'one-leader', link: { en: 'goes wrong when a node dies', fr: 'tourne mal si un nœud tombe' },
      title: { en: 'When a node goes down', fr: 'Quand un nœud tombe' },
      line: {
        en: 'A lost follower catches up from the log. A lost **leader** must be replaced, and that is where things go wrong.',
        fr: 'Un follower perdu se rattrape grâce au journal. Un **leader** perdu doit être remplacé, et c’est là que les ennuis commencent.',
      },
      story: {
        en: ['A child is ill for two days. Back at school, the notebook says “stopped at line 30”. Copy lines 31 onwards, and all is well again. That is a **follower** coming back.',
          'Now the teacher stops talking. Fainted? Or just thinking? After a while the class decides she is not coming back, and picks a new teacher: the child with the fullest notebook. That is **failover**.',
          'Then the first teacher opens the door, chalk in hand, and starts writing. Now there are **two** teachers. Someone has to tell the first one to sit down.'],
        fr: ['Un enfant est malade deux jours. De retour, son cahier dit « arrêté ligne 30 ». Il recopie à partir de la ligne 31, et tout va bien. C’est un **follower** qui revient.',
          'Maintenant, la maîtresse se tait. Évanouie ? Ou en train de réfléchir ? Au bout d’un moment, la classe décide qu’elle ne reviendra pas et choisit un remplaçant : l’enfant au cahier le plus complet. C’est la **bascule**.',
          'Puis la première maîtresse rouvre la porte, craie en main, et se remet à écrire. Il y a maintenant **deux** maîtresses. Quelqu’un doit dire à la première de s’asseoir.'],
      },
      terms: ['failover', 'split-brain', 'follower', 'leader'],
      ideas: [
        { group: { en: 'Followers: easy', fr: 'Followers : facile' }, p: [155, 156],
          label: { en: 'Add a new one without stopping', fr: 'En ajouter un sans rien arrêter' },
          text: { en: 'Take a snapshot of the leader tied to a position in its log, copy it over, then ask for everything after that position.', fr: 'Prenez une copie instantanée du leader, liée à une position dans son journal, transférez-la, puis demandez tout ce qui vient après.' },
          quote: { en: 'setting up a follower can usually be done without downtime', fr: 'on peut en général installer un follower sans interruption' } },
        { group: { en: 'Followers: easy', fr: 'Followers : facile' }, p: 156,
          label: { en: 'Catch up from the log', fr: 'Se rattraper avec le journal' },
          text: { en: 'A returning follower knows the last change it applied. It asks the leader for the rest.', fr: 'Un follower qui revient connaît le dernier changement appliqué. Il demande la suite au leader.' },
          quote: { en: 'from its log, it knows the last transaction that was processed before the fault occurred', fr: 'grâce à son journal, il connaît la dernière transaction traitée avant la panne' } },
        { group: { en: 'Leader: failover', fr: 'Leader : la bascule' }, p: 157,
          label: { en: 'Is it dead? You guess', fr: 'Est-il mort ? On devine' },
          text: { en: 'Nodes keep sending each other messages. No answer for a while, say 30 seconds, and the node is taken for dead.', fr: 'Les nœuds s’envoient sans cesse des messages. Sans réponse pendant un moment, disons 30 secondes, le nœud est tenu pour mort.' },
          quote: { en: 'There is no foolproof way of detecting what has gone wrong, so most systems simply use a timeout', fr: 'Il n’existe aucun moyen infaillible de détecter ce qui s’est passé, donc la plupart des systèmes utilisent simplement un délai d’attente' } },
        { group: { en: 'Leader: failover', fr: 'Leader : la bascule' }, p: 157,
          label: { en: 'Promote the most up to date', fr: 'Promouvoir le plus à jour' },
          text: { en: 'The replica with the freshest data usually makes the best leader. Then send clients to it, and make the old leader a follower if it returns.', fr: 'Le réplica aux données les plus fraîches fait en général le meilleur leader. Ensuite, on y envoie les clients, et l’ancien leader devient follower s’il revient.' },
          quote: { en: 'the replica with the most up-to-date data changes from the old leader (to minimize any data loss)', fr: 'le réplica qui a les changements les plus récents de l’ancien leader (pour perdre le moins de données possible)' } },
        { group: { en: 'What goes wrong', fr: 'Ce qui tourne mal' }, p: 158,
          label: { en: 'Two leaders at once', fr: 'Deux leaders à la fois' },
          text: { en: 'Split brain. Some systems shut one node down when they detect two leaders. Done badly, that can stop both.', fr: 'Le split brain. Certains systèmes arrêtent un nœud quand ils détectent deux leaders. Mal conçu, cela peut arrêter les deux.' },
          quote: { en: 'it could happen that two nodes both believe that they are the leader', fr: 'il peut arriver que deux nœuds se croient tous deux leader' } },
        { group: { en: 'What goes wrong', fr: 'Ce qui tourne mal' }, p: 158,
          label: { en: 'Too patient or too nervous', fr: 'Trop patient ou trop nerveux' },
          text: { en: 'A long timeout means slow recovery. A short one means needless failovers, which hurt most when the system is already struggling. Some teams prefer to switch by hand.', fr: 'Un délai long ralentit la reprise. Un délai court provoque des bascules inutiles, surtout nuisibles quand le système souffre déjà. Certaines équipes préfèrent basculer à la main.' },
          quote: { en: 'if the timeout is too short, there could be unnecessary failovers', fr: 'si le délai est trop court, il peut y avoir des bascules inutiles' } },
      ],
      scene: {
        title: { en: 'A follower catches up, then the leader is replaced', fr: 'Un follower se rattrape, puis le leader est remplacé' },
        setup(s) {
          const u = s.user(162, 184, { en: 'Client', fr: 'Client' });
          const a = s.db(14, 40, 100, 78, 'A: leader\nlog 3', 'on'), b = s.db(130, 40, 100, 78, 'B\nlog 3'), c = s.db(246, 40, 100, 78, 'C\nlog 3');
          let w = s.line(u, a);
          s.text(180, 16, { en: 'log = last change applied (sample)', fr: 'log = dernier changement (exemple)' });
          s.steps([
            { say: { en: 'A is the leader. All three have applied change number 3.', fr: 'A est le leader. Les trois ont appliqué le changement numéro 3.' } },
            { say: { en: 'C loses its connection. Life goes on: A and B move to change 5.', fr: 'C perd sa connexion. La vie continue : A et B passent au changement 5.' },
              run: async () => { c.cls('off'); for (const n of [4, 5]) { await s.fly(u, a, `#${n}`, 450); a.say(`A: leader\nlog ${n}`); await s.fly(a, b, `#${n}`, 450); b.say(`B\nlog ${n}`); } } },
            { say: { en: 'C returns. It knows it stopped at 3, so it asks for what came after. It has **caught up**.', fr: 'C revient. Il sait qu’il s’est arrêté à 3 et demande la suite. Il a **rattrapé son retard**.' },
              run: async () => { c.cls('off', false); await s.fly(c, a, '> 3 ?', 700); await s.fly(a, c, '#4 #5', 700); c.say('C\nlog 5').cls('good'); } },
            { say: { en: 'Change 6 reaches B only. Then A falls silent. After, say, 30 seconds without a sign, it is assumed dead.', fr: 'Le changement 6 n’atteint que B. Puis A se tait. Après, disons, 30 secondes sans signe, on le tient pour mort.' },
              run: async () => { c.cls('good', false); await s.fly(u, a, '#6', 450); a.say('A: leader\nlog 6'); await s.fly(a, b, '#6', 450); b.say('B\nlog 6'); a.cls('on', false).cls('bad').say({ en: 'A\nsilent', fr: 'A\nmuet' }); await s.fly(b, a, '?', 500); await s.fly(c, a, '?', 500); } },
            { say: { en: '**Failover.** B has the freshest data, so B becomes leader. Clients now write to B.', fr: '**Bascule.** B a les données les plus fraîches : il devient leader. Les clients écrivent désormais à B.' },
              run: async () => { b.cls('on').say('B: leader\nlog 6'); w.remove(); w = s.line(u, b); await s.fly(u, b, '#7', 600); b.say('B: leader\nlog 7'); } },
            { say: { en: 'A wakes up and still thinks it is the leader. Two leaders: **split brain**. Data could be lost or corrupted.', fr: 'A se réveille et se croit toujours leader. Deux leaders : **split brain**. Des données peuvent être perdues ou corrompues.' }, run: () => { a.say('A: leader?\nlog 6'); b.cls('bad'); } },
            { say: { en: 'The system must make A step down and follow B.', fr: 'Le système doit faire renoncer A, qui suit désormais B.' }, run: async () => { b.cls('bad', false); await s.fly(b, a, '#7', 700); a.cls('bad', false).cls('good').say('A\nlog 7'); await s.fly(b, c, '#6 #7', 600); c.say('C\nlog 7').cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Your system is overloaded and the leader answers slowly. The timeout is very short. What may happen?', fr: 'Votre système est surchargé et le leader répond lentement. Le délai est très court. Que risque-t-il d’arriver ?' },
        options: [{ en: 'A needless failover that makes things worse', fr: 'Une bascule inutile qui aggrave la situation' }, { en: 'Nothing: failover needs a real crash', fr: 'Rien : il faut un vrai crash pour basculer' }, { en: 'The followers speed up to help', fr: 'Les followers accélèrent pour aider' }],
        answer: 0,
        why: { en: 'A slow node looks like a dead one. Switching leaders adds work at the worst moment.', fr: 'Un nœud lent ressemble à un nœud mort. Changer de leader ajoute du travail au pire moment.' },
      },
      cards: [
        { id: 'catch-up', q: { en: 'How does a follower recover after being cut off?', fr: 'Comment un follower se remet-il après une coupure ?' }, a: { en: 'Its log tells it the last change applied. It asks the leader for everything since.', fr: 'Son journal lui dit le dernier changement appliqué. Il demande au leader tout ce qui suit.' } },
        { id: 'failover-steps', q: { en: 'What are the three steps of an automatic failover?', fr: 'Quelles sont les trois étapes d’une bascule automatique ?' }, a: { en: 'Decide that the leader has failed, choose a new leader, and point everyone to it.', fr: 'Décider que le leader est en panne, en choisir un nouveau, et tourner tout le monde vers lui.' } },
        { id: 'split', q: { en: 'What is split brain, and why is it dangerous?', fr: 'Qu’est-ce que le split brain, et pourquoi est-ce dangereux ?' }, a: { en: 'Two nodes think they are the leader. If both accept writes and nothing resolves conflicts, data is likely lost or corrupted.', fr: 'Deux nœuds se croient leader. S’ils acceptent tous deux des écritures sans rien pour résoudre les conflits, des données risquent d’être perdues ou corrompues.' } },
      ],
    },
    {
      id: 'github-failover', kind: 'case', p: [157, 158],
      parent: 'node-outages', link: { en: 'for example, at GitHub', fr: 'par exemple, chez GitHub' },
      title: { en: 'The GitHub failover that showed private data to the wrong people', fr: 'La bascule de GitHub qui a montré des données privées aux mauvaises personnes' },
      line: {
        en: 'A follower that was slightly behind became leader, and handed out ids that were **already taken**.',
        fr: 'Un follower un peu en retard est devenu leader, et a distribué des identifiants **déjà pris**.',
      },
      story: {
        en: ['At GitHub, in one incident, a MySQL follower that was **out of date** was promoted to leader.',
          'New rows got their id from a counter that goes up by one each time. The new leader had not seen the latest rows, so its counter was behind the old one. It gave new rows ids that the old leader had **already used**.',
          'That alone would be a problem inside MySQL. But the same ids were also used in a second store, **Redis**. The two no longer agreed on who owned an id.',
          'The result: some private data was shown to the **wrong users**.'],
        fr: ['Chez GitHub, lors d’un incident, un follower MySQL **en retard** a été promu leader.',
          'Les nouvelles lignes recevaient leur identifiant d’un compteur qui augmente à chaque fois. Le nouveau leader n’avait pas vu les dernières lignes : son compteur était en retard sur l’ancien. Il a donné à de nouvelles lignes des identifiants que l’ancien leader avait **déjà utilisés**.',
          'Ce serait déjà un problème dans MySQL seul. Mais les mêmes identifiants servaient aussi dans un second stockage, **Redis**. Les deux ne s’accordaient plus sur le propriétaire d’un identifiant.',
          'Résultat : des données privées ont été montrées aux **mauvais utilisateurs**.'],
      },
      terms: ['failover', 'asynchronous-replication'],
      ideas: [
        { group: { en: 'What happened', fr: 'Ce qui s’est passé' }, p: 157,
          label: { en: 'A late copy took over', fr: 'Une copie en retard a pris la main' },
          text: { en: 'The new leader was missing some of the old leader’s last writes.', fr: 'Il manquait au nouveau leader certaines des dernières écritures de l’ancien.' },
          quote: { en: 'an out-of-date MySQL follower was promoted to leader', fr: 'un follower MySQL en retard a été promu leader' } },
        { group: { en: 'What happened', fr: 'Ce qui s’est passé' }, p: 158,
          label: { en: 'Ids were given out twice', fr: 'Des identifiants donnés deux fois' },
          text: { en: 'Its counter was behind, so it started again from numbers already in use.', fr: 'Son compteur était en retard : il est reparti de numéros déjà utilisés.' },
          quote: { en: 'it reused some primary keys that were previously assigned by the old leader', fr: 'il a réutilisé des clés primaires déjà attribuées par l’ancien leader' } },
        { group: { en: 'Why it hurt', fr: 'Pourquoi cela a fait mal' }, p: 158,
          label: { en: 'A second store trusted those ids', fr: 'Un second stockage se fiait à ces identifiants' },
          text: { en: 'Redis still linked them to the earlier rows, MySQL to the new ones. Private data crossed over.', fr: 'Redis les reliait encore aux anciennes lignes, MySQL aux nouvelles. Des données privées se sont croisées.' },
          quote: { en: 'the reuse of primary keys resulted in inconsistency between MySQL and Redis', fr: 'la réutilisation des clés primaires a créé une incohérence entre MySQL et Redis' } },
        { group: { en: 'What to remember', fr: 'À retenir' }, p: 157,
          label: { en: 'Dropping writes has side effects', fr: 'Jeter des écritures a des effets de bord' },
          text: { en: 'The common fix after a failover is to throw away what the old leader had not copied. That is most risky when other systems rely on the database.', fr: 'Après une bascule, on jette souvent ce que l’ancien leader n’avait pas copié. C’est surtout risqué quand d’autres systèmes s’appuient sur la base.' },
          quote: { en: 'Discarding writes is especially dangerous if other storage systems outside of the database need to be coordinated with the database contents.', fr: 'Jeter des écritures est particulièrement dangereux si d’autres systèmes de stockage doivent rester coordonnés avec la base.' } },
      ],
      scene: {
        title: { en: 'Ids reused after a failover, with Redis still holding the old ones', fr: 'Des identifiants réutilisés après une bascule, Redis gardant les anciens' },
        setup(s) {
          s.text(180, 12, { en: 'simplified, sample ids', fr: 'simplifié, identifiants d’exemple' });
          const o = s.db(12, 30, 128, 84, { en: 'MySQL leader\nlast id: 102', fr: 'MySQL leader\ndernier : 102' }), f = s.db(12, 142, 128, 84, { en: 'MySQL follower\nlast id: 101', fr: 'MySQL follower\ndernier : 101' });
          const r = s.box(222, 30, 126, 76, { en: 'Redis\n102 = Ann', fr: 'Redis\n102 = Ann' });
          s.line(o, f); s.line(o, r);
          const bo = s.user(268, 156, 'Bo', 'off');
          s.steps([
            { say: { en: 'Ann’s row has id 102 in MySQL. Redis also uses 102 to find her private data.', fr: 'La ligne d’Ann a l’identifiant 102 dans MySQL. Redis utilise aussi 102 pour retrouver ses données privées.' }, run: () => s.fly(o, r, '102') },
            { say: { en: 'The follower is slightly late. It has never seen row 102.', fr: 'Le follower est un peu en retard. Il n’a jamais vu la ligne 102.' }, run: () => { f.cls('bad'); } },
            { say: { en: 'The leader is replaced, and this late follower is promoted.', fr: 'Le leader est remplacé, et ce follower en retard est promu.' }, run: () => { o.cls('off'); f.cls('bad', false).cls('on').say({ en: 'New leader\nlast id: 101', fr: 'Nouveau leader\ndernier : 101' }); } },
            { say: { en: 'Bo creates a new row. The counter says 101, so the next id is 102. **Already used**, but the new leader does not know.', fr: 'Bo crée une ligne. Le compteur dit 101, donc le prochain identifiant est 102. **Déjà pris**, mais le nouveau leader l’ignore.' },
              run: async () => { bo.cls('off', false); s.line(bo, f); await s.fly(bo, f, { en: 'new row', fr: 'ligne' }); f.say({ en: 'New leader\n102 = Bo', fr: 'Nouveau leader\n102 = Bo' }); await s.fly(f, bo, '102'); } },
            { say: { en: 'Redis is asked for 102. It still answers with Ann’s data. Bo sees what is **private to Ann**.', fr: 'On demande 102 à Redis. Il répond toujours avec les données d’Ann. Bo voit ce qui est **privé à Ann**.' },
              run: async () => { s.line(bo, r); await s.fly(bo, r, '102 ?'); await s.fly(r, bo, 'Ann'); r.cls('bad'); f.cls('bad'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What turned a small delay into a leak of private data?', fr: 'Qu’est-ce qui a transformé un petit retard en fuite de données privées ?' },
        options: [{ en: 'Someone stole a password', fr: 'Quelqu’un a volé un mot de passe' }, { en: 'Reused ids that another store, Redis, also relied on', fr: 'Des identifiants réutilisés, dont un autre stockage, Redis, dépendait aussi' }, { en: 'Redis crashed', fr: 'Redis est tombé en panne' }],
        answer: 1,
        why: { en: 'The same id now meant one row in MySQL and another in Redis.', fr: 'Le même identifiant désignait désormais une ligne dans MySQL et une autre dans Redis.' },
      },
      cards: [
        { id: 'counter', q: { en: 'Why did GitHub’s new leader hand out ids twice?', fr: 'Pourquoi le nouveau leader de GitHub a-t-il donné deux fois des identifiants ?' }, a: { en: 'It was behind the old leader, so its counter restarted from numbers already assigned.', fr: 'Il était en retard sur l’ancien, donc son compteur est reparti de numéros déjà attribués.' } },
        { id: 'lesson', q: { en: 'When is discarding unreplicated writes most dangerous?', fr: 'Quand est-il le plus dangereux de jeter les écritures non répliquées ?' }, a: { en: 'When another system outside the database, like a Redis store, depends on them.', fr: 'Quand un autre système hors de la base, comme un Redis, en dépend.' } },
      ],
    },
    {
      id: 'replication-logs', p: [158, 161],
      parent: 'one-leader', link: { en: 'the leader must send its changes', fr: 'le leader doit envoyer ses changements' },
      title: { en: 'What exactly does the leader send?', fr: 'Qu’envoie exactement le leader ?' },
      line: {
        en: 'The order, the raw bytes, or the resulting row? Each choice breaks in its own way.',
        fr: 'L’ordre, les octets bruts ou la ligne obtenue ? Chaque choix a sa façon de casser.',
      },
      story: {
        en: ['You bake a cake and want your cousin to have the same one. You can phone the **recipe**. But it says “add a random fruit”, and hers gets a pear while yours got a plum.',
          'You can send a list of **every crumb** and where it lies. Exact, but only useful if her cake tin is the same as yours.',
          'Or you can say **what the cake is**: “chocolate, one plum on top”. Same result, whatever her kitchen looks like.'],
        fr: ['Vous faites un gâteau et voulez que votre cousine ait le même. Vous pouvez lui dicter la **recette**. Mais elle dit « ajoutez un fruit au hasard » : elle met une poire, et vous une prune.',
          'Vous pouvez envoyer la liste de **chaque miette** et sa place. Exact, mais utile seulement si son moule est pareil au vôtre.',
          'Ou vous dites **ce qu’est le gâteau** : « chocolat, une prune dessus ». Même résultat, quelle que soit sa cuisine.'],
      },
      terms: ['wal-shipping', 'logical-log'],
      ideas: [
        { group: { en: 'Copy blindly: fragile', fr: 'Copier tel quel : fragile' }, p: 159,
          label: { en: 'Compact, but not always the same', fr: 'Compact, mais pas toujours identique' },
          text: { en: 'Followers run the same SQL again. But `NOW()` or `RAND()` may give something else there. MySQL did this before version 5.1. VoltDB still does, by requiring transactions that always give the same result.', fr: 'Les followers rejouent le même SQL. Mais `NOW()` ou `RAND()` peuvent y donner autre chose. MySQL faisait ainsi avant la version 5.1. VoltDB le fait toujours, en exigeant des transactions au résultat toujours identique.' },
          quote: { en: 'is likely to generate a different value on each replica', fr: 'risque de produire une valeur différente sur chaque réplica' } },
        { group: { en: 'Copy blindly: fragile', fr: 'Copier tel quel : fragile' }, p: 160,
          label: { en: 'Exact, but tied to the engine', fr: 'Exact, mais lié au moteur' },
          text: { en: 'PostgreSQL and Oracle can ship their write-ahead log. It speaks of bytes and disk blocks, so leader and follower usually need the same software version.', fr: 'PostgreSQL et Oracle peuvent envoyer leur write-ahead log. Il parle d’octets et de blocs du disque : leader et follower doivent en général avoir la même version du logiciel.' },
          quote: { en: 'a WAL contains details of which bytes were changed in which disk blocks', fr: 'un WAL contient le détail des octets modifiés dans chaque bloc du disque' } },
        { group: { en: 'Copy blindly: fragile', fr: 'Copier tel quel : fragile' }, p: 160,
          label: { en: 'Why versions matter to you', fr: 'Pourquoi les versions vous concernent' },
          text: { en: 'If followers can run a newer version, you upgrade them first, then fail over: no downtime. With WAL shipping, that is often impossible.', fr: 'Si les followers peuvent être plus récents, on les met à jour d’abord, puis on bascule : aucune interruption. Avec l’envoi du WAL, c’est souvent impossible.' },
          quote: { en: 'as is often the case with WAL shipping, such upgrades require downtime', fr: 'comme souvent avec l’envoi du WAL, ces mises à jour exigent une interruption' } },
        { group: { en: 'Describe the change: sturdier', fr: 'Décrire le changement : plus souple' }, p: 160,
          label: { en: 'Logical log: say what changed', fr: 'Journal logique : dire ce qui a changé' },
          text: { en: 'It lists the changed rows, not their place on disk. Versions, and even storage engines, can differ. Other systems can read it too, such as a data warehouse.', fr: 'Il liste les lignes modifiées, pas leur place sur le disque. Les versions, et même les moteurs, peuvent différer. D’autres systèmes peuvent le lire, comme un entrepôt de données.' },
          quote: { en: 'allows the replication log to be decoupled from the storage engine internals', fr: 'permet de découpler le journal de réplication des détails internes du moteur' } },
        { group: { en: 'Describe the change: sturdier', fr: 'Décrire le changement : plus souple' }, p: 161,
          label: { en: 'Triggers: flexible, heavier', fr: 'Triggers : souples, plus lourds' },
          text: { en: 'Your own code runs on each change. Good for copying only part of the data, or to another kind of database. But it costs more and has more bugs and limits.', fr: 'Votre propre code s’exécute à chaque changement. Utile pour ne copier qu’une partie des données, ou vers un autre type de base. Mais c’est plus coûteux, avec plus de bugs et de limites.' },
          quote: { en: 'A trigger lets you register custom application code that is automatically executed when a data change', fr: 'Un trigger permet d’enregistrer du code applicatif exécuté automatiquement lors d’un changement de données' } },
      ],
      scene: {
        title: { en: 'Three ways to send the same change to a follower', fr: 'Trois façons d’envoyer le même changement à un follower' },
        setup(s) {
          let ver = 1;
          const l = s.db(12, 70, 116, 90), f = s.db(232, 70, 116, 90); s.line(l, f);
          const log = s.text(180, 28, '');
          s.text(180, 212, { en: 'sample times', fr: 'heures d’exemple' });
          const reset = () => { l.say({ en: 'Leader v1\ntime: 10:00', fr: 'Leader v1\nheure : 10:00' }); f.say({ en: `Follower v${ver}\ntime: -`, fr: `Follower v${ver}\nheure : -` }).cls('bad', false).cls('good', false); log.say(''); };
          const got = (v, ok) => f.say({ en: `Follower v${ver}\ntime: ${v}`, fr: `Follower v${ver}\nheure : ${v}` }).cls(ok ? 'good' : 'bad');
          reset();
          s.say({ en: 'The leader ran “set time to `NOW()`” at 10:00. How should it tell the follower?', fr: 'Le leader a exécuté « mettre l’heure à `NOW()` » à 10:00. Comment le dire au follower ?' });
          s.button({ en: 'Send the statement', fr: 'Envoyer l’instruction' }, async () => {
            reset(); log.say('SET time = NOW()'); await s.fly(l, f, 'NOW()', 1100); got('10:01', false);
            s.say({ en: 'The follower runs `NOW()` itself, a little later. The copies already **differ**.', fr: 'Le follower exécute `NOW()` lui-même, un peu plus tard. Les copies **diffèrent** déjà.' });
          });
          s.button({ en: 'Send the disk bytes', fr: 'Envoyer les octets du disque' }, async () => {
            reset(); log.say({ en: 'block 7, bytes 40-44', fr: 'bloc 7, octets 40-44' }); await s.fly(l, f, '0x3A', 1100); got(ver === 1 ? '10:00' : '???', ver === 1);
            s.say(ver === 1 ? { en: 'Exactly the same bytes. Perfect, as long as both store data in the same way.', fr: 'Exactement les mêmes octets. Parfait, tant que les deux rangent les données de la même façon.' }
              : { en: 'If v2 stores data in a new format, “block 7, bytes 40-44” no longer means the same thing. Typically, versions must match.', fr: 'Si la v2 range les données autrement, « bloc 7, octets 40-44 » ne veut plus dire la même chose. En général, les versions doivent être identiques.' });
          });
          s.button({ en: 'Send the row', fr: 'Envoyer la ligne' }, async () => {
            reset(); log.say({ en: 'row 12: time = 10:00', fr: 'ligne 12 : heure = 10:00' }); await s.fly(l, f, '10:00', 1100); got('10:00', true);
            s.say(ver === 1 ? { en: 'The log gives the result, not the recipe. Same value on both sides.', fr: 'Le journal donne le résultat, pas la recette. Même valeur des deux côtés.' } : { en: 'Different versions, same row. That is what makes an upgrade without a stop possible.', fr: 'Versions différentes, même ligne. C’est ce qui rend possible une mise à jour sans interruption.' });
          });
          s.button({ en: 'Change the follower’s version', fr: 'Changer la version du follower' }, async () => { ver = 3 - ver; reset(); s.say(ver === 2 ? { en: 'The follower now runs a newer database version, with another storage format. Send things again.', fr: 'Le follower a maintenant une version plus récente, avec un autre format de stockage. Renvoyez les changements.' } : { en: 'Both run v1 again.', fr: 'Les deux sont de nouveau en v1.' }); });
        },
      },
      quiz: {
        q: { en: 'You want to upgrade your database software with no downtime. Which log helps most?', fr: 'Vous voulez mettre à jour votre base sans interruption. Quel journal aide le plus ?' },
        options: [{ en: 'A logical, row-based log', fr: 'Un journal logique, par ligne' }, { en: 'The write-ahead log', fr: 'Le write-ahead log' }, { en: 'Any: the log does not matter', fr: 'N’importe lequel : peu importe' }],
        answer: 0,
        why: { en: 'It does not depend on the storage format, so leader and follower can run different versions.', fr: 'Il ne dépend pas du format de stockage : leader et follower peuvent avoir des versions différentes.' },
      },
      cards: [
        { id: 'now', q: { en: 'Why is replaying SQL statements on followers risky?', fr: 'Pourquoi est-il risqué de rejouer les instructions SQL sur les followers ?' }, a: { en: 'Functions like NOW() or RAND(), the order of execution, and side effects can give different results on each replica.', fr: 'Des fonctions comme NOW() ou RAND(), l’ordre d’exécution et les effets de bord peuvent donner des résultats différents sur chaque réplica.' } },
        { id: 'wal-vs-logical', q: { en: 'WAL shipping or logical log: what is the key difference?', fr: 'Envoi du WAL ou journal logique : quelle est la différence clé ?' }, a: { en: 'The WAL describes bytes on disk and is tied to the engine. The logical log describes rows and is not.', fr: 'Le WAL décrit des octets sur disque et dépend du moteur. Le journal logique décrit des lignes et n’en dépend pas.' } },
      ],
    },
    {
      id: 'living-with-lag', p: [161, 167],
      parent: 'one-leader', link: { en: 'but copies can be late, so', fr: 'mais les copies tardent, donc' },
      title: { en: 'Three strange things a late copy can do', fr: 'Trois bizarreries d’une copie en retard' },
      line: {
        en: 'Your comment vanishes. Then time runs backward. Then the answer comes before the question. Each has its own cure.',
        fr: 'Votre commentaire disparaît. Puis le temps recule. Puis la réponse précède la question. Chaque cas a son remède.',
      },
      story: {
        en: ['News travels from the village square to the far houses. Some houses hear it late.',
          'You announce your birthday on the square, then knock at a far house: “What birthday?” Your own news seems **lost**. Next, one neighbour tells you the baker has a new cake, and another says there is no such cake. Time seems to go **backward**.',
          'Then you hear “Ten seconds!” from one window and, a bit later, “How long will it take?” from another. The answer came **before** the question. Nobody lied. Some news was just slow.'],
        fr: ['Les nouvelles vont de la place du village aux maisons éloignées. Certaines les apprennent en retard.',
          'Vous annoncez votre anniversaire sur la place, puis frappez à une maison lointaine : « Quel anniversaire ? » Votre propre nouvelle semble **perdue**. Ensuite, un voisin vous dit que le boulanger a un nouveau gâteau, et un autre qu’il n’y a pas de gâteau. Le temps semble **reculer**.',
          'Puis vous entendez « Dix secondes ! » d’une fenêtre et, un peu après, « Combien de temps ? » d’une autre. La réponse est arrivée **avant** la question. Personne n’a menti. Certaines nouvelles étaient juste lentes.'],
      },
      terms: ['replication-lag', 'eventual-consistency', 'read-after-write', 'monotonic-reads', 'consistent-prefix-reads'],
      ideas: [
        { group: { en: 'Where lag comes from', fr: 'D’où vient le retard' }, p: 161,
          label: { en: 'More followers, more reads', fr: 'Plus de followers, plus de lectures' },
          text: { en: 'When people mostly read, adding followers adds capacity. It only works in practice if replication is asynchronous, so copies can be late.', fr: 'Quand on lit surtout, ajouter des followers ajoute de la capacité. En pratique, cela ne marche qu’en asynchrone : les copies peuvent donc être en retard.' },
          quote: { en: 'you can increase the capacity for serving read-only requests simply by adding more followers', fr: 'on peut augmenter la capacité de lecture simplement en ajoutant des followers' } },
        { group: { en: 'Where lag comes from', fr: 'D’où vient le retard' }, p: 162,
          label: { en: '“Eventually” has no limit', fr: '« À terme » n’a pas de limite' },
          text: { en: 'Often a fraction of a second. Under heavy load or network trouble, seconds or even minutes.', fr: 'Souvent une fraction de seconde. Sous forte charge ou en cas de souci réseau, des secondes, voire des minutes.' },
          quote: { en: 'there is no limit to how far a replica can fall behind', fr: 'il n’y a pas de limite au retard que peut prendre un réplica' } },
        { group: { en: 'Three guarantees', fr: 'Trois garanties' }, p: 163,
          label: { en: 'See your own writes', fr: 'Voir ses propres écritures' },
          text: { en: 'Read from the leader what the user may have changed, such as their own profile, or read from it for one minute after an update. Harder when the same person has a phone and a laptop.', fr: 'Lire sur le leader ce que l’utilisateur a pu changer, comme son profil, ou y lire pendant une minute après une modification. Plus dur si la même personne a un téléphone et un ordinateur.' },
          quote: { en: 'they will always see any updates they submitted themselves', fr: 'ils verront toujours les modifications qu’ils ont eux-mêmes envoyées' } },
        { group: { en: 'Three guarantees', fr: 'Trois garanties' }, p: 165,
          label: { en: 'Never go back in time', fr: 'Ne jamais remonter le temps' },
          text: { en: 'Make each user always read from the same replica, chosen for example from their user id. If it fails, send them to another.', fr: 'Faites toujours lire chaque utilisateur sur le même réplica, choisi par exemple d’après son identifiant. S’il tombe, envoyez l’utilisateur vers un autre.' },
          quote: { en: 'they will not read older data after having previously read newer data', fr: 'ils ne liront pas de données plus anciennes après en avoir lu de plus récentes' } },
        { group: { en: 'Three guarantees', fr: 'Trois garanties' }, p: 166,
          label: { en: 'Keep cause before effect', fr: 'Garder la cause avant l’effet' },
          text: { en: 'A trouble of partitioned databases, whose parts work independently. One cure: write linked things to the same partition.', fr: 'Un souci des bases partitionnées, dont les parties travaillent séparément. Un remède : écrire les choses liées dans la même partition.' },
          quote: { en: 'anyone reading those writes will see them appear in the same order', fr: 'toute personne qui lit ces écritures les verra apparaître dans le même ordre' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 167,
          label: { en: 'Ask: what if lag is an hour?', fr: 'Demandez : et si le retard était d’une heure ?' },
          text: { en: 'If your app would still be fine, great. If not, design for a stronger guarantee. Doing it in your own code is easy to get wrong, which is why databases offer transactions.', fr: 'Si votre application le supporte, parfait. Sinon, prévoyez une garantie plus forte. Le faire dans votre code est source d’erreurs : c’est pourquoi les bases offrent des transactions.' },
          quote: { en: 'Pretending that replication is synchronous when in fact it is asynchronous is a recipe for problems down the line.', fr: 'Faire comme si la réplication était synchrone alors qu’elle est asynchrone prépare des problèmes pour plus tard.' } },
      ],
      scene: {
        title: { en: 'Reading from a fresh copy and a late copy', fr: 'Lire sur une copie fraîche et sur une copie en retard' },
        setup(s) {
          const u = s.user(14, 92, { en: 'You', fr: 'Vous' });
          const l = s.db(122, 10, 100, 62, 'Leader', 'on'), a = s.db(252, 76, 100, 68), b = s.db(252, 160, 100, 68);
          [l, a, b].forEach(x => s.line(u, x)); s.line(l, a); s.line(l, b);
          const scr = s.box(12, 170, 170, 56);
          let safe = false;
          const reset = (x, y) => {
            scr.say({ en: 'Your screen', fr: 'Votre écran' }).cls('bad', false).cls('good', false);
            a.say(x || { en: 'Follower\nfresh', fr: 'Follower\nà jour' }); b.say(y || { en: 'Follower\nlate', fr: 'Follower\nen retard' });
          };
          const show = (t, ok) => scr.say(t).cls('good', ok === true).cls('bad', ok === false);
          reset();
          s.say({ en: 'Cause the three troubles, then turn the guarantees on and try again.', fr: 'Provoquez les trois problèmes, puis activez les garanties et recommencez.' });
          s.button({ en: 'Comment, then reload', fr: 'Commenter, puis recharger' }, async () => {
            reset(); await s.fly(u, l, { en: 'hello', fr: 'salut' }, 600); await s.fly(l, a, { en: 'hello', fr: 'salut' }, 500);
            await s.fly(safe ? l : b, u, safe ? { en: 'hello', fr: 'salut' } : { en: 'nothing', fr: 'rien' }, 700);
            show(safe ? { en: '“hello” is there', fr: '« salut » est là' } : { en: 'My comment\nhas vanished!', fr: 'Mon commentaire\na disparu !' }, safe);
            s.say(safe ? { en: '**Read your writes**: what you may have changed is read from the leader.', fr: '**Lire ses écritures** : ce que vous avez pu changer est lu sur le leader.' } : { en: 'You read from a copy that has not received your comment yet. It is not lost, but it looks lost.', fr: 'Vous avez lu une copie qui n’a pas encore reçu votre commentaire. Il n’est pas perdu, mais il en a l’air.' });
          });
          s.button({ en: 'Refresh twice', fr: 'Rafraîchir deux fois' }, async () => {
            reset(); await s.fly(a, u, { en: '1 new', fr: '1 nouveau' }, 700); show({ en: '1 comment', fr: '1 commentaire' }); await s.wait(500);
            await s.fly(safe ? a : b, u, safe ? { en: '1 new', fr: '1 nouveau' } : '0', 700); show(safe ? { en: 'still 1 comment', fr: 'toujours 1 commentaire' } : { en: '0 comments?!', fr: '0 commentaire ?!' }, safe);
            s.say(safe ? { en: '**Monotonic reads**: you always ask the same copy, so time never runs backward.', fr: '**Lectures monotones** : vous interrogez toujours la même copie, donc le temps ne recule pas.' } : { en: 'First the fresh copy, then the late one. For you, time went **backward**.', fr: 'D’abord la copie à jour, puis celle en retard. Pour vous, le temps a **reculé**.' });
          });
          s.button({ en: 'Listen to a conversation', fr: 'Écouter une conversation' }, async () => {
            safe ? reset({ en: 'Question\n+ answer', fr: 'Question\n+ réponse' }, { en: '(other\nthings)', fr: '(autre\nchose)' }) : reset({ en: 'Answer\nfast', fr: 'Réponse\nrapide' }, { en: 'Question\nslow', fr: 'Question\nlente' });
            const q = { en: 'How far?', fr: 'Combien ?' }, r = '10 s';
            await s.fly(a, u, safe ? q : r, 700); await s.fly(safe ? a : b, u, safe ? r : q, 1000);
            show(safe ? { en: '1. How far?\n2. Ten seconds', fr: '1. Combien ?\n2. Dix secondes' } : { en: '1. Ten seconds\n2. How far?', fr: '1. Dix secondes\n2. Combien ?' }, safe);
            s.say(safe ? { en: '**Consistent prefix reads**: linked messages sit in the same partition, so their order is kept.', fr: '**Lectures à préfixe cohérent** : les messages liés sont dans la même partition, donc l’ordre est gardé.' } : { en: 'The book’s example: Mrs. Cake seems to answer before Mr. Poons has asked. Two partitions, two speeds.', fr: 'L’exemple du livre : Mme Cake semble répondre avant que M. Poons ait demandé. Deux partitions, deux vitesses.' });
          });
          s.button({ en: 'Guarantees on or off', fr: 'Activer ou couper les garanties' }, async () => { safe = !safe; reset(); s.say(safe ? { en: 'Guarantees **on**. Try the three again.', fr: 'Garanties **activées**. Réessayez les trois.' } : { en: 'Guarantees **off**.', fr: 'Garanties **coupées**.' }); });
        },
      },
      quiz: {
        q: { en: 'A page shows a new comment. You refresh, and it is gone. Refresh again, it is back. What is missing?', fr: 'Une page montre un nouveau commentaire. Vous rafraîchissez, il disparaît. Encore une fois, il revient. Que manque-t-il ?' },
        options: [{ en: 'Read-after-write consistency', fr: 'La lecture après écriture' }, { en: 'Consistent prefix reads', fr: 'Les lectures à préfixe cohérent' }, { en: 'Monotonic reads', fr: 'Les lectures monotones' }],
        answer: 2,
        why: { en: 'You jump between a fresh copy and a late one. Always reading from the same replica avoids it.', fr: 'Vous passez d’une copie à jour à une copie en retard. Lire toujours le même réplica l’évite.' },
      },
      cards: [
        { id: 'three-guarantees', q: { en: 'Name three guarantees that tame replication lag.', fr: 'Citez trois garanties contre le retard de réplication.' }, a: { en: 'Read-after-write (you see your own changes), monotonic reads (never back in time), consistent prefix reads (cause before effect).', fr: 'Lecture après écriture (vous voyez vos changements), lectures monotones (jamais de retour en arrière), préfixe cohérent (la cause avant l’effet).' } },
        { id: 'profile-rule', q: { en: 'On a social network, what simple rule lets people always see their own profile edits?', fr: 'Sur un réseau social, quelle règle simple permet à chacun de toujours voir les changements de son profil ?' }, a: { en: 'Read your own profile from the leader, and other people’s from a follower.', fr: 'Lire son propre profil sur le leader, et celui des autres sur un follower.' } },
        { id: 'same-replica', q: { en: 'How can you obtain monotonic reads?', fr: 'Comment obtenir des lectures monotones ?' }, a: { en: 'Always send the same user to the same replica, for example by a hash of the user id.', fr: 'Toujours envoyer le même utilisateur vers le même réplica, par exemple selon un hash de son identifiant.' } },
      ],
    },
    {
      id: 'several-leaders', p: [168, 177],
      link: { en: 'or let several nodes accept writes', fr: 'ou plusieurs nœuds acceptent d’écrire' },
      title: { en: 'Several leaders: closer, tougher, trickier', fr: 'Plusieurs leaders : plus près, plus résistant, plus délicat' },
      line: {
        en: 'Let every place accept writes. People stop waiting for the far side of the world, but copies can now **disagree**.',
        fr: 'Laissez chaque lieu accepter des écritures. On n’attend plus l’autre bout du monde, mais les copies peuvent désormais **se contredire**.',
      },
      story: {
        en: ['Two grandmothers in two towns keep the same family recipe book. If only one may write, the other has to phone for every change. When the phone line is cut, she can write nothing.',
          'So both may write, and in the evening they tell each other what is new. Much more pleasant.',
          'Until the day both correct the **same** recipe in different ways. That is the price.'],
        fr: ['Deux grands-mères, dans deux villes, tiennent le même livre de recettes. Si une seule a le droit d’écrire, l’autre doit téléphoner à chaque changement. Quand la ligne est coupée, elle ne peut rien écrire.',
          'Alors toutes deux écrivent, et le soir, elles se racontent les nouveautés. Bien plus agréable.',
          'Jusqu’au jour où elles corrigent la **même** recette de deux façons. C’est le prix à payer.'],
      },
      terms: ['multi-leader-replication', 'leader'],
      ideas: [
        { group: { en: 'When it helps', fr: 'Quand c’est utile' }, p: 169,
          label: { en: 'A leader in each datacenter', fr: 'Un leader par centre de données' },
          text: { en: 'Writes are handled nearby and copied to the other sites later. Each site keeps working if another one, or the link between them, fails.', fr: 'Les écritures sont traitées sur place, puis copiées ailleurs. Chaque site continue si un autre, ou le lien entre eux, tombe.' },
          quote: { en: 'each datacenter can continue operating independently of the others', fr: 'chaque centre de données peut continuer à fonctionner indépendamment des autres' } },
        { group: { en: 'When it helps', fr: 'Quand c’est utile' }, p: 170,
          label: { en: 'Your calendar works offline', fr: 'Votre agenda marche hors ligne' },
          text: { en: 'Each device has its own little database and accepts changes without the internet. It syncs later. CouchDB is designed for this.', fr: 'Chaque appareil a sa petite base et accepte des changements sans internet. Il synchronise plus tard. CouchDB est conçu pour cela.' },
          quote: { en: 'every device has a local database that acts as a leader', fr: 'chaque appareil a une base locale qui joue le rôle de leader' } },
        { group: { en: 'When it helps', fr: 'Quand c’est utile' }, p: [170, 171],
          label: { en: 'Editing a document together', fr: 'Écrire un document à plusieurs' },
          text: { en: 'In Etherpad or Google Docs, your typing shows at once on your screen and reaches the others afterwards. Locking the document would avoid conflicts, but slow everyone down.', fr: 'Dans Etherpad ou Google Docs, votre frappe s’affiche aussitôt chez vous, puis arrive chez les autres. Verrouiller le document éviterait les conflits, mais ralentirait tout le monde.' },
          quote: { en: 'the changes are instantly applied to their local replica', fr: 'les changements sont appliqués aussitôt à leur réplica local' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 170,
          label: { en: 'Dangerous territory', fr: 'Terrain dangereux' },
          text: { en: 'It was added late to many databases. Auto-incrementing ids, triggers and integrity rules can misbehave.', fr: 'Il a été ajouté après coup à beaucoup de bases. Identifiants automatiques, triggers et règles d’intégrité peuvent mal se comporter.' },
          quote: { en: 'multi-leader replication is often considered dangerous territory that should be avoided if possible', fr: 'la réplication multi-leader est souvent vue comme un terrain dangereux à éviter si possible' } },
        { group: { en: 'Who tells whom', fr: 'Qui prévient qui' }, p: [175, 176],
          label: { en: 'Circle or star: one break stops news', fr: 'Cercle ou étoile : une panne coupe tout' },
          text: { en: 'In a circle, each node tells the next. In a star, one node tells the rest. If a node dies, changes may stop flowing between the others.', fr: 'En cercle, chaque nœud prévient le suivant. En étoile, un nœud prévient tous les autres. Si un nœud meurt, les changements peuvent cesser de circuler.' },
          quote: { en: 'if just one node fails, it can interrupt the flow of replication messages between other nodes', fr: 'si un seul nœud tombe, il peut interrompre les messages de réplication entre les autres' } },
        { group: { en: 'Who tells whom', fr: 'Qui prévient qui' }, p: 176,
          label: { en: 'All to all: news can overtake', fr: 'Tous à tous : une nouvelle peut en doubler une autre' },
          text: { en: 'More paths, so more robust. But some links are faster: an update may arrive before the row it updates. Clocks are not reliable enough to sort that out. Version vectors can.', fr: 'Plus de chemins, donc plus robuste. Mais certains liens sont plus rapides : une modification peut arriver avant la ligne qu’elle modifie. Les horloges ne suffisent pas à remettre en ordre. Les vecteurs de versions, oui.' },
          quote: { en: 'some replication messages may “overtake” others', fr: 'certains messages de réplication peuvent en « doubler » d’autres' } },
      ],
      scene: {
        title: { en: 'Two datacenters, with one leader or with two', fr: 'Deux centres de données, avec un ou deux leaders' },
        setup(s) {
          const A = s.db(16, 40, 112, 84), B = s.db(232, 40, 112, 84), wire = s.line(A, B), u = s.user(271, 172, { en: 'User', fr: 'Client' });
          s.line(u, B); const link = s.text(180, 66, ''), mid = { x: 180, y: 82 };
          let two = false, cut = false, a = 1, b = 1;
          const draw = () => {
            A.say({ en: `West: leader\nv${a}`, fr: `Ouest : leader\nv${a}` });
            B.say(two ? { en: `East: leader\nv${b}`, fr: `Est : leader\nv${b}` } : { en: `East: follower\nv${b}`, fr: `Est : follower\nv${b}` });
            link.say(cut ? { en: 'link cut', fr: 'lien coupé' } : { en: 'far away', fr: 'très loin' }); wire.style.opacity = cut ? 0.15 : 1;
          };
          const clear = () => [A, B].forEach(x => x.cls('good', false).cls('bad', false));
          draw();
          s.say({ en: 'The user lives in the east. Write with one leader, then with two. Then cut the link.', fr: 'L’utilisateur vit à l’est. Écrivez avec un leader, puis deux. Puis coupez le lien.' });
          s.button({ en: 'Write from the east', fr: 'Écrire depuis l’est' }, async () => {
            clear(); await s.fly(u, B, { en: 'write', fr: 'écrire' }, 500);
            if (!two) {
              if (cut) { await s.fly(B, mid, { en: 'write', fr: 'écrire' }, 700); B.cls('bad'); return s.say({ en: 'The only leader is out of reach. The user **cannot write** at all.', fr: 'Le seul leader est injoignable. L’utilisateur **ne peut plus écrire** du tout.' }); }
              await s.fly(B, A, { en: 'write', fr: 'écrire' }, 1200); a++; draw(); await s.fly(A, B, 'ok', 1200); b = a; draw(); await s.fly(B, u, 'ok', 400);
              return s.say({ en: 'Every write crosses the long distance to the leader and back. The user waits.', fr: 'Chaque écriture traverse toute la distance jusqu’au leader, puis revient. L’utilisateur attend.' });
            }
            b++; draw(); B.cls('good'); await s.fly(B, u, 'ok', 400);
            if (!cut) { await s.fly(B, A, `v${b}`, 1100); a = b; draw(); }
            s.say(cut ? { en: 'Written locally, at once. West will hear about it when the link returns.', fr: 'Écrit sur place, aussitôt. L’ouest l’apprendra au retour du lien.' } : { en: 'The user got “ok” right away. The trip to the west happened afterwards, unseen.', fr: 'L’utilisateur a reçu « ok » tout de suite. Le trajet vers l’ouest s’est fait après, sans qu’il le voie.' });
          });
          s.button({ en: 'One leader or two', fr: 'Un leader ou deux' }, async () => {
            clear(); if (cut) return s.say({ en: 'Repair the link first, then change the setup.', fr: 'Réparez d’abord le lien, puis changez l’organisation.' });
            two = !two; draw(); s.say(two ? { en: 'Now each side has a leader. Remember the price: both could change the same thing at once.', fr: 'Chaque côté a maintenant un leader. Le prix : les deux peuvent changer la même chose en même temps.' } : { en: 'Back to a single leader, in the west.', fr: 'Retour à un seul leader, à l’ouest.' });
          });
          s.button({ en: 'Cut or repair the link', fr: 'Couper ou réparer le lien' }, async () => {
            clear(); cut = !cut; draw();
            if (!cut && b > a) { await s.fly(B, A, `v${b}`, 1000); a = b; draw(); return s.say({ en: 'The link is back and the west catches up.', fr: 'Le lien est rétabli et l’ouest rattrape son retard.' }); }
            s.say(cut ? { en: 'The two sides can no longer talk. Try to write.', fr: 'Les deux côtés ne se parlent plus. Essayez d’écrire.' } : { en: 'The link is back.', fr: 'Le lien est rétabli.' });
          });
        },
      },
      quiz: {
        q: { en: 'What is the book’s advice for several leaders inside one datacenter?', fr: 'Que dit le livre de plusieurs leaders dans un même centre de données ?' },
        options: [{ en: 'Always do it for speed', fr: 'Toujours le faire, pour la vitesse' }, { en: 'It rarely makes sense: the complexity outweighs the benefit', fr: 'C’est rarement sensé : la complexité dépasse le bénéfice' }, { en: 'It is impossible', fr: 'C’est impossible' }],
        answer: 1,
        why: { en: 'It becomes reasonable with several datacenters, offline devices, or people editing together.', fr: 'Cela devient raisonnable avec plusieurs centres de données, des appareils hors ligne ou l’édition à plusieurs.' },
      },
      cards: [
        { id: 'use-cases', q: { en: 'Name three situations where multi-leader replication makes sense.', fr: 'Citez trois situations où plusieurs leaders ont du sens.' }, a: { en: 'Several datacenters, apps that work offline, and collaborative editing.', fr: 'Plusieurs centres de données, des applications hors ligne et l’édition collaborative.' } },
        { id: 'calendar', q: { en: 'Why is a phone calendar like a multi-leader database?', fr: 'En quoi un agenda sur téléphone ressemble-t-il à une base multi-leader ?' }, a: { en: 'Each device accepts writes on its own while offline, then syncs with the others.', fr: 'Chaque appareil accepte des écritures seul, hors ligne, puis synchronise avec les autres.' } },
        { id: 'star-risk', q: { en: 'What is the weakness of circular and star topologies?', fr: 'Quelle est la faiblesse des topologies en cercle et en étoile ?' }, a: { en: 'A single failed node can stop changes from reaching the others.', fr: 'Un seul nœud en panne peut empêcher les changements d’atteindre les autres.' } },
      ],
    },
    {
      id: 'write-conflicts', p: [171, 175],
      parent: 'several-leaders', link: { en: 'but they can contradict each other', fr: 'mais ils peuvent se contredire' },
      title: { en: 'Two edits, one title: who wins?', fr: 'Deux modifications, un titre : qui gagne ?' },
      line: {
        en: 'When two leaders accept different changes to the same thing, all copies must still end on the **same** answer.',
        fr: 'Quand deux leaders acceptent des changements différents sur la même chose, toutes les copies doivent finir sur la **même** réponse.',
      },
      story: {
        en: ['Two children have the same picture of a house. Without talking, one paints the door blue and the other paints it red. Then they swap news.',
          'If each just does what they heard last, the blue door turns red and the red one turns blue. They still **disagree**. They need one rule that both follow.',
          '“The older child wins” is a rule: quick, but one drawing is thrown away. “Half blue, half red” is a rule too. The best trick: decide beforehand that only one of them paints doors.'],
        fr: ['Deux enfants ont la même image de maison. Sans se parler, l’un peint la porte en bleu, l’autre en rouge. Puis ils échangent les nouvelles.',
          'Si chacun applique ce qu’il vient d’entendre, la porte bleue devient rouge et la rouge devient bleue. Ils sont **toujours en désaccord**. Il leur faut une règle commune.',
          '« Le plus grand gagne » est une règle : rapide, mais un travail part à la poubelle. « Moitié bleu, moitié rouge » en est une aussi. La meilleure astuce : décider avant qu’un seul des deux peint les portes.'],
      },
      terms: ['last-write-wins', 'crdt', 'multi-leader-replication'],
      ideas: [
        { group: { en: 'The problem', fr: 'Le problème' }, p: 172,
          label: { en: 'Noticed too late', fr: 'Remarqué trop tard' },
          text: { en: 'Both writes were already accepted. The clash shows up later, when it may be too late to ask anyone.', fr: 'Les deux écritures ont déjà été acceptées. Le conflit apparaît plus tard, quand il est peut-être trop tard pour demander.' },
          quote: { en: 'both writes are successful, and the conflict is only detected asynchronously at some later point in time', fr: 'les deux écritures réussissent, et le conflit n’est détecté que plus tard, de façon asynchrone' } },
        { group: { en: 'The problem', fr: 'Le problème' }, p: 174,
          label: { en: 'Some clashes are hidden', fr: 'Certains conflits sont cachés' },
          text: { en: 'Two bookings for the same room at the same hour are two separate records, and still a conflict.', fr: 'Deux réservations de la même salle à la même heure sont deux enregistrements distincts, et pourtant un conflit.' },
          quote: { en: 'a conflict may arise if two different bookings are created for the same room at the same time', fr: 'un conflit peut survenir si deux réservations différentes sont créées pour la même salle au même moment' } },
        { group: { en: 'Ways out', fr: 'Les solutions' }, p: 172,
          label: { en: 'Best: avoid them', fr: 'Le mieux : les éviter' },
          text: { en: 'Send all writes for one record through one leader, such as each user’s “home” datacenter. It breaks down if you have to change that leader.', fr: 'Faites passer toutes les écritures d’un enregistrement par un même leader, comme le centre de données « attitré » de chaque utilisateur. Cela ne tient plus s’il faut changer de leader.' },
          quote: { en: 'The simplest strategy for dealing with conflicts is to avoid them', fr: 'La stratégie la plus simple face aux conflits est de les éviter' } },
        { group: { en: 'Ways out', fr: 'Les solutions' }, p: 173,
          label: { en: 'Last write wins: popular, lossy', fr: 'La dernière gagne : populaire, avec pertes' },
          text: { en: 'Pick the write with the highest id or timestamp and drop the rest. Simple, and data disappears.', fr: 'Garder l’écriture au plus grand identifiant ou horodatage et jeter le reste. Simple, et des données disparaissent.' },
          quote: { en: 'Although this approach is popular, it is dangerously prone to data loss', fr: 'Bien que populaire, cette approche expose dangereusement à la perte de données' } },
        { group: { en: 'Ways out', fr: 'Les solutions' }, p: 173,
          label: { en: 'Keep both, decide in code', fr: 'Garder les deux, décider dans le code' },
          text: { en: 'Your code can run when the conflict is seen (Bucardo) or at the next read (CouchDB), when it may even ask the user.', fr: 'Votre code peut s’exécuter dès que le conflit est vu (Bucardo) ou à la lecture suivante (CouchDB), et même interroger l’utilisateur.' },
          quote: { en: 'most multi-leader replication tools let you write conflict resolution logic using application code', fr: 'la plupart des outils multi-leader permettent d’écrire la résolution des conflits dans le code de l’application' } },
        { group: { en: 'Ways out', fr: 'Les solutions' }, p: 174,
          label: { en: 'Let the data merge itself', fr: 'Laisser les données fusionner seules' },
          text: { en: 'CRDTs do it for sets, lists and counters, and some are in Riak 2.0. Operational transformation does it for text in Google Docs.', fr: 'Les CRDT le font pour des ensembles, des listes et des compteurs, et certains sont dans Riak 2.0. La transformation opérationnelle le fait pour le texte dans Google Docs.' },
          quote: { en: 'can be concurrently edited by multiple users, and which automatically resolve conflicts in sensible ways', fr: 'peuvent être modifiés en même temps par plusieurs utilisateurs, et résolvent seuls les conflits de façon sensée' } },
      ],
      scene: {
        title: { en: 'Two users rename the same wiki page at the same time', fr: 'Deux utilisateurs renomment la même page wiki en même temps' },
        setup(s) {
          const u1 = s.user(24, 14, { en: 'User 1', fr: 'Client 1' }), u2 = s.user(302, 14, { en: 'User 2', fr: 'Client 2' });
          const a = s.db(12, 120, 112, 86), b = s.db(236, 120, 112, 86);
          const foot = u => ({ x: u.x, y: 70 }); s.line(foot(u1), a); s.line(foot(u2), b); s.line(a, b); const rule = s.text(180, 36, '');
          const set = (x, y, ok) => { a.say({ en: `Leader 1\ntitle: ${x}`, fr: `Leader 1\ntitre : ${x}` }); b.say({ en: `Leader 2\ntitle: ${y}`, fr: `Leader 2\ntitre : ${y}` }); [a, b].forEach(d => d.cls('good', ok === true).cls('bad', ok === false)); };
          set('A', 'A');
          s.say({ en: 'The page is called A. User 1 wants B, user 2 wants C, at the same time. Choose a rule.', fr: 'La page s’appelle A. Le client 1 veut B, le client 2 veut C, en même temps. Choisissez une règle.' });
          const clash = async (x, y, ok, name) => {
            rule.say(name); set('A', 'A'); await Promise.all([s.fly(u1, a, 'B', 700), s.fly(u2, b, 'C', 700)]); set('B', 'C'); await s.wait(400);
            await Promise.all([s.fly(a, b, 'B', 1100), s.fly(b, a, 'C', 1100)]); set(x, y, ok);
          };
          s.button({ en: 'No rule', fr: 'Aucune règle' }, async () => { await clash('C', 'B', false, { en: 'no rule', fr: 'aucune règle' }); s.say({ en: 'Each applied what it saw last. They swapped titles and will disagree **forever**. Not acceptable.', fr: 'Chacun a appliqué ce qu’il a vu en dernier. Ils ont échangé leurs titres et resteront en désaccord **pour toujours**. Inacceptable.' }); });
          s.button({ en: 'Last write wins', fr: 'La dernière gagne' }, async () => { await clash('C', 'C', true, { en: 'biggest timestamp', fr: 'plus grand horodatage' }); s.say({ en: 'Say C has the bigger timestamp. Both agree on C. User 1’s change was **thrown away** without a word.', fr: 'Disons que C a le plus grand horodatage. Les deux gardent C. Le changement du client 1 est **jeté** sans un mot.' }); });
          s.button({ en: 'Merge', fr: 'Fusionner' }, async () => { await clash('B/C', 'B/C', true, { en: 'merge', fr: 'fusion' }); s.say({ en: 'Both agree, and nothing is lost. The title looks odd, though. A person may have to tidy up.', fr: 'Les deux sont d’accord, et rien n’est perdu. Le titre est étrange : quelqu’un devra peut-être ranger.' }); });
          s.button({ en: 'Avoid: one leader per page', fr: 'Éviter : un leader par page' }, async () => {
            rule.say({ en: 'leader 1 owns this page', fr: 'page tenue par leader 1' }); set('A', 'A'); const w = s.line(foot(u2), a);
            await s.fly(u1, a, 'B', 700); set('B', 'A'); await s.fly(u2, a, 'C', 900); set('C', 'A'); await s.fly(a, b, 'C', 800); set('C', 'C', true); w.remove();
            s.say({ en: 'All writes for this page go to leader 1. The second comes after the first, so there is an order and no conflict.', fr: 'Toutes les écritures de cette page vont au leader 1. La seconde vient après la première : il y a un ordre, et pas de conflit.' });
          });
        },
      },
      quiz: {
        q: { en: 'What must every way of resolving conflicts achieve?', fr: 'Que doit obtenir toute méthode de résolution des conflits ?' },
        options: [{ en: 'The first write always wins', fr: 'La première écriture gagne toujours' }, { en: 'Users are always asked', fr: 'On demande toujours aux utilisateurs' }, { en: 'All copies end up with the same final value', fr: 'Toutes les copies finissent avec la même valeur' }],
        answer: 2,
        why: { en: 'That is called converging. How you get there, and what you lose, is your choice.', fr: 'On dit qu’elles convergent. Le chemin, et ce que l’on perd, dépendent de votre choix.' },
      },
      cards: [
        { id: 'avoid', q: { en: 'What is the simplest way to handle write conflicts?', fr: 'Quelle est la façon la plus simple de gérer les conflits d’écriture ?' }, a: { en: 'Avoid them: send all writes for a given record to the same leader.', fr: 'Les éviter : envoyer toutes les écritures d’un même enregistrement au même leader.' } },
        { id: 'order-fails', q: { en: 'Why can leaders not simply apply writes as they arrive?', fr: 'Pourquoi des leaders ne peuvent-ils pas appliquer les écritures comme elles arrivent ?' }, a: { en: 'Each sees them in a different order, so they would end with different values.', fr: 'Chacun les voit dans un ordre différent : ils finiraient avec des valeurs différentes.' } },
        { id: 'google-docs', q: { en: 'Which algorithm merges edits in Google Docs?', fr: 'Quel algorithme fusionne les modifications dans Google Docs ?' }, a: { en: 'Operational transformation, designed for ordered lists such as the characters of a text.', fr: 'La transformation opérationnelle, conçue pour des listes ordonnées comme les caractères d’un texte.' } },
      ],
    },
    {
      id: 'quorum-reads-writes', p: [177, 184],
      link: { en: 'or do without a leader', fr: 'ou se passer de leader' },
      title: { en: 'No leader: ask enough nodes', fr: 'Sans leader : interroger assez de nœuds' },
      line: {
        en: 'Write to several nodes, read from several nodes. If **w + r > n**, at least one of those you ask should know the latest value.',
        fr: 'Écrivez sur plusieurs nœuds, lisez sur plusieurs nœuds. Si **w + r > n**, au moins l’un de ceux que vous interrogez devrait connaître la dernière valeur.',
      },
      story: {
        en: ['Three friends must remember a secret word. When it changes, you tell all three, and you are happy once **two** have nodded. The third may have been asleep.',
          'Tomorrow you have forgotten the word. If you ask only one friend, you may hit the sleepy one. If you ask **two**, at least one of them nodded yesterday. Each word is numbered, so you know which is newer.',
          'And while you are there, you tell the sleepy friend the new word. That is **read repair**.'],
        fr: ['Trois amis doivent retenir un mot secret. Quand il change, vous le dites aux trois, et vous êtes content dès que **deux** ont hoché la tête. Le troisième dormait peut-être.',
          'Le lendemain, vous avez oublié le mot. Si vous interrogez un seul ami, vous risquez de tomber sur le dormeur. Si vous en interrogez **deux**, au moins l’un a hoché la tête hier. Chaque mot a un numéro : vous savez lequel est le plus récent.',
          'Et tant que vous y êtes, vous donnez le nouveau mot au dormeur. C’est la **réparation à la lecture**.'],
      },
      terms: ['leaderless-replication', 'quorum', 'read-repair', 'anti-entropy', 'sloppy-quorum'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: [177, 178],
          label: { en: 'No leader, no failover', fr: 'Pas de leader, pas de bascule' },
          text: { en: 'The client, or a helper node, writes to all replicas in parallel. If one is down, the write goes on without it. Amazon’s Dynamo inspired Riak, Cassandra and Voldemort.', fr: 'Le client, ou un nœud d’aide, écrit sur tous les réplicas en parallèle. Si l’un est en panne, l’écriture se fait sans lui. Dynamo, d’Amazon, a inspiré Riak, Cassandra et Voldemort.' },
          quote: { en: 'The client simply ignores the fact that one of the replicas missed the write.', fr: 'Le client ignore simplement le fait qu’un des réplicas a raté l’écriture.' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 179,
          label: { en: 'Two ways to repair', fr: 'Deux façons de réparer' },
          text: { en: 'Read repair fixes a stale node when someone reads. Anti-entropy compares nodes in the background. Without the second, rarely read values can stay missing somewhere.', fr: 'La réparation à la lecture corrige un nœud en retard quand on lit. L’anti-entropie compare les nœuds en fond. Sans elle, des valeurs rarement lues peuvent rester absentes quelque part.' },
          quote: { en: 'This approach works well for values that are frequently read.', fr: 'Cette approche marche bien pour les valeurs souvent lues.' } },
        { group: { en: 'Choosing w and r', fr: 'Choisir w et r' }, p: 179,
          label: { en: 'The overlap rule', fr: 'La règle du recouvrement' },
          text: { en: 'With n copies, w confirmations and r answers, w + r > n means the two groups share at least one node.', fr: 'Avec n copies, w confirmations et r réponses, w + r > n veut dire que les deux groupes ont au moins un nœud en commun.' },
          quote: { en: 'As long as w + r > n, we expect to get an up-to-date value when reading', fr: 'Tant que w + r > n, on s’attend à obtenir une valeur à jour à la lecture' } },
        { group: { en: 'Choosing w and r', fr: 'Choisir w et r' }, p: 180,
          label: { en: 'Usual settings and trade-offs', fr: 'Réglages courants et compromis' },
          text: { en: 'Often n is 3 or 5, with w and r just over half. With 3, you can lose one node. For many reads and few writes, try w = n and r = 1, but then one dead node blocks all writes.', fr: 'Souvent n vaut 3 ou 5, avec w et r juste au-dessus de la moitié. Avec 3, on peut perdre un nœud. Pour beaucoup de lectures et peu d’écritures : w = n et r = 1, mais un seul nœud mort bloque alors toutes les écritures.' },
          quote: { en: 'just one failed node causes all database writes to fail', fr: 'un seul nœud en panne fait échouer toutes les écritures de la base' } },
        { group: { en: 'Do not trust it blindly', fr: 'Ne pas s’y fier aveuglément' }, p: 182,
          label: { en: 'Old values can still slip in', fr: 'De vieilles valeurs peuvent passer' },
          text: { en: 'Writes at the same moment, half-failed writes or a node restored from an old copy can all break the promise. Watch how far behind your copies are, which is harder without a leader.', fr: 'Des écritures simultanées, des écritures à moitié ratées ou un nœud restauré depuis une vieille copie peuvent rompre la promesse. Surveillez le retard de vos copies, ce qui est plus dur sans leader.' },
          quote: { en: 'it’s wise to not take them as absolute guarantees', fr: 'il est sage de ne pas y voir des garanties absolues' } },
        { group: { en: 'Do not trust it blindly', fr: 'Ne pas s’y fier aveuglément' }, p: [183, 184],
          label: { en: 'Sloppy quorum: sleep at the neighbour’s', fr: 'Quorum souple : dormir chez le voisin' },
          text: { en: 'Cut off from the usual nodes? Others can take the write and hand it back later. More writes succeed, but a read may miss the latest value until then. On by default in Riak, off in Cassandra and Voldemort.', fr: 'Coupé des nœuds habituels ? D’autres peuvent prendre l’écriture et la rendre plus tard. Plus d’écritures réussissent, mais une lecture peut manquer la dernière valeur en attendant. Activé par défaut dans Riak, pas dans Cassandra ni Voldemort.' },
          quote: { en: 'a sloppy quorum actually isn’t a quorum at all in the traditional sense', fr: 'un quorum souple n’est en fait pas du tout un quorum au sens traditionnel' } },
      ],
      scene: {
        title: { en: 'Five copies: how many must confirm, how many must answer?', fr: 'Cinq copies : combien doivent confirmer, combien doivent répondre ?' },
        setup(s) {
          const n = 5, nodes = Array.from({ length: n }, (_, i) => s.db(12 + i * 69, 78, 60, 66));
          const wt = nodes.map(x => s.text(x.x, 58, '')), rt = nodes.map(x => s.text(x.x, 164, ''));
          const sum = s.text(180, 22, ''), tol = s.text(180, 210, '');
          let w = 3, r = 3;
          const draw = () => {
            nodes.forEach((x, i) => {
              const W = i < w, R = i >= n - r;
              x.say(W ? 'v7' : 'v6').cls('good', W && R).cls('off', !W && !R);
              wt[i].say(W ? { en: 'wrote', fr: 'écrit' } : ''); rt[i].say(R ? { en: 'read', fr: 'lu' } : '');
            });
            const ok = w + r > n;
            sum.say(`w + r = ${w + r} ${ok ? '>' : w + r === n ? '=' : '<'} n = ${n}`);
            tol.say({ en: `Nodes you can lose: ${n - w} for writes, ${n - r} for reads`, fr: `Pannes tolérées : ${n - w} (écritures), ${n - r} (lectures)` });
            s.say(ok ? { en: `Even in the unluckiest case, ${w + r - n} node${w + r - n > 1 ? 's' : ''} in the read group ${w + r - n > 1 ? 'have' : 'has'} the new value, v7.${w === n ? ' But one dead node now blocks **every write**.' : ''}`, fr: `Même dans le pire des cas, ${w + r - n} nœud${w + r - n > 1 ? 's' : ''} du groupe lu ${w + r - n > 1 ? 'ont' : 'a'} la nouvelle valeur, v7.${w === n ? ' Mais un seul nœud mort bloque alors **toutes les écritures**.' : ''}` }
              : { en: 'The groups may miss each other. You could read only **old** copies, v6. In return, you wait for fewer nodes and survive more failures.', fr: 'Les deux groupes peuvent ne pas se croiser. Vous risquez de ne lire que d’**anciennes** copies, v6. En échange, on attend moins de nœuds et on survit à plus de pannes.' });
          };
          s.range({ en: 'w: nodes that confirm a write', fr: 'w : nœuds qui confirment' }, 1, n, w, v => { w = v; draw(); });
          s.range({ en: 'r: nodes that answer a read', fr: 'r : nœuds qui répondent' }, 1, n, r, v => { r = v; draw(); });
        },
      },
      quiz: {
        q: { en: 'With n = 3, which choice expects fresh reads and survives one dead node for both reads and writes?', fr: 'Avec n = 3, quel choix vise des lectures à jour et survit à un nœud mort en lecture comme en écriture ?' },
        options: [{ en: 'w = 2, r = 2', fr: 'w = 2, r = 2' }, { en: 'w = 3, r = 1', fr: 'w = 3, r = 1' }, { en: 'w = 1, r = 1', fr: 'w = 1, r = 1' }],
        answer: 0,
        why: { en: '2 + 2 > 3, so the groups overlap, and either can do without one node. With w = 3, one dead node stops writes.', fr: '2 + 2 > 3 : les groupes se croisent, et chacun peut se passer d’un nœud. Avec w = 3, un nœud mort arrête les écritures.' },
      },
      cards: [
        { id: 'formula', q: { en: 'Why does w + r > n help you read the latest value?', fr: 'Pourquoi w + r > n aide-t-il à lire la dernière valeur ?' }, a: { en: 'The nodes written and the nodes read must share at least one, and that one has the new value.', fr: 'Les nœuds écrits et les nœuds lus en ont forcément un en commun, et celui-là a la nouvelle valeur.' } },
        { id: 'missed-write', q: { en: 'A node missed a write while it was down. How does it recover, without a leader?', fr: 'Un nœud a raté une écriture pendant une panne. Comment se rattrape-t-il, sans leader ?' }, a: { en: 'By read repair (a client spots the old value and corrects it) and by a background anti-entropy process, if the database has one.', fr: 'Par la réparation à la lecture (un client repère l’ancienne valeur et la corrige) et par l’anti-entropie en tâche de fond, si la base en a une.' } },
        { id: 'sloppy', q: { en: 'What do you gain and lose with a sloppy quorum?', fr: 'Que gagne-t-on et que perd-on avec un quorum souple ?' }, a: { en: 'Gain: writes succeed even when home nodes are out of reach. Loss: reads may miss them until the handoff is done.', fr: 'Gain : les écritures passent même si les nœuds d’origine sont injoignables. Perte : les lectures peuvent les manquer jusqu’à leur restitution.' } },
      ],
    },
    {
      id: 'concurrent-writes', p: [184, 191],
      parent: 'quorum-reads-writes', link: { en: 'but writes can cross, so', fr: 'mais les écritures se croisent, donc' },
      title: { en: '“At the same time” means “without knowing”', fr: '« En même temps » veut dire « sans le savoir »' },
      line: {
        en: 'Two writes are concurrent if **neither knew about the other**. Version numbers reveal it, without looking at any clock.',
        fr: 'Deux écritures sont concurrentes si **aucune ne connaissait l’autre**. Des numéros de version le révèlent, sans regarder l’heure.',
      },
      story: {
        en: ['Mum and Dad share one shopping list on the fridge. Mum writes “milk”. Dad, who has not looked, sticks up his own note: “eggs”.',
          'Dad did not cross out the milk on purpose. He just **did not know**. So the fridge keeps both notes, and shows both to the next person.',
          'Next time, Dad reads both notes and writes a new one: “milk, eggs, ham”. Now he knows. His new note may replace the ones he read, but not those that appeared in the meantime.'],
        fr: ['Maman et Papa ont une liste de courses sur le frigo. Maman écrit « lait ». Papa, qui n’a pas regardé, colle son propre papier : « œufs ».',
          'Papa n’a pas rayé le lait exprès. Il ne **savait** juste **pas**. Le frigo garde donc les deux papiers et les montre à la personne suivante.',
          'La fois d’après, Papa lit les deux et écrit un nouveau papier : « lait, œufs, jambon ». Cette fois, il sait. Son papier peut remplacer ceux qu’il a lus, mais pas ceux apparus entre-temps.'],
      },
      terms: ['happens-before', 'siblings', 'version-vector', 'last-write-wins'],
      ideas: [
        { group: { en: 'What concurrent means', fr: 'Ce que veut dire concurrent' }, p: 185,
          label: { en: 'Each node sees another order', fr: 'Chaque nœud voit un autre ordre' },
          text: { en: 'Delays and faults shuffle the writes. If each node just overwrote, the copies would differ for good.', fr: 'Les délais et les pannes mélangent les écritures. Si chaque nœud écrasait simplement, les copies différeraient pour de bon.' },
          quote: { en: 'events may arrive in a different order at different nodes, due to variable network delays and partial failures', fr: 'les événements peuvent arriver dans un ordre différent selon les nœuds, à cause de délais réseau variables et de pannes partielles' } },
        { group: { en: 'What concurrent means', fr: 'Ce que veut dire concurrent' }, p: 187,
          label: { en: 'Knowledge, not the clock', fr: 'Une question de savoir, pas d’heure' },
          text: { en: 'If B knew about A, B comes later and may replace A. If neither knew, there is a conflict to resolve.', fr: 'Si B connaissait A, B vient après et peut remplacer A. Si aucun ne savait, il y a un conflit à résoudre.' },
          quote: { en: 'we simply call two operations concurrent if they are both unaware of each other', fr: 'on dit simplement que deux opérations sont concurrentes si chacune ignore l’autre' } },
        { group: { en: 'The careless way', fr: 'La façon négligente' }, p: 186,
          label: { en: 'Last write wins loses data', fr: 'La dernière gagne, et des données se perdent' },
          text: { en: 'Even writes reported as successful can vanish. It is the only method in Cassandra. Fine for a cache, or if each key is written only once.', fr: 'Même des écritures annoncées réussies peuvent disparaître. C’est la seule méthode de Cassandra. Acceptable pour un cache, ou si chaque clé n’est écrite qu’une fois.' },
          quote: { en: 'only one of the writes will survive and the others will be silently discarded', fr: 'une seule des écritures survivra et les autres seront jetées en silence' } },
        { group: { en: 'The careful way', fr: 'La façon soigneuse' }, p: 190,
          label: { en: 'Read, merge, write with the number', fr: 'Lire, fusionner, écrire avec le numéro' },
          text: { en: 'You send back the version you read. The server replaces that version and older ones, and keeps anything newer beside your value.', fr: 'Vous renvoyez la version que vous avez lue. Le serveur remplace celle-ci et les plus anciennes, et garde les plus récentes à côté de la vôtre.' },
          quote: { en: 'When a client writes a key, it must include the version number from the prior read', fr: 'Quand un client écrit une clé, il doit joindre le numéro de version de sa lecture précédente' } },
        { group: { en: 'The careful way', fr: 'La façon soigneuse' }, p: 190,
          label: { en: 'The merging is up to you', fr: 'La fusion est à votre charge' },
          text: { en: 'Values kept side by side are called siblings in Riak. Your code must combine them.', fr: 'Riak appelle « siblings » les valeurs gardées côte à côte. C’est à votre code de les réunir.' },
          quote: { en: 'clients have to clean up afterward by merging the concurrently written values', fr: 'les clients doivent ranger ensuite, en fusionnant les valeurs écrites de façon concurrente' } },
        { group: { en: 'The careful way', fr: 'La façon soigneuse' }, p: 191,
          label: { en: 'Many replicas: a version vector', fr: 'Plusieurs réplicas : un vecteur de versions' },
          text: { en: 'One number is not enough when several replicas take writes. Keep one per replica. Riak calls the result a causal context.', fr: 'Un seul numéro ne suffit pas quand plusieurs réplicas acceptent des écritures. On en garde un par réplica. Riak appelle le résultat « causal context ».' },
          quote: { en: 'we need to use a version number per replica as well as per key', fr: 'il faut un numéro de version par réplica en plus d’un par clé' } },
      ],
      scene: {
        title: { en: 'The book’s example: two people fill the same shopping cart', fr: 'L’exemple du livre : deux personnes remplissent le même panier' },
        setup(s) {
          const a = s.user(8, 92, 'Ann'), b = s.user(318, 92, 'Bo');
          s.text(180, 22, { en: 'Cart on the server', fr: 'Panier sur le serveur' });
          const x = s.box(76, 44, 208, 54, { en: '(empty)', fr: '(vide)' }), y = s.box(76, 142, 208, 54, '', 'off');
          [x, y].forEach(k => { s.line(a, k); s.line(b, k); });
          const put = (k, ver, en, fr) => k.cls('off', false).say({ en: `version ${ver}\n${en}`, fr: `version ${ver}\n${fr}` });
          s.steps([
            { say: { en: 'Ann adds milk. The server stores it as version 1 and tells her so.', fr: 'Ann ajoute du lait. Le serveur l’enregistre en version 1 et le lui dit.' }, run: async () => { await s.fly(a, x, { en: 'milk', fr: 'lait' }); put(x, 1, 'milk', 'lait'); await s.fly(x, a, 'v1', 600); } },
            { say: { en: 'Bo adds eggs, thinking the cart is empty. He **did not know** about the milk, so the server keeps both values.', fr: 'Bo ajoute des œufs, croyant le panier vide. Il **ne savait pas** pour le lait : le serveur garde les deux valeurs.' }, run: async () => { await s.fly(b, y, { en: 'eggs', fr: 'œufs' }); put(y, 2, 'eggs', 'œufs'); await s.fly(y, b, 'v2', 600); } },
            { say: { en: 'Ann adds flour and says “I had seen v1”. So her list replaces v1, but not the eggs she never saw.', fr: 'Ann ajoute de la farine et dit « j’avais vu la v1 ». Sa liste remplace donc la v1, mais pas les œufs qu’elle n’a jamais vus.' }, run: async () => { await s.fly(a, x, { en: 'saw v1', fr: 'vu v1' }); put(x, 3, 'milk, flour', 'lait, farine'); await s.fly(x, a, 'v3', 600); } },
            { say: { en: 'Bo had received milk and eggs at v2. He merges them, adds ham, and replaces v2. Ann’s v3 stays: he had not seen it.', fr: 'Bo avait reçu lait et œufs en v2. Il les fusionne, ajoute du jambon et remplace la v2. La v3 d’Ann reste : il ne l’avait pas vue.' }, run: async () => { await s.fly(b, y, { en: 'saw v2', fr: 'vu v2' }); put(y, 4, 'eggs, milk, ham', 'œufs, lait, jambon'); await s.fly(y, b, 'v4', 600); } },
            { say: { en: 'Ann merges what she got at v3, milk, flour and eggs, then adds bacon. Two values remain, side by side. **No write was lost.**', fr: 'Ann fusionne ce qu’elle avait en v3, lait, farine et œufs, puis ajoute du bacon. Deux valeurs restent côte à côte. **Aucune écriture n’est perdue.**' }, run: async () => { await s.fly(a, x, { en: 'saw v3', fr: 'vu v3' }); put(x, 5, 'milk, flour, eggs, bacon', 'lait, farine, œufs, bacon'); [x, y].forEach(k => k.cls('good')); } },
            { say: { en: 'Whoever reads next gets both and merges them: milk, flour, eggs, bacon, ham.', fr: 'La prochaine personne qui lit reçoit les deux et les fusionne : lait, farine, œufs, bacon, jambon.' }, run: async () => { await Promise.all([s.fly(x, b, 'v5'), s.fly(y, b, 'v4')]); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Monday, your offline phone edits a note. Tuesday, your laptop edits it without having seen that. Are the edits concurrent?', fr: 'Lundi, votre téléphone hors ligne modifie une note. Mardi, votre ordinateur la modifie sans l’avoir vu. Ces modifications sont-elles concurrentes ?' },
        options: [{ en: 'No, they happened on different days', fr: 'Non, elles ont eu lieu des jours différents' }, { en: 'Yes, neither knew about the other', fr: 'Oui, aucune ne connaissait l’autre' }, { en: 'Only if the clocks are wrong', fr: 'Seulement si les horloges sont fausses' }],
        answer: 1,
        why: { en: 'Exact time does not matter. What counts is whether one knew about the other.', fr: 'L’heure exacte importe peu. Ce qui compte, c’est de savoir si l’une connaissait l’autre.' },
      },
      cards: [
        { id: 'define', q: { en: 'When are two operations concurrent?', fr: 'Quand deux opérations sont-elles concurrentes ?' }, a: { en: 'When neither knew about the other, whatever the time on the clock.', fr: 'Quand aucune ne connaissait l’autre, quelle que soit l’heure.' } },
        { id: 'overwrite-rule', q: { en: 'A write arrives saying “based on version 3”. What may the server overwrite?', fr: 'Une écriture arrive en disant « basée sur la version 3 ». Que peut remplacer le serveur ?' }, a: { en: 'Values of version 3 and below. Higher versions are concurrent and must be kept.', fr: 'Les valeurs de version 3 et moins. Les versions supérieures sont concurrentes et doivent être gardées.' } },
        { id: 'lww-safe', q: { en: 'When is last write wins acceptable?', fr: 'Quand « la dernière gagne » est-il acceptable ?' }, a: { en: 'When losing writes does not matter, perhaps in a cache, or when each key is written once and never changed.', fr: 'Quand perdre des écritures n’est pas grave, peut-être dans un cache, ou quand chaque clé est écrite une fois et jamais modifiée.' } },
      ],
    },
    {
      id: 'amazon-cart', kind: 'case', p: [174, 191],
      parent: 'concurrent-writes', link: { en: 'goes wrong if removals are forgotten', fr: 'tourne mal si l’on oublie les retraits' },
      title: { en: 'Amazon’s cart, where deleted items came back', fr: 'Le panier d’Amazon, où les articles supprimés revenaient' },
      line: {
        en: 'The merge kept every added item but forgot the removals. A deletion must leave a **mark**.',
        fr: 'La fusion gardait tous les ajouts mais oubliait les suppressions. Une suppression doit laisser une **trace**.',
      },
      story: {
        en: ['For some time, when two versions of an Amazon shopping cart conflicted, the merge kept the items that had been **added** but not the fact that some had been **removed**.',
          'So customers sometimes saw items return to their cart, although they had taken them out.',
          'The book explains how this happens. If you merge two carts by taking everything found in either, and an item was removed in only one of them, the other cart **brings it back**.',
          'The cure: do not simply erase the item. Leave a marker with a version number that says “removed”. It is called a **tombstone**. Riak’s built-in datatypes use such care to preserve deletions.'],
        fr: ['Pendant un temps, quand deux versions d’un panier Amazon étaient en conflit, la fusion gardait les articles **ajoutés**, mais pas le fait que d’autres avaient été **retirés**.',
          'Des clients voyaient donc parfois des articles revenir dans leur panier, alors qu’ils les avaient enlevés.',
          'Le livre explique comment cela arrive. Si l’on fusionne deux paniers en prenant tout ce qui est dans l’un ou l’autre, et qu’un article n’a été retiré que d’un seul, l’autre panier le **ramène**.',
          'Le remède : ne pas simplement effacer l’article. Laisser une marque, avec un numéro de version, qui dit « retiré ». On l’appelle une **tombstone** (pierre tombale). Les types de données de Riak savent ainsi préserver les suppressions.'],
      },
      terms: ['siblings', 'crdt'],
      ideas: [
        { group: { en: 'What happened', fr: 'Ce qui s’est passé' }, p: 174,
          label: { en: 'Added kept, removed forgotten', fr: 'Ajouts gardés, retraits oubliés' },
          text: { en: 'The hand-written merge rule treated only half of what people do with a cart.', fr: 'La règle de fusion écrite à la main ne traitait que la moitié de ce que l’on fait avec un panier.' },
          quote: { en: 'customers would sometimes see items reappearing in their carts even though they had previously been removed', fr: 'des clients voyaient parfois réapparaître dans leur panier des articles qu’ils avaient pourtant retirés' } },
        { group: { en: 'Why it happens', fr: 'Pourquoi cela arrive' }, p: 190,
          label: { en: 'A union has no idea of “no”', fr: 'Une union ne connaît pas le « non »' },
          text: { en: 'Taking everything from both sides works while people only add. Missing on one side does not say “never seen” or “taken out”.', fr: 'Prendre tout des deux côtés marche tant qu’on ne fait qu’ajouter. Une absence d’un côté ne dit pas « jamais vu » ou « retiré ».' },
          quote: { en: 'then the removed item will reappear in the union of the siblings', fr: 'alors l’article retiré réapparaîtra dans l’union des valeurs sœurs' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 191,
          label: { en: 'Leave a tombstone', fr: 'Laisser une tombstone' },
          text: { en: 'Write down that the item is gone, with a version. When merging, the mark beats the old copy.', fr: 'Notez que l’article est parti, avec une version. À la fusion, la marque l’emporte sur l’ancienne copie.' },
          quote: { en: 'the system must leave a marker with an appropriate version number to indicate that the item has been removed', fr: 'le système doit laisser une marque, avec un numéro de version adapté, pour indiquer que l’article a été retiré' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 191,
          label: { en: 'Prefer ready-made merging', fr: 'Préférer une fusion toute faite' },
          text: { en: 'Writing merges by hand is hard to get right. CRDTs, used by Riak, handle deletions too.', fr: 'Écrire une fusion à la main est difficile à réussir. Les CRDT, utilisés par Riak, gèrent aussi les suppressions.' },
          quote: { en: 'merging siblings in application code is complex and error-prone', fr: 'fusionner des valeurs sœurs dans le code de l’application est complexe et source d’erreurs' } },
      ],
      scene: {
        title: { en: 'Two versions of a cart are merged, first without and then with a tombstone', fr: 'Deux versions d’un panier sont fusionnées, d’abord sans puis avec une tombstone' },
        setup(s) {
          s.text(180, 14, { en: 'sample items', fr: 'articles d’exemple' });
          const a = s.box(14, 34, 136, 70), b = s.box(210, 34, 136, 70), m = s.box(96, 156, 168, 72, '', 'off');
          s.line(a, m); s.line(b, m);
          const A = (en, fr) => a.say({ en: `Copy 1\n${en}`, fr: `Copie 1\n${fr}` }), B = (en, fr) => b.say({ en: `Copy 2\n${en}`, fr: `Copie 2\n${fr}` });
          A('book, lamp', 'livre, lampe'); B('book, lamp', 'livre, lampe');
          s.steps([
            { say: { en: 'The same cart is stored in two places: a book and a lamp.', fr: 'Le même panier est gardé à deux endroits : un livre et une lampe.' } },
            { say: { en: 'The customer removes the lamp. Only copy 1 hears about it.', fr: 'Le client retire la lampe. Seule la copie 1 est au courant.' }, run: () => { A('book', 'livre'); a.cls('on'); } },
            { say: { en: 'Meanwhile a pen is added on copy 2. Now the two versions conflict.', fr: 'Pendant ce temps, un stylo est ajouté sur la copie 2. Les deux versions sont en conflit.' }, run: () => { a.cls('on', false); B('book, lamp, pen', 'livre, lampe, stylo'); b.cls('on'); } },
            { say: { en: 'Merge by taking everything from both. The pen is saved, but **the lamp is back**.', fr: 'On fusionne en prenant tout des deux côtés. Le stylo est sauvé, mais **la lampe est revenue**.' },
              run: async () => { b.cls('on', false); await Promise.all([s.fly(a, m, '1'), s.fly(b, m, '2')]); m.cls('off', false).cls('bad').say({ en: 'Merged\nbook, lamp, pen', fr: 'Fusion\nlivre, lampe, stylo' }); } },
            { say: { en: 'Go back. This time copy 1 leaves a mark, a **tombstone**: “lamp: removed”.', fr: 'Revenons en arrière. Cette fois, la copie 1 laisse une marque, une **tombstone** : « lampe : retirée ».' },
              run: () => { m.cls('bad', false).cls('off').say(''); a.cls('good').say({ en: 'Copy 1\nbook\nlamp: removed', fr: 'Copie 1\nlivre\nlampe : retirée' }); } },
            { say: { en: 'Merge again. The mark tells the lamp was taken out, so it stays out. The pen is still there.', fr: 'On fusionne de nouveau. La marque dit que la lampe a été retirée : elle ne revient pas. Le stylo est toujours là.' },
              run: async () => { await Promise.all([s.fly(a, m, '1'), s.fly(b, m, '2')]); m.cls('off', false).cls('good').say({ en: 'Merged\nbook, pen', fr: 'Fusion\nlivre, stylo' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why did removed items come back?', fr: 'Pourquoi des articles retirés revenaient-ils ?' },
        options: [{ en: 'The other version of the cart still had them, and the merge kept everything', fr: 'L’autre version du panier les avait encore, et la fusion gardait tout' }, { en: 'Customers clicked twice', fr: 'Les clients cliquaient deux fois' }, { en: 'The website’s cache was old', fr: 'Le cache du site était périmé' }],
        answer: 0,
        why: { en: 'Without a record of the removal, the merge sees only an item that exists on one side.', fr: 'Sans trace du retrait, la fusion voit seulement un article présent d’un côté.' },
      },
      cards: [
        { id: 'tombstone-why', q: { en: 'Why leave a tombstone rather than just delete?', fr: 'Pourquoi laisser une tombstone plutôt que simplement supprimer ?' }, a: { en: 'So that a merge with an older copy knows the item was removed and does not bring it back.', fr: 'Pour qu’une fusion avec une copie plus ancienne sache que l’article a été retiré et ne le ramène pas.' } },
        { id: 'union-ok', q: { en: 'When is it fine to merge two carts by taking the union?', fr: 'Quand peut-on fusionner deux paniers en prenant l’union ?' }, a: { en: 'When items are only ever added, never removed.', fr: 'Quand on ne fait qu’ajouter des articles, sans jamais en retirer.' } },
      ],
    },
  ],
});
