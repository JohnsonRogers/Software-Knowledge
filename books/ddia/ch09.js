chapter('ddia', {
  id: 'ch9', n: 9, p: [321, 384],
  title: { en: 'Consistency and consensus', fr: 'Cohérence et consensus' },
  line: {
    en: 'How several unreliable machines can act as one, agree on an order of events, and pick a single winner.',
    fr: 'Comment plusieurs machines peu fiables peuvent agir comme une seule, s’accorder sur un ordre des événements et désigner un seul gagnant.',
  },
  story: {
    en: ['Chapter 8 listed everything that can go wrong. Here come the tools that hold in spite of it. The recipe is the same as for transactions: find a strong promise, build it **once**, and let every application lean on it.',
      'You will meet three promises. **Act as if there were a single copy.** **Put events in order.** **Agree, and never change your mind.**',
      'Then comes the surprise of the chapter: several of these problems turn out to be the same one in disguise.'],
    fr: ['Le chapitre 8 a listé tout ce qui peut mal tourner. Voici les outils qui tiennent malgré tout. La recette est la même que pour les transactions : trouver une promesse forte, la construire **une seule fois**, et laisser chaque application s’appuyer dessus.',
      'Vous allez croiser trois promesses. **Faire comme s’il n’y avait qu’une copie.** **Mettre les événements en ordre.** **Se mettre d’accord, et ne plus changer d’avis.**',
      'Puis vient la surprise du chapitre : plusieurs de ces problèmes sont en fait le même, sous des déguisements différents.'],
  },
  terms: [
    { id: 'convergence', p: 322, name: { en: 'convergence', fr: 'convergence' }, def: {
      en: 'All replicas end up with the same value if writes stop and you wait long enough. The book prefers this word to “eventual consistency”.',
      fr: 'Toutes les répliques finissent par avoir la même valeur si les écritures s’arrêtent et qu’on attend assez. Le livre préfère ce mot à « cohérence à terme ».' } },
    { id: 'linearizability', p: 324, name: { en: 'linearizability', fr: 'linéarisabilité' }, def: {
      en: 'The system behaves as if there were a single copy of the data and each operation happened at one instant. Once a new value is seen, nobody sees the old one again.',
      fr: 'Le système se comporte comme s’il n’y avait qu’une copie des données et que chaque opération avait lieu en un instant. Une fois la nouvelle valeur vue, plus personne ne revoit l’ancienne.' } },
    { id: 'register', p: 325, name: { en: 'register', fr: 'registre' }, def: {
      en: 'One single object you can read and write: a key, a row or a document, for example.',
      fr: 'Un seul objet qu’on peut lire et écrire : une clé, une ligne ou un document, par exemple.' } },
    { id: 'strict-serializability', p: 329, name: { en: 'strict serializability', fr: 'sérialisabilité stricte' }, def: {
      en: 'Serializability and linearizability together: transactions seem to run one by one, and reads are always up to date.',
      fr: 'Sérialisabilité et linéarisabilité réunies : les transactions semblent s’exécuter une par une, et les lectures sont toujours à jour.' } },
    { id: 'cap-theorem', p: [336, 337], name: { en: 'CAP theorem', fr: 'théorème CAP' }, def: {
      en: 'When the network splits, you choose between linearizability and full availability. The book finds its “pick 2 out of 3” form misleading.',
      fr: 'Quand le réseau est coupé, il faut choisir entre linéarisabilité et disponibilité totale. Le livre trouve trompeuse la formule « 2 sur 3 au choix ».' } },
    { id: 'causality', p: [339, 340], name: { en: 'causality', fr: 'causalité' }, def: {
      en: 'The link between a cause and its effect: a question comes before its answer, a row is created before it is updated.',
      fr: 'Le lien entre une cause et son effet : la question vient avant la réponse, une ligne est créée avant d’être modifiée.' } },
    { id: 'total-order', p: 341, name: { en: 'total order', fr: 'ordre total' }, def: {
      en: 'An order in which any two elements can be compared, like the natural numbers.',
      fr: 'Un ordre où l’on peut toujours comparer deux éléments, comme les nombres naturels.' } },
    { id: 'partial-order', p: 341, name: { en: 'partial order', fr: 'ordre partiel' }, def: {
      en: 'An order in which some pairs can be compared and others cannot, such as two events that knew nothing of each other.',
      fr: 'Un ordre où certaines paires se comparent et d’autres non, comme deux événements qui s’ignoraient.' } },
    { id: 'causal-consistency', p: [341, 342], name: { en: 'causal consistency', fr: 'cohérence causale' }, def: {
      en: 'If you see some data, you also see everything that led to it. Unrelated events may appear in any order.',
      fr: 'Si vous voyez une donnée, vous voyez aussi tout ce qui y a mené. Les événements sans lien peuvent apparaître dans n’importe quel ordre.' } },
    { id: 'lamport-timestamp', p: [345, 346], name: { en: 'Lamport timestamp', fr: 'horodatage de Lamport' }, def: {
      en: 'A pair (counter, node ID). Everyone passes along the highest counter seen, so an effect always gets a bigger number than its cause.',
      fr: 'Un couple (compteur, identifiant de nœud). Chacun transmet le plus grand compteur vu : un effet reçoit donc toujours un numéro plus grand que sa cause.' } },
    { id: 'total-order-broadcast', p: 348, name: { en: 'total order broadcast', fr: 'diffusion à ordre total' }, def: {
      en: 'A way to exchange messages with two promises: none is lost, and every node receives them in the same order. Also called atomic broadcast.',
      fr: 'Une façon d’échanger des messages avec deux promesses : aucun n’est perdu, et chaque nœud les reçoit dans le même ordre. Aussi appelée diffusion atomique.' } },
    { id: 'state-machine-replication', p: 349, name: { en: 'state machine replication', fr: 'réplication de machine à états' }, def: {
      en: 'If every replica applies the same writes in the same order, all replicas stay identical, apart from a temporary lag.',
      fr: 'Si chaque réplique applique les mêmes écritures dans le même ordre, toutes restent identiques, à un retard passager près.' } },
    { id: 'atomic-commit', p: 353, name: { en: 'atomic commit', fr: 'validation atomique' }, def: {
      en: 'Getting all the nodes of a transaction to reach the same outcome: all commit, or all abort.',
      fr: 'Amener tous les nœuds d’une transaction à la même issue : tous valident, ou tous annulent.' } },
    { id: 'two-phase-commit-term', p: [355, 356], name: { en: 'two-phase commit (2PC)', fr: 'validation en deux phases (2PC)' }, def: {
      en: 'First ask every node “can you commit?”, then tell them all to commit, or all to abort. Unrelated to two-phase locking (2PL).',
      fr: 'On demande d’abord à chaque nœud « pouvez-vous valider ? », puis on leur dit à tous de valider, ou à tous d’annuler. Rien à voir avec le verrouillage en deux phases (2PL).' } },
    { id: 'transaction-coordinator', p: 356, name: { en: 'coordinator', fr: 'coordinateur' }, def: {
      en: 'The component that runs a two-phase commit: it asks, collects the votes, records the decision and announces it.',
      fr: 'Le composant qui conduit une validation en deux phases : il demande, recueille les votes, note la décision et l’annonce.' } },
    { id: 'in-doubt', p: 358, name: { en: 'in doubt', fr: 'en suspens (in doubt)' }, def: {
      en: 'The state of a node that voted yes and has not yet heard the decision. It can neither commit nor abort by itself.',
      fr: 'L’état d’un nœud qui a voté oui et n’a pas encore reçu la décision. Il ne peut ni valider ni annuler de lui-même.' } },
    { id: 'xa-transactions', p: 361, name: { en: 'XA transactions', fr: 'transactions XA' }, def: {
      en: 'A standard from 1991 for running two-phase commit across different products, such as a database and a message broker.',
      fr: 'Un standard de 1991 pour faire une validation en deux phases entre produits différents, comme une base et un broker de messages.' } },
    { id: 'heuristic-decision', p: 363, name: { en: 'heuristic decision', fr: 'décision heuristique' }, def: {
      en: 'An emergency exit: a stuck node decides alone to commit or abort, and probably breaks atomicity.',
      fr: 'Une sortie de secours : un nœud bloqué décide seul de valider ou d’annuler, et casse probablement l’atomicité.' } },
    { id: 'flp-result', p: 353, name: { en: 'FLP result', fr: 'résultat FLP' }, def: {
      en: 'A proof that no algorithm can always reach consensus if a node may crash and no clock or timeout is allowed. With timeouts, it can be done.',
      fr: 'La preuve qu’aucun algorithme n’atteint toujours le consensus si un nœud peut tomber et si horloges et délais d’attente sont interdits. Avec des délais, c’est possible.' } },
    { id: 'consensus', p: [364, 365], name: { en: 'consensus', fr: 'consensus' }, def: {
      en: 'Getting several nodes to agree on one of the proposed values, for good.',
      fr: 'Amener plusieurs nœuds à s’accorder définitivement sur l’une des valeurs proposées.' } },
    { id: 'epoch-number', p: 368, name: { en: 'epoch number (term, ballot, view)', fr: 'numéro d’époque (term, ballot, view)' }, def: {
      en: 'A number that rises with each leader election. If two nodes both claim to lead, the higher number wins.',
      fr: 'Un numéro qui augmente à chaque élection de leader. Si deux nœuds se disent leaders, le plus grand numéro l’emporte.' } },
    { id: 'ephemeral-node', p: 371, name: { en: 'ephemeral node', fr: 'nœud éphémère' }, def: {
      en: 'In ZooKeeper, an entry that disappears when the session of the client that created it dies. Useful for locks that release themselves.',
      fr: 'Dans ZooKeeper, une entrée qui disparaît quand la session du client qui l’a créée meurt. Utile pour des verrous qui se libèrent seuls.' } },
    { id: 'service-registry', p: 372, name: { en: 'service registry', fr: 'registre de services' }, def: {
      en: 'A directory where services write their network address when they start, so that others can find them.',
      fr: 'Un annuaire où les services inscrivent leur adresse réseau au démarrage, pour que les autres les trouvent.' } },
    { id: 'membership-service', p: 373, name: { en: 'membership service', fr: 'service d’appartenance' }, def: {
      en: 'A service that decides which nodes are currently alive members of the cluster, so that all share the same list.',
      fr: 'Un service qui décide quels nœuds sont actuellement membres vivants du cluster, pour que tous aient la même liste.' } },
  ],
  concepts: [
    {
      id: 'world-cup-final', kind: 'case', p: [322, 325],
      link: { en: 'copies disagree, for example', fr: 'les copies divergent, par exemple' },
      title: { en: 'Two phones, one match, two different results', fr: 'Deux téléphones, un match, deux résultats différents' },
      line: {
        en: 'The book’s example: Alice sees the final score and shouts it. Bob reloads after hearing her, and his phone says the match is still on.',
        fr: 'L’exemple du livre : Alice voit le score final et le crie. Bob recharge après l’avoir entendue, et son téléphone dit que le match continue.',
      },
      story: {
        en: ['The book’s example takes place at the end of the 2014 football World Cup final. Alice and Bob sit in the same room, each with a phone, on the same sports website.',
          '**Alice** refreshes just after the final score is announced. She sees the winner and tells Bob, excited.',
          '**Bob** cannot believe it. He reloads the page. His request goes to a database replica that is lagging, so his phone shows a game still in progress.',
          '**Why it is a problem.** Had they pressed reload at the same moment, two answers would be less surprising. But Bob pressed **after** he heard the result. He expects an answer at least as recent as Alice’s.',
          'That broken expectation has a name: the site is not **linearizable**.'],
        fr: ['L’exemple du livre se passe à la fin de la finale de la Coupe du monde de football 2014. Alice et Bob sont dans la même pièce, chacun avec un téléphone, sur le même site de sport.',
          '**Alice** actualise juste après l’annonce du score final. Elle voit le vainqueur et l’annonce à Bob, tout excitée.',
          '**Bob** n’y croit pas. Il recharge la page. Sa requête part vers une réplique en retard : son téléphone affiche un match toujours en cours.',
          '**Pourquoi c’est gênant.** S’ils avaient rechargé au même moment, deux réponses seraient moins surprenantes. Mais Bob a rechargé **après** avoir entendu le résultat. Il attend une réponse au moins aussi récente que celle d’Alice.',
          'Cette attente déçue a un nom : le site n’est pas **linéarisable**.'],
      },
      terms: ['convergence', 'linearizability'],
      ideas: [
        { group: { en: 'The weak promise', fr: 'La promesse faible' }, p: 322,
          label: { en: 'Replicas disagree for a while', fr: 'Les répliques divergent un moment' },
          text: { en: 'Writes reach the nodes at different times, whatever the replication method. Most replicated databases promise only that the copies will match in the end.', fr: 'Les écritures atteignent les nœuds à des moments différents, quelle que soit la méthode de réplication. La plupart des bases répliquées promettent seulement que les copies finiront par être identiques.' },
          quote: { en: 'If you look at two database nodes at the same moment in time, you’re likely to see different data', fr: 'Si vous regardez deux nœuds d’une base au même moment, vous verrez probablement des données différentes' } },
        { group: { en: 'The weak promise', fr: 'La promesse faible' }, p: 323,
          label: { en: 'Nobody says when', fr: 'Personne ne dit quand' },
          text: { en: 'You may write a value and not see it when you read it back. Tests often miss it: the trouble shows up during a fault or under heavy concurrency.', fr: 'Vous pouvez écrire une valeur et ne pas la retrouver en lisant. Les tests passent souvent à côté : l’ennui apparaît lors d’un défaut ou d’une forte concurrence.' },
          quote: { en: 'it doesn’t say anything about when the replicas will converge', fr: 'elle ne dit rien du moment où les répliques vont converger' } },
        { group: { en: 'What Bob expected', fr: 'Ce que Bob attendait' }, p: 325,
          label: { en: 'At least as fresh as Alice', fr: 'Au moins aussi frais qu’Alice' },
          text: { en: 'The staleness matters because Bob asked after he had learned the news.', fr: 'Le retard compte parce que Bob a demandé après avoir appris la nouvelle.' },
          quote: { en: 'he expects his query result to be at least as recent as Alice’s', fr: 'il s’attend à un résultat au moins aussi récent que celui d’Alice' } },
        { group: { en: 'What Bob expected', fr: 'Ce que Bob attendait' }, p: 324,
          label: { en: 'The illusion of one copy', fr: 'L’illusion d’une seule copie' },
          text: { en: 'Linearizability hides the replicas. As soon as a write has succeeded, every reader must see it.', fr: 'La linéarisabilité cache les répliques. Dès qu’une écriture a réussi, tous les lecteurs doivent la voir.' },
          quote: { en: 'make a system appear as if there were only one copy of the data, and all operations on it are atomic', fr: 'faire comme s’il n’y avait qu’une seule copie des données, et que toutes les opérations y étaient atomiques' } },
        { group: { en: 'The price', fr: 'Le prix' }, p: 323,
          label: { en: 'Strong promises are not free', fr: 'Les promesses fortes se paient' },
          text: { en: 'They are easier to use correctly, but may cost performance or tolerance to faults. Knowing several models lets you choose.', fr: 'Elles sont plus faciles à bien utiliser, mais peuvent coûter en performance ou en tolérance aux pannes. En connaître plusieurs permet de choisir.' },
          quote: { en: 'systems with stronger guarantees may have worse performance or be less fault-tolerant', fr: 'les systèmes aux garanties plus fortes peuvent être moins performants ou moins tolérants aux pannes' } },
      ],
      scene: {
        title: { en: 'Why Bob’s phone contradicts Alice’s', fr: 'Pourquoi le téléphone de Bob contredit celui d’Alice' },
        setup(s) {
          const live = { en: 'playing', fr: 'en cours' }, over = { en: 'final', fr: 'terminé' };
          const ref = s.user(8, 92, { en: 'Referee', fr: 'Arbitre' }), lead = s.db(66, 86, 80, 64), f1 = s.db(186, 12, 84, 64), f2 = s.db(186, 160, 84, 64);
          const alice = s.user(308, 18, 'Alice'), bob = s.user(308, 166, 'Bob');
          s.line(ref, lead); s.line(lead, f1); s.line(lead, f2); s.line(f1, alice); s.line(f2, bob); s.line({ x: alice.x, y: 74 }, bob);
          const set = (o, en, fr, v) => o.say({ en: `${en}\n${v.en}`, fr: `${fr}\n${v.fr}` });
          const L = v => set(lead, 'Leader', 'Leader', v), A = v => set(f1, 'Replica 1', 'Réplique 1', v), B = v => set(f2, 'Replica 2', 'Réplique 2', v);
          L(live); A(live); B(live);
          s.steps([
            { say: { en: 'The match has just ended. The final score is written to the leader.', fr: 'Le match vient de finir. Le score final est écrit sur le leader.' }, run: async () => { await s.fly(ref, lead, 'score'); L(over); lead.cls('good'); } },
            { say: { en: 'Replica 1 gets it quickly. Replica 2 is lagging.', fr: 'La réplique 1 le reçoit vite. La réplique 2 est en retard.' }, run: async () => { await s.fly(lead, f1, 'score', 700); A(over); f1.cls('good'); } },
            { say: { en: 'Alice refreshes. She reads replica 1 and sees the winner.', fr: 'Alice actualise. Elle lit la réplique 1 et voit le vainqueur.' }, run: async () => { await s.fly(alice, f1, '?', 600); await s.fly(f1, alice, over, 700); alice.cls('good'); } },
            { say: { en: 'She shouts the result across the room.', fr: 'Elle crie le résultat dans la pièce.' }, run: () => s.fly(alice, bob, { en: 'it’s over', fr: 'fini !' }, 1000) },
            { say: { en: 'Bob reloads. His request lands on replica 2: **still playing**. He asked later and got an older answer.', fr: 'Bob recharge. Sa requête tombe sur la réplique 2 : **toujours en cours**. Il a demandé plus tard et reçu une réponse plus vieille.' }, run: async () => { await s.fly(bob, f2, '?', 600); await s.fly(f2, bob, live, 800); f2.cls('bad'); bob.cls('bad'); } },
            { say: { en: 'In a **linearizable** system this cannot happen. The copies act as one: after Alice has read the new value, Bob reads it too.', fr: 'Dans un système **linéarisable**, c’est impossible. Les copies agissent comme une seule : après qu’Alice a lu la nouvelle valeur, Bob la lit aussi.' }, run: async () => { B(over); f2.cls('bad', false).cls('good'); await s.fly(bob, f2, '?', 600); await s.fly(f2, bob, over, 700); bob.cls('bad', false).cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What makes Bob’s stale answer a violation of linearizability?', fr: 'Qu’est-ce qui fait de la réponse périmée de Bob une violation de la linéarisabilité ?' },
        options: [{ en: 'The site has more than one replica', fr: 'Le site a plusieurs répliques' }, { en: 'Bob asked after Alice had already read the newer value', fr: 'Bob a demandé après qu’Alice avait déjà lu la nouvelle valeur' }, { en: 'Bob’s phone is slower than Alice’s', fr: 'Le téléphone de Bob est plus lent que celui d’Alice' }],
        answer: 1,
        why: { en: 'Replicas are allowed as long as they behave like one copy. A read that starts after someone got the new value must return it too.', fr: 'Les répliques sont permises tant qu’elles se comportent comme une seule copie. Une lecture qui commence après que quelqu’un a reçu la nouvelle valeur doit la renvoyer aussi.' },
      },
      cards: [
        { id: 'promise', q: { en: 'What illusion does linearizability create?', fr: 'Quelle illusion crée la linéarisabilité ?' }, a: { en: 'A single copy of the data, on which each operation takes effect at one instant.', fr: 'Une seule copie des données, sur laquelle chaque opération prend effet en un instant.' } },
        { id: 'weak', q: { en: 'What does eventual consistency leave out?', fr: 'Que ne dit pas la cohérence à terme (eventual consistency) ?' }, a: { en: 'When the replicas will agree. Until then, reads could return anything.', fr: 'Quand les répliques seront d’accord. D’ici là, une lecture peut renvoyer n’importe quoi.' } },
      ],
    },
    {
      id: 'single-copy-illusion', p: [325, 329],
      parent: 'world-cup-final', link: { en: 'the promise that prevents it', fr: 'la promesse qui l’évite' },
      title: { en: 'Once someone sees the new value, there is no going back', fr: 'Dès que quelqu’un voit la nouvelle valeur, plus de retour en arrière' },
      line: {
        en: 'During a write, old and new are both possible. But at one instant the value flips, and from then on everybody reads the new one.',
        fr: 'Pendant une écriture, l’ancien et le nouveau sont possibles. Mais à un instant précis la valeur bascule, et ensuite tout le monde lit la nouvelle.',
      },
      story: {
        en: ['Someone is changing the poster in a shop window. From the street you cannot tell the exact second when the new one goes up.',
          'You may pass by and see the old poster. A friend may pass and see the new one. Both are fine while the work is under way.',
          'What would be absurd is this: your friend sees the new poster, calls you, and you walk by **afterwards** and see the old one.'],
        fr: ['Quelqu’un change l’affiche dans une vitrine. De la rue, vous ne savez pas à quelle seconde exacte la nouvelle est posée.',
          'Vous pouvez passer et voir l’ancienne. Un ami peut passer et voir la nouvelle. Les deux sont normaux tant que le travail est en cours.',
          'Ce qui serait absurde : votre ami voit la nouvelle affiche, vous appelle, vous passez **ensuite**, et vous voyez l’ancienne.'],
      },
      terms: ['linearizability', 'register', 'strict-serializability'],
      ideas: [
        { group: { en: 'The rule', fr: 'La règle' }, p: 326,
          label: { en: 'During a write, either answer is fine', fr: 'Pendant l’écriture, les deux réponses sont valables' },
          text: { en: 'A client knows when it sent its request and when it got the reply, not when the database did the work. So a read that overlaps a write may return old or new.', fr: 'Un client sait quand il a envoyé sa requête et quand il a reçu la réponse, pas quand la base a travaillé. Une lecture qui chevauche une écriture peut donc renvoyer l’ancien ou le nouveau.' },
          quote: { en: 'we don’t know whether or not the write has taken effect at the time when the read operation is processed', fr: 'nous ne savons pas si l’écriture a pris effet ou non au moment où la lecture est traitée' } },
        { group: { en: 'The rule', fr: 'La règle' }, p: 327,
          label: { en: 'One flip, for everyone', fr: 'Une seule bascule, pour tous' },
          text: { en: 'After any client has read the new value, all later reads must return it, even if the write has not finished yet.', fr: 'Dès qu’un client a lu la nouvelle valeur, toutes les lectures suivantes doivent la renvoyer, même si l’écriture n’est pas terminée.' },
          quote: { en: 'if one client’s read returns the new value 1, all subsequent reads must also return the new value', fr: 'si la lecture d’un client renvoie la nouvelle valeur 1, toutes les lectures suivantes doivent aussi la renvoyer' } },
        { group: { en: 'The rule', fr: 'La règle' }, p: 329,
          label: { en: 'You can test it, at a cost', fr: 'On peut le vérifier, à grands frais' },
          text: { en: 'Record when every request and response happened, then check that they fit into one valid order.', fr: 'Notez le moment de chaque requête et de chaque réponse, puis vérifiez qu’elles tiennent dans un seul ordre valable.' },
          quote: { en: 'checking whether they can be arranged into a valid sequential order', fr: 'vérifier si on peut les ranger dans un ordre séquentiel valide' } },
        { group: { en: 'Do not confuse', fr: 'À ne pas confondre' }, p: 329,
          label: { en: 'Serializable is about transactions', fr: 'Sérialisable concerne les transactions' },
          text: { en: 'It promises that transactions behave as if run one after another. That order may differ from the real one.', fr: 'Cela promet que les transactions se comportent comme si elles s’exécutaient l’une après l’autre. Cet ordre peut différer de l’ordre réel.' },
          quote: { en: 'Serializability is an isolation property of transactions', fr: 'La sérialisabilité est une propriété d’isolation des transactions' } },
        { group: { en: 'Do not confuse', fr: 'À ne pas confondre' }, p: 329,
          label: { en: 'Linearizable is about freshness', fr: 'Linéarisable concerne la fraîcheur' },
          text: { en: 'It covers one object at a time and does not group operations, so it does not stop write skew. A database may offer both; serializable snapshot isolation is not linearizable.', fr: 'Elle porte sur un seul objet à la fois et ne regroupe pas les opérations : elle n’empêche donc pas le write skew. Une base peut offrir les deux ; la serializable snapshot isolation n’est pas linéarisable.' },
          quote: { en: 'Linearizability is a recency guarantee on reads and writes of a register', fr: 'La linéarisabilité est une garantie de fraîcheur sur les lectures et écritures d’un registre' } },
      ],
      scene: {
        title: { en: 'Slide the instant when the value flips from 0 to 1', fr: 'Déplacez l’instant où la valeur passe de 0 à 1' },
        setup(s) {
          s.text(16, 48, 'C'); s.text(16, 110, 'A'); s.text(16, 172, 'B');
          const top = s.text(150, 14, ''), bot = s.text(150, 214, ''), flip = s.line(top, bot);
          s.box(92, 30, 190, 36, { en: 'write 1', fr: 'écrit 1' });
          const a1 = s.box(36, 92, 48, 36), a2 = s.box(106, 92, 64, 36), b = s.box(184, 154, 64, 36), a3 = s.box(296, 92, 48, 36), b3 = s.box(296, 154, 48, 36);
          s.text(316, 222, { en: 'time', fr: 'temps' });
          const mark = s.text(150, 222, '');
          const put = (o, v) => o.say(`→ ${v}`).cls('on', v === 1);
          const show = t => {
            [a2, b].forEach(o => o.cls('bad', false));
            flip.setAttribute('x1', t); flip.setAttribute('x2', t);
            mark.say('0 | 1'); mark.el.querySelector('tspan').setAttribute('x', t);
            put(a1, 0); put(a3, 1); put(b3, 1);
            const va = t <= 138 ? 1 : 0, vb = t <= 216 ? 1 : 0; put(a2, va); put(b, vb);
            s.say(va ? { en: 'Early flip: A and B, reading during the write, both get 1. Valid.', fr: 'Bascule tôt : A et B, qui lisent pendant l’écriture, reçoivent 1. Valable.' }
              : vb ? { en: 'The flip falls between them: A gets 0, then B gets 1. Valid too.', fr: 'La bascule tombe entre les deux : A reçoit 0, puis B reçoit 1. Valable aussi.' }
              : { en: 'Late flip: both still get 0, even though the write has begun. Still valid.', fr: 'Bascule tard : les deux reçoivent encore 0, alors que l’écriture a commencé. Toujours valable.' });
          };
          s.range({ en: 'Instant of the flip', fr: 'Instant de la bascule' }, 98, 276, 178, show);
          s.button({ en: 'Break the rule', fr: 'Enfreindre la règle' }, async () => {
            put(a2, 1); put(b, 0); a2.cls('bad'); b.cls('bad');
            s.say({ en: 'A read 1, then B started later and read 0. **No position of the flip explains this.** It is Alice and Bob again: not linearizable.', fr: 'A a lu 1, puis B a commencé plus tard et lu 0. **Aucune position de la bascule ne l’explique.** C’est encore Alice et Bob : pas linéarisable.' });
          });
        },
      },
      quiz: {
        q: { en: 'A write is still in progress. Client A has read the new value. Client B now starts a read. What may B get?', fr: 'Une écriture est en cours. Le client A a lu la nouvelle valeur. Le client B commence une lecture. Que peut-il recevoir ?' },
        options: [{ en: 'The old or the new value, since the write is not finished', fr: 'L’ancienne ou la nouvelle, puisque l’écriture n’est pas finie' }, { en: 'Only an error', fr: 'Seulement une erreur' }, { en: 'Only the new value', fr: 'Seulement la nouvelle valeur' }],
        answer: 2,
        why: { en: 'In a linearizable system the value has flipped by the time A saw it. Every read that starts later must return the new value.', fr: 'Dans un système linéarisable, la valeur a basculé quand A l’a vue. Toute lecture qui commence ensuite doit renvoyer la nouvelle.' },
      },
      cards: [
        { id: 'vs-serializable', q: { en: 'Linearizable or serializable: what does each one promise?', fr: 'Linéarisable ou sérialisable : que promet chacun ?' }, a: { en: 'Linearizable: reads and writes of one object are always up to date. Serializable: whole transactions behave as if run one by one, in some order.', fr: 'Linéarisable : les lectures et écritures d’un objet sont toujours à jour. Sérialisable : des transactions entières se comportent comme si elles s’exécutaient une par une, dans un certain ordre.' } },
        { id: 'overlap', q: { en: 'Why may a read that overlaps a write return either value?', fr: 'Pourquoi une lecture qui chevauche une écriture peut-elle renvoyer l’une ou l’autre valeur ?' }, a: { en: 'Nobody outside knows at which moment within the write the change takes effect.', fr: 'Personne à l’extérieur ne sait à quel moment de l’écriture le changement prend effet.' } },
      ],
    },
    {
      id: 'photo-resizer-race', kind: 'case', p: [330, 332],
      parent: 'single-copy-illusion', link: { en: 'without it, for example', fr: 'sans elle, par exemple' },
      title: { en: 'The thumbnail that shows the wrong photo', fr: 'La miniature qui montre la mauvaise photo' },
      line: {
        en: 'The book’s example: a job message overtakes the photo it is about. This is when a perfectly fresh read stops being a luxury.',
        fr: 'L’exemple du livre : le message qui demande un travail dépasse la photo dont il parle. C’est là qu’une lecture parfaitement fraîche cesse d’être un luxe.',
      },
      story: {
        en: ['In the book’s example, users upload photos to a website. A background process, the resizer, makes a small version for faster download.',
          '**The path.** The web server writes the photo to a file storage service. Once that is done, it puts a message on a queue: “resize this one”. The photo itself is not on the queue, since it may weigh several megabytes and most message brokers are made for small messages.',
          '**The race.** The storage service copies the photo between its own machines. The queue may be faster than that copying. The resizer then opens the file and finds the **old photo**, or nothing.',
          '**The damage.** If it resizes the old photo, the full-size image and its thumbnail disagree **permanently**.',
          '**The cure.** With linearizable storage this should work fine. It is not the only cure, only the simplest to understand.'],
        fr: ['Dans l’exemple du livre, des utilisateurs envoient des photos sur un site. Un processus en arrière-plan, le redimensionneur, en fait une petite version plus rapide à télécharger.',
          '**Le trajet.** Le serveur web écrit la photo dans un service de stockage. Une fois que c’est fait, il dépose un message dans une file : « redimensionne celle-ci ». La photo n’est pas dans la file, car elle peut peser plusieurs mégaoctets et la plupart des brokers sont faits pour de petits messages.',
          '**La course.** Le service de stockage copie la photo entre ses propres machines. La file peut aller plus vite que cette copie. Le redimensionneur ouvre alors le fichier et trouve **l’ancienne photo**, ou rien.',
          '**Le dégât.** S’il réduit l’ancienne photo, l’image en grand et sa miniature ne correspondront **plus jamais**.',
          '**Le remède.** Avec un stockage linéarisable, tout devrait bien se passer. Ce n’est pas le seul remède, juste le plus simple à comprendre.'],
      },
      terms: ['linearizability', 'fencing-token'],
      ideas: [
        { group: { en: 'What happened', fr: 'Ce qui se passe' }, p: 332,
          label: { en: 'Two roads, two speeds', fr: 'Deux routes, deux vitesses' },
          text: { en: 'News travels by the queue and by the storage. Nothing guarantees that the storage arrives first. In the match story, Alice’s voice was the second road.', fr: 'La nouvelle voyage par la file et par le stockage. Rien ne garantit que le stockage arrive en premier. Dans l’histoire du match, la voix d’Alice était la deuxième route.' },
          quote: { en: 'there are two different communication channels between the web server and the resizer', fr: 'il y a deux canaux de communication différents entre le serveur web et le redimensionneur' } },
        { group: { en: 'What happened', fr: 'Ce qui se passe' }, p: 332,
          label: { en: 'Other cures exist', fr: 'D’autres remèdes existent' },
          text: { en: 'If you control the second road, as with a queue, you can use techniques such as those for reading your own writes. They add complexity.', fr: 'Si vous contrôlez la deuxième route, comme une file, vous pouvez utiliser des techniques comme celles qui servent à relire ses propres écritures. Elles ajoutent de la complexité.' },
          quote: { en: 'Linearizability is not the only way of avoiding this race condition, but it’s the simplest to understand.', fr: 'La linéarisabilité n’est pas la seule façon d’éviter cette situation de compétition, mais c’est la plus simple à comprendre.' } },
        { group: { en: 'Where you need it', fr: 'Quand vous en avez besoin' }, p: 330,
          label: { en: 'Locks and leader election', fr: 'Verrous et élection de leader' },
          text: { en: 'Everyone must agree on who owns the lock. ZooKeeper and etcd are often used for this.', fr: 'Tout le monde doit être d’accord sur qui tient le verrou. ZooKeeper et etcd servent souvent à cela.' },
          quote: { en: 'all nodes must agree which node owns the lock; otherwise it is useless', fr: 'tous les nœuds doivent s’accorder sur celui qui possède le verrou, sinon il ne sert à rien' } },
        { group: { en: 'Where you need it', fr: 'Quand vous en avez besoin' }, p: 331,
          label: { en: '“Only one” rules', fr: 'Les règles « un seul »' },
          text: { en: 'A unique username, a seat sold once, a balance that never goes below zero: each needs one up-to-date value on which all nodes agree.', fr: 'Un nom d’utilisateur unique, un siège vendu une fois, un solde jamais négatif : chacun demande une seule valeur à jour, sur laquelle tous les nœuds s’accordent.' },
          quote: { en: 'These constraints all require there to be a single up-to-date value', fr: 'Ces contraintes exigent toutes qu’il existe une seule valeur à jour' } },
        { group: { en: 'Where you need it', fr: 'Quand vous en avez besoin' }, p: 331,
          label: { en: 'Sometimes an apology is enough', fr: 'Parfois, des excuses suffisent' },
          text: { en: 'An airline can overbook, then move people to another flight and compensate them. If the business can live with that, you may not need linearizability.', fr: 'Une compagnie peut vendre trop de places, puis déplacer des voyageurs et les dédommager. Si l’activité s’en accommode, la linéarisabilité n’est peut-être pas nécessaire.' },
          quote: { en: 'it is sometimes acceptable to treat such constraints loosely', fr: 'il est parfois acceptable de traiter ces contraintes avec souplesse' } },
      ],
      scene: {
        title: { en: 'A message races against a photo', fr: 'Un message fait la course avec une photo' },
        setup(s) {
          const u = s.user(6, 78, { en: 'User', fr: 'Client' }), web = s.box(62, 74, 74, 50, { en: 'Web\nserver', fr: 'Serveur\nweb' }), q = s.box(164, 14, 84, 42, { en: 'Queue', fr: 'File' }), rz = s.box(272, 74, 80, 50, { en: 'Resizer', fr: 'Réducteur' });
          const a = s.db(74, 160, 104, 72), b = s.db(228, 160, 104, 72);
          s.line(u, web); s.line(web, q); s.line(q, rz); s.line(web, a); s.line(a, b); s.line(rz, b);
          const set = (o, n, p, t) => o.say({ en: `Copy ${n}\nphoto: ${p}\nsmall: ${t}`, fr: `Copie ${n}\nphoto : ${p}\nmini : ${t}` });
          const start = () => { [a, b].forEach(o => o.cls('bad', false).cls('good', false)); set(a, 'A', 'v1', 'v1'); set(b, 'B', 'v1', 'v1'); };
          start();
          s.say({ en: 'The user replaces photo v1 with v2. The storage keeps two copies, A and B.', fr: 'Le client remplace la photo v1 par la v2. Le stockage garde deux copies, A et B.' });
          s.button({ en: 'Upload, slow copying', fr: 'Envoyer, copie lente' }, async () => {
            start();
            await s.fly(u, web, 'v2', 450); await s.fly(web, a, 'v2', 500); set(a, 'A', 'v2', 'v1');
            s.say({ en: 'Photo saved on copy A. The job message leaves at once...', fr: 'Photo enregistrée sur la copie A. Le message part aussitôt...' });
            await s.fly(web, q, 'job', 450); await s.fly(q, rz, 'job', 450);
            await s.fly(b, rz, 'v1', 600);
            await s.fly(rz, b, { en: 'small v1', fr: 'mini v1' }, 600);
            await s.fly(a, b, 'v2', 600);
            set(a, 'A', 'v2', 'v1'); set(b, 'B', 'v2', 'v1'); a.cls('bad'); b.cls('bad');
            s.say({ en: 'The message won the race. The resizer read the **old** photo. Now the photo is v2 and its small version is v1, for good.', fr: 'Le message a gagné la course. Le réducteur a lu l’**ancienne** photo. La photo est en v2 et sa miniature en v1, pour de bon.' });
          });
          s.button({ en: 'Upload, linearizable storage', fr: 'Envoyer, stockage linéarisable' }, async () => {
            start();
            await s.fly(u, web, 'v2', 450); await s.fly(web, a, 'v2', 500); await s.fly(a, b, 'v2', 500); set(a, 'A', 'v2', 'v1'); set(b, 'B', 'v2', 'v1');
            s.say({ en: 'The write is complete only once every reader would see v2. Then the message leaves.', fr: 'L’écriture n’est terminée que lorsque tout lecteur verrait la v2. Le message part ensuite.' });
            await s.fly(web, q, 'job', 450); await s.fly(q, rz, 'job', 450); await s.fly(b, rz, 'v2', 500); await s.fly(rz, b, { en: 'small v2', fr: 'mini v2' }, 500);
            set(a, 'A', 'v2', 'v2'); set(b, 'B', 'v2', 'v2'); a.cls('good'); b.cls('good');
            s.say({ en: 'Photo and small version match. The storage behaved like a single copy.', fr: 'La photo et la miniature correspondent. Le stockage s’est comporté comme une seule copie.' });
          });
        },
      },
      quiz: {
        q: { en: 'Why can the resizer read an old photo even though the message was sent after the write?', fr: 'Pourquoi le redimensionneur peut-il lire une vieille photo alors que le message est parti après l’écriture ?' },
        options: [{ en: 'The queue can be faster than the storage’s internal copying', fr: 'La file peut aller plus vite que la copie interne du stockage' }, { en: 'The queue delivered the messages in the wrong order', fr: 'La file a livré les messages dans le mauvais ordre' }, { en: 'The web server sent the wrong photo', fr: 'Le serveur web a envoyé la mauvaise photo' }],
        answer: 0,
        why: { en: 'Two channels race. Without a freshness guarantee, the resizer may hit a copy that has not been updated yet.', fr: 'Deux canaux font la course. Sans garantie de fraîcheur, le redimensionneur peut tomber sur une copie pas encore à jour.' },
      },
      cards: [
        { id: 'channels', q: { en: 'When does a stale read turn into a real bug?', fr: 'Quand une lecture périmée devient-elle un vrai bug ?' }, a: { en: 'For example when a second channel, such as a message queue, announces the change faster than the storage shows it.', fr: 'Par exemple quand un deuxième canal, comme une file de messages, annonce le changement avant que le stockage ne le montre.' } },
        { id: 'needs', q: { en: 'Name three things that need linearizability.', fr: 'Citez trois besoins qui demandent la linéarisabilité.' }, a: { en: 'Locks and leader election, hard uniqueness rules (usernames, seats), and data announced through a second channel.', fr: 'Les verrous et l’élection de leader, les règles d’unicité strictes (noms, sièges) et les données annoncées par un deuxième canal.' } },
      ],
    },
    {
      id: 'consistent-or-available', p: [332, 338],
      parent: 'single-copy-illusion', link: { en: 'but it has a price', fr: 'mais elle a un prix' },
      title: { en: 'When the network splits, you must choose', fr: 'Quand le réseau se coupe, il faut choisir' },
      line: {
        en: 'Refuse to answer, or answer with a risk of being out of date. And even without any fault, perfect freshness is slow.',
        fr: 'Refuser de répondre, ou répondre au risque d’être périmé. Et même sans panne, la fraîcheur parfaite est lente.',
      },
      story: {
        en: ['Two bakeries belong to the same family. A single notebook lists the orders for wedding cakes, and it stays at the first shop. The second one phones before writing anything.',
          'One day the telephone is dead. The second bakery has two choices. **Turn customers away** until the line is back: the notebook stays right. Or **take orders on a scrap of paper**: customers are happy, and the two lists may clash.',
          'No clever trick gives both while the phone is dead.'],
        fr: ['Deux boulangeries appartiennent à la même famille. Un seul carnet note les commandes de gâteaux de mariage, et il reste dans la première boutique. La seconde téléphone avant de noter quoi que ce soit.',
          'Un jour, le téléphone est coupé. La seconde boulangerie a deux choix. **Renvoyer les clients** jusqu’au retour de la ligne : le carnet reste juste. Ou **noter les commandes sur un bout de papier** : les clients sont contents, et les deux listes risquent de se contredire.',
          'Aucune astuce ne donne les deux tant que le téléphone est coupé.'],
      },
      terms: ['cap-theorem', 'linearizability', 'network-partition'],
      ideas: [
        { group: { en: 'Which replication can do it?', fr: 'Quelle réplication en est capable ?' }, p: 333,
          label: { en: 'One leader: possibly', fr: 'Un seul leader : peut-être' },
          text: { en: 'Reading from the leader, or from followers updated synchronously, can be linearizable. It fails if a node wrongly believes it is still the leader. Consensus algorithms, as in ZooKeeper and etcd, close that gap.', fr: 'Lire sur le leader, ou sur des followers mis à jour de façon synchrone, peut être linéarisable. Cela échoue si un nœud se croit leader à tort. Les algorithmes de consensus, comme dans ZooKeeper et etcd, comblent cette faille.' },
          quote: { en: 'consensus protocols contain measures to prevent split brain and stale replicas', fr: 'les protocoles de consensus contiennent des mesures contre le split brain et les répliques périmées' } },
        { group: { en: 'Which replication can do it?', fr: 'Quelle réplication en est capable ?' }, p: [334, 335],
          label: { en: 'Several leaders or none: assume no', fr: 'Plusieurs leaders ou aucun : supposez que non' },
          text: { en: 'With several leaders, writes conflict. Without a leader, a slow network can let one reader see the new value and a later one the old, even with strict quorums.', fr: 'Avec plusieurs leaders, des écritures entrent en conflit. Sans leader, un réseau lent peut laisser un lecteur voir la nouvelle valeur et un suivant l’ancienne, même avec des quorums stricts.' },
          quote: { en: 'it is safest to assume that a leaderless system with Dynamo-style replication does not provide linearizability', fr: 'le plus sûr est de supposer qu’un système sans leader, à la Dynamo, n’offre pas la linéarisabilité' } },
        { group: { en: 'The CAP choice', fr: 'Le choix de CAP' }, p: 336,
          label: { en: 'Fresh, but some replicas stop', fr: 'Frais, mais certaines répliques s’arrêtent' },
          text: { en: 'With a single leader, a datacenter cut off from it can accept no writes and no linearizable reads. Its users see an outage until the link returns.', fr: 'Avec un seul leader, un datacenter coupé de lui n’accepte ni écritures ni lectures linéarisables. Ses utilisateurs subissent une panne jusqu’au retour du lien.' },
          quote: { en: 'some replicas cannot process requests while they are disconnected', fr: 'certaines répliques ne peuvent pas traiter de requêtes tant qu’elles sont déconnectées' } },
        { group: { en: 'The CAP choice', fr: 'Le choix de CAP' }, p: 336,
          label: { en: 'Available, but maybe out of date', fr: 'Disponible, mais peut-être périmé' },
          text: { en: 'With several leaders, each datacenter carries on. Writes wait in a queue and are exchanged when the network returns.', fr: 'Avec plusieurs leaders, chaque datacenter continue. Les écritures attendent dans une file et sont échangées au retour du réseau.' },
          quote: { en: 'the application can remain available in the face of a network problem, but its behavior is not linearizable', fr: 'l’application peut rester disponible malgré un problème de réseau, mais son comportement n’est pas linéarisable' } },
        { group: { en: 'The CAP choice', fr: 'Le choix de CAP' }, p: 337,
          label: { en: 'Forget “pick 2 out of 3”', fr: 'Oubliez « 2 sur 3 au choix »' },
          text: { en: 'Network splits are faults: they happen whether you like it or not. A better wording: consistent **or** available **when** partitioned. The book advises avoiding CAP altogether.', fr: 'Les coupures de réseau sont des défauts : elles arrivent, que cela vous plaise ou non. Meilleure formule : cohérent **ou** disponible **quand** le réseau est coupé. Le livre conseille même d’éviter CAP.' },
          quote: { en: 'they will happen whether you like it or not', fr: 'elles se produiront, que cela vous plaise ou non' } },
        { group: { en: 'The everyday price', fr: 'Le prix au quotidien' }, p: 338,
          label: { en: 'Slow every day, not only on bad days', fr: 'Lent tous les jours, même sans panne' },
          text: { en: 'Response time grows with the uncertainty of network delays, and this is proven. Even memory shared by several CPU cores is not linearizable, for speed.', fr: 'Le temps de réponse augmente avec l’incertitude des délais du réseau, et c’est démontré. Même la mémoire partagée par plusieurs cœurs n’est pas linéarisable, pour aller vite.' },
          quote: { en: 'Linearizability is slow—and this is true all the time, not only during a network fault.', fr: 'La linéarisabilité est lente, et c’est vrai tout le temps, pas seulement pendant une panne de réseau.' } },
      ],
      scene: {
        title: { en: 'Cut the link between two datacenters', fr: 'Coupez le lien entre deux datacenters' },
        setup(s) {
          s.text(76, 14, 'Datacenter 1'); s.text(284, 14, 'Datacenter 2');
          const a = s.db(26, 30, 100, 66), b = s.db(234, 30, 100, 66), u = s.user(267, 160, { en: 'User', fr: 'Client' }), u1 = s.user(59, 160, { en: 'User', fr: 'Client' });
          s.line(a, b); s.line(u, b); s.line(u1, a);
          const link = s.box(144, 48, 72, 32);
          let cut = false, multi = false, n = 1, va = 1, vb = 1;
          const paint = () => {
            a.say(`Leader\nv${va}`); b.say(multi ? `Leader\nv${vb}` : `Follower\nv${vb}`);
            link.say(cut ? { en: 'cut', fr: 'coupé' } : { en: 'link ok', fr: 'lien ok' }).cls('bad', cut).cls('good', !cut);
            [a, b].forEach(o => o.cls('bad', va !== vb));
          };
          paint();
          s.say({ en: 'One leader, in datacenter 1. Write from datacenter 2, then cut the link and write again.', fr: 'Un seul leader, dans le datacenter 1. Écrivez depuis le datacenter 2, puis coupez le lien et recommencez.' });
          s.button({ en: 'Write in datacenter 2', fr: 'Écrire dans le datacenter 2' }, async () => {
            const v = n + 1;
            await s.fly(u, b, `v${v}`, 600);
            if (!multi) {
              if (cut) { await s.fly(b, link, `v${v}`, 500); await s.fly(b, u, { en: 'error', fr: 'erreur' }, 600); return s.say({ en: '**Refused.** The follower cannot reach the leader. The data stays right, and this user has an outage.', fr: '**Refusé.** Le follower ne peut pas joindre le leader. Les données restent justes, et ce client subit une panne.' }); }
              await s.fly(b, a, `v${v}`, 700); n = v; va = v; paint(); await s.fly(a, b, `v${v}`, 700); vb = v; paint();
              return s.say({ en: 'It works. The write made the trip to the leader and back, which takes time.', fr: 'Cela marche. L’écriture a fait l’aller-retour jusqu’au leader, ce qui prend du temps.' });
            }
            n = v; vb = v; paint(); await s.fly(b, u, 'ok', 500);
            if (cut) return s.say({ en: '**Accepted.** The user is served, but the two datacenters now disagree.', fr: '**Accepté.** Le client est servi, mais les deux datacenters ne sont plus d’accord.' });
            await s.fly(b, a, `v${v}`, 800); va = v; paint();
            s.say({ en: 'The answer came at once, and the copy followed afterwards.', fr: 'La réponse est venue tout de suite, et la copie a suivi.' });
          });
          s.button({ en: 'Cut / restore the link', fr: 'Couper / rétablir le lien' }, async () => {
            cut = !cut; paint();
            if (cut) return s.say({ en: 'The datacenters can no longer talk to each other. Users still reach theirs.', fr: 'Les datacenters ne peuvent plus se parler. Les clients joignent toujours le leur.' });
            if (va !== vb) { await s.fly(b, a, `v${vb}`, 700); va = vb; paint(); }
            s.say({ en: 'The link is back and the waiting writes are exchanged.', fr: 'Le lien est revenu et les écritures en attente sont échangées.' });
          });
          s.button({ en: 'One leader / two leaders', fr: 'Un leader / deux leaders' }, async () => {
            if (cut) return s.say({ en: 'Restore the link before changing the design.', fr: 'Rétablissez le lien avant de changer d’architecture.' });
            multi = !multi; paint();
            s.say(multi ? { en: 'Two leaders: each datacenter accepts writes by itself.', fr: 'Deux leaders : chaque datacenter accepte les écritures de son côté.' } : { en: 'One leader: every write goes to datacenter 1.', fr: 'Un leader : toute écriture passe par le datacenter 1.' });
          });
        },
      },
      quiz: {
        q: { en: 'Many distributed databases choose not to be linearizable. What is the main reason, according to the book?', fr: 'Beaucoup de bases distribuées choisissent de ne pas être linéarisables. Quelle est la raison principale, selon le livre ?' },
        options: [{ en: 'To survive network faults', fr: 'Survivre aux pannes de réseau' }, { en: 'To use less disk space', fr: 'Utiliser moins d’espace disque' }, { en: 'To be faster', fr: 'Aller plus vite' }],
        answer: 2,
        why: { en: 'Tolerance to faults is a bonus. Linearizability is slow all the time, so they drop it primarily for performance.', fr: 'La tolérance aux pannes est un bonus. La linéarisabilité est lente en permanence : elles y renoncent surtout pour la performance.' },
      },
      cards: [
        { id: 'cap-true', q: { en: 'What does CAP really say?', fr: 'Que dit vraiment CAP ?' }, a: { en: 'When a network fault cuts replicas off, choose between linearizability and total availability. Without a fault you can have both.', fr: 'Quand une panne de réseau isole des répliques, il faut choisir entre linéarisabilité et disponibilité totale. Sans panne, on peut avoir les deux.' } },
        { id: 'quorum-not', q: { en: 'Do strict quorums (w + r > n) guarantee linearizability?', fr: 'Des quorums stricts (w + r > n) garantissent-ils la linéarisabilité ?' }, a: { en: 'No. With variable network delays, a reader can see the new value and a later reader still get the old one.', fr: 'Non. Avec des délais variables, un lecteur peut voir la nouvelle valeur et un lecteur suivant recevoir encore l’ancienne.' } },
        { id: 'two-dc', q: { en: 'The link between two datacenters is cut. What happens with one leader? With two?', fr: 'Le lien entre deux datacenters est coupé. Que se passe-t-il avec un leader ? Avec deux ?' }, a: { en: 'One leader: the cut-off side cannot write. Two leaders: both go on and exchange their writes later.', fr: 'Un leader : le côté coupé ne peut plus écrire. Deux leaders : les deux continuent et échangent leurs écritures plus tard.' } },
      ],
    },
    {
      id: 'cause-before-effect', p: [339, 343],
      link: { en: 'at least keep things in order', fr: 'garder au moins les choses en ordre' },
      title: { en: 'Never show the answer before the question', fr: 'Ne montrez jamais la réponse avant la question' },
      line: {
        en: 'You rarely need everything in one single line. You need causes to come before their effects.',
        fr: 'On a rarement besoin de tout mettre sur une seule ligne. On a besoin que les causes passent avant leurs effets.',
      },
      story: {
        en: ['Someone tells you a joke, end first. “So the horse says no thank you.” You are lost. The words are right and the order is wrong.',
          'Now two friends each tell you about their weekend, in different towns. Who starts? It does not matter. Neither story depends on the other.',
          'So a good listener asks one thing only: **does this depend on something I have not heard yet?** If yes, wait.'],
        fr: ['Quelqu’un vous raconte une blague en commençant par la fin. « Alors le cheval répond non merci. » Vous êtes perdu. Les mots sont bons, l’ordre est mauvais.',
          'Maintenant, deux amis vous racontent chacun leur week-end, dans deux villes différentes. Qui commence ? Peu importe. Aucune histoire ne dépend de l’autre.',
          'Un bon auditeur ne se demande donc qu’une chose : **cela dépend-il de quelque chose que je n’ai pas encore entendu ?** Si oui, il attend.'],
      },
      terms: ['causality', 'total-order', 'partial-order', 'causal-consistency'],
      ideas: [
        { group: { en: 'Two kinds of order', fr: 'Deux sortes d’ordre' }, p: 340,
          label: { en: 'Cause comes first', fr: 'La cause d’abord' },
          text: { en: 'A question before its answer, a row created before it is updated, a message sent before it is received. These chains define what happened before what.', fr: 'Une question avant sa réponse, une ligne créée avant d’être modifiée, un message envoyé avant d’être reçu. Ces chaînes disent ce qui s’est passé avant quoi.' },
          quote: { en: 'Causality imposes an ordering on events: cause comes before effect', fr: 'La causalité impose un ordre aux événements : la cause vient avant l’effet' } },
        { group: { en: 'Two kinds of order', fr: 'Deux sortes d’ordre' }, p: 341,
          label: { en: 'Some events cannot be compared', fr: 'Certains événements ne se comparent pas' },
          text: { en: 'Two events that knew nothing of each other are concurrent. Neither is first. Linearizability is stricter: a single timeline with no concurrency at all.', fr: 'Deux événements qui s’ignoraient sont concurrents. Aucun n’est le premier. La linéarisabilité est plus stricte : une seule ligne de temps, sans aucune concurrence.' },
          quote: { en: 'causality defines a partial order, not a total order', fr: 'la causalité définit un ordre partiel, et non un ordre total' } },
        { group: { en: 'Two kinds of order', fr: 'Deux sortes d’ordre' }, p: 342,
          label: { en: 'Think of Git', fr: 'Pensez à Git' },
          text: { en: 'Commits often follow in a line. When people work at the same time you get branches, then a merge.', fr: 'Les commits se suivent souvent en ligne. Quand plusieurs personnes travaillent en même temps, il y a des branches, puis une fusion.' },
          quote: { en: 'their version histories are very much like the graph of causal dependencies', fr: 'leur historique de versions ressemble beaucoup au graphe des dépendances causales' } },
        { group: { en: 'A good middle ground', fr: 'Un bon compromis' }, p: 342,
          label: { en: 'The strongest promise that stays fast', fr: 'La plus forte promesse qui reste rapide' },
          text: { en: 'Linearizability also keeps causes before effects, but it is costly. Causal consistency does so without that cost, and often it is all you really need.', fr: 'La linéarisabilité garde aussi les causes avant les effets, mais elle coûte cher. La cohérence causale le fait sans ce coût, et c’est souvent tout ce qu’il vous faut.' },
          quote: { en: 'causal consistency is the strongest possible consistency model that does not slow down due to network delays', fr: 'la cohérence causale est le modèle de cohérence le plus fort qui ne ralentisse pas à cause des délais du réseau' } },
        { group: { en: 'A good middle ground', fr: 'Un bon compromis' }, p: [342, 343],
          label: { en: 'A replica waits for the missing piece', fr: 'Une réplique attend la pièce manquante' },
          text: { en: 'To do this, the system must know what a writer had already seen. Version vectors can be extended for it. Production systems were still few when the book was written.', fr: 'Pour cela, le système doit savoir ce que l’auteur d’une écriture avait déjà vu. On peut étendre les vecteurs de versions dans ce but. Peu de systèmes en production le faisaient quand le livre a été écrit.' },
          quote: { en: 'if some preceding operation is missing, the later operation must wait until the preceding operation has been processed', fr: 's’il manque une opération précédente, la suivante doit attendre que la précédente ait été traitée' } },
      ],
      scene: {
        title: { en: 'A question and its answer arrive in the wrong order', fr: 'Une question et sa réponse arrivent dans le désordre' },
        setup(s) {
          const ana = s.user(12, 22, 'Ana'), bo = s.user(12, 156, 'Bo');
          const wait = s.box(116, 158, 88, 48, { en: 'Waiting\nroom', fr: 'Salle\nd’attente' }, 'off'), rep = s.box(232, 50, 116, 120);
          s.line({ x: ana.x, y: 78 }, bo); s.line(ana, rep); s.line(bo, wait); s.line(wait, rep);
          const Q = { en: 'Question', fr: 'Question' }, A = { en: 'Answer', fr: 'Réponse' };
          const show = (...l) => rep.say({ en: ['Replica', ...l.map(x => x.en)].join('\n'), fr: ['Réplique', ...l.map(x => x.fr)].join('\n') });
          show();
          const start = async () => { show(); rep.cls('bad', false).cls('good', false); await s.fly(ana, bo, { en: 'Q', fr: 'Q' }, 600); };
          s.say({ en: 'Ana asks, Bo answers. The road from Ana to this replica is slow. What will a reader see?', fr: 'Ana demande, Bo répond. La route entre Ana et cette réplique est lente. Que verra un lecteur ?' });
          s.button({ en: 'Show as it arrives', fr: 'Afficher dès l’arrivée' }, async () => {
            await start();
            const slow = s.fly(ana, rep, 'Q', 2600);
            await s.fly(bo, wait, 'A', 500); await s.fly(wait, rep, 'A', 500);
            show(A); rep.cls('bad');
            s.say({ en: 'An answer to nothing. The reader sees the effect without its cause.', fr: 'Une réponse à rien. Le lecteur voit l’effet sans sa cause.' });
            await slow; show(A, Q);
            s.say({ en: 'The question turns up at last, below its answer. Causality was violated.', fr: 'La question finit par arriver, sous sa réponse. La causalité a été violée.' });
          });
          s.button({ en: 'Respect causes', fr: 'Respecter les causes' }, async () => {
            await start();
            const slow = s.fly(ana, rep, 'Q', 2600);
            await s.fly(bo, wait, 'A', 500);
            wait.cls('off', false).cls('on').say({ en: 'Answer\nwaits', fr: 'Réponse\nen attente' });
            s.say({ en: 'Bo had read the question before answering. The replica knows it and holds the answer back.', fr: 'Bo avait lu la question avant de répondre. La réplique le sait et retient la réponse.' });
            await slow; show(Q); await s.fly(wait, rep, 'A', 600);
            wait.cls('on', false).cls('off').say({ en: 'Waiting\nroom', fr: 'Salle\nd’attente' }); show(Q, A); rep.cls('good');
            s.say({ en: 'Question, then answer. Messages with no link between them would not have had to wait.', fr: 'La question, puis la réponse. Des messages sans lien entre eux n’auraient pas eu à attendre.' });
          });
        },
      },
      quiz: {
        q: { en: 'Two people edit different documents at the same moment, unaware of each other. In which order must replicas show it under causal consistency?', fr: 'Deux personnes modifient des documents différents au même moment, sans le savoir. Dans quel ordre les répliques doivent-elles le montrer avec la cohérence causale ?' },
        options: [{ en: 'By the time on their clocks', fr: 'Selon l’heure de leurs horloges' }, { en: 'Any order, since the edits are concurrent', fr: 'Dans n’importe quel ordre, car les modifications sont concurrentes' }, { en: 'The same order on all replicas', fr: 'Dans le même ordre sur toutes les répliques' }],
        answer: 1,
        why: { en: 'Only causally linked operations have to be ordered. An identical order everywhere is a stronger promise.', fr: 'Seules les opérations liées par la causalité doivent être ordonnées. Un ordre identique partout est une promesse plus forte.' },
      },
      cards: [
        { id: 'partial-total', q: { en: 'What is the difference between a partial and a total order?', fr: 'Quelle est la différence entre un ordre partiel et un ordre total ?' }, a: { en: 'Total: any two items can be compared. Partial: some pairs cannot, such as concurrent events.', fr: 'Total : deux éléments quelconques se comparent. Partiel : certaines paires ne se comparent pas, comme des événements concurrents.' } },
        { id: 'why-causal', q: { en: 'Why is causal consistency attractive?', fr: 'Pourquoi la cohérence causale est-elle attirante ?' }, a: { en: 'It keeps causes before effects without slowing down because of network delays, and it stays available during network failures.', fr: 'Elle garde les causes avant les effets sans ralentir à cause des délais du réseau, et reste disponible pendant les pannes de réseau.' } },
      ],
    },
    {
      id: 'lamport-timestamps', p: [343, 348],
      parent: 'cause-before-effect', link: { en: 'a light way to track it', fr: 'une façon légère de le suivre' },
      title: { en: 'Number events by passing on the highest count', fr: 'Numérotez les événements en transmettant le plus grand compte' },
      line: {
        en: 'Tracking every dependency is too heavy. A tiny trick, carrying the biggest number seen so far, keeps causes before effects.',
        fr: 'Suivre toutes les dépendances est trop lourd. Une petite astuce, transporter le plus grand numéro déjà vu, garde les causes avant les effets.',
      },
      story: {
        en: ['Two ticket desks each hand out their own numbers. Desk 1 is quiet and at number 1. Desk 2 is busy and at number 5.',
          'You take ticket 5 at desk 2, then walk to desk 1 and receive ticket 2. On paper, your second visit came before the first. Nonsense.',
          'The trick: you show your ticket. “I already have 5.” The desk jumps ahead and gives you **6**.'],
        fr: ['Deux guichets distribuent chacun leurs numéros. Le guichet 1 est calme et en est à 1. Le guichet 2 est très occupé et en est à 5.',
          'Vous prenez le ticket 5 au guichet 2, puis allez au guichet 1, qui vous donne le 2. Sur le papier, votre deuxième visite a eu lieu avant la première. Absurde.',
          'L’astuce : vous montrez votre ticket. « J’ai déjà le 5. » Le guichet saute en avant et vous donne le **6**.'],
      },
      terms: ['lamport-timestamp', 'causality', 'total-order', 'logical-clock'],
      ideas: [
        { group: { en: 'Numbers for events', fr: 'Des numéros pour les événements' }, p: 344,
          label: { en: 'A leader makes it easy', fr: 'Avec un leader, c’est facile' },
          text: { en: 'The leader adds one for each write. A follower that applies them in that order is always causally consistent, even when late.', fr: 'Le leader ajoute un à chaque écriture. Un follower qui les applique dans cet ordre respecte toujours les causes, même en retard.' },
          quote: { en: 'The leader can simply increment a counter for each operation', fr: 'Le leader peut simplement incrémenter un compteur à chaque opération' } },
        { group: { en: 'Numbers for events', fr: 'Des numéros pour les événements' }, p: [344, 345],
          label: { en: 'Separate counters get it wrong', fr: 'Des compteurs séparés se trompent' },
          text: { en: 'Odd numbers here and even there, clock timestamps, blocks of 1,000: all are fast and unique, yet a later event may get a smaller number.', fr: 'Impairs ici et pairs là, horodatages d’horloge, blocs de 1 000 : tous sont rapides et uniques, mais un événement plus tardif peut recevoir un numéro plus petit.' },
          quote: { en: 'the sequence numbers they generate are not consistent with causality', fr: 'les numéros de séquence qu’ils produisent ne respectent pas la causalité' } },
        { group: { en: 'Lamport’s trick', fr: 'L’astuce de Lamport' }, p: 346,
          label: { en: 'Pass on the maximum', fr: 'Transmettre le maximum' },
          text: { en: 'Clients and nodes send the highest counter they have seen. A node that receives a bigger one moves its own up. The node ID settles ties.', fr: 'Clients et nœuds envoient le plus grand compteur vu. Un nœud qui en reçoit un plus grand avance le sien. L’identifiant du nœud départage les égalités.' },
          quote: { en: 'every causal dependency results in an increased timestamp', fr: 'chaque dépendance causale donne un horodatage plus grand' } },
        { group: { en: 'Lamport’s trick', fr: 'L’astuce de Lamport' }, p: [346, 347],
          label: { en: 'Smaller than version vectors', fr: 'Plus compact que les vecteurs de versions' },
          text: { en: 'The price of being compact: from two Lamport timestamps you cannot tell whether the events were linked or concurrent. Version vectors can.', fr: 'Le prix de la compacité : deux horodatages de Lamport ne disent pas si les événements étaient liés ou concurrents. Les vecteurs de versions, si.' },
          quote: { en: 'you cannot tell whether two operations are concurrent or whether they are causally dependent', fr: 'on ne peut pas savoir si deux opérations sont concurrentes ou si l’une dépend de l’autre' } },
        { group: { en: 'What it cannot do', fr: 'Ce qu’elle ne sait pas faire' }, p: 347,
          label: { en: 'It cannot decide right now', fr: 'Impossible de décider tout de suite' },
          text: { en: 'Two people want the same username. The lower number should win, but a node cannot be sure that no lower one is on its way unless it asks everyone. One silent node and all stops.', fr: 'Deux personnes veulent le même nom. Le plus petit numéro devrait gagner, mais un nœud ne peut pas savoir si un plus petit est en route sans interroger tout le monde. Un nœud muet, et tout s’arrête.' },
          quote: { en: 'it’s not sufficient to have a total ordering of operations—you also need to know when that order is finalized', fr: 'il ne suffit pas d’avoir un ordre total des opérations : il faut aussi savoir quand cet ordre est définitif' } },
      ],
      scene: {
        title: { en: 'The same visits, numbered in two ways', fr: 'Les mêmes visites, numérotées de deux façons' },
        setup(s) {
          const a = s.user(8, 28, 'A'), b = s.user(8, 144, 'B');
          const n1 = s.db(116, 14, 92, 64), n2 = s.db(116, 130, 92, 64);
          s.line(a, n1); s.line(a, n2); s.line(b, n2);
          const own = s.box(232, 14, 118, 76), lam = s.box(232, 118, 118, 76); let ol = [], ll = [];
          const max = s.text(60, 12, '');
          const N = (o, i, c) => o.say({ en: `Node ${i}\ncounter ${c}`, fr: `Nœud ${i}\ncompteur ${c}` });
          const lists = () => { own.say({ en: `A’s numbers,\nseparate:\n${ol.join(', ')}`, fr: `Numéros de A,\nséparés :\n${ol.join(', ')}` }); lam.say({ en: `A’s numbers,\nLamport:\n${ll.join(', ')}`, fr: `Numéros de A,\nLamport :\n${ll.join(', ')}` }); };
          N(n1, 1, 0); N(n2, 2, 0); lists();
          s.steps([
            { say: { en: 'A writes to node 1 and receives number 1. A remembers: highest seen, 1.', fr: 'A écrit sur le nœud 1 et reçoit le numéro 1. A retient : plus grand vu, 1.' }, run: async () => { await s.fly(a, n1, 'max 0', 700); N(n1, 1, 1); await s.fly(n1, a, '1', 600); ol = [1]; ll = [1]; lists(); max.say({ en: 'highest: 1', fr: 'plus grand : 1' }); } },
            { say: { en: 'Meanwhile B keeps node 2 busy. Its counter climbs to 4.', fr: 'Pendant ce temps, B occupe le nœud 2. Son compteur monte à 4.' }, run: async () => { for (let i = 1; i <= 4; i++) { await s.fly(b, n2, `max ${i - 1}`, 450); N(n2, 2, i); } } },
            { say: { en: 'A writes to node 2 and receives number 5. A’s highest is now 5.', fr: 'A écrit sur le nœud 2 et reçoit le numéro 5. Son plus grand est maintenant 5.' }, run: async () => { await s.fly(a, n2, 'max 1', 800); N(n2, 2, 5); await s.fly(n2, a, '5', 800); ol = [1, 5]; ll = [1, 5]; lists(); max.say({ en: 'highest: 5', fr: 'plus grand : 5' }); } },
            { say: { en: 'Back to node 1, still at 1. With **separate counters** A would get 2. The later write would look older than the earlier one.', fr: 'Retour au nœud 1, resté à 1. Avec des **compteurs séparés**, A recevrait 2. L’écriture la plus récente semblerait plus vieille que la précédente.' }, run: async () => { await s.wait(500); ol = [1, 5, 2]; lists(); own.cls('bad'); } },
            { say: { en: 'With **Lamport**, A brings its 5 along. Node 1 jumps to 5, adds one, and answers 6. Order is saved.', fr: 'Avec **Lamport**, A apporte son 5. Le nœud 1 saute à 5, ajoute un et répond 6. L’ordre est sauvé.' }, run: async () => { await s.fly(a, n1, 'max 5', 800); N(n1, 1, 5); await s.wait(500); N(n1, 1, 6); await s.fly(n1, a, '6', 700); ll = [1, 5, 6]; lists(); lam.cls('good'); max.say({ en: 'highest: 6', fr: 'plus grand : 6' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why are Lamport timestamps not enough to guarantee unique usernames?', fr: 'Pourquoi les horodatages de Lamport ne suffisent-ils pas à garantir des noms d’utilisateur uniques ?' },
        options: [{ en: 'Two timestamps can be equal', fr: 'Deux horodatages peuvent être égaux' }, { en: 'They depend on synchronized clocks', fr: 'Ils dépendent d’horloges synchronisées' }, { en: 'A node cannot know right now whether a lower one exists elsewhere', fr: 'Un nœud ne peut pas savoir tout de suite si un plus petit existe ailleurs' }],
        answer: 2,
        why: { en: 'The order becomes clear only after all operations are collected. The answer to the user cannot wait for that.', fr: 'L’ordre ne devient clair qu’une fois toutes les opérations réunies. La réponse à l’utilisateur ne peut pas attendre cela.' },
      },
      cards: [
        { id: 'key-idea', q: { en: 'What is the key idea of Lamport timestamps?', fr: 'Quelle est l’idée clé des horodatages de Lamport ?' }, a: { en: 'Everyone passes on the highest counter seen, and a node that is behind jumps up to it. An effect always gets a bigger number than its cause.', fr: 'Chacun transmet le plus grand compteur vu, et un nœud en retard saute jusqu’à lui. Un effet reçoit toujours un numéro plus grand que sa cause.' } },
        { id: 'tie', q: { en: 'Two nodes both have counter 6. How do Lamport timestamps settle it?', fr: 'Deux nœuds ont tous deux le compteur 6. Comment Lamport les départage-t-il ?' }, a: { en: 'With the node ID: the timestamp with the greater ID is the greater one.', fr: 'Par l’identifiant du nœud : celui qui a le plus grand identifiant est le plus grand.' } },
      ],
    },
    {
      id: 'same-log-for-all', p: [348, 352],
      parent: 'lamport-timestamps', link: { en: 'cannot decide right now, so', fr: 'ne peut pas décider aussitôt, donc' },
      title: { en: 'Give everyone the same log, in the same order', fr: 'Donnez à tous le même journal, dans le même ordre' },
      line: {
        en: 'If no message is lost and all nodes read them in one order, then copies stay equal, locks work and usernames stay unique.',
        fr: 'Si aucun message ne se perd et que tous les lisent dans le même ordre, les copies restent égales, les verrous marchent et les noms restent uniques.',
      },
      story: {
        en: ['A class shares one big notebook. Anyone can add a line at the end. Nobody may insert a line higher up.',
          'Two children both want the name “Captain”. Each writes “I am Captain” in the notebook. Then everyone reads from the top. The first line wins. **No argument, no referee.**',
          'A child who was ill reads the notebook the next day and reaches exactly the same conclusion.'],
        fr: ['Une classe partage un grand cahier. Chacun peut ajouter une ligne à la fin. Personne ne peut en glisser une plus haut.',
          'Deux enfants veulent le nom « Capitaine ». Chacun écrit « Je suis Capitaine » dans le cahier. Puis tout le monde lit depuis le début. La première ligne gagne. **Pas de dispute, pas d’arbitre.**',
          'Un enfant malade lit le cahier le lendemain et arrive exactement à la même conclusion.'],
      },
      terms: ['total-order-broadcast', 'state-machine-replication', 'linearizability', 'fencing-token'],
      ideas: [
        { group: { en: 'The promise', fr: 'La promesse' }, p: 348,
          label: { en: 'Nothing lost, same order', fr: 'Rien de perdu, même ordre' },
          text: { en: 'Both must hold even when nodes or the network fail. If the network is cut, messages wait and are then delivered in the right order.', fr: 'Les deux doivent tenir même si des nœuds ou le réseau tombent. Si le réseau est coupé, les messages attendent puis sont livrés dans le bon ordre.' },
          quote: { en: 'Messages are delivered to every node in the same order.', fr: 'Les messages sont livrés à chaque nœud dans le même ordre.' } },
        { group: { en: 'The promise', fr: 'La promesse' }, p: 349,
          label: { en: 'The past is fixed', fr: 'Le passé est figé' },
          text: { en: 'Once later messages are out, nothing can be slipped in before them. Timestamps alone cannot promise that.', fr: 'Une fois les messages suivants livrés, on ne peut plus rien glisser avant eux. Les horodatages seuls ne peuvent pas le promettre.' },
          quote: { en: 'the order is fixed at the time the messages are delivered', fr: 'l’ordre est fixé au moment où les messages sont livrés' } },
        { group: { en: 'What you can build', fr: 'Ce qu’on peut construire' }, p: 349,
          label: { en: 'Identical replicas', fr: 'Des répliques identiques' },
          text: { en: 'Same writes, same order, same result. The log can also number lock requests, which gives fencing tokens. ZooKeeper calls that number `zxid`.', fr: 'Mêmes écritures, même ordre, même résultat. Le journal peut aussi numéroter les demandes de verrou, ce qui donne des jetons de clôture. ZooKeeper appelle ce numéro `zxid`.' },
          quote: { en: 'Total order broadcast is exactly what you need for database replication', fr: 'La diffusion à ordre total est exactement ce qu’il faut pour répliquer une base de données' } },
        { group: { en: 'What you can build', fr: 'Ce qu’on peut construire' }, p: 350,
          label: { en: 'Unique names: first line wins', fr: 'Noms uniques : la première ligne gagne' },
          text: { en: 'Add your claim to the log, wait until it comes back to you, and look: if the first claim for that name is yours, you have it.', fr: 'Ajoutez votre demande au journal, attendez qu’elle vous revienne, puis regardez : si la première demande pour ce nom est la vôtre, il est à vous.' },
          quote: { en: 'If the first message for your desired username is your own message, then you are successful', fr: 'Si le premier message pour le nom souhaité est le vôtre, alors vous avez réussi' } },
        { group: { en: 'The limits and the link', fr: 'Les limites et le lien' }, p: 351,
          label: { en: 'Reads can still lag', fr: 'Les lectures peuvent encore être en retard' },
          text: { en: 'A copy fed by the log may be behind. For a fresh read, send the read itself through the log, or wait for the latest position, as ZooKeeper’s `sync()` does.', fr: 'Une copie alimentée par le journal peut être en retard. Pour une lecture fraîche, faites passer la lecture par le journal, ou attendez la dernière position, comme `sync()` dans ZooKeeper.' },
          quote: { en: 'While this procedure ensures linearizable writes, it doesn’t guarantee linearizable reads', fr: 'Cette procédure assure des écritures linéarisables, mais ne garantit pas des lectures linéarisables' } },
        { group: { en: 'The limits and the link', fr: 'Les limites et le lien' }, p: 352,
          label: { en: 'It is consensus in disguise', fr: 'C’est le consensus déguisé' },
          text: { en: 'A shared log, a linearizable compare-and-set and consensus are equally hard. Solve one and you can turn it into the others.', fr: 'Un journal partagé, un compare-and-set linéarisable et le consensus sont aussi difficiles l’un que l’autre. Résolvez-en un et vous pouvez en tirer les autres.' },
          quote: { en: 'if you can solve one of these problems, you can transform it into a solution for the others', fr: 'si vous savez résoudre un de ces problèmes, vous pouvez en faire une solution pour les autres' } },
      ],
      scene: {
        title: { en: 'Two people want the same username', fr: 'Deux personnes veulent le même nom' },
        setup(s) {
          const u1 = s.user(8, 26, 'U1'), u2 = s.user(8, 156, 'U2');
          const n1 = s.box(76, 22, 92, 56, { en: 'Node 1', fr: 'Nœud 1' }), n2 = s.box(76, 152, 92, 56, { en: 'Node 2', fr: 'Nœud 2' });
          s.text(294, 26, { en: 'Shared log', fr: 'Journal commun' });
          const log = [0, 1, 2].map(i => s.box(238, 40 + i * 56, 112, 44, `${i + 1}`, 'off'));
          s.line(u1, n1); s.line(u2, n2); s.line(n1, log[1]); s.line(n2, log[1]);
          s.steps([
            { say: { en: 'Users 1 and 2 ask for the name “ana” at the same time, on two different nodes.', fr: 'Les utilisateurs 1 et 2 demandent le nom « ana » au même moment, sur deux nœuds différents.' }, run: () => Promise.all([s.fly(u1, n1, 'ana?', 900), s.fly(u2, n2, 'ana?', 900)]) },
            { say: { en: 'Neither node says yes yet. Each **adds a claim** at the end of the log. The log puts them one behind the other.', fr: 'Aucun nœud ne dit encore oui. Chacun **ajoute une demande** à la fin du journal. Le journal les met l’une derrière l’autre.' }, run: async () => { await Promise.all([s.fly(n2, log[0], 'U2: ana', 900), s.fly(n1, log[1], 'U1: ana', 1500)]); log[0].cls('off', false).say('1\nU2: ana'); log[1].cls('off', false).say('2\nU1: ana'); } },
            { say: { en: 'The log is delivered to both nodes, **in the same order**: line 1, then line 2.', fr: 'Le journal est livré aux deux nœuds, **dans le même ordre** : ligne 1, puis ligne 2.' }, run: async () => { for (const [i, t] of [[0, '1: U2'], [1, '2: U1']]) await Promise.all([s.fly(log[i], n1, t, 800), s.fly(log[i], n2, t, 800)]); } },
            { say: { en: 'Both reach the same verdict without talking to each other: the first claim is user 2’s.', fr: 'Les deux arrivent au même verdict sans se parler : la première demande est celle de l’utilisateur 2.' }, run: async () => { n1.say({ en: 'Node 1\nU2 wins', fr: 'Nœud 1\nU2 gagne' }); n2.say({ en: 'Node 2\nU2 wins', fr: 'Nœud 2\nU2 gagne' }); log[0].cls('good'); await Promise.all([s.fly(n1, u1, { en: 'taken', fr: 'déjà pris' }, 900), s.fly(n2, u2, 'ok', 900)]); u2.cls('good'); u1.cls('bad'); } },
            { say: { en: 'A claim that comes later lands on line 3. It can never slip in above line 1, so user 2 is safe.', fr: 'Une demande plus tardive arrive en ligne 3. Elle ne peut jamais se glisser au-dessus de la ligne 1 : l’utilisateur 2 est tranquille.' }, run: async () => { await s.fly(n1, log[2], 'U3: ana', 900); log[2].cls('off', false).say('3\nU3: ana'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What does total order broadcast add to Lamport timestamps?', fr: 'Qu’apporte la diffusion à ordre total par rapport aux horodatages de Lamport ?' },
        options: [{ en: 'You know when the order is final: nothing can be inserted earlier', fr: 'On sait quand l’ordre est définitif : rien ne peut s’insérer avant' }, { en: 'Smaller numbers', fr: 'Des numéros plus petits' }, { en: 'Messages that arrive at every node at the same instant', fr: 'Des messages qui arrivent partout au même instant' }],
        answer: 0,
        why: { en: 'Delivery fixes the order. There is no promise about when, though: one node may lag behind the others.', fr: 'La livraison fixe l’ordre. Mais rien n’est promis sur le moment : un nœud peut être en retard sur les autres.' },
      },
      cards: [
        { id: 'two-rules', q: { en: 'What two promises does total order broadcast make?', fr: 'Quelles sont les deux promesses de la diffusion à ordre total ?' }, a: { en: 'A message delivered to one node is delivered to all, and all nodes get messages in the same order.', fr: 'Un message livré à un nœud est livré à tous, et tous les nœuds les reçoivent dans le même ordre.' } },
        { id: 'claim', q: { en: 'How do you claim a unique username with a shared log?', fr: 'Comment réserver un nom unique avec un journal partagé ?' }, a: { en: 'Append your claim, wait to read it back, then check whether the first claim for that name is yours.', fr: 'Ajouter sa demande, attendre de la relire, puis vérifier si la première demande pour ce nom est la sienne.' } },
      ],
    },
    {
      id: 'two-phase-commit', p: [352, 364],
      link: { en: 'and make everyone agree', fr: 'et mettre tout le monde d’accord' },
      title: { en: 'Two-phase commit: all or nothing, but it can get stuck', fr: 'Validation en deux phases : tout ou rien, mais elle peut se bloquer' },
      line: {
        en: 'Ask everyone first, then decide for everyone. It works, until the one who decides disappears between the two.',
        fr: 'On interroge tout le monde, puis on décide pour tout le monde. Cela marche, jusqu’à ce que celui qui décide disparaisse entre les deux.',
      },
      story: {
        en: ['The book compares it to a wedding. The minister asks each person: “Do you want to marry the other?” Only if **both** say “I do” are they declared married. One “no” and the ceremony stops.',
          'Before you say “I do”, you can still run away. After it, you have promised.',
          'Now imagine the minister faints right after both have answered. Are they married? Neither may decide alone. They stand there, waiting, and nobody else can use the room.'],
        fr: ['Le livre compare cela à un mariage. L’officiant demande à chacun : « Voulez-vous épouser l’autre ? » Ce n’est que si les **deux** disent « oui » qu’ils sont déclarés mariés. Un seul « non » et la cérémonie s’arrête.',
          'Avant de dire « oui », vous pouvez encore vous enfuir. Après, vous avez promis.',
          'Imaginez maintenant que l’officiant s’évanouisse juste après les deux réponses. Sont-ils mariés ? Aucun ne peut décider seul. Ils restent là, à attendre, et personne d’autre ne peut utiliser la salle.'],
      },
      terms: ['atomic-commit', 'two-phase-commit-term', 'transaction-coordinator', 'in-doubt', 'xa-transactions', 'heuristic-decision'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment cela marche' }, p: 355,
          label: { en: 'One node must not commit alone', fr: 'Un nœud ne valide pas tout seul' },
          text: { en: 'If you just told every node to commit, one could succeed and another fail. A commit cannot be taken back, because others may already rely on the data.', fr: 'Si l’on disait juste à chaque nœud de valider, l’un pourrait réussir et l’autre échouer. Une validation ne se reprend pas, car d’autres s’appuient peut-être déjà sur les données.' },
          quote: { en: 'a node must only commit once it is certain that all other nodes in the transaction are also going to commit', fr: 'un nœud ne doit valider que s’il est certain que tous les autres nœuds de la transaction vont valider aussi' } },
        { group: { en: 'How it works', fr: 'Comment cela marche' }, p: [357, 358],
          label: { en: 'Two points of no return', fr: 'Deux points de non-retour' },
          text: { en: 'A node that answers yes gives up its right to refuse later. The coordinator then writes its decision to disk, and that decision is final, however many retries it takes.', fr: 'Un nœud qui répond oui renonce à refuser plus tard. Le coordinateur écrit ensuite sa décision sur disque, et elle est définitive, quel que soit le nombre de nouvelles tentatives.' },
          quote: { en: 'the participant surrenders the right to abort the transaction, but without actually committing it', fr: 'le participant renonce au droit d’annuler la transaction, mais sans la valider pour autant' } },
        { group: { en: 'How it breaks', fr: 'Comment cela casse' }, p: 358,
          label: { en: 'Coordinator gone: everyone waits', fr: 'Coordinateur disparu : tout le monde attend' },
          text: { en: 'A node that voted yes cannot commit, since another may have aborted, nor abort, since another may have committed. It is in doubt until the coordinator returns.', fr: 'Un nœud qui a voté oui ne peut pas valider, car un autre a peut-être annulé, ni annuler, car un autre a peut-être validé. Il est en suspens jusqu’au retour du coordinateur.' },
          quote: { en: 'If the coordinator crashes or the network fails at this point, the participant can do nothing but wait.', fr: 'Si le coordinateur plante ou si le réseau tombe à ce moment, le participant ne peut rien faire d’autre qu’attendre.' } },
        { group: { en: 'How it breaks', fr: 'Comment cela casse' }, p: 362,
          label: { en: 'Locks stay closed meanwhile', fr: 'Les verrous restent fermés pendant ce temps' },
          text: { en: 'If the coordinator needs 20 minutes to restart, the rows stay locked for 20 minutes. If its log is lost, an administrator must sort it out by hand.', fr: 'S’il faut 20 minutes au coordinateur pour redémarrer, les lignes restent verrouillées 20 minutes. Si son journal est perdu, un administrateur doit régler cela à la main.' },
          quote: { en: 'This can cause large parts of your application to become unavailable until the in-doubt transaction is resolved.', fr: 'Cela peut rendre de grandes parties de votre application indisponibles tant que la transaction en suspens n’est pas résolue.' } },
        { group: { en: 'Use it or not?', fr: 'L’utiliser ou non ?' }, p: [360, 361],
          label: { en: 'Its strength: exactly-once', fr: 'Sa force : exactement une fois' },
          text: { en: 'XA links different products. A message can be marked as processed if and only if the database write succeeded. It works only if every system involved takes part: an email server without 2PC may send twice.', fr: 'XA relie des produits différents. Un message peut être marqué comme traité si et seulement si l’écriture en base a réussi. Cela ne marche que si tous les systèmes participent : un serveur d’e-mail sans 2PC risque d’envoyer deux fois.' },
          quote: { en: 'we can ensure that the message is effectively processed exactly once', fr: 'nous pouvons garantir que le message est en pratique traité exactement une fois' } },
        { group: { en: 'Use it or not?', fr: 'L’utiliser ou non ?' }, p: [360, 364],
          label: { en: 'Its price: speed and fragility', fr: 'Son prix : vitesse et fragilité' },
          text: { en: 'In MySQL, distributed transactions are reported to be over 10 times slower. Every participant must answer, so one broken part makes the transaction fail. Those kept inside one database can often work quite well.', fr: 'Dans MySQL, les transactions distribuées seraient plus de 10 fois plus lentes. Chaque participant doit répondre : une pièce cassée fait échouer la transaction. Celles qui restent dans une même base marchent souvent assez bien.' },
          quote: { en: 'Distributed transactions thus have a tendency of amplifying failures', fr: 'Les transactions distribuées ont donc tendance à amplifier les défaillances' } },
      ],
      scene: {
        title: { en: 'Commit on two databases, then lose the coordinator', fr: 'Valider sur deux bases, puis perdre le coordinateur' },
        setup(s) {
          const co = s.box(112, 12, 136, 50), d1 = s.db(16, 150, 118, 72), d2 = s.db(226, 150, 118, 72);
          s.line(co, d1); s.line(co, d2);
          const C = (en, fr) => co.say({ en: `Coordinator\n${en}`, fr: `Coordinateur\n${fr}` });
          const D = (o, i, en, fr) => o.say({ en: `Database ${i}\n${en}`, fr: `Base ${i}\n${fr}` });
          let stuck = false;
          const start = () => { [co, d1, d2].forEach(o => o.cls('bad', false).cls('good', false).cls('off', false).cls('on', false)); C('ready', 'prêt'); D(d1, 1, 'ready', 'prête'); D(d2, 2, 'ready', 'prête'); };
          const both = (t, ms = 600) => Promise.all([s.fly(co, d1, t, ms), s.fly(co, d2, t, ms)]);
          const ask = async no => {
            s.say({ en: '**Phase 1.** “Can you commit?”', fr: '**Phase 1.** « Pouvez-vous valider ? »' });
            await both({ en: 'ready?', fr: 'prête ?' });
            if (no) D(d1, 1, 'refuses', 'refuse'); else { D(d1, 1, 'promised', 'a promis'); d1.cls('on'); }
            D(d2, 2, 'promised', 'a promis'); d2.cls('on');
            await Promise.all([s.fly(d1, co, no ? { en: 'no', fr: 'non' } : { en: 'yes', fr: 'oui' }, 600), s.fly(d2, co, { en: 'yes', fr: 'oui' }, 600)]);
          };
          const held = () => s.say({ en: 'Database 1 is still in doubt and holds its locks. Only the coordinator can free it. Restart it.', fr: 'La base 1 est toujours en suspens et garde ses verrous. Seul le coordinateur peut la libérer. Redémarrez-le.' });
          start();
          s.say({ en: 'One transaction touches two databases. Both must commit, or neither.', fr: 'Une transaction touche deux bases. Les deux doivent valider, ou aucune.' });
          s.button({ en: 'Commit', fr: 'Valider' }, async () => {
            if (stuck) return held();
            start(); await ask(); C('writes: yes', 'note : oui');
            s.say({ en: '**Phase 2.** The decision is written down, then announced.', fr: '**Phase 2.** La décision est notée, puis annoncée.' });
            await both('commit'); [d1, d2].forEach((o, i) => { o.cls('on', false).cls('good'); D(o, i + 1, 'committed', 'a validé'); });
            s.say({ en: 'Two promises, one written decision, two commits. All or nothing: here, all.', fr: 'Deux promesses, une décision écrite, deux validations. Tout ou rien : ici, tout.' });
          });
          s.button({ en: 'One database says no', fr: 'Une base dit non' }, async () => {
            if (stuck) return held();
            start(); await ask(true); C('writes: no', 'note : non'); await both({ en: 'abort', fr: 'annuler' });
            [d1, d2].forEach((o, i) => { o.cls('on', false); D(o, i + 1, 'aborted', 'a annulé'); });
            s.say({ en: 'A single no is enough: everybody aborts. Nothing is half done.', fr: 'Un seul non suffit : tout le monde annule. Rien n’est à moitié fait.' });
          });
          s.button({ en: 'Crash the coordinator', fr: 'Faire tomber le coordinateur' }, async () => {
            if (stuck) return held();
            start(); await ask(); C('writes: yes', 'note : oui'); await s.fly(co, d2, 'commit', 600); d2.cls('on', false).cls('good'); D(d2, 2, 'committed', 'a validé');
            stuck = true; C('crashed', 'en panne'); co.cls('bad').cls('off'); d1.cls('on', false).cls('bad'); D(d1, 1, 'in doubt', 'en suspens');
            s.say({ en: 'It told database 2 to commit, then crashed. Database 1 promised and heard nothing. It cannot commit, cannot abort, and **its rows stay locked**.', fr: 'Il a dit à la base 2 de valider, puis il est tombé. La base 1 a promis et n’entend rien. Elle ne peut ni valider ni annuler, et **ses lignes restent verrouillées**.' });
          });
          s.button({ en: 'Restart it', fr: 'Le redémarrer' }, async () => {
            if (!stuck) return s.say({ en: 'The coordinator is running.', fr: 'Le coordinateur fonctionne.' });
            co.cls('bad', false).cls('off', false); C('reads its log', 'lit son journal'); await s.wait(700); await s.fly(co, d1, 'commit', 700);
            stuck = false; d1.cls('bad', false).cls('good'); D(d1, 1, 'committed', 'a validé');
            s.say({ en: 'The decision was in its log on disk. It repeats it, and database 1 is free at last.', fr: 'La décision était dans son journal sur disque. Il la répète, et la base 1 est enfin libérée.' });
          });
        },
      },
      quiz: {
        q: { en: 'A database voted yes, then the coordinator vanished. Can it abort after a timeout?', fr: 'Une base a voté oui, puis le coordinateur a disparu. Peut-elle annuler après un délai ?' },
        options: [{ en: 'Yes, a timeout means the transaction failed', fr: 'Oui, un délai dépassé signifie que la transaction a échoué' }, { en: 'No, another database may already have committed', fr: 'Non, une autre base a peut-être déjà validé' }, { en: 'Yes, if it releases its locks', fr: 'Oui, si elle libère ses verrous' }],
        answer: 1,
        why: { en: 'By voting yes it gave up the right to decide alone. Aborting could leave it inconsistent with a database that committed.', fr: 'En votant oui, elle a renoncé à décider seule. Annuler pourrait la rendre incohérente avec une base qui a validé.' },
      },
      cards: [
        { id: 'phases', q: { en: 'What are the two phases of 2PC?', fr: 'Quelles sont les deux phases du 2PC ?' }, a: { en: 'Prepare: ask every participant if it can commit. Then commit if all said yes, otherwise abort everywhere.', fr: 'Préparer : demander à chaque participant s’il peut valider. Puis valider si tous ont dit oui, sinon annuler partout.' } },
        { id: 'stuck', q: { en: 'Why is 2PC called a blocking protocol?', fr: 'Pourquoi dit-on que le 2PC est bloquant ?' }, a: { en: 'If the coordinator fails after the yes votes, participants must wait for it to come back, holding their locks.', fr: 'Si le coordinateur tombe après les votes « oui », les participants doivent attendre son retour, en gardant leurs verrous.' } },
        { id: 'heuristic', q: { en: 'What does a “heuristic decision” really mean?', fr: 'Que cache l’expression « décision heuristique » ?' }, a: { en: 'A stuck participant decides alone, probably breaking atomicity. It is for catastrophes only.', fr: 'Un participant bloqué décide seul, et casse probablement l’atomicité. C’est réservé aux catastrophes.' } },
      ],
    },
    {
      id: 'agree-by-majority', p: [364, 369],
      parent: 'two-phase-commit', link: { en: 'to avoid getting stuck', fr: 'pour ne plus rester bloqué' },
      title: { en: 'Consensus: a majority decides, and it stays decided', fr: 'Consensus : une majorité décide, et c’est définitif' },
      line: {
        en: 'Unlike two-phase commit, it does not need everybody. More than half is enough, so the group survives losing some nodes.',
        fr: 'Contrairement à la validation en deux phases, il n’a pas besoin de tout le monde. Plus de la moitié suffit : le groupe survit donc à la perte de quelques nœuds.',
      },
      story: {
        en: ['Five pirates must choose where to sail. They elect a captain for voyage number 1. The captain proposes an island and needs three hands in the air. Three hands, and it is settled for good.',
          'The captain falls overboard. The four others elect a new one, for voyage number **2**.',
          'The first captain climbs back aboard and shouts orders “for voyage 1”. The crew answers: “We are at 2.” The higher number wins, and he takes an oar like everyone else.'],
        fr: ['Cinq pirates doivent choisir leur cap. Ils élisent un capitaine pour le voyage numéro 1. Il propose une île et a besoin de trois mains levées. Trois mains, et c’est décidé pour de bon.',
          'Le capitaine tombe à l’eau. Les quatre autres en élisent un nouveau, pour le voyage numéro **2**.',
          'Le premier capitaine remonte à bord et crie des ordres « pour le voyage 1 ». L’équipage répond : « Nous en sommes au 2. » Le plus grand numéro l’emporte, et il prend une rame comme les autres.'],
      },
      terms: ['consensus', 'flp-result', 'epoch-number', 'majority-quorum', 'safety-liveness'],
      ideas: [
        { group: { en: 'What it means', fr: 'Ce que c’est' }, p: 365,
          label: { en: 'Four promises', fr: 'Quatre promesses' },
          text: { en: 'Nobody decides differently. Nobody decides twice. The value was proposed by someone. And every node that has not crashed decides in the end.', fr: 'Personne ne décide autre chose. Personne ne décide deux fois. La valeur a été proposée par quelqu’un. Et tout nœud qui n’est pas tombé finit par décider.' },
          quote: { en: 'everyone decides on the same outcome, and once you have decided, you cannot change your mind', fr: 'tout le monde décide de la même issue, et une fois décidé, on ne peut plus changer d’avis' } },
        { group: { en: 'What it means', fr: 'Ce que c’est' }, p: 353,
          label: { en: 'Impossible in theory, fine in practice', fr: 'Impossible en théorie, faisable en pratique' },
          text: { en: 'The FLP proof says no algorithm always succeeds if nodes may crash. It forbids clocks. Allow timeouts, or even random numbers, and it can be solved.', fr: 'La preuve FLP dit qu’aucun algorithme ne réussit toujours si des nœuds peuvent tomber. Elle interdit les horloges. Autorisez les délais d’attente, ou même le hasard, et c’est possible.' },
          quote: { en: 'distributed systems can usually achieve consensus in practice', fr: 'les systèmes distribués arrivent en général au consensus en pratique' } },
        { group: { en: 'How it works', fr: 'Comment cela marche' }, p: 368,
          label: { en: 'One leader per epoch', fr: 'Un leader par époque' },
          text: { en: 'If the leader seems dead, the nodes vote and the number goes up. If two leaders clash, the higher number wins. Raft calls it a term, Paxos a ballot.', fr: 'Si le leader semble mort, les nœuds votent et le numéro augmente. Si deux leaders s’opposent, le plus grand numéro l’emporte. Raft parle de term, Paxos de ballot.' },
          quote: { en: 'guarantee that within each epoch, the leader is unique', fr: 'garantir que le leader est unique au sein de chaque époque' } },
        { group: { en: 'How it works', fr: 'Comment cela marche' }, p: 368,
          label: { en: 'Two votes that overlap', fr: 'Deux votes qui se recoupent' },
          text: { en: 'A majority elects the leader, and a majority approves each decision. At least one node is in both, so a leader learns if it has been replaced.', fr: 'Une majorité élit le leader, et une majorité approuve chaque décision. Au moins un nœud est dans les deux : un leader apprend donc s’il a été remplacé.' },
          quote: { en: 'at least one of the nodes that voted for it must have also participated in the most recent leader election', fr: 'au moins un des nœuds qui ont voté pour doit aussi avoir participé à la dernière élection du leader' } },
        { group: { en: 'What it costs', fr: 'Ce que cela coûte' }, p: 369,
          label: { en: 'Three nodes for one failure', fr: 'Trois nœuds pour une panne' },
          text: { en: 'Five for two. Votes work like synchronous replication, which slows things down, so many people accept some risk of loss instead.', fr: 'Cinq pour deux. Les votes agissent comme une réplication synchrone, ce qui ralentit : beaucoup préfèrent accepter un certain risque de perte.' },
          quote: { en: 'Consensus systems always require a strict majority to operate.', fr: 'Les systèmes de consensus ont toujours besoin d’une majorité stricte pour fonctionner.' } },
        { group: { en: 'What it costs', fr: 'Ce que cela coûte' }, p: 369,
          label: { en: 'A shaky network means endless elections', fr: 'Réseau instable, élections sans fin' },
          text: { en: 'Timeouts can accuse a healthy leader. Decisions stay correct, but time goes into voting rather than work. Raft can be caught in a loop by one unreliable link.', fr: 'Les délais d’attente peuvent accuser un leader en bonne santé. Les décisions restent justes, mais on passe son temps à voter plutôt qu’à travailler. Un seul lien instable peut faire tourner Raft en rond.' },
          quote: { en: 'frequent leader elections result in terrible performance', fr: 'des élections de leader fréquentes donnent des performances désastreuses' } },
      ],
      scene: {
        title: { en: 'Five nodes that must agree', fr: 'Cinq nœuds qui doivent se mettre d’accord' },
        setup(s) {
          const pos = [[134, 8], [262, 72], [214, 176], [54, 176], [6, 72]];
          const n = pos.map(([x, y]) => s.box(x, y, 92, 48)), mid = s.text(180, 112, '');
          n.forEach((a, i) => s.line(a, n[(i + 1) % 5]));
          const up = [1, 1, 1, 1, 1]; let lead = 0, epoch = 1, made = 0, lastLead = -1;
          const count = () => up.filter(Boolean).length;
          const paint = () => {
            n.forEach((o, i) => o.say({ en: `Node ${i + 1}\n${!up[i] ? 'down' : i === lead ? 'leader' : '.'}`.replace('\n.', ''), fr: `Nœud ${i + 1}\n${!up[i] ? 'en panne' : i === lead ? 'leader' : '.'}`.replace('\n.', '') }).cls('on', i === lead).cls('off', !up[i]).cls('good', false).cls('bad', false));
            mid.say({ en: `Epoch ${epoch}\nDecisions: ${made}`, fr: `Époque ${epoch}\nDécisions : ${made}` });
          };
          paint();
          s.say({ en: 'Node 1 leads. Decide something, then break nodes. How many can you lose?', fr: 'Le nœud 1 dirige. Décidez quelque chose, puis cassez des nœuds. Combien pouvez-vous en perdre ?' });
          const noMajority = () => s.say({ en: `Only ${count()} of 5 left. No majority: **no progress**, and no wrong decision either.`, fr: `Il n’en reste que ${count()} sur 5. Pas de majorité : **on n’avance plus**, mais aucune décision fausse non plus.` });
          s.button({ en: 'Decide', fr: 'Décider' }, async () => {
            if (count() < 3) return noMajority();
            if (lead < 0) return s.say({ en: 'No leader to propose anything. Hold an election first.', fr: 'Pas de leader pour proposer. Faites d’abord une élection.' });
            const others = n.filter((o, i) => up[i] && i !== lead);
            await Promise.all(others.map(o => s.fly(n[lead], o, { en: 'vote?', fr: 'vote ?' }, 700))); others.forEach(o => o.cls('good')); await Promise.all(others.map(o => s.fly(o, n[lead], { en: 'yes', fr: 'oui' }, 600)));
            made++; paint(); s.say({ en: `${count()} votes out of 5, the leader’s included. At least 3 were needed: **decided**, for good.`, fr: `${count()} voix sur 5, celle du leader comprise. Il en fallait au moins 3 : **décidé**, définitivement.` });
          });
          s.button({ en: 'Crash a node', fr: 'Casser un nœud' }, async () => {
            const i = lead >= 0 ? lead : up.indexOf(1); if (i < 0) return s.say({ en: 'All nodes are down.', fr: 'Tous les nœuds sont en panne.' });
            up[i] = 0; if (i === lead) { lead = -1; lastLead = i; } paint();
            if (count() < 3) noMajority(); else s.say({ en: `Node ${i + 1} is gone. ${count()} remain, still a majority. They can elect a new leader.`, fr: `Le nœud ${i + 1} a disparu. Il en reste ${count()}, encore une majorité. Ils peuvent élire un nouveau leader.` });
          });
          s.button({ en: 'Hold an election', fr: 'Faire une élection' }, async () => {
            if (count() < 3) return noMajority();
            if (lead >= 0) return s.say({ en: 'There is already a leader for this epoch, and there can be only one.', fr: 'Il y a déjà un leader pour cette époque, et il ne peut y en avoir qu’un.' });
            const c = up.indexOf(1); await Promise.all(n.map((o, i) => up[i] && i !== c ? s.fly(o, n[c], 'vote', 800) : 0));
            lead = c; epoch++; paint(); s.say({ en: `A majority chose node ${c + 1}. The epoch number rises to ${epoch}.`, fr: `Une majorité a choisi le nœud ${c + 1}. Le numéro d’époque passe à ${epoch}.` });
          });
          s.button({ en: 'A lost node returns', fr: 'Un nœud perdu revient' }, async () => {
            const i = lastLead >= 0 && !up[lastLead] ? lastLead : up.indexOf(0); if (i < 0) return s.say({ en: 'Nobody is missing.', fr: 'Il ne manque personne.' });
            up[i] = 1; const wasLead = i === lastLead; lastLead = -1; paint();
            if (wasLead && lead >= 0) { n[i].cls('bad').say({ en: `Node ${i + 1}\nleader?`, fr: `Nœud ${i + 1}\nleader ?` }); await s.fly(n[i], n[lead], { en: 'old epoch', fr: 'ancienne' }, 900); await s.fly(n[lead], n[i], { en: 'no', fr: 'non' }, 700); paint();
              return s.say({ en: `Node ${i + 1} still thought it was leader, with an older epoch. The higher number, ${epoch}, wins. It follows.`, fr: `Le nœud ${i + 1} se croyait encore leader, avec une époque plus ancienne. Le plus grand numéro, ${epoch}, l’emporte. Il suit.` }); }
            s.say({ en: `Node ${i + 1} is back. ${count()} nodes of 5 are up.`, fr: `Le nœud ${i + 1} est revenu. ${count()} nœuds sur 5 fonctionnent.` });
          });
        },
      },
      quiz: {
        q: { en: 'You want to survive two failed nodes. How many nodes does a consensus system need at least?', fr: 'Vous voulez survivre à deux nœuds en panne. Combien de nœuds faut-il au minimum dans un système de consensus ?' },
        options: [{ en: 'Three', fr: 'Trois' }, { en: 'Four', fr: 'Quatre' }, { en: 'Five', fr: 'Cinq' }],
        answer: 2,
        why: { en: 'With five, the three that remain are still a majority. With four, the two that remain are not.', fr: 'Avec cinq, les trois qui restent forment encore une majorité. Avec quatre, les deux qui restent, non.' },
      },
      cards: [
        { id: 'vs-2pc', q: { en: 'What are the biggest differences between consensus and 2PC?', fr: 'Quelles sont les plus grandes différences entre le consensus et le 2PC ?' }, a: { en: 'Consensus elects its leader and needs only a majority. 2PC needs a yes from everyone, and its coordinator is not elected.', fr: 'Le consensus élit son leader et n’a besoin que d’une majorité. Le 2PC a besoin du oui de tous, et son coordinateur n’est pas élu.' } },
        { id: 'epoch', q: { en: 'An old leader wakes up and gives orders. What stops it?', fr: 'Un ancien leader se réveille et donne des ordres. Qu’est-ce qui l’arrête ?' }, a: { en: 'The epoch number. Nodes that know of a higher epoch refuse to vote for it.', fr: 'Le numéro d’époque. Les nœuds qui en connaissent un plus grand refusent de voter pour lui.' } },
        { id: 'no-majority', q: { en: 'What happens when a consensus system loses its majority?', fr: 'Que se passe-t-il quand un système de consensus perd sa majorité ?' }, a: { en: 'It stops making progress. In most implementations, it still never makes a wrong decision.', fr: 'Il n’avance plus. Dans la plupart des implémentations, il ne prend toujours pas de décision fausse.' } },
      ],
    },
    {
      id: 'zookeeper-coordination', p: [370, 375],
      parent: 'agree-by-majority', link: { en: 'ready to use, in ZooKeeper', fr: 'prêt à l’emploi, dans ZooKeeper' },
      title: { en: 'Borrow consensus instead of writing it', fr: 'Empruntez le consensus au lieu de l’écrire' },
      line: {
        en: 'ZooKeeper and etcd do the hard part for you: a few nodes that agree, and many clients that lean on them.',
        fr: 'ZooKeeper et etcd font le plus dur à votre place : quelques nœuds qui s’accordent, et de nombreux clients qui s’appuient sur eux.',
      },
      story: {
        en: ['A big school has one microphone and hundreds of children. Letting everyone vote on each turn would take all day.',
          'So three trusted caretakers keep the register. You ask them for the microphone. They write your name down. You wave every minute to show that you are still there.',
          'If you stop waving, they cross you out and tell the child who was waiting. **You never had to organise a vote.**'],
        fr: ['Une grande école a un seul micro et des centaines d’enfants. Faire voter tout le monde à chaque tour prendrait la journée.',
          'Trois gardiens de confiance tiennent donc le registre. Vous leur demandez le micro. Ils notent votre nom. Vous faites signe chaque minute pour montrer que vous êtes toujours là.',
          'Si vous ne faites plus signe, ils vous rayent et préviennent l’enfant qui attendait. **Vous n’avez jamais eu à organiser de vote.**'],
      },
      terms: ['ephemeral-node', 'service-registry', 'membership-service', 'consensus', 'lease', 'fencing-token'],
      ideas: [
        { group: { en: 'What it offers', fr: 'Ce que cela offre' }, p: 370,
          label: { en: 'A lock that only one can take', fr: 'Un verrou qu’un seul peut prendre' },
          text: { en: 'An atomic compare-and-set gives the lock to a single client, even if a node fails. Every operation gets a rising number, ready to use as a fencing token.', fr: 'Un compare-and-set atomique donne le verrou à un seul client, même si un nœud tombe. Chaque opération reçoit un numéro croissant, prêt à servir de jeton de clôture.' },
          quote: { en: 'if several nodes concurrently try to perform the same operation, only one of them will succeed', fr: 'si plusieurs nœuds tentent la même opération en même temps, un seul réussira' } },
        { group: { en: 'What it offers', fr: 'Ce que cela offre' }, p: 371,
          label: { en: 'Heartbeats and notifications', fr: 'Battements de cœur et notifications' },
          text: { en: 'If a client falls silent for too long, its session dies and its locks can be released. Others can be told at once, without asking again and again.', fr: 'Si un client se tait trop longtemps, sa session meurt et ses verrous peuvent être libérés. Les autres peuvent être prévenus, sans redemander sans cesse.' },
          quote: { en: 'if the heartbeats cease for a duration that is longer than the session timeout, ZooKeeper declares the session to be dead', fr: 'si les battements cessent plus longtemps que le délai de session, ZooKeeper déclare la session morte' } },
        { group: { en: 'When to use it', fr: 'Quand l’utiliser' }, p: [370, 371],
          label: { en: 'Choose a leader, share out the work', fr: 'Choisir un leader, répartir le travail' },
          text: { en: 'Pick one instance among several, or decide which partition goes to which node, and recover without human help. HBase, Hadoop YARN, OpenStack Nova and Kafka all rely on ZooKeeper.', fr: 'Choisir une instance parmi plusieurs, ou décider quelle partition va sur quel nœud, et se rétablir sans aide humaine. HBase, Hadoop YARN, OpenStack Nova et Kafka s’appuient tous sur ZooKeeper.' },
          quote: { en: 'this approach allows the application to automatically recover from faults without human intervention', fr: 'cette approche permet à l’application de se remettre des défauts automatiquement, sans intervention humaine' } },
        { group: { en: 'When to use it', fr: 'Quand l’utiliser' }, p: 372,
          label: { en: 'Small, slow-changing facts', fr: 'De petites informations qui changent peu' },
          text: { en: '“Node X leads partition 7” may change every few minutes or hours. Fast-changing application data belongs elsewhere. A fixed group, usually three or five nodes, votes for all the clients.', fr: '« Le nœud X dirige la partition 7 » change au fil des minutes ou des heures. Les données de l’application qui bougent vite n’ont rien à y faire. Un groupe fixe, en général trois ou cinq nœuds, vote pour tous les clients.' },
          quote: { en: 'ZooKeeper provides a way of “outsourcing” some of the work of coordinating nodes', fr: 'ZooKeeper offre un moyen de « sous-traiter » une partie du travail de coordination des nœuds' } },
        { group: { en: 'When not to', fr: 'Quand s’en passer' }, p: 372,
          label: { en: 'Finding an address may not need it', fr: 'Trouver une adresse peut s’en passer' },
          text: { en: 'It is often used to find services. DNS has done that job for ages with slightly stale answers, and that is usually fine. Being available matters more.', fr: 'On l’utilise souvent pour trouver des services. Le DNS le fait depuis longtemps avec des réponses un peu périmées, et c’est en général sans gravité. Être disponible compte davantage.' },
          quote: { en: 'it is less clear whether service discovery actually requires consensus', fr: 'il est moins évident que la découverte de services ait vraiment besoin de consensus' } },
        { group: { en: 'When not to', fr: 'Quand s’en passer' }, p: 375,
          label: { en: 'Many systems live without consensus', fr: 'Beaucoup de systèmes vivent sans consensus' },
          text: { en: 'Leaderless and multi-leader systems typically accept conflicts instead. But if you need a unique winner that survives faults, use a proven tool rather than your own algorithm.', fr: 'Les systèmes sans leader ou à plusieurs leaders acceptent en général les conflits. Mais s’il vous faut un gagnant unique malgré les pannes, prenez un outil éprouvé plutôt que votre propre algorithme.' },
          quote: { en: 'not every system necessarily requires consensus', fr: 'tous les systèmes n’ont pas forcément besoin de consensus' } },
      ],
      scene: {
        title: { en: 'A lock that frees itself when its owner dies', fr: 'Un verrou qui se libère quand son propriétaire meurt' },
        setup(s) {
          const zk = s.box(108, 12, 144, 48, { en: 'ZooKeeper\n3 or 5 nodes', fr: 'ZooKeeper\n3 ou 5 nœuds' }), key = s.box(116, 86, 128, 46, { en: 'Leader:\nnobody', fr: 'Leader :\npersonne' }, 'off');
          const a = s.box(10, 172, 116, 52, { en: 'Worker A', fr: 'Service A' }), b = s.box(234, 172, 116, 52, { en: 'Worker B', fr: 'Service B' });
          s.line(zk, key); s.line(a, key); s.line(b, key);
          s.steps([
            { say: { en: 'Workers A and B both want to be leader. They ask at the same time. **Only one succeeds.**', fr: 'Les services A et B veulent être leader. Ils demandent en même temps. **Un seul réussit.**' }, run: async () => { await Promise.all([s.fly(a, key, { en: 'me!', fr: 'moi !' }, 900), s.fly(b, key, { en: 'me!', fr: 'moi !' }, 1100)]); key.cls('off', false).cls('good').say({ en: 'Leader: A\nnumber 33', fr: 'Leader : A\nnuméro 33' }); a.cls('on').say({ en: 'Worker A\nleader', fr: 'Service A\nleader' }); await s.fly(key, b, { en: 'no', fr: 'non' }, 700); } },
            { say: { en: 'A sends regular heartbeats: “still here”. B does not keep asking. It **watches** the entry.', fr: 'A envoie des battements réguliers : « toujours là ». B ne redemande pas sans cesse. Il **surveille** l’entrée.' }, run: async () => { b.say({ en: 'Worker B\nwatching', fr: 'Service B\nsurveille' }); for (let i = 0; i < 3; i++) await s.fly(a, key, 'ok', 550); } },
            { say: { en: 'A crashes. The heartbeats stop. ZooKeeper waits for the session timeout...', fr: 'A tombe en panne. Les battements s’arrêtent. ZooKeeper attend la fin du délai de session...' }, run: async () => { a.cls('on', false).cls('bad').cls('off').say({ en: 'Worker A\ncrashed', fr: 'Service A\nen panne' }); await s.wait(1200); } },
            { say: { en: '...then declares the session dead. The entry was **ephemeral**, so it disappears. The lock is free and B is told.', fr: '...puis déclare la session morte. L’entrée était **éphémère** : elle disparaît. Le verrou est libre et B est prévenu.' }, run: async () => { key.cls('good', false).cls('off').say({ en: 'Leader:\nnobody', fr: 'Leader :\npersonne' }); await s.fly(key, b, { en: 'changed!', fr: 'changé !' }, 900); } },
            { say: { en: 'B takes the lock with a **higher number**. If A ever wakes up with number 33, a storage that checks fencing tokens will refuse it. (Sample numbers.)', fr: 'B prend le verrou avec un **numéro plus grand**. Si A se réveille avec le numéro 33, un stockage qui vérifie les jetons le refusera. (Numéros d’exemple.)' }, run: async () => { await s.fly(b, key, { en: 'me!', fr: 'moi !' }, 800); key.cls('off', false).cls('good').say({ en: 'Leader: B\nnumber 34', fr: 'Leader : B\nnuméro 34' }); b.cls('on').say({ en: 'Worker B\nleader', fr: 'Service B\nleader' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Which of these belongs in ZooKeeper?', fr: 'Laquelle de ces données a sa place dans ZooKeeper ?' },
        options: [{ en: 'Which node leads partition 7', fr: 'Quel nœud dirige la partition 7' }, { en: 'A page-view counter updated thousands of times a second', fr: 'Un compteur de pages vues mis à jour des milliers de fois par seconde' }, { en: 'All your customers’ photos', fr: 'Toutes les photos de vos clients' }],
        answer: 0,
        why: { en: 'It is meant for small amounts of slow-changing coordination data that fit in memory.', fr: 'Il est fait pour de petites données de coordination, qui changent lentement et tiennent en mémoire.' },
      },
      cards: [
        { id: 'features', q: { en: 'What does ZooKeeper give you besides an atomic lock?', fr: 'Que vous donne ZooKeeper en plus d’un verrou atomique ?' }, a: { en: 'Operations in a total order, failure detection by heartbeats, and notifications of changes.', fr: 'Des opérations dans un ordre total, la détection des pannes par battements et des notifications de changement.' } },
        { id: 'few-voters', q: { en: 'You have thousands of nodes. Why do only three or five vote?', fr: 'Vous avez des milliers de nœuds. Pourquoi seuls trois ou cinq votent-ils ?' }, a: { en: 'Majority votes over thousands would be terribly inefficient. A small fixed group votes and serves many clients.', fr: 'Des votes à la majorité sur des milliers de nœuds seraient très inefficaces. Un petit groupe fixe vote et sert beaucoup de clients.' } },
        { id: 'leader-gone', q: { en: 'A single leader fails. What are the three ways out?', fr: 'Un leader unique tombe. Quelles sont les trois issues ?' }, a: { en: 'Wait for it to recover, have a human choose a new one, or let a consensus algorithm choose automatically.', fr: 'Attendre son retour, laisser un humain en choisir un autre, ou laisser un algorithme de consensus choisir automatiquement.' } },
      ],
    },
  ],
});
