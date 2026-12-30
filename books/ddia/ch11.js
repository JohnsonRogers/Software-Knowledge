chapter('ddia', {
  id: 'ch11', n: 11, p: [439, 488],
  title: { en: 'Stream processing', fr: 'Le traitement de flux (streaming)' },
  line: {
    en: 'Data never stops arriving. Instead of waiting for the end of the day, handle each event soon after it happens.',
    fr: 'Les données n’arrêtent jamais d’arriver. Au lieu d’attendre la fin de la journée, traitez chaque événement peu après son arrivée.',
  },
  story: {
    en: ['Chapter 10 worked on a pile of data that had an end. Real life has no end: your users did things yesterday, are doing things now, and will be back tomorrow.',
      'So how do you carry a river of events without spilling any? How does a database become a river too? And what does “the last five minutes” mean when some events **arrive late**? This chapter answers in that order.'],
    fr: ['Le chapitre 10 travaillait sur un tas de données qui avait une fin. La vraie vie n’en a pas : vos utilisateurs ont agi hier, agissent maintenant et reviendront demain.',
      'Alors, comment transporter une rivière d’événements sans en renverser ? Comment une base de données devient-elle aussi une rivière ? Et que veut dire « les cinq dernières minutes » quand certains événements **arrivent en retard** ? Ce chapitre répond dans cet ordre.'],
  },
  terms: [
    { id: 'event-stream', p: 440, name: { en: 'event stream', fr: 'flux d’événements' }, def: {
      en: 'Data that becomes available bit by bit over time, with no end in sight.',
      fr: 'Des données qui deviennent disponibles petit à petit, sans fin prévue.' } },
    { id: 'event-record', p: 440, name: { en: 'event', fr: 'événement' }, def: {
      en: 'A small record, never changed afterwards, of something that happened at some moment: a click, a purchase, a sensor reading.',
      fr: 'Un petit enregistrement, jamais modifié ensuite, d’une chose arrivée à un moment donné : un clic, un achat, une mesure de capteur.' } },
    { id: 'producer-consumer', p: 440, name: { en: 'producer and consumer', fr: 'producteur et consommateur' }, def: {
      en: 'The producer creates an event once. One or more consumers may then process it.',
      fr: 'Le producteur crée un événement une seule fois. Un ou plusieurs consommateurs peuvent ensuite le traiter.' } },
    { id: 'event-topic', p: 441, name: { en: 'topic', fr: 'topic (sujet)' }, def: {
      en: 'A named group of related events, a bit like a filename for a stream.',
      fr: 'Un groupe nommé d’événements liés, un peu comme un nom de fichier pour un flux.' } },
    { id: 'stream-backpressure', p: 441, name: { en: 'backpressure', fr: 'contre-pression (backpressure)' }, def: {
      en: 'Making the sender wait when the receiver cannot keep up.',
      fr: 'Faire attendre l’émetteur quand le récepteur ne suit plus.' } },
    { id: 'load-balancing-consumers', p: 444, name: { en: 'load balancing (of messages)', fr: 'répartition des messages (load balancing)' }, def: {
      en: 'Each message goes to only one of the consumers, so they share the work.',
      fr: 'Chaque message va à un seul des consommateurs : ils se partagent le travail.' } },
    { id: 'message-acknowledgment', p: 445, name: { en: 'acknowledgment', fr: 'acquittement (ack)' }, def: {
      en: 'A consumer’s explicit “I have finished with this message”, so that the broker can remove it.',
      fr: 'Le « j’ai fini avec ce message » explicite du consommateur, pour que le broker puisse l’enlever.' } },
    { id: 'log-based-broker', p: [447, 448], name: { en: 'log-based message broker', fr: 'broker fondé sur un journal (log)' }, def: {
      en: 'A broker that appends every message to a file and lets consumers read it in order. Reading deletes nothing. Kafka is one.',
      fr: 'Un broker qui ajoute chaque message à la fin d’un fichier et laisse les consommateurs le lire dans l’ordre. Lire n’efface rien. Kafka en est un.' } },
    { id: 'consumer-offset', p: [447, 449], name: { en: 'offset', fr: 'offset (position)' }, def: {
      en: 'The number of a message in its partition. A consumer’s offset is a bookmark: everything before it is already processed.',
      fr: 'Le numéro d’un message dans sa partition. L’offset d’un consommateur est un marque-page : tout ce qui précède est déjà traité.' } },
    { id: 'dual-writes', p: 452, name: { en: 'dual writes', fr: 'double écriture' }, def: {
      en: 'Application code that writes the same change to several systems itself, such as a database and then a search index.',
      fr: 'Du code applicatif qui écrit lui-même le même changement dans plusieurs systèmes, comme une base puis un index de recherche.' } },
    { id: 'change-data-capture', p: 454, name: { en: 'change data capture (CDC)', fr: 'capture des changements (CDC)' }, def: {
      en: 'Watching every change written to a database and passing it on in a form other systems can copy.',
      fr: 'Observer chaque changement écrit dans une base et le transmettre sous une forme que d’autres systèmes peuvent recopier.' } },
    { id: 'changelog-compaction', p: 456, name: { en: 'log compaction (of a change stream)', fr: 'compaction du journal des changements' }, def: {
      en: 'Keeping only the newest record for each key, so the log still holds a full copy of the data without its whole history.',
      fr: 'Ne garder que l’enregistrement le plus récent de chaque clé : le journal contient encore une copie complète des données, sans toute l’histoire.' } },
    { id: 'event-sourcing', p: 457, name: { en: 'event sourcing', fr: 'event sourcing' }, def: {
      en: 'Building an application on a log of unchanging events that say what users did, and working out the current state from them.',
      fr: 'Bâtir une application sur un journal d’événements immuables qui disent ce que les utilisateurs ont fait, et en déduire l’état actuel.' } },
    { id: 'command-request', p: 459, name: { en: 'command', fr: 'commande (command)' }, def: {
      en: 'A user’s request that can still be refused. Once checked and accepted, it becomes an event.',
      fr: 'La demande d’un utilisateur, qui peut encore être refusée. Une fois vérifiée et acceptée, elle devient un événement.' } },
    { id: 'cqrs', p: 462, name: { en: 'CQRS', fr: 'CQRS' }, def: {
      en: 'Command query responsibility segregation: saving data in one form and reading it in other forms made for reading.',
      fr: 'Command query responsibility segregation : enregistrer les données sous une forme et les lire sous d’autres, faites pour la lecture.' } },
    { id: 'complex-event-processing', p: 465, name: { en: 'complex event processing (CEP)', fr: 'traitement d’événements complexes (CEP)' }, def: {
      en: 'Storing rules that describe patterns of events, and raising an alert when the stream matches one.',
      fr: 'Enregistrer des règles qui décrivent des suites d’événements, et prévenir quand le flux correspond à l’une d’elles.' } },
    { id: 'event-time', p: [468, 469], name: { en: 'event time', fr: 'temps de l’événement (event time)' }, def: {
      en: 'The moment something really happened, as written in the event.',
      fr: 'Le moment où une chose est vraiment arrivée, tel qu’écrit dans l’événement.' } },
    { id: 'processing-time', p: 469, name: { en: 'processing time', fr: 'temps de traitement (processing time)' }, def: {
      en: 'The moment the machine handles the event, read from its own clock.',
      fr: 'Le moment où la machine traite l’événement, lu sur sa propre horloge.' } },
    { id: 'straggler-event', p: 470, name: { en: 'straggler', fr: 'retardataire (straggler)' }, def: {
      en: 'An event that arrives after its time window was declared complete.',
      fr: 'Un événement qui arrive après que sa fenêtre de temps a été déclarée complète.' } },
    { id: 'time-window', p: [466, 472], name: { en: 'window', fr: 'fenêtre' }, def: {
      en: 'The stretch of time over which you count or average events. It can be tumbling, hopping, sliding or a session.',
      fr: 'La durée sur laquelle on compte ou moyenne des événements. Elle peut être fixe (tumbling), à sauts (hopping), glissante (sliding) ou de session.' } },
    { id: 'stream-enrichment', p: 474, name: { en: 'enrichment (stream-table join)', fr: 'enrichissement (jointure flux-table)' }, def: {
      en: 'Adding information from a database to each event, such as the profile of the user who clicked.',
      fr: 'Ajouter à chaque événement des informations d’une base, comme le profil de l’utilisateur qui a cliqué.' } },
    { id: 'exactly-once-semantics', p: 476, name: { en: 'exactly-once (effectively-once)', fr: 'exactly-once (exactement une fois)' }, def: {
      en: 'The visible result is as if every record was processed once, even if some were in fact processed again after a crash.',
      fr: 'Le résultat visible est le même que si chaque enregistrement avait été traité une seule fois, même si certains l’ont été à nouveau après une panne.' } },
    { id: 'microbatching', p: 477, name: { en: 'microbatching', fr: 'microbatching' }, def: {
      en: 'Cutting the stream into small blocks, typically of about one second, and treating each like a tiny batch job.',
      fr: 'Découper le flux en petits blocs, en général d’environ une seconde, et traiter chacun comme un mini-batch.' } },
    { id: 'idempotent-operation', p: 478, name: { en: 'idempotent', fr: 'idempotent' }, def: {
      en: 'Said of an operation you can repeat with the same effect as doing it once. Setting a value is; adding one is not.',
      fr: 'Se dit d’une opération que l’on peut répéter avec le même effet qu’une seule fois. Fixer une valeur l’est ; ajouter un ne l’est pas.' } },
  ],
  concepts: [
    {
      id: 'unbounded-events', p: [439, 443],
      link: { en: 'first, carry the events', fr: 'd’abord, transporter les événements' },
      title: { en: 'Data keeps coming, so what if it comes too fast?', fr: 'Les données arrivent sans fin. Et si elles arrivent trop vite ?' },
      line: {
        en: 'Handle events as they happen, and decide in advance what to do when they pile up: **drop, store or slow down**.',
        fr: 'Traitez les événements quand ils arrivent, et décidez à l’avance quoi faire s’ils s’accumulent : **jeter, stocker ou ralentir**.',
      },
      story: {
        en: ['A letterbox is easy: you empty it once a day. But if your friend’s letter says “come to my party this afternoon”, tomorrow is too late.',
          'So the postman rings the bell for every letter. Much better, until the day a hundred letters come at once.',
          'You then have three choices. **Throw some away**, **pile them in the hall**, or **ask the postman to wait**.'],
        fr: ['Une boîte aux lettres, c’est facile : on la vide une fois par jour. Mais si la lettre d’un ami dit « viens à ma fête cet après-midi », demain sera trop tard.',
          'Alors le facteur sonne à chaque lettre. C’est bien mieux, jusqu’au jour où cent lettres arrivent d’un coup.',
          'Vous avez alors trois choix. **En jeter**, **les empiler dans l’entrée**, ou **demander au facteur d’attendre**.'],
      },
      terms: ['event-stream', 'event-record', 'producer-consumer', 'event-topic', 'stream-backpressure'],
      ideas: [
        { group: { en: 'From batches to streams', fr: 'Des lots aux flux' }, p: 439,
          label: { en: 'Most data never ends', fr: 'La plupart des données n’ont pas de fin' },
          text: { en: 'Batch jobs cut time into days or hours, so results arrive a day or an hour late. Stream processing drops the slices and handles every event as it happens.', fr: 'Les batchs découpent le temps en jours ou en heures : les résultats ont donc un jour ou une heure de retard. Le traitement de flux abandonne ces tranches et prend chaque événement quand il se produit.' },
          quote: { en: 'Unless you go out of business, this process never ends', fr: 'À moins de faire faillite, ce processus ne finit jamais' } },
        { group: { en: 'From batches to streams', fr: 'Des lots aux flux' }, p: 440,
          label: { en: 'An event is a small fact', fr: 'Un événement est un petit fait' },
          text: { en: 'It says what happened and usually when. A producer creates it once; several consumers may process it. Related events share a topic.', fr: 'Il dit ce qui s’est passé, et en général quand. Un producteur le crée une fois ; plusieurs consommateurs peuvent le traiter. Les événements liés partagent un topic.' },
          quote: { en: 'immutable object containing the details of something that happened at some point in time', fr: 'un objet immuable contenant les détails d’une chose qui s’est produite à un moment donné' } },
        { group: { en: 'From batches to streams', fr: 'Des lots aux flux' }, p: 441,
          label: { en: 'Do not keep asking, get told', fr: 'Ne demandez pas sans cesse, soyez prévenu' },
          text: { en: 'The more often you ask a database “anything new?”, the more often the answer is no. A messaging system pushes news to consumers instead.', fr: 'Plus vous demandez à une base « du nouveau ? », plus la réponse est souvent non. Un système de messagerie envoie plutôt les nouvelles aux consommateurs.' },
          quote: { en: 'it is better for consumers to be notified when new events appear', fr: 'il vaut mieux que les consommateurs soient prévenus quand de nouveaux événements apparaissent' } },
        { group: { en: 'Two questions to ask', fr: 'Deux questions à poser' }, p: 441,
          label: { en: 'What if producers are too fast?', fr: 'Et si les producteurs vont trop vite ?' },
          text: { en: 'Drop messages, queue them, or make the sender wait (backpressure), as Unix pipes and TCP do. With a queue, ask what happens once it outgrows memory.', fr: 'Jeter des messages, les mettre en file, ou faire attendre l’émetteur (contre-pression), comme les pipes Unix et TCP. Avec une file, demandez ce qui se passe quand elle dépasse la mémoire.' },
          quote: { en: 'the system can drop messages, buffer messages in a queue, or apply backpressure', fr: 'le système peut jeter des messages, les mettre en file d’attente ou appliquer une contre-pression' } },
        { group: { en: 'Two questions to ask', fr: 'Deux questions à poser' }, p: 442,
          label: { en: 'Can you afford to lose some?', fr: 'Pouvez-vous en perdre ?' },
          text: { en: 'One missing temperature reading hardly matters, a new one comes soon. A missing event makes a counter wrong. Never losing any costs speed.', fr: 'Une mesure de température manquante n’est pas grave, une autre arrive bientôt. Un événement manquant fausse un compteur. Ne rien perdre coûte de la vitesse.' },
          quote: { en: 'Whether message loss is acceptable depends very much on the application.', fr: 'Que la perte de messages soit acceptable ou non dépend beaucoup de l’application.' } },
        { group: { en: 'Two questions to ask', fr: 'Deux questions à poser' }, p: 443,
          label: { en: 'Straight from sender to receiver?', fr: 'Directement de l’émetteur au récepteur ?' },
          text: { en: 'UDP multicast, ZeroMQ, StatsD and webhooks need no middleman. They suit their own cases, but someone who is offline may miss messages.', fr: 'Le multicast UDP, ZeroMQ, StatsD et les webhooks se passent d’intermédiaire. Ils conviennent à leurs cas d’usage, mais qui est hors ligne peut rater des messages.' },
          quote: { en: 'they generally assume that producers and consumers are constantly online', fr: 'ils supposent en général que producteurs et consommateurs sont toujours en ligne' } },
      ],
      scene: {
        title: { en: 'A fast producer, a slow consumer, and three ways to cope', fr: 'Un producteur rapide, un consommateur lent, et trois façons de s’en sortir' },
        setup(s) {
          const p = s.box(6, 74, 78, 50, { en: 'Producer', fr: 'Producteur' }), c = s.box(270, 74, 84, 50, { en: 'Consumer', fr: 'Conso.' });
          const slot = [0, 1, 2, 3, 4, 5].map(i => s.box(112 + (2 - i % 3) * 48, i < 3 ? 78 : 26, 40, 40, '', i < 3 ? '' : 'off'));
          const lost = s.text(180, 206, '');
          s.line(p, slot[2]); s.line(slot[0], c);
          s.text(180, 140, { en: 'queue', fr: 'file d’attente' });
          let run = 0;
          const reset = () => { slot.forEach((x, i) => x.say('').cls('on', false).cls('off', i > 2)); lost.say(''); p.say({ en: 'Producer', fr: 'Producteur' }).cls('bad', false); c.say({ en: 'Consumer', fr: 'Conso.' }); };
          const fill = async n => { for (let i = 0; i < n; i++) { await s.fly(p, slot[i], i + 1, 260); slot[i].cls('off', false).cls('on').say(i + 1); } };
          const guard = fn => async () => { if (run) return; run = 1; try { reset(); await fn(); } finally { run = 0; } };
          s.say({ en: 'Six messages arrive quickly. The queue holds three. What should happen to the rest?', fr: 'Six messages arrivent très vite. La file en contient trois. Que faire du reste ?' });
          s.button({ en: 'Drop', fr: 'Jeter' }, guard(async () => {
            await fill(3);
            for (const m of [4, 5, 6]) await s.fly(p, { x: 180, y: 190 }, m, 420);
            lost.say({ en: 'lost: 4, 5, 6', fr: 'perdus : 4, 5, 6' });
            s.say({ en: 'Three messages are gone. Perhaps fine for a temperature sensor. Not for a counter.', fr: 'Trois messages ont disparu. Peut-être sans gravité pour un capteur de température. Pas pour un compteur.' });
          }));
          s.button({ en: 'Queue them all', fr: 'Tout mettre en file' }, guard(async () => {
            await fill(6);
            s.say({ en: 'Nothing is lost, but the queue keeps growing. Will it still fit in memory? Will it spill to disk and slow down?', fr: 'Rien n’est perdu, mais la file grandit. Tiendra-t-elle en mémoire ? Débordera-t-elle sur le disque, en ralentissant ?' });
          }));
          s.button({ en: 'Make the sender wait', fr: 'Faire attendre l’émetteur' }, guard(async () => {
            await fill(3); p.cls('bad').say({ en: 'Producer\nwaits', fr: 'Producteur\nattend' }); await s.wait(700);
            slot[0].say('').cls('on', false); await s.fly(slot[0], c, 1, 500);
            await Promise.all([s.fly(slot[1], slot[0], 2, 300), s.fly(slot[2], slot[1], 3, 300)]);
            slot[0].cls('on').say(2); slot[1].say(3); slot[2].say('').cls('on', false);
            p.cls('bad', false).say({ en: 'Producer', fr: 'Producteur' }); await s.fly(p, slot[2], 4, 500); slot[2].cls('on').say(4);
            s.say({ en: 'This is **backpressure**. The producer is blocked until a place is free. Message 4 had to wait, but was not lost.', fr: 'C’est la **contre-pression**. Le producteur est bloqué jusqu’à ce qu’une place se libère. Le message 4 a attendu, mais n’est pas perdu.' });
          }));
        },
      },
      quiz: {
        q: { en: 'A Unix pipe’s buffer is full. What happens to the program that writes into it?', fr: 'Le tampon d’un pipe Unix est plein. Que se passe-t-il pour le programme qui y écrit ?' },
        options: [{ en: 'Its data is thrown away', fr: 'Ses données sont jetées' }, { en: 'It is made to wait until there is room', fr: 'Il attend qu’il y ait de la place' }, { en: 'The buffer keeps growing', fr: 'Le tampon grandit sans fin' }],
        answer: 1,
        why: { en: 'Pipes have a small fixed buffer and use backpressure: the sender is blocked until the reader takes data out.', fr: 'Un pipe a un petit tampon fixe et utilise la contre-pression : l’émetteur est bloqué jusqu’à ce que le lecteur retire des données.' },
      },
      cards: [
        { id: 'three-choices', q: { en: 'Messages arrive faster than you can process them. What are the three broad options?', fr: 'Les messages arrivent plus vite que vous ne les traitez. Quelles sont les trois grandes options ?' }, a: { en: 'Drop some, buffer them in a queue, or apply backpressure so the sender waits.', fr: 'En jeter, les mettre en file d’attente, ou appliquer une contre-pression pour que l’émetteur attende.' } },
        { id: 'why-not-poll', q: { en: 'Why is polling a poor fit when you want low delays?', fr: 'Pourquoi le polling convient-il mal quand on veut peu de délai ?' }, a: { en: 'The more often you ask, the fewer requests return anything new, so the overhead grows.', fr: 'Plus on demande souvent, moins les requêtes rapportent du nouveau : le surcoût augmente.' } },
        { id: 'batch-delay', q: { en: 'What is the main drawback of a daily batch job?', fr: 'Quel est le principal défaut d’un batch quotidien ?' }, a: { en: 'A change in the input only shows in the output a day later.', fr: 'Un changement en entrée n’apparaît dans le résultat qu’un jour plus tard.' } },
      ],
    },
    {
      id: 'brokers-and-acks', p: [443, 446],
      parent: 'unbounded-events', link: { en: 'one way to hold them safely', fr: 'une façon de les garder en sécurité' },
      title: { en: 'A broker holds the message until you say “done”', fr: 'Un broker garde le message jusqu’à votre « c’est fait »' },
      line: {
        en: 'A classic message broker stands in the middle, hands out messages, and **sends one again** if a consumer dies. The order may suffer.',
        fr: 'Un broker classique se place au milieu, distribue les messages et **en renvoie un** si un consommateur meurt. L’ordre peut en souffrir.',
      },
      story: {
        en: ['A kitchen pins its orders on a board. Cooks take a slip each, so they share the work. When a dish is ready, the cook tears up the slip.',
          'If a cook faints halfway, nobody tore up the slip. So it goes back on the board for someone else. **No order is forgotten.**',
          'But that dish now comes out after later ones. The board is safe. The order of the plates is not.'],
        fr: ['Une cuisine épingle ses commandes sur un tableau. Chaque cuisinier prend un ticket : ils se partagent le travail. Quand un plat est prêt, il déchire le ticket.',
          'Si un cuisinier s’évanouit en route, personne n’a déchiré le ticket. Il retourne donc sur le tableau, pour un autre. **Aucune commande n’est oubliée.**',
          'Mais ce plat sort maintenant après d’autres, commandés plus tard. Rien n’est perdu, sauf l’ordre des assiettes.'],
      },
      terms: ['load-balancing-consumers', 'message-acknowledgment', 'producer-consumer', 'fan-out'],
      ideas: [
        { group: { en: 'What a broker is', fr: 'Ce qu’est un broker' }, p: 443,
          label: { en: 'A server in the middle', fr: 'Un serveur au milieu' },
          text: { en: 'Producers write to it, consumers read from it. Clients can crash or leave without trouble, because keeping messages safe is now the broker’s job.', fr: 'Les producteurs y écrivent, les consommateurs y lisent. Les clients peuvent planter ou partir sans drame : protéger les messages est désormais le travail du broker.' },
          quote: { en: 'essentially a kind of database that is optimized for handling message streams', fr: 'en somme, une sorte de base de données optimisée pour les flux de messages' } },
        { group: { en: 'What a broker is', fr: 'Ce qu’est un broker' }, p: 444,
          label: { en: 'It forgets on purpose', fr: 'Il oublie exprès' },
          text: { en: 'Unlike a database, a traditional broker such as RabbitMQ or ActiveMQ usually deletes a message once delivered. It expects short queues, and may slow down when they grow.', fr: 'Contrairement à une base, un broker traditionnel comme RabbitMQ ou ActiveMQ supprime en général un message une fois livré. Il s’attend à des files courtes et peut ralentir quand elles s’allongent.' },
          quote: { en: 'Such message brokers are not suitable for long-term data storage.', fr: 'De tels brokers ne conviennent pas au stockage de données à long terme.' } },
        { group: { en: 'Several consumers', fr: 'Plusieurs consommateurs' }, p: [444, 445],
          label: { en: 'Share the work, or tell everyone', fr: 'Partager le travail, ou prévenir tout le monde' },
          text: { en: 'Load balancing gives each message to one consumer, good when messages are costly to process. Fan-out gives each message to all. You can combine both.', fr: 'La répartition donne chaque message à un seul consommateur, ce qui est utile s’il est coûteux à traiter. Le fan-out donne chaque message à tous. On peut combiner les deux.' },
          quote: { en: 'Each message is delivered to one of the consumers, so the consumers can share the work', fr: 'Chaque message est livré à un seul des consommateurs, qui peuvent ainsi se partager le travail' } },
        { group: { en: 'When a consumer crashes', fr: 'Quand un consommateur plante' }, p: 445,
          label: { en: 'No “done”? Deliver again', fr: 'Pas de « fait » ? On renvoie' },
          text: { en: 'The broker keeps a message until it is acknowledged. If the connection drops first, another consumer gets it. It may even have been finished already, with only the “done” lost.', fr: 'Le broker garde un message jusqu’à son acquittement. Si la connexion coupe avant, un autre consommateur le reçoit. Il était peut-être même déjà traité, et seul le « fait » s’est perdu.' },
          quote: { en: 'a client must explicitly tell the broker when it has finished processing a message', fr: 'un client doit dire explicitement au broker quand il a fini de traiter un message' } },
        { group: { en: 'When a consumer crashes', fr: 'Quand un consommateur plante' }, p: 446,
          label: { en: 'Resending shuffles the order', fr: 'Renvoyer mélange l’ordre' },
          text: { en: 'It is harmless when messages have nothing to do with each other. If one depends on another, use a separate queue per consumer.', fr: 'C’est sans danger si les messages n’ont aucun rapport entre eux. Si l’un dépend de l’autre, utilisez une file séparée par consommateur.' },
          quote: { en: 'the combination of load balancing with redelivery inevitably leads to messages being reordered', fr: 'combiner répartition et nouvelle livraison conduit inévitablement à changer l’ordre des messages' } },
      ],
      scene: {
        title: { en: 'Sharing messages, copying them, and losing a consumer', fr: 'Partager les messages, les copier, et perdre un consommateur' },
        setup(s) {
          const p = s.box(6, 92, 80, 50, { en: 'Producer', fr: 'Producteur' }), b = s.db(126, 84, 84, 66, 'Broker');
          const c = [0, 1].map(i => s.box(246, 26 + i * 128, 108, 58));
          s.line(p, b); c.forEach(x => s.line(b, x));
          let got;
          const paint = () => c.forEach((x, i) => x.say({ en: `Consumer ${i + 1}\n${got[i].join(' ') || '...'}`, fr: `Conso. ${i + 1}\n${got[i].join(' ') || '...'}` }));
          const reset = () => { got = [[], []]; c.forEach(x => x.cls('bad', false).cls('off', false)); b.cls('good', false); paint(); };
          const give = async (i, m, ms = 420) => { await s.fly(b, c[i], m, ms); got[i].push(m); paint(); };
          reset();
          s.say({ en: 'One topic, two consumers. Choose how messages are handed out.', fr: 'Un topic, deux consommateurs. Choisissez comment distribuer les messages.' });
          s.button({ en: 'Share the work', fr: 'Partager le travail' }, async () => {
            reset(); for (let m = 1; m <= 4; m++) { await s.fly(p, b, `m${m}`, 320); await give((m + 1) % 2, `m${m}`); }
            s.say({ en: '**Load balancing.** Each message went to one consumer. Add consumers to go faster.', fr: '**Répartition.** Chaque message est allé à un seul consommateur. Ajoutez-en pour aller plus vite.' });
          });
          s.button({ en: 'Tell everyone', fr: 'Prévenir tout le monde' }, async () => {
            reset(); for (let m = 1; m <= 3; m++) { await s.fly(p, b, `m${m}`, 320); await Promise.all([give(0, `m${m}`), give(1, `m${m}`)]); }
            s.say({ en: '**Fan-out.** Both consumers received every message, without disturbing each other.', fr: '**Fan-out.** Les deux consommateurs ont reçu chaque message, sans se gêner.' });
          });
          s.button({ en: 'Crash during m3', fr: 'Panne pendant m3' }, async () => {
            reset(); await Promise.all([give(1, 'm3'), give(0, 'm4')]); await s.wait(300);
            got[1] = ['✗']; paint(); c[1].cls('bad').cls('off'); await s.wait(500);
            await s.fly(c[0], b, 'done m4', 500); await give(0, 'm3', 600); await give(0, 'm5');
            s.say({ en: 'Nobody said “done” for m3, so the broker sent it again. Nothing was lost, but consumer 1 handled m4, **then** m3, then m5.', fr: 'Personne n’a dit « fait » pour m3 : le broker l’a renvoyé. Rien n’est perdu, mais le consommateur 1 a traité m4, **puis** m3, puis m5.' });
          });
        },
      },
      quiz: {
        q: { en: 'A consumer finishes a message, but its acknowledgment is lost in the network. What may happen?', fr: 'Un consommateur finit un message, mais son acquittement se perd dans le réseau. Que peut-il se passer ?' },
        options: [{ en: 'The message is delivered again and processed twice', fr: 'Le message est livré à nouveau et traité deux fois' }, { en: 'The message is lost for good', fr: 'Le message est perdu pour toujours' }, { en: 'The broker knows it was finished', fr: 'Le broker sait qu’il était terminé' }],
        answer: 0,
        why: { en: 'Without an acknowledgment, the broker assumes the message was not processed and gives it to another consumer.', fr: 'Sans acquittement, le broker suppose que le message n’a pas été traité et le donne à un autre consommateur.' },
      },
      cards: [
        { id: 'lb-or-fanout', q: { en: 'Load balancing or fan-out: which one sends each message to every consumer?', fr: 'Répartition ou fan-out : lequel envoie chaque message à tous les consommateurs ?' }, a: { en: 'Fan-out. With load balancing, each message goes to one consumer only.', fr: 'Le fan-out. Avec la répartition, chaque message ne va qu’à un consommateur.' } },
        { id: 'reorder', q: { en: 'How can messages end up out of order even if the broker respects order?', fr: 'Comment des messages peuvent-ils arriver dans le désordre même si le broker respecte l’ordre ?' }, a: { en: 'A consumer crashes, its unacknowledged message is resent, and another consumer has already handled later ones.', fr: 'Un consommateur plante, son message non acquitté est renvoyé, et un autre a déjà traité des messages plus récents.' } },
      ],
    },
    {
      id: 'log-you-can-replay', p: [446, 451],
      parent: 'brokers-and-acks', link: { en: 'but it forgets messages, so', fr: 'mais il oublie les messages, donc' },
      title: { en: 'Kafka keeps the messages: a log you can replay', fr: 'Kafka garde les messages : un journal que l’on peut rejouer' },
      line: {
        en: 'Write messages at the end of a file and give each reader a bookmark. Reading **deletes nothing**, so you can go back.',
        fr: 'Écrivez les messages à la fin d’un fichier et donnez un marque-page à chaque lecteur. Lire **n’efface rien** : on peut donc revenir en arrière.',
      },
      story: {
        en: ['A class keeps one diary. New things are always written on the last line. Nobody rubs anything out.',
          'Each child has a **bookmark**. Fast readers are at the end, slow ones further back, and no one is in anyone’s way.',
          'Did you misunderstand yesterday’s page? Move your bookmark back and read it again. The diary has not changed.'],
        fr: ['Une classe tient un seul journal. On écrit toujours à la dernière ligne. Personne n’efface rien.',
          'Chaque enfant a un **marque-page**. Les lecteurs rapides sont à la fin, les lents plus loin derrière, et personne ne gêne personne.',
          'Vous avez mal compris la page d’hier ? Reculez votre marque-page et relisez. Le journal n’a pas changé.'],
      },
      terms: ['log-based-broker', 'consumer-offset', 'event-topic', 'message-acknowledgment'],
      ideas: [
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 447,
          label: { en: 'Add at the end, read in order', fr: 'Ajouter à la fin, lire dans l’ordre' },
          text: { en: 'The log joins two talents: storage that lasts, as in a database, and quick notification, as in messaging. Kafka, Kinesis Streams and Twitter’s DistributedLog work this way.', fr: 'Le journal réunit deux talents : un stockage durable, comme une base, et une notification rapide, comme une messagerie. Kafka, Kinesis Streams et le DistributedLog de Twitter fonctionnent ainsi.' },
          quote: { en: 'a producer sends a message by appending it to the end of the log', fr: 'un producteur envoie un message en l’ajoutant à la fin du journal' } },
        { group: { en: 'How it works', fr: 'Comment ça marche' }, p: 447,
          label: { en: 'Order holds inside one partition', fr: 'L’ordre vaut dans une partition' },
          text: { en: 'To go faster than one disk, a topic is split into partitions on several machines. Each numbers its own messages. Between partitions, no order is promised.', fr: 'Pour dépasser la vitesse d’un disque, un topic est découpé en partitions sur plusieurs machines. Chacune numérote ses messages. Entre partitions, aucun ordre n’est promis.' },
          quote: { en: 'There is no ordering guarantee across different partitions.', fr: 'Il n’y a aucune garantie d’ordre entre des partitions différentes.' } },
        { group: { en: 'What it gives you', fr: 'Ce que vous y gagnez' }, p: 449,
          label: { en: 'One bookmark instead of many ticks', fr: 'Un marque-page au lieu de mille coches' },
          text: { en: 'The broker only notes each consumer’s offset now and then. If a consumer dies, another continues from there, and may redo the few messages not yet noted.', fr: 'Le broker note seulement l’offset de chaque consommateur de temps en temps. Si l’un meurt, un autre repart de là, et refait peut-être les quelques messages pas encore notés.' },
          quote: { en: 'the broker does not need to track acknowledgments for every single message', fr: 'le broker n’a pas besoin de suivre l’acquittement de chaque message' } },
        { group: { en: 'What it gives you', fr: 'Ce que vous y gagnez' }, p: 451,
          label: { en: 'Go back and read again', fr: 'Revenir et relire' },
          text: { en: 'Found a bug? Start a copy of the consumer with yesterday’s offset and process the day again with new code. It feels like a batch job.', fr: 'Un bug trouvé ? Lancez une copie du consommateur avec l’offset d’hier et retraitez la journée avec le nouveau code. On se croirait dans un batch.' },
          quote: { en: 'the offset is under the consumer’s control, so it can easily be manipulated if necessary', fr: 'l’offset est sous le contrôle du consommateur, on peut donc facilement le modifier au besoin' } },
        { group: { en: 'Limits and choice', fr: 'Limites et choix' }, p: [450, 451],
          label: { en: 'The disk is big, not endless', fr: 'Le disque est grand, pas infini' },
          text: { en: 'Old segments are deleted or archived in time. A log can typically hold several days or even weeks of messages. Whoever falls further behind misses some, without disturbing the others.', fr: 'Les vieux segments finissent supprimés ou archivés. Un journal garde en général plusieurs jours, voire des semaines de messages. Qui prend plus de retard en rate, sans gêner les autres.' },
          quote: { en: 'the log can typically keep a buffer of several days’ or even weeks’ worth of messages', fr: 'le journal peut en général garder plusieurs jours, voire plusieurs semaines de messages' } },
        { group: { en: 'Limits and choice', fr: 'Limites et choix' }, p: 449,
          label: { en: 'Which broker, when?', fr: 'Quel broker, quand ?' },
          text: { en: 'Many quick messages where order matters: a log. Slow, costly messages where order hardly matters: a JMS/AMQP broker. In a log, one slow message holds up its whole partition.', fr: 'Beaucoup de messages rapides dont l’ordre compte : un journal. Des messages longs et coûteux dont l’ordre importe peu : un broker JMS/AMQP. Dans un journal, un message lent retient toute sa partition.' },
          quote: { en: 'where each message is fast to process and where message ordering is important, the log-based approach works very well', fr: 'quand chaque message est rapide à traiter et que l’ordre compte, l’approche par journal fonctionne très bien' } },
      ],
      scene: {
        title: { en: 'One log, two readers, each with a bookmark', fr: 'Un journal, deux lecteurs, chacun son marque-page' },
        setup(s) {
          const X = i => 25 + i * 44, max = 8, log = [];
          s.text(180, 14, { en: 'one partition of the log', fr: 'une partition du journal' });
          const a = s.box(X(0) - 20, 40, 40, 30, 'A', 'on'), b = s.box(X(0) - 20, 154, 40, 30, 'B', 'good');
          s.text(180, 214, { en: 'A: search index, B: statistics', fr: 'A : index, B : statistiques' });
          let oa = 0, ob = 0;
          const add = () => { const i = log.length; log.push(s.box(X(i) - 19, 92, 38, 40, String(i))); };
          for (let i = 0; i < 4; i++) add();
          s.say({ en: 'The number in each box is the message’s offset. A and B have read nothing yet.', fr: 'Le numéro dans chaque case est l’offset du message. A et B n’ont encore rien lu.' });
          const move = (m, o) => m.move(X(Math.min(o, max - 0.4)), m.y, 450);
          s.button({ en: 'Write', fr: 'Écrire' }, async () => {
            if (log.length >= max) return s.say({ en: 'Our little disk is full. A real log would delete its oldest segment or archive it.', fr: 'Notre petit disque est plein. Un vrai journal supprimerait son plus vieux segment ou l’archiverait.' });
            add(); await s.wait(200);
            s.say({ en: 'The new message goes at the end. The others do not move, and never change.', fr: 'Le nouveau message va à la fin. Les autres ne bougent pas, et ne changent jamais.' });
          });
          s.button({ en: 'A reads all', fr: 'A lit tout' }, async () => {
            if (oa === log.length) return s.say({ en: 'A is at the end. It waits to be told about a new message.', fr: 'A est à la fin. Il attend qu’on lui signale un nouveau message.' });
            while (oa < log.length) await move(a, ++oa);
            s.say({ en: `A has read everything before offset ${oa}. All the messages are still there for B.`, fr: `A a lu tout ce qui précède l’offset ${oa}. Tous les messages sont encore là pour B.` });
          });
          s.button({ en: 'B reads one', fr: 'B en lit un' }, async () => {
            if (ob === log.length) return s.say({ en: 'B has caught up.', fr: 'B a rattrapé son retard.' });
            await move(b, ++ob);
            s.say({ en: 'B is slow. That is B’s business: A is not held up.', fr: 'B est lent. C’est son affaire : A n’est pas retardé.' });
          });
          s.button({ en: 'Rewind A', fr: 'Rembobiner A' }, async () => {
            oa = 0; await move(a, 0);
            s.say({ en: 'You fixed a bug in A? Move its bookmark back to 0 and process everything again.', fr: 'Vous avez corrigé un bug dans A ? Ramenez son marque-page à 0 et retraitez tout.' });
          });
        },
      },
      quiz: {
        q: { en: 'You must process yesterday’s messages again with corrected code. Which broker makes this easy?', fr: 'Vous devez retraiter les messages d’hier avec du code corrigé. Quel broker rend cela facile ?' },
        options: [{ en: 'An AMQP broker, once messages are acknowledged', fr: 'Un broker AMQP, une fois les messages acquittés' }, { en: 'Direct UDP messages', fr: 'Des messages UDP directs' }, { en: 'A log-based broker: go back to an older offset', fr: 'Un broker à journal : revenir à un offset plus ancien' }],
        answer: 2,
        why: { en: 'Reading a log deletes nothing. With AMQP or JMS brokers, an acknowledged message is removed.', fr: 'Lire un journal n’efface rien. Avec un broker AMQP ou JMS, un message acquitté est supprimé.' },
      },
      cards: [
        { id: 'offset', q: { en: 'What does a consumer’s offset tell the broker?', fr: 'Que dit l’offset d’un consommateur au broker ?' }, a: { en: 'Everything before it has been processed, everything after it has not been seen yet.', fr: 'Tout ce qui précède est traité, tout ce qui suit n’a pas encore été vu.' } },
        { id: 'max-readers', q: { en: 'A topic has 4 partitions. How many nodes of one consumer group can share the work?', fr: 'Un topic a 4 partitions. Combien de nœuds d’un même groupe de consommateurs peuvent se partager le travail ?' }, a: { en: 'At most 4, because each partition goes to a single node.', fr: 'Au plus 4, car chaque partition va à un seul nœud.' } },
        { id: 'slow-reader', q: { en: 'What happens to a consumer that falls too far behind in a log?', fr: 'Qu’arrive-t-il à un consommateur qui prend trop de retard dans un journal ?' }, a: { en: 'It misses messages whose segments were deleted. The other consumers are not affected.', fr: 'Il rate les messages dont les segments ont été supprimés. Les autres consommateurs ne sont pas touchés.' } },
      ],
    },
    {
      id: 'one-leader-for-all-copies', p: [451, 457],
      link: { en: 'databases make streams too', fr: 'les bases aussi produisent des flux' },
      title: { en: 'Do not write twice: let one database lead', fr: 'N’écrivez pas deux fois : laissez une base diriger' },
      line: {
        en: 'Writing to a database **and** a search index yourself can leave them disagreeing forever. Stream the database’s own changes instead.',
        fr: 'Écrire vous-même dans une base **et** un index peut les laisser en désaccord pour toujours. Diffusez plutôt les changements de la base.',
      },
      story: {
        en: ['Two friends change the meeting place. Ana shouts “the park!”, Ben shouts “the beach!”. Mum hears park, then beach. Dad hears beach, then park.',
          'Mum goes to the beach. Dad goes to the park. **Nobody made a mistake**, and yet they will never meet.',
          'The cure: tell only Mum. She writes each change in a notebook, in order, and Dad reads the notebook.'],
        fr: ['Deux amis changent le lieu du rendez-vous. Ana crie « au parc ! », Ben crie « à la plage ! ». Maman entend parc, puis plage. Papa entend plage, puis parc.',
          'Maman va à la plage. Papa va au parc. **Personne ne s’est trompé**, et pourtant ils ne se retrouveront jamais.',
          'Le remède : ne parler qu’à Maman. Elle note chaque changement dans un cahier, dans l’ordre, et Papa lit le cahier.'],
      },
      terms: ['dual-writes', 'change-data-capture', 'changelog-compaction', 'log-based-broker'],
      ideas: [
        { group: { en: 'The trap', fr: 'Le piège' }, p: 453,
          label: { en: 'Two writers, two different orders', fr: 'Deux écrivains, deux ordres différents' },
          text: { en: 'If two clients write at once, the database may see A then B while the index sees B then A. No error appears, and nothing repairs it.', fr: 'Si deux clients écrivent en même temps, la base peut voir A puis B, et l’index B puis A. Aucune erreur n’apparaît, et rien ne répare l’écart.' },
          quote: { en: 'The two systems are now permanently inconsistent with each other, even though no error occurred.', fr: 'Les deux systèmes sont maintenant incohérents pour toujours, alors qu’aucune erreur ne s’est produite.' } },
        { group: { en: 'The trap', fr: 'Le piège' }, p: 453,
          label: { en: 'One write can fail alone', fr: 'Une écriture peut échouer seule' },
          text: { en: 'The database accepts, the index does not. Making both succeed or both fail is the atomic commit problem, and it is expensive.', fr: 'La base accepte, l’index non. Faire réussir ou échouer les deux ensemble est le problème du commit atomique, et il coûte cher.' },
          quote: { en: 'one of the writes may fail while the other succeeds', fr: 'une des écritures peut échouer alors que l’autre réussit' } },
        { group: { en: 'The cure', fr: 'Le remède' }, p: 455,
          label: { en: 'The database leads, the rest follow', fr: 'La base dirige, les autres suivent' },
          text: { en: 'Change data capture reads the changes and passes them on in the same order. LinkedIn’s Databus, Facebook’s Wormhole and Yahoo!’s Sherpa do it at large scale; Debezium and Maxwell do it for MySQL.', fr: 'La capture des changements lit les modifications et les transmet dans le même ordre. Databus de LinkedIn, Wormhole de Facebook et Sherpa de Yahoo! le font à grande échelle ; Debezium et Maxwell le font pour MySQL.' },
          quote: { en: 'change data capture makes one database the leader (the one from which the changes are captured), and turns the others into followers', fr: 'la capture des changements fait d’une base le leader (celle dont on capture les changements) et transforme les autres en followers' } },
        { group: { en: 'The cure', fr: 'Le remède' }, p: 455,
          label: { en: 'Followers can lag', fr: 'Les suiveurs peuvent avoir du retard' },
          text: { en: 'The main database usually does not wait for the others. A slow consumer does it little harm, but the copies can be a little behind.', fr: 'La base principale n’attend en général pas les autres. Un consommateur lent la gêne peu, mais les copies peuvent être un peu en retard.' },
          quote: { en: 'it has the downside that all the issues of replication lag apply', fr: 'l’inconvénient est que tous les problèmes de retard de réplication s’appliquent' } },
        { group: { en: 'Adding a new copy', fr: 'Ajouter une nouvelle copie' }, p: 455,
          label: { en: 'Start with a snapshot', fr: 'Commencer par un instantané' },
          text: { en: 'Recent changes alone would miss everything that did not change lately. So take a full copy tied to a known place in the log, then follow from there.', fr: 'Les changements récents seuls oublieraient tout ce qui n’a pas bougé récemment. On prend donc une copie complète, liée à un endroit connu du journal, puis on suit à partir de là.' },
          quote: { en: 'if you don’t have the entire log history, you need to start with a consistent snapshot', fr: 'si vous n’avez pas tout l’historique du journal, il faut partir d’un instantané cohérent' } },
        { group: { en: 'Adding a new copy', fr: 'Ajouter une nouvelle copie' }, p: 456,
          label: { en: 'Or keep the latest value of each key', fr: 'Ou garder la dernière valeur de chaque clé' },
          text: { en: 'With log compaction, a new index can read the log from offset 0 and get the whole database, no snapshot needed. Kafka supports it.', fr: 'Avec la compaction, un nouvel index peut lire le journal depuis l’offset 0 et obtenir toute la base, sans instantané. Kafka le permet.' },
          quote: { en: 'throws away any duplicates, and keeps only the most recent update for each key', fr: 'jette les doublons et ne garde que la mise à jour la plus récente de chaque clé' } },
      ],
      scene: {
        title: { en: 'Two clients set X at the same moment', fr: 'Deux clients modifient X au même moment' },
        setup(s) {
          const c1 = s.user(8, 34, 'Client 1'), c2 = s.user(8, 152, 'Client 2');
          const db = s.db(126, 28, 86, 64, { en: 'Database\nX = ?', fr: 'Base\nX = ?' }), idx = s.box(254, 156, 96, 54, { en: 'Search index\nX = ?', fr: 'Index\nX = ?' });
          const log = s.box(248, 34, 108, 50, { en: 'Change log', fr: 'Journal' }, 'off');
          s.line(c1, db); s.line(c2, db); s.line(c1, idx); s.line(c2, idx); s.line(db, log); s.line(log, idx);
          const D = v => db.say({ en: `Database\nX = ${v}`, fr: `Base\nX = ${v}` }), I = v => idx.say({ en: `Search index\nX = ${v}`, fr: `Index\nX = ${v}` });
          s.steps([
            { say: { en: '**Dual writes.** Each client writes to the database, then to the index. Client 1 wants A, client 2 wants B.', fr: '**Double écriture.** Chaque client écrit dans la base, puis dans l’index. Le client 1 veut A, le client 2 veut B.' } },
            { say: { en: 'The database receives A first, then B. It ends with **X = B**.', fr: 'La base reçoit d’abord A, puis B. Elle finit avec **X = B**.' }, run: async () => { await s.fly(c1, db, 'X = A'); D('A'); await s.fly(c2, db, 'X = B'); D('B'); } },
            { say: { en: 'Bad luck: the index receives B first, then A. It ends with **X = A**.', fr: 'Pas de chance : l’index reçoit d’abord B, puis A. Il finit avec **X = A**.' }, run: async () => { await s.fly(c2, idx, 'X = B'); I('B'); await s.fly(c1, idx, 'X = A'); I('A'); } },
            { say: { en: 'They disagree, for good. No error, no alarm, nobody at fault.', fr: 'Ils sont en désaccord, définitivement. Aucune erreur, aucune alarme, aucun coupable.' }, run: () => { db.cls('bad'); idx.cls('bad'); } },
            { say: { en: '**Change data capture.** Now clients write only to the database. It alone decides the order, and its changes go into a log.', fr: '**Capture des changements.** Les clients n’écrivent plus que dans la base. Elle seule décide de l’ordre, et ses changements vont dans un journal.' }, run: async () => {
              db.cls('bad', false); idx.cls('bad', false); D('?'); I('?'); log.cls('off', false);
              await s.fly(c1, db, 'X = A', 600); D('A'); await s.fly(c2, db, 'X = B', 600); D('B');
              await s.fly(db, log, 'A', 500); log.say({ en: 'Change log\nA', fr: 'Journal\nA' }); await s.fly(db, log, 'B', 500); log.say({ en: 'Change log\nA, B', fr: 'Journal\nA, B' }); } },
            { say: { en: 'The index reads the log in the same order: A, then B. Both now say **X = B**.', fr: 'L’index lit le journal dans le même ordre : A, puis B. Les deux disent maintenant **X = B**.' }, run: async () => { await s.fly(log, idx, 'A', 800); I('A'); await s.fly(log, idx, 'B', 800); I('B'); db.cls('good'); idx.cls('good'); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Why does change data capture avoid the race condition of dual writes?', fr: 'Pourquoi la capture des changements évite-t-elle le conflit de la double écriture ?' },
        options: [{ en: 'One database decides the order, and all copies follow it', fr: 'Une seule base décide de l’ordre, et toutes les copies le suivent' }, { en: 'It locks the search index during each write', fr: 'Elle verrouille l’index à chaque écriture' }, { en: 'It makes writes faster than any conflict', fr: 'Elle écrit plus vite que tout conflit' }],
        answer: 0,
        why: { en: 'There is only one leader. The followers apply the changes in the order in which they were really written.', fr: 'Il n’y a qu’un leader. Les followers appliquent les changements dans l’ordre où ils ont vraiment été écrits.' },
      },
      cards: [
        { id: 'two-dangers', q: { en: 'What are the two dangers of dual writes?', fr: 'Quels sont les deux dangers de la double écriture ?' }, a: { en: 'Concurrent writes can arrive in a different order in each system, and one write can fail while the other succeeds.', fr: 'Des écritures concurrentes peuvent arriver dans un ordre différent selon le système, et une écriture peut échouer alors que l’autre réussit.' } },
        { id: 'compaction', q: { en: 'Why can a compacted log be used to build a new search index from scratch?', fr: 'Pourquoi un journal compacté permet-il de construire un nouvel index à partir de zéro ?' }, a: { en: 'It still holds the most recent value of every key, so reading it from the start gives the full database.', fr: 'Il contient toujours la valeur la plus récente de chaque clé : le lire depuis le début donne toute la base.' } },
        { id: 'snapshot-position', q: { en: 'Why must a snapshot match a known position in the change log?', fr: 'Pourquoi un instantané doit-il correspondre à une position connue du journal ?' }, a: { en: 'So that you know where to start applying changes after it.', fr: 'Pour savoir à partir d’où appliquer les changements ensuite.' } },
      ],
    },
    {
      id: 'shopping-cart-events', kind: 'case', p: [457, 464],
      parent: 'one-leader-for-all-copies', link: { en: 'same idea, inside the application', fr: 'même idée, au cœur de l’application' },
      title: { en: 'A shopping cart that remembers what you took out', fr: 'Un panier qui se souvient de ce que vous avez retiré' },
      line: {
        en: 'Save **what happened**, not only the result. The cart you see can always be worked out again from the list of events.',
        fr: 'Enregistrez **ce qui s’est passé**, pas seulement le résultat. Le panier affiché peut toujours être recalculé à partir des événements.',
      },
      story: {
        en: ['The book’s example is a shopping site. A customer puts an item in the cart, then takes it out again. To prepare the parcel, the two events cancel out.',
          'A database that simply deletes the row now knows **nothing** about it. A log of events still knows that the customer thought about that item and decided against it. Someone studying sales may want that.',
          'Of course, the customer wants to see a cart, not a history. So the application reads the events and **works out the current cart** from them. Done the same way again, it gives the same cart.',
          'Accountants have worked like this for centuries. They do not rub out a wrong line in the ledger. They add another line that corrects it. The balance is found by adding everything up.',
          'This way of building applications is called **event sourcing**.'],
        fr: ['L’exemple du livre est un site marchand. Un client met un article dans son panier, puis le retire. Pour préparer le colis, les deux événements s’annulent.',
          'Une base qui supprime simplement la ligne n’en sait plus **rien**. Un journal d’événements sait encore que le client a pensé à cet article et y a renoncé. Qui étudie les ventes peut y trouver un intérêt.',
          'Bien sûr, le client veut voir un panier, pas un historique. L’application lit donc les événements et **en déduit le panier actuel**. Refait de la même façon, le calcul donne le même panier.',
          'Les comptables travaillent ainsi depuis des siècles. Ils n’effacent pas une ligne fausse du registre. Ils en ajoutent une autre qui la corrige. Le solde s’obtient en additionnant le tout.',
          'Cette façon de construire une application s’appelle l’**event sourcing**.'],
      },
      terms: ['event-sourcing', 'command-request', 'cqrs', 'event-record'],
      ideas: [
        { group: { en: 'Write down what happened', fr: 'Noter ce qui s’est passé' }, p: 457,
          label: { en: 'Record the intent', fr: 'Noter l’intention' },
          text: { en: '“Student cancelled their enrollment” is clear. “One row deleted, one reason added” guesses how the data will be used. A new feature can later hang on the first.', fr: '« L’étudiant a annulé son inscription » est clair. « Une ligne supprimée, un motif ajouté » présume déjà de l’usage des données. Une nouvelle fonction pourra se brancher sur la première phrase.' },
          quote: { en: 'it is more meaningful to record the user’s actions as immutable events', fr: 'il est plus parlant d’enregistrer les actions de l’utilisateur comme des événements immuables' } },
        { group: { en: 'Write down what happened', fr: 'Noter ce qui s’est passé' }, p: 459,
          label: { en: 'A command may fail, an event is a fact', fr: 'Une commande peut échouer, un événement est un fait' },
          text: { en: 'Check first that the seat is free. Once accepted, the request becomes an event that nobody may refuse. Cancelling later is simply a second event.', fr: 'Vérifiez d’abord que le siège est libre. Une fois acceptée, la demande devient un événement que personne ne peut refuser. Annuler plus tard est simplement un second événement.' },
          quote: { en: 'At the point when the event is generated, it becomes a fact.', fr: 'Au moment où l’événement est créé, il devient un fait.' } },
        { group: { en: 'Read it back', fr: 'Le relire' }, p: 460,
          label: { en: 'State and log are one coin', fr: 'État et journal, deux faces d’une pièce' },
          text: { en: 'Your bank balance is the sum of its movements. The current state changes; the events behind it do not. Replay them and you get the state again.', fr: 'Le solde de votre compte est la somme de ses mouvements. L’état actuel change, les événements derrière lui non. Rejouez-les et vous retrouvez l’état.' },
          quote: { en: 'mutable state and an append-only log of immutable events do not contradict each other', fr: 'un état modifiable et un journal d’événements immuables auquel on ne fait qu’ajouter ne se contredisent pas' } },
        { group: { en: 'Read it back', fr: 'Le relire' }, p: 461,
          label: { en: 'Mistakes are easier to undo', fr: 'Les erreurs se réparent mieux' },
          text: { en: 'If buggy code overwrites data, the old values are gone. With a log, you can see what happened and recover.', fr: 'Si un code bogué écrase des données, les anciennes valeurs sont perdues. Avec un journal, on voit ce qui s’est passé et on peut se rétablir.' },
          quote: { en: 'it is much easier to diagnose what happened and recover from the problem', fr: 'il est bien plus facile de comprendre ce qui s’est passé et de s’en remettre' } },
        { group: { en: 'Read it back', fr: 'Le relire' }, p: 462,
          label: { en: 'One log, as many views as you like', fr: 'Un journal, autant de vues que voulu' },
          text: { en: 'Save data one way, read it in several others (CQRS). A new feature gets its own view beside the old one, with no painful migration.', fr: 'Enregistrez d’une façon, lisez de plusieurs autres (CQRS). Une nouvelle fonction reçoit sa propre vue à côté de l’ancienne, sans migration pénible.' },
          quote: { en: 'you gain a lot of flexibility by separating the form in which data is written from the form it is read', fr: 'on gagne beaucoup en souplesse en séparant la forme d’écriture des données de leur forme de lecture' } },
        { group: { en: 'What it costs', fr: 'Ce que cela coûte' }, p: [462, 463],
          label: { en: 'Late views, and trouble forgetting', fr: 'Des vues en retard, et du mal à oublier' },
          text: { en: 'A user may not see their own change at once. Data that changes a lot makes a huge history. And privacy rules may demand real deletion, which another event cannot provide.', fr: 'Un utilisateur peut ne pas voir tout de suite sa modification. Des données qui changent beaucoup font un historique énorme. Et la loi peut exiger une vraie suppression, qu’un nouvel événement ne fournit pas.' },
          quote: { en: 'Truly deleting data is surprisingly hard', fr: 'Supprimer vraiment des données est étonnamment difficile' } },
      ],
      scene: {
        title: { en: 'The cart is worked out from the events', fr: 'Le panier est déduit des événements' },
        setup(s) {
          const u = s.user(4, 14, { en: 'Client', fr: 'Client' });
          s.text(124, 14, { en: 'Event log', fr: 'Journal' });
          const row = (i, en, fr) => s.box(66, 28 + i * 42, 118, 34, { en, fr });
          const cart = s.box(240, 24, 112, 56, { en: 'Cart\nempty', fr: 'Panier\nvide' }), stats = s.box(240, 148, 112, 64, { en: 'New view:\n?', fr: 'Nouvelle vue :\n?' }, 'off');
          const e = []; const at = i => ({ x: 125, y: 45 + i * 42 });
          const add = async (i, en, fr, say) => { await s.fly(u, at(i), say, 700); e.push(row(i, en, fr)); await s.fly(e[i], cart, say, 700); };
          s.steps([
            { say: { en: 'The client wants a book. First it is a **command**: the shop checks that it can say yes.', fr: 'Le client veut un livre. C’est d’abord une **commande** : la boutique vérifie qu’elle peut dire oui.' }, run: () => s.fly(u, at(0), { en: 'book?', fr: 'livre ?' }, 900) },
            { say: { en: 'Accepted, so it becomes an **event** in the log. The cart is worked out from it.', fr: 'Acceptée, elle devient un **événement** dans le journal. Le panier en est déduit.' }, run: async () => { await add(0, 'added book', 'livre ajouté', { en: 'book', fr: 'livre' }); cart.say({ en: 'Cart\nbook', fr: 'Panier\nlivre' }); } },
            { say: { en: 'Then a lamp.', fr: 'Puis une lampe.' }, run: async () => { await add(1, 'added lamp', 'lampe ajoutée', { en: 'lamp', fr: 'lampe' }); cart.say({ en: 'Cart\nbook, lamp', fr: 'Panier\nlivre, lampe' }); } },
            { say: { en: 'The lamp goes back. **Nothing is erased**: a third event is added, and the cart changes.', fr: 'La lampe repart. **Rien n’est effacé** : on ajoute un troisième événement, et le panier change.' }, run: async () => { await add(2, 'removed lamp', 'lampe retirée', { en: '- lamp', fr: '- lampe' }); cart.say({ en: 'Cart\nbook', fr: 'Panier\nlivre' }); } },
            { say: { en: 'A cart lost in a crash? Replay the events from the top and it comes back the same.', fr: 'Un panier perdu dans une panne ? Rejouez les événements depuis le début : il revient identique.' }, run: async () => { cart.cls('bad').say({ en: 'Cart\nlost', fr: 'Panier\nperdu' }); await s.wait(500); for (const x of e) { x.cls('on'); await s.fly(x, cart, '', 450); x.cls('on', false); } cart.cls('bad', false).cls('good').say({ en: 'Cart\nbook', fr: 'Panier\nlivre' }); } },
            { say: { en: 'Months later, someone asks a new question: what do people almost buy? The log can answer. A cart table that deletes rows could not.', fr: 'Des mois plus tard, quelqu’un pose une nouvelle question : qu’achète-t-on presque ? Le journal peut répondre. Une table de paniers qui supprime ses lignes ne pourrait pas.' }, run: async () => { stats.cls('off', false); await Promise.all([1, 2].map(i => s.fly(e[i], stats, '', 900))); stats.cls('good').say({ en: 'New view:\nalmost bought\nlamp', fr: 'Nouvelle vue :\npresque acheté\nlampe' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'With event sourcing, a customer cancels a seat reservation. What do you do?', fr: 'En event sourcing, un client annule la réservation d’un siège. Que faites-vous ?' },
        options: [{ en: 'Delete the reservation event', fr: 'Supprimer l’événement de réservation' }, { en: 'Add a cancellation event', fr: 'Ajouter un événement d’annulation' }, { en: 'Edit the reservation event', fr: 'Modifier l’événement de réservation' }],
        answer: 1,
        why: { en: 'It remains true that the seat was once reserved. The cancellation is a new fact, added after it.', fr: 'Il reste vrai que le siège a été réservé. L’annulation est un nouveau fait, ajouté à la suite.' },
      },
      cards: [
        { id: 'command-event', q: { en: 'What is the difference between a command and an event?', fr: 'Quelle est la différence entre une commande et un événement ?' }, a: { en: 'A command is a request that can still be refused. An event is an accepted fact that nobody can reject.', fr: 'Une commande est une demande qui peut encore être refusée. Un événement est un fait accepté que personne ne peut rejeter.' } },
        { id: 'no-compaction', q: { en: 'Why can you not compact an event-sourcing log by keeping only the latest event?', fr: 'Pourquoi ne peut-on pas compacter un journal d’event sourcing en ne gardant que le dernier événement ?' }, a: { en: 'A later event usually does not replace the earlier ones. You need the full history to work out the state.', fr: 'Un événement récent ne remplace en général pas les précédents. Il faut tout l’historique pour déduire l’état.' } },
        { id: 'privacy-limit', q: { en: 'When is an append-only history a problem?', fr: 'Quand un historique que l’on ne peut qu’allonger pose-t-il problème ?' }, a: { en: 'When data changes so often that the history becomes huge, or when rules require that data truly disappear.', fr: 'Quand les données changent si souvent que l’historique devient énorme, ou quand des règles exigent une vraie suppression.' } },
      ],
    },
    {
      id: 'questions-that-wait', p: [464, 468],
      link: { en: 'then do something with them', fr: 'puis en faire quelque chose' },
      title: { en: 'In a stream, the questions wait for the data', fr: 'Dans un flux, ce sont les questions qui attendent' },
      line: {
        en: 'A database keeps data and forgets the question. Stream search **keeps the question** and lets the data run past it.',
        fr: 'Une base garde les données et oublie la question. La recherche dans un flux **garde la question** et laisse défiler les données.',
      },
      story: {
        en: ['In a library, the books stay on the shelves and you walk past them with your question.',
          'By a river, it is the other way round. You sit still with your question, “tell me when a red boat passes”, and **the boats go by**.',
          'Someone else counts all the boats each hour. A third keeps a map of where every boat is now. Same river, three different jobs.'],
        fr: ['Dans une bibliothèque, les livres restent sur les étagères et vous passez devant avec votre question.',
          'Au bord d’une rivière, c’est l’inverse. Vous restez assis avec votre question, « prévenez-moi quand un bateau rouge passe », et **les bateaux défilent**.',
          'Quelqu’un d’autre compte tous les bateaux à chaque heure. Un troisième tient une carte de leur position actuelle. Même rivière, trois métiers.'],
      },
      terms: ['complex-event-processing', 'time-window', 'event-stream', 'derived-data'],
      ideas: [
        { group: { en: 'What changes', fr: 'Ce qui change' }, p: 464,
          label: { en: 'Store it, show it, or make a new stream', fr: 'Stocker, montrer, ou créer un autre flux' },
          text: { en: 'Events can feed a database, alert a human, or be turned into other streams by a job. It resembles batch work, but sorting everything first is impossible: there is no end.', fr: 'Les événements peuvent nourrir une base, alerter un humain, ou être transformés en d’autres flux par un job. Cela ressemble au batch, mais tout trier d’abord est impossible : il n’y a pas de fin.' },
          quote: { en: 'The one crucial difference to batch jobs is that a stream never ends.', fr: 'La seule différence cruciale avec les jobs batch est qu’un flux ne finit jamais.' } },
        { group: { en: 'Looking for something', fr: 'Chercher quelque chose' }, p: 465,
          label: { en: 'Spot a pattern of events', fr: 'Repérer une suite d’événements' },
          text: { en: 'Complex event processing is like a regular expression for events. Uses of stream monitoring include card fraud, trading rules and machines failing in a factory. Esper is one such engine.', fr: 'Le CEP est comme une expression régulière pour les événements. La surveillance de flux sert par exemple contre la fraude à la carte, pour des règles de trading ou des machines en panne à l’usine. Esper est un de ces moteurs.' },
          quote: { en: 'queries are stored long-term, and events from the input streams continuously flow past them', fr: 'les requêtes sont stockées durablement, et les événements des flux d’entrée défilent sans cesse devant elles' } },
        { group: { en: 'Looking for something', fr: 'Chercher quelque chose' }, p: 467,
          label: { en: 'Be told about a match', fr: 'Être prévenu d’une correspondance' },
          text: { en: 'Media monitoring, or “tell me when a house like this is for sale”. Elasticsearch’s percolator is one tool. With many stored queries, index the queries too.', fr: 'La veille média, ou « prévenez-moi quand une maison comme celle-ci est en vente ». Le percolator d’Elasticsearch est un des outils. S’il y a beaucoup de requêtes enregistrées, indexez-les aussi.' },
          quote: { en: 'the queries are stored, and the documents run past the queries, like in CEP', fr: 'les requêtes sont stockées, et les documents défilent devant elles, comme en CEP' } },
        { group: { en: 'Keeping count, keeping up', fr: 'Compter, et tenir à jour' }, p: 466,
          label: { en: 'Measure over a time window', fr: 'Mesurer sur une fenêtre de temps' },
          text: { en: 'Rates, rolling averages, comparisons with last week. Storm, Spark Streaming, Flink, Samza and Kafka Streams were designed with this in mind. Some use approximate algorithms to save memory, but streaming itself is not approximate.', fr: 'Débits, moyennes mobiles, comparaisons avec la semaine passée. Storm, Spark Streaming, Flink, Samza et Kafka Streams sont conçus pour cela. Certains outils utilisent des algorithmes approximatifs pour économiser la mémoire, mais le streaming n’est pas approximatif en soi.' },
          quote: { en: 'there is nothing inherently approximate about stream processing', fr: 'le traitement de flux n’a rien d’approximatif par nature' } },
        { group: { en: 'Keeping count, keeping up', fr: 'Compter, et tenir à jour' }, p: 467,
          label: { en: 'Keep a view always fresh', fr: 'Garder une vue toujours à jour' },
          text: { en: 'A cache, an index or the state of an application can follow a change stream. Here the last few minutes are usually not enough: you may need every event since the start.', fr: 'Un cache, un index ou l’état d’une application peut suivre un flux de changements. Ici, les dernières minutes ne suffisent en général pas : il faut parfois tous les événements depuis le début.' },
          quote: { en: 'you need a window that stretches all the way back to the beginning of time', fr: 'il faut une fenêtre qui remonte jusqu’au début des temps' } },
      ],
      scene: {
        title: { en: 'Events flow past three questions that never sleep', fr: 'Des événements défilent devant trois questions toujours en éveil' },
        setup(s) {
          const src = s.box(6, 92, 76, 54, { en: 'Stream', fr: 'Flux' }, 'on');
          const q = [0, 1, 2].map(i => s.box(196, 12 + i * 76, 158, 62)); q.forEach(x => s.line(src, x));
          let pay = 0, all = 0, news = 0;
          const paint = () => {
            q[0].say({ en: `Alert if 3 payments\nin a row: ${pay} so far`, fr: `Alerte si 3 paiements\nde suite : ${pay}` });
            q[1].say({ en: `Events counted:\n${all}`, fr: `Événements comptés :\n${all}` });
            q[2].say({ en: `News about “robots”:\n${news} found`, fr: `Infos « robots » :\n${news} trouvées` });
          };
          paint();
          s.say({ en: 'The three questions on the right are stored. Send events and see who reacts. (Sample rules.)', fr: 'Les trois questions de droite sont enregistrées. Envoyez des événements et voyez qui réagit. (Règles d’exemple.)' });
          const send = async t => { q.forEach(x => x.cls('bad', false).cls('good', false)); await Promise.all(q.map(x => s.fly(src, x, t, 700))); all++; };
          s.button({ en: 'Card payment', fr: 'Paiement par carte' }, async () => {
            await send({ en: 'pay', fr: 'paie' }); pay++; paint();
            if (pay === 3) { q[0].cls('bad'); s.say({ en: '**Pattern found.** The first question saw three payments in a row and raises an alert at once.', fr: '**Suite reconnue.** La première question a vu trois paiements d’affilée et alerte aussitôt.' }); pay = 0; }
            else s.say({ en: 'The first question remembers it and waits for more. The second only counts. The third is not interested.', fr: 'La première question le retient et attend la suite. La deuxième compte, c’est tout. La troisième n’est pas intéressée.' });
          });
          s.button({ en: 'News: “robots”', fr: 'Info : « robots »' }, async () => {
            await send('robots'); pay = 0; news++; paint(); q[2].cls('good');
            s.say({ en: 'The third question was written **before** the article existed. It matches, so its owner is told.', fr: 'La troisième question a été écrite **avant** que l’article existe. Elle correspond : son auteur est prévenu.' });
          });
          s.button({ en: 'News: “weather”', fr: 'Info : « météo »' }, async () => {
            await send({ en: 'weather', fr: 'météo' }); pay = 0; paint();
            s.say({ en: 'No question matches. The event is counted and flows on. The questions stay.', fr: 'Aucune question ne correspond. L’événement est compté et s’en va. Les questions, elles, restent.' });
          });
        },
      },
      quiz: {
        q: { en: 'How does searching a stream differ from an ordinary search engine?', fr: 'En quoi chercher dans un flux diffère-t-il d’un moteur de recherche classique ?' },
        options: [{ en: 'It only gives approximate answers', fr: 'Cela ne donne que des réponses approximatives' }, { en: 'It first waits for all the documents', fr: 'On attend d’abord tous les documents' }, { en: 'The queries are stored and the documents pass by them', fr: 'Les requêtes sont stockées et les documents défilent devant' }],
        answer: 2,
        why: { en: 'An ordinary engine stores documents and runs queries over them. A stream search turns this around.', fr: 'Un moteur classique stocke les documents et y lance des requêtes. La recherche dans un flux inverse les rôles.' },
      },
      cards: [
        { id: 'reversed', q: { en: 'In complex event processing, what is stored and what passes by?', fr: 'En traitement d’événements complexes, qu’est-ce qui est stocké et qu’est-ce qui défile ?' }, a: { en: 'The queries are stored; the events flow past them.', fr: 'Les requêtes sont stockées ; les événements défilent devant elles.' } },
        { id: 'view-window', q: { en: 'Why is a five-minute window usually not enough to keep a materialized view up to date?', fr: 'Pourquoi une fenêtre de cinq minutes ne suffit-elle en général pas pour tenir à jour une vue matérialisée ?' }, a: { en: 'The view may depend on any event since the beginning, except those made obsolete and compacted away.', fr: 'La vue peut dépendre de tout événement depuis le début, sauf ceux devenus obsolètes et supprimés par compaction.' } },
        { id: 'approx', q: { en: 'Are streaming results always approximate?', fr: 'Les résultats du streaming sont-ils toujours approximatifs ?' }, a: { en: 'No. Approximate algorithms are an optional way to save memory.', fr: 'Non. Les algorithmes approximatifs sont une option pour économiser la mémoire.' } },
      ],
    },
    {
      id: 'star-wars-time', kind: 'case', p: [468, 471],
      parent: 'questions-that-wait', link: { en: 'counting goes wrong when times mix', fr: 'compter échoue si les temps se mélangent' },
      title: { en: 'Star Wars and the spike that never happened', fr: 'Star Wars et le pic qui n’a jamais eu lieu' },
      line: {
        en: 'When something **happened** and when you **saw it** are two different times. Mix them up and your graphs lie.',
        fr: 'Le moment où une chose **arrive** et celui où vous **la voyez** sont deux temps différents. Confondez-les, et vos graphiques mentent.',
      },
      story: {
        en: ['The Star Wars films came out in a strange order. Episodes IV, V and VI arrived in 1977, 1980 and 1983. Then came I, II and III in 1999, 2002 and 2005, and VII in 2015.',
          'If you watched each one when it was released, you met the story out of order. In the book’s analogy, the **episode number** is the event’s own time. The **day you watched it** is the processing time.',
          'People can cope with that. A program must be written for it. Here is the book’s other example.',
          'A program counts the requests per second of a website. You update it, and it stays off for a minute. When it comes back, it hurries through the requests that were waiting.',
          'If it uses **its own clock**, the graph shows an alarming spike. Yet the site received requests at a steady pace all along.'],
        fr: ['Les films Star Wars sont sortis dans un drôle d’ordre. Les épisodes IV, V et VI sont arrivés en 1977, 1980 et 1983. Puis les I, II et III en 1999, 2002 et 2005, et le VII en 2015.',
          'Si vous les avez vus à leur sortie, vous avez découvert l’histoire dans le désordre. Dans l’analogie du livre, le **numéro de l’épisode** est le temps propre de l’événement. Le **jour où vous l’avez vu** est le temps de traitement.',
          'Les humains s’en sortent. Un programme doit être écrit pour cela. Voici l’autre exemple du livre.',
          'Un programme compte les requêtes par seconde d’un site. Vous le mettez à jour, et il reste éteint une minute. À son retour, il avale vite les requêtes qui attendaient.',
          'S’il utilise **sa propre horloge**, le graphique montre un pic inquiétant. Pourtant, le site a reçu ses requêtes à un rythme régulier du début à la fin.'],
      },
      terms: ['event-time', 'processing-time', 'time-window'],
      ideas: [
        { group: { en: 'Two times', fr: 'Deux temps' }, p: 469,
          label: { en: 'The lazy way: use my own clock', fr: 'La solution facile : ma propre horloge' },
          text: { en: 'It is simple, and reasonable if events are handled almost instantly. Any real delay breaks it.', fr: 'C’est simple, et raisonnable si les événements sont traités presque aussitôt. Le moindre vrai retard casse tout.' },
          quote: { en: 'it breaks down if there is any significant processing lag', fr: 'cela ne marche plus dès qu’il y a un retard de traitement notable' } },
        { group: { en: 'Two times', fr: 'Deux temps' }, p: 469,
          label: { en: 'Delays are everywhere', fr: 'Les retards sont partout' },
          text: { en: 'Queues, network faults, a busy broker, a restart, or replaying old events. Two events can even reach you in the opposite order.', fr: 'Files d’attente, pannes réseau, broker débordé, redémarrage, ou relecture d’anciens événements. Deux événements peuvent même vous parvenir dans l’ordre inverse.' },
          quote: { en: 'message delays can also lead to unpredictable ordering of messages', fr: 'les retards peuvent aussi rendre imprévisible l’ordre des messages' } },
        { group: { en: 'What goes wrong', fr: 'Ce qui tourne mal' }, p: 469,
          label: { en: 'A restart looks like a rush', fr: 'Un redémarrage ressemble à une ruée' },
          text: { en: 'The backlog gets counted at the moment it is read. The graph blames your users for your own restart.', fr: 'Le retard accumulé est compté au moment où il est lu. Le graphique accuse vos utilisateurs de votre propre redémarrage.' },
          quote: { en: 'Confusing event time and processing time leads to bad data.', fr: 'Confondre temps de l’événement et temps de traitement produit de mauvaises données.' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: [468, 469],
          label: { en: 'Trust the time written in the event', fr: 'Se fier à l’heure écrite dans l’événement' },
          text: { en: 'Batch jobs do this: they can read a year of history in minutes and still sort it by the right day. Running them again gives the same answer.', fr: 'C’est ce que font les batchs : ils lisent un an d’histoire en quelques minutes et la rangent quand même au bon jour. Relancés, ils donnent la même réponse.' },
          quote: { en: 'the time at which the process is run has nothing to do with the time at which the events actually occurred', fr: 'l’heure à laquelle le traitement tourne n’a rien à voir avec celle où les événements se sont produits' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 471,
          label: { en: 'Even phones have wrong clocks', fr: 'Même les téléphones ont l’heure fausse' },
          text: { en: 'An offline app may send its events days later, and its clock may be wrong. So log three times: when it happened, when it was sent (both by the phone) and when it was received (by the server). The gap between the last two gives a good estimate of the phone’s error, if the network is quick.', fr: 'Une application hors ligne peut envoyer ses événements des jours plus tard, avec une horloge fausse. Notez donc trois heures : l’événement, l’envoi (selon le téléphone) et la réception (selon le serveur). L’écart entre les deux dernières donne une bonne estimation de l’erreur du téléphone, si le réseau est rapide.' },
          quote: { en: 'the clock on a user-controlled device often cannot be trusted', fr: 'on ne peut souvent pas se fier à l’horloge d’un appareil contrôlé par l’utilisateur' } },
      ],
      scene: {
        title: { en: 'Films out of order, then a false spike', fr: 'Des films dans le désordre, puis un faux pic' },
        setup(s) {
          const f = [['IV', 1977], ['V', 1980], ['VI', 1983], ['I', 1999], ['II', 2002], ['III', 2005], ['VII', 2015]];
          const X = i => 29 + i * 50, order = [3, 4, 5, 0, 1, 2, 6];
          const b = f.map(([n, y], i) => s.box(X(i) - 22, 40, 44, 46, `${n}\n${y}`));
          const t = s.text(180, 16, ''); let bars = [];
          const title = (en, fr) => t.say({ en, fr });
          const graph = v => v.forEach((h, i) => bars[i].set((h || 0) * 9, h ?? ''));
          s.steps([
            { say: { en: 'The films in the order they came out. That is **processing time**: when you could watch them.', fr: 'Les films dans l’ordre de sortie. C’est le **temps de traitement** : quand on pouvait les voir.' }, run: () => title('Order of release', 'Ordre de sortie') },
            { say: { en: 'The same films in the order of the story. That is **event time**. Same films, another order.', fr: 'Les mêmes films dans l’ordre de l’histoire. C’est le **temps de l’événement**. Mêmes films, autre ordre.' }, run: async () => { title('Order of the story', 'Ordre de l’histoire'); await Promise.all(order.map((k, i) => b[k].move(X(i), 63 + (i === 6 ? 0 : i < 3 ? 60 : 0), 900))); await Promise.all(order.map((k, i) => b[k].move(X(i), 63, 500))); } },
            { say: { en: 'Now a website. It receives a steady 5 requests per second. (Sample numbers.)', fr: 'Maintenant, un site web. Il reçoit 5 requêtes par seconde, régulièrement. (Chiffres d’exemple.)' }, run: () => { b.forEach(x => x.remove()); title('Requests per second, as counted', 'Requêtes par seconde, comptées'); bars = [...Array(8)].map((_, i) => s.bar(18 + i * 42, 206, 30, 0, '')); graph([5, 5, 5, 5, 5, 5, 5, 5]); } },
            { say: { en: 'The counting program restarts and is off for a while. By its own clock, it counts nothing.', fr: 'Le programme qui compte redémarre et s’éteint un moment. À sa propre horloge, il ne compte rien.' }, run: async () => { graph([5, 5, 5, 0, 0, null, null, null]); await s.wait(600); title('Restarting...', 'Redémarrage...'); } },
            { say: { en: 'It returns and rushes through the backlog. The graph shows a **spike of 15**. Your users did nothing special.', fr: 'Il revient et avale le retard. Le graphique montre un **pic à 15**. Vos utilisateurs n’ont rien fait de spécial.' }, run: async () => { title('By processing time', 'Selon le temps de traitement'); await s.wait(400); graph([5, 5, 5, 0, 0, 15, 5, 5]); bars[5].cls('bad'); } },
            { say: { en: 'Count again with the time written in each event. The spike vanishes: the pace was steady all along.', fr: 'Recomptez avec l’heure écrite dans chaque événement. Le pic disparaît : le rythme a toujours été régulier.' }, run: async () => { title('By event time', 'Selon le temps de l’événement'); await s.wait(400); bars[5].cls('bad', false); graph([5, 5, 5, 5, 5, 5, 5, 5]); bars.forEach(x => x.cls('good')); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Right after you restart your counting program, its graph shows a big spike of requests. What is the most likely reason?', fr: 'Juste après le redémarrage de votre programme de comptage, son graphique montre un gros pic. Quelle est la raison la plus probable ?' },
        options: [{ en: 'It counts the backlog at the time it reads it', fr: 'Il compte le retard à l’heure où il le lit' }, { en: 'Users rushed back to the site', fr: 'Les utilisateurs se sont rués sur le site' }, { en: 'Some events were lost', fr: 'Des événements ont été perdus' }],
        answer: 0,
        why: { en: 'It uses processing time. With the time written in the events, the rate would look steady.', fr: 'Il utilise le temps de traitement. Avec l’heure écrite dans les événements, le rythme paraîtrait régulier.' },
      },
      cards: [
        { id: 'episode', q: { en: 'In the Star Wars analogy, what is event time and what is processing time?', fr: 'Dans l’analogie Star Wars, qu’est-ce que le temps de l’événement et le temps de traitement ?' }, a: { en: 'Event time: the episode number. Processing time: the date you watched the film.', fr: 'Temps de l’événement : le numéro de l’épisode. Temps de traitement : la date à laquelle vous avez vu le film.' } },
        { id: 'three-stamps', q: { en: 'How do you correct a phone with a wrong clock?', fr: 'Comment corriger un téléphone dont l’horloge est fausse ?' }, a: { en: 'Compare the time it was sent (phone clock) with the time it was received (server clock), and apply the gap to the event’s time.', fr: 'Comparer l’heure d’envoi (téléphone) à l’heure de réception (serveur), puis appliquer cet écart à l’heure de l’événement.' } },
        { id: 'when-ok', q: { en: 'When is processing time good enough?', fr: 'Quand le temps de traitement suffit-il ?' }, a: { en: 'When the delay between an event and its processing is negligible.', fr: 'Quand le délai entre l’événement et son traitement est négligeable.' } },
      ],
    },
    {
      id: 'windows-of-time', p: [470, 472],
      parent: 'star-wars-time', link: { en: 'once you trust the right time', fr: 'une fois le bon temps choisi' },
      title: { en: 'Cut time into windows, and expect latecomers', fr: 'Découper le temps en fenêtres, et prévoir les retardataires' },
      line: {
        en: 'To count “per five minutes”, choose a **window shape**. Then decide what to do with events that show up after it closes.',
        fr: 'Pour compter « par cinq minutes », choisissez une **forme de fenêtre**. Décidez ensuite quoi faire des événements qui arrivent après sa fermeture.',
      },
      story: {
        en: ['You count the cars passing your house. You can write one number for each hour. You can write “the last hour” afresh every ten minutes. Or you can note the cars that came close together.',
          'All are honest counts. They answer different questions.',
          'And there is always a friend who runs in and says: “I saw one too, twenty minutes ago!” Do you **ignore her**, or **correct your page**?'],
        fr: ['Vous comptez les voitures devant chez vous. Vous pouvez écrire un nombre par heure. Ou refaire « la dernière heure » toutes les dix minutes. Ou noter les voitures passées à peu d’intervalle.',
          'Tous ces comptes sont honnêtes. Ils répondent à des questions différentes.',
          'Et il y a toujours une amie qui arrive en courant : « J’en ai vu une aussi, il y a vingt minutes ! » Allez-vous **l’ignorer**, ou **corriger votre page** ?'],
      },
      terms: ['time-window', 'straggler-event', 'event-time', 'sessionization'],
      ideas: [
        { group: { en: 'Four shapes', fr: 'Quatre formes' }, p: 472,
          label: { en: 'Tumbling: side by side', fr: 'Tumbling : côte à côte' },
          text: { en: 'Fixed length, no overlap. Round each timestamp down, for example to the minute, and you know its window.', fr: 'Durée fixe, sans chevauchement. Arrondissez chaque heure vers le bas, à la minute par exemple, et vous connaissez sa fenêtre.' },
          quote: { en: 'A tumbling window has a fixed length, and every event belongs to exactly one window.', fr: 'Une fenêtre tumbling a une durée fixe, et chaque événement appartient à une seule fenêtre.' } },
        { group: { en: 'Four shapes', fr: 'Quatre formes' }, p: 472,
          label: { en: 'Hopping: overlapping, smoother', fr: 'Hopping : avec chevauchement, plus lisse' },
          text: { en: 'Also a fixed length, but a new window starts before the last one ends, for example five minutes long, every minute. The curve is less jumpy.', fr: 'Durée fixe aussi, mais une nouvelle fenêtre s’ouvre avant la fin de la précédente : cinq minutes, toutes les minutes, par exemple. La courbe est moins saccadée.' },
          quote: { en: 'allows windows to overlap in order to provide some smoothing', fr: 'permet aux fenêtres de se chevaucher pour lisser un peu les valeurs' } },
        { group: { en: 'Four shapes', fr: 'Quatre formes' }, p: 472,
          label: { en: 'Sliding: whatever is close together', fr: 'Sliding : tout ce qui est proche' },
          text: { en: 'It groups events less than, say, five minutes apart, wherever they fall. Fixed windows can split such a pair.', fr: 'Elle réunit les événements séparés de moins de cinq minutes, par exemple, où qu’ils tombent. Des fenêtres fixes peuvent séparer une telle paire.' },
          quote: { en: 'A sliding window contains all the events that occur within some interval of each other.', fr: 'Une fenêtre sliding contient tous les événements qui se produisent à moins d’un certain intervalle les uns des autres.' } },
        { group: { en: 'Four shapes', fr: 'Quatre formes' }, p: 472,
          label: { en: 'Session: until the user goes quiet', fr: 'Session : jusqu’au silence de l’utilisateur' },
          text: { en: 'It has no fixed length. It ends after a silence, such as 30 minutes. Common in website analytics.', fr: 'Elle n’a pas de durée fixe. Elle se termine après un silence, de 30 minutes par exemple. Courant dans l’analyse de sites web.' },
          quote: { en: 'the window ends when the user has been inactive for some time', fr: 'la fenêtre se termine quand l’utilisateur est resté inactif un certain temps' } },
        { group: { en: 'When is it finished?', fr: 'Quand est-ce fini ?' }, p: 470,
          label: { en: 'You can never be sure', fr: 'On n’est jamais sûr' },
          text: { en: 'An event may still be stuck on some machine. You can wait a while and then close the window, but a latecomer is always possible.', fr: 'Un événement peut encore être bloqué sur une machine. On peut attendre un peu puis fermer la fenêtre, mais un retardataire reste toujours possible.' },
          quote: { en: 'you can never be sure when you have received all of the events for a particular window', fr: 'vous ne pouvez jamais être sûr d’avoir reçu tous les événements d’une fenêtre' } },
        { group: { en: 'When is it finished?', fr: 'Quand est-ce fini ?' }, p: 470,
          label: { en: 'Ignore latecomers, or correct', fr: 'Ignorer les retardataires, ou corriger' },
          text: { en: 'Ignoring is fine if they are few; count them and raise an alert if they become many. Otherwise publish a new value for the window.', fr: 'Les ignorer convient s’ils sont rares ; comptez-les et alertez s’ils deviennent nombreux. Sinon, publiez une nouvelle valeur pour la fenêtre.' },
          quote: { en: 'Publish a correction, an updated value for the window with stragglers included.', fr: 'Publiez une correction, une valeur mise à jour de la fenêtre avec les retardataires.' } },
      ],
      scene: {
        title: { en: 'The same events under four kinds of window', fr: 'Les mêmes événements sous quatre sortes de fenêtres' },
        setup(s) {
          const X = m => 20 + m * 32, ev = [0.8, 1.6, 3.6, 4.4, 8.2];
          s.line({ x: X(0), y: 52 }, { x: X(10), y: 52 });
          [0, 5, 10].forEach(m => s.text(X(m), 72, m === 5 ? '5 min' : String(m)));
          const dot = m => s.box(X(m) - 7, 38, 14, 28, '', 'on'); ev.forEach(dot);
          s.text(180, 16, { en: 'events, by the minute they happened', fr: 'événements, selon leur minute' });
          let w = [], late = false;
          const show = list => { w.forEach(x => x.remove()); w = list.map(([a, z, y, h = 22]) => s.box(X(a), y, (z - a) * 32, h, '')); };
          const count = (a, z) => ev.filter(e => e >= a && e < z).length;
          const say = i => (a, z) => w[i].say(String(count(a, z)));
          const tumbling = () => { show([[0, 4.95, 100, 34], [5, 10, 100, 34]]); say(0)(0, 5); say(1)(5, 10); };
          tumbling();
          s.say({ en: '**Tumbling.** Two windows of five minutes, side by side. Each event is counted once. (Sample events.)', fr: '**Tumbling.** Deux fenêtres de cinq minutes, côte à côte. Chaque événement est compté une fois. (Événements d’exemple.)' });
          s.button('Tumbling', async () => { tumbling(); s.say({ en: 'Two windows, no overlap. Each event is counted exactly once.', fr: 'Deux fenêtres, sans chevauchement. Chaque événement est compté exactement une fois.' }); });
          s.button('Hopping', async () => { const l = [0, 1, 2, 3, 4, 5]; show(l.map(i => [i, i + 5, 90 + i * 24, 20])); l.forEach(i => say(i)(i, i + 5)); s.say({ en: 'Five minutes long, a new one every minute. They overlap, so an event can be counted in several, and the numbers change more gently.', fr: 'Longues de cinq minutes, une nouvelle chaque minute. Elles se chevauchent : un événement compte dans plusieurs, et les chiffres varient plus doucement.' }); });
          s.button('Sliding', async () => { show([[3.6, 8.6, 104, 34]]); say(0)(3.6, 8.6); s.say({ en: 'The events at 3.6 and 8.2 are less than five minutes apart, so they belong together. The tumbling windows had split them.', fr: 'Les événements à 3,6 et 8,2 sont séparés de moins de cinq minutes : ils vont ensemble. Les fenêtres tumbling les avaient séparés.' }); });
          s.button('Session', async () => { show([[0.4, late ? 4.8 : 2, 104, 34], ...(late ? [] : [[3.2, 4.8, 104, 34]]), [7.6, 8.8, 104, 34]]); say(0)(0.4, late ? 4.8 : 2); if (!late) say(1)(3.2, 4.8); say(w.length - 1)(7.6, 8.8); s.say({ en: 'No fixed length. Here a silence of more than 1.5 minutes ends the session.', fr: 'Pas de durée fixe. Ici, un silence de plus de 1,5 minute termine la session.' }); });
          s.button({ en: 'A latecomer!', fr: 'Un retardataire !' }, async () => {
            if (late) return s.say({ en: 'The latecomer is already in.', fr: 'Le retardataire est déjà arrivé.' });
            tumbling(); await s.fly({ x: 340, y: 200 }, { x: X(2.6), y: 52 }, { en: 'late', fr: 'retard' }, 1200);
            late = true; ev.push(2.6); dot(2.6); w[0].cls('bad'); await s.wait(700); tumbling(); w[0].cls('good');
            s.say({ en: 'It happened at minute 2.6 but only arrived now. The first window had said 4. We **publish a correction**: 5. The other option was to ignore it.', fr: 'Il s’est produit à la minute 2,6 mais n’arrive que maintenant. La première fenêtre avait dit 4. On **publie une correction** : 5. L’autre option était de l’ignorer.' });
          });
        },
      },
      quiz: {
        q: { en: 'You want to group everything a visitor did until they stopped for 30 minutes. Which window?', fr: 'Vous voulez regrouper tout ce qu’un visiteur a fait jusqu’à 30 minutes d’inactivité. Quelle fenêtre ?' },
        options: [{ en: 'Tumbling', fr: 'Tumbling' }, { en: 'Session', fr: 'Session' }, { en: 'Hopping', fr: 'Hopping' }],
        answer: 1,
        why: { en: 'A session window has no fixed duration. It ends when the user has been inactive for some time.', fr: 'Une fenêtre de session n’a pas de durée fixe. Elle se termine quand l’utilisateur est inactif depuis un certain temps.' },
      },
      cards: [
        { id: 'tumble-hop', q: { en: 'What is the difference between tumbling and hopping windows?', fr: 'Quelle est la différence entre les fenêtres tumbling et hopping ?' }, a: { en: 'Both have a fixed length. Tumbling windows never overlap; hopping windows do, which smooths the result.', fr: 'Les deux ont une durée fixe. Les tumbling ne se chevauchent jamais ; les hopping si, ce qui lisse le résultat.' } },
        { id: 'stragglers', q: { en: 'What are your two options for a straggler event?', fr: 'Quelles sont vos deux options face à un événement retardataire ?' }, a: { en: 'Ignore it (and track how many you drop), or publish a corrected value for its window.', fr: 'L’ignorer (en comptant ceux que vous jetez), ou publier une valeur corrigée pour sa fenêtre.' } },
      ],
    },
    {
      id: 'joining-streams', p: [472, 476],
      parent: 'questions-that-wait', link: { en: 'when one stream is not enough', fr: 'quand un seul flux ne suffit pas' },
      title: { en: 'To join streams, you must remember', fr: 'Pour joindre des flux, il faut se souvenir' },
      line: {
        en: 'The other half may come later, or never. So the processor **keeps one side in memory** and checks it when the other arrives.',
        fr: 'L’autre moitié peut arriver plus tard, ou jamais. Le processeur **garde donc un côté en mémoire** et le consulte quand l’autre arrive.',
      },
      story: {
        en: ['You run a lost property desk. Someone reports a lost glove. You write it down. Later, someone brings a glove. You look at your list: **a match!**',
          'You cannot keep the list for ever, so after some time you cross the report out and say “never found”. That is news too.',
          'Sometimes the glove even comes **before** the report. So you keep two lists, one for each side.'],
        fr: ['Vous tenez le bureau des objets trouvés. Quelqu’un signale un gant perdu. Vous le notez. Plus tard, on vous apporte un gant. Vous regardez votre liste : **ça correspond !**',
          'Vous ne pouvez pas garder la liste pour toujours. Au bout d’un moment, vous barrez la ligne et dites « jamais retrouvé ». C’est aussi une information.',
          'Parfois, le gant arrive même **avant** le signalement. Vous tenez donc deux listes, une pour chaque côté.'],
      },
      terms: ['stream-enrichment', 'time-window', 'change-data-capture', 'fan-out'],
      ideas: [
        { group: { en: 'Three kinds of join', fr: 'Trois sortes de jointures' }, p: 473,
          label: { en: 'Stream and stream: match two events', fr: 'Flux et flux : associer deux événements' },
          text: { en: 'A search and the click that follows share a session ID. Keep both for a chosen time, such as an hour. A search that expires without a click counts too: you need both to know the click-through rate.', fr: 'Une recherche et le clic qui suit partagent un identifiant de session. Gardez les deux un temps choisi, une heure par exemple. Une recherche expirée sans clic compte aussi : il faut les deux pour connaître le taux de clic.' },
          quote: { en: 'you may choose to join a click with a search if they occur at most one hour apart', fr: 'vous pouvez choisir d’associer un clic à une recherche s’ils ont lieu à une heure d’intervalle au plus' } },
        { group: { en: 'Three kinds of join', fr: 'Trois sortes de jointures' }, p: 474,
          label: { en: 'Stream and table: add a profile', fr: 'Flux et table : ajouter un profil' },
          text: { en: 'Each activity event is completed with the user’s profile. Instead of asking a remote database, keep a local copy, and let change data capture keep it fresh.', fr: 'Chaque événement d’activité est complété par le profil de l’utilisateur. Au lieu d’interroger une base distante, gardez une copie locale, tenue à jour par la capture des changements.' },
          quote: { en: 'load a copy of the database into the stream processor so that it can be queried locally without a network round-trip', fr: 'charger une copie de la base dans le processeur de flux pour l’interroger sur place, sans aller-retour réseau' } },
        { group: { en: 'Three kinds of join', fr: 'Trois sortes de jointures' }, p: 475,
          label: { en: 'Table and table: a view kept fresh', fr: 'Table et table : une vue tenue à jour' },
          text: { en: 'Twitter’s timelines join tweets and follows. A tweet, a deletion, a follow or an unfollow each updates the ready-made timelines.', fr: 'Les fils de Twitter joignent les tweets et les abonnements. Un tweet, une suppression, un abonnement ou un désabonnement met à jour les fils tout prêts.' },
          quote: { en: 'The timelines are effectively a cache of the result of this query, updated every time the underlying tables change.', fr: 'Les fils sont en fait un cache du résultat de cette requête, mis à jour à chaque changement des tables sous-jacentes.' } },
        { group: { en: 'The hidden trap', fr: 'Le piège caché' }, p: [475, 476],
          label: { en: 'Which version do you join with?', fr: 'Avec quelle version joindre ?' },
          text: { en: 'Tax rates change. Reprocessing old sales with today’s rate gives wrong invoices. And there is typically no promised order between two streams.', fr: 'Les taux de taxe changent. Retraiter d’anciennes ventes avec le taux du jour donne de fausses factures. Et il n’y a en général aucun ordre promis entre deux flux.' },
          quote: { en: 'if state changes over time, and you join with some state, what point in time do you use for the join', fr: 'si l’état change avec le temps, et que vous joignez avec un état, quel moment choisissez-vous pour la jointure' } },
        { group: { en: 'The hidden trap', fr: 'Le piège caché' }, p: 476,
          label: { en: 'Give each version its own ID', fr: 'Donner un identifiant à chaque version' },
          text: { en: 'The invoice then notes the ID of the rate used at the time of sale. Reruns give the same answer, but every version must be kept, so no log compaction.', fr: 'La facture note alors l’identifiant du taux en vigueur à la vente. Relancer donne la même réponse, mais il faut garder toutes les versions : pas de compaction du journal.' },
          quote: { en: 'every time the tax rate changes, it is given a new identifier', fr: 'à chaque changement, le taux de taxe reçoit un nouvel identifiant' } },
      ],
      scene: {
        title: { en: 'Matching searches with clicks inside a one-hour window', fr: 'Associer recherches et clics dans une fenêtre d’une heure' },
        setup(s) {
          const a = s.box(6, 24, 88, 48, { en: 'Searches', fr: 'Recherches' }), b = s.box(6, 164, 88, 48, { en: 'Clicks', fr: 'Clics' });
          const m = s.box(130, 76, 104, 84), out = s.box(264, 76, 90, 84);
          s.line(a, m); s.line(b, m); s.line(m, out);
          let wait = [], n = 0, yes = 0, no = 0;
          const paint = () => { m.say({ en: `In memory:\n${wait.length ? wait.map(x => '#' + x).join(' ') : 'nothing'}`, fr: `En mémoire :\n${wait.length ? wait.map(x => '#' + x).join(' ') : 'rien'}` }); out.say({ en: `clicked: ${yes}\nignored: ${no}`, fr: `cliqué : ${yes}\nignoré : ${no}` }); };
          paint();
          s.say({ en: 'Each search has a session number. Send one, then decide what the user does.', fr: 'Chaque recherche a un numéro de session. Envoyez-en une, puis décidez ce que fait l’utilisateur.' });
          s.button({ en: 'A search', fr: 'Une recherche' }, async () => {
            if (wait.length > 3) return s.say({ en: 'Four searches are waiting. Click, or let an hour pass.', fr: 'Quatre recherches attendent. Cliquez, ou laissez passer une heure.' });
            n++; await s.fly(a, m, `#${n}`, 800); wait.push(n); paint();
            s.say({ en: `Search #${n} is remembered. Its click may come in seconds, in days, or never.`, fr: `La recherche #${n} est retenue. Son clic viendra dans quelques secondes, dans des jours, ou jamais.` });
          });
          s.button({ en: 'The click arrives', fr: 'Le clic arrive' }, async () => {
            if (!wait.length) return s.say({ en: 'No search is waiting. In real life the click would be remembered too, as it may arrive before its search.', fr: 'Aucune recherche n’attend. En vrai, le clic serait retenu aussi, car il peut arriver avant sa recherche.' });
            const k = wait[0]; await s.fly(b, m, `#${k}`, 800); wait.shift(); await s.fly(m, out, `#${k}`, 700); yes++; paint();
            s.say({ en: `Same session number: search #${k} and its click are joined.`, fr: `Même numéro de session : la recherche #${k} et son clic sont associés.` });
          });
          s.button({ en: 'An hour passes', fr: 'Une heure passe' }, async () => {
            if (!wait.length) return s.say({ en: 'Nothing was waiting.', fr: 'Rien n’attendait.' });
            const l = wait; wait = []; for (const k of l) await s.fly(m, out, `#${k}`, 500); no += l.length; paint();
            s.say({ en: 'The window closed. “Not clicked” is a result too. Without it, you could not measure how good your search is.', fr: 'La fenêtre s’est fermée. « Pas de clic » est aussi un résultat. Sans lui, impossible de mesurer la qualité de la recherche.' });
          });
        },
      },
      quiz: {
        q: { en: 'You reprocess last year’s sales. Which tax rate do you probably want to join with?', fr: 'Vous retraitez les ventes de l’an dernier. Avec quel taux de taxe voulez-vous probablement joindre ?' },
        options: [{ en: 'Today’s rate', fr: 'Le taux d’aujourd’hui' }, { en: 'The average of all rates', fr: 'La moyenne des taux' }, { en: 'The rate at the time of each sale', fr: 'Le taux au moment de chaque vente' }],
        answer: 2,
        why: { en: 'The state changed over time, so the join must use the version that was valid then.', fr: 'L’état a changé avec le temps : la jointure doit utiliser la version valable à ce moment-là.' },
      },
      cards: [
        { id: 'common-point', q: { en: 'What do all three stream joins have in common?', fr: 'Qu’ont en commun les trois jointures de flux ?' }, a: { en: 'The processor keeps state built from one input and looks into it when a message arrives on the other.', fr: 'Le processeur garde un état construit à partir d’une entrée et le consulte quand un message arrive sur l’autre.' } },
        { id: 'local-copy', q: { en: 'How does a stream processor keep its local copy of a user database fresh?', fr: 'Comment un processeur de flux tient-il à jour sa copie locale d’une base d’utilisateurs ?' }, a: { en: 'It subscribes to that database’s change log (change data capture).', fr: 'Il s’abonne au journal des changements de cette base (capture des changements).' } },
        { id: 'not-clicked', q: { en: 'Why not simply put the search details inside the click event?', fr: 'Pourquoi ne pas simplement mettre les détails de la recherche dans l’événement de clic ?' }, a: { en: 'You would never hear about searches with no click, so you could not calculate a true click-through rate.', fr: 'On ne saurait rien des recherches sans clic, donc impossible de calculer un vrai taux de clic.' } },
      ],
    },
    {
      id: 'effectively-once', p: [476, 479],
      parent: 'questions-that-wait', link: { en: 'and when a machine crashes', fr: 'et quand une machine plante' },
      title: { en: 'After a crash, count each event once', fr: 'Après une panne, compter chaque événement une fois' },
      line: {
        en: 'A stream cannot start over from the beginning. Save your place often, and make sure that **doing it twice changes nothing**.',
        fr: 'Un flux ne peut pas repartir du début. Notez souvent votre position, et faites en sorte que **refaire ne change rien**.',
      },
      story: {
        en: ['You water ten plants and the phone rings. When you come back: did you already water the fourth?',
          'If the rule is “pour one more glass”, doing it again drowns the plant. If the rule is “fill the pot **up to the line**”, doing it again changes nothing.',
          'Or put a little number on each pot you have finished. Then you simply look.'],
        fr: ['Vous arrosez dix plantes et le téléphone sonne. À votre retour : la quatrième est-elle déjà faite ?',
          'Si la règle est « versez un verre de plus », recommencer noie la plante. Si la règle est « remplissez **jusqu’au trait** », recommencer ne change rien.',
          'Ou posez un petit numéro sur chaque pot terminé. Il suffit alors de regarder.'],
      },
      terms: ['exactly-once-semantics', 'microbatching', 'idempotent-operation', 'consumer-offset'],
      ideas: [
        { group: { en: 'The goal', fr: 'Le but' }, p: 476,
          label: { en: 'As if nothing went wrong', fr: 'Comme si de rien n’était' },
          text: { en: 'Records may be processed twice, as long as the result does not show it. Batch jobs wait until the end to show their output. A stream has no end, so it needs other tricks.', fr: 'Des enregistrements peuvent être traités deux fois, tant que le résultat ne le montre pas. Un batch attend la fin pour montrer sa sortie. Un flux n’a pas de fin : il lui faut d’autres astuces.' },
          quote: { en: 'the visible effect in the output is as if they had only been processed once', fr: 'l’effet visible dans le résultat est le même que s’ils n’avaient été traités qu’une fois' } },
        { group: { en: 'Inside the framework', fr: 'À l’intérieur du framework' }, p: 477,
          label: { en: 'Small batches, or checkpoints', fr: 'Petits lots, ou checkpoints' },
          text: { en: 'Spark Streaming cuts the stream into blocks of about a second. Flink regularly saves its state and restarts from there. Both protect only what stays inside: an email already sent cannot be taken back.', fr: 'Spark Streaming découpe le flux en blocs d’environ une seconde. Flink enregistre régulièrement son état et repart de là. Les deux ne protègent que ce qui reste à l’intérieur : un e-mail déjà parti ne se rattrape pas.' },
          quote: { en: 'as soon as output leaves the stream processor', fr: 'dès que la sortie quitte le processeur de flux' } },
        { group: { en: 'Results that go outside', fr: 'Quand le résultat sort' }, p: 477,
          label: { en: 'All or nothing', fr: 'Tout ou rien' },
          text: { en: 'Messages sent, database writes, state and the consumer’s offset must all move together. Google Cloud Dataflow and VoltDB do this inside their own system.', fr: 'Messages envoyés, écritures en base, état et offset du consommateur doivent avancer ensemble. Google Cloud Dataflow et VoltDB le font à l’intérieur de leur propre système.' },
          quote: { en: 'Those things either all need to happen atomically, or none of them must happen', fr: 'Tout cela doit se produire de façon atomique, ou alors rien ne doit se produire' } },
        { group: { en: 'Results that go outside', fr: 'Quand le résultat sort' }, p: 478,
          label: { en: 'Make repeating harmless', fr: 'Rendre la répétition sans danger' },
          text: { en: 'Setting a value twice is harmless; adding one twice is not. Store the message’s offset beside the value, and you can tell that an update was already done.', fr: 'Fixer deux fois une valeur est sans danger ; ajouter un deux fois, non. Rangez l’offset du message à côté de la valeur : vous saurez que la mise à jour est déjà faite.' },
          quote: { en: 'you can tell whether an update has already been applied, and avoid performing the same update again', fr: 'vous pouvez savoir si une mise à jour a déjà été appliquée, et éviter de la refaire' } },
        { group: { en: 'Getting the memory back', fr: 'Retrouver la mémoire' }, p: 479,
          label: { en: 'Copy the state, or rebuild it', fr: 'Copier l’état, ou le reconstruire' },
          text: { en: 'Counters and join tables must survive too. Flink saves snapshots, Samza and Kafka Streams send state changes to a compacted Kafka topic. For a short window, replaying the events may be enough. No choice is best everywhere.', fr: 'Les compteurs et les tables de jointure doivent survivre aussi. Flink enregistre des instantanés, Samza et Kafka Streams envoient les changements d’état dans un topic Kafka compacté. Pour une fenêtre courte, rejouer les événements peut suffire. Aucun choix n’est le meilleur partout.' },
          quote: { en: 'keep state local to the stream processor, and replicate it periodically', fr: 'garder l’état sur place, dans le processeur de flux, et le répliquer régulièrement' } },
      ],
      scene: {
        title: { en: 'The same message processed twice after a crash', fr: 'Le même message traité deux fois après une panne' },
        setup(s) {
          const log = s.box(6, 88, 84, 60, { en: 'Log\nmessage 7', fr: 'Journal\nmessage 7' }), p = s.box(134, 90, 88, 56, { en: 'Processor', fr: 'Processeur' });
          const db = s.db(264, 74, 90, 88);
          s.line(log, p); s.line(p, db); const right = s.text(180, 20, { en: 'right answer after message 7: 11 visits', fr: 'bonne réponse après le message 7 : 11 visites' }), res = s.text(180, 206, '');
          const show = (n, o) => db.say(o ? { en: `${n} visits\n(offset ${o})`, fr: `${n} visites\n(offset ${o})` } : { en: `${n} visits`, fr: `${n} visites` });
          show(10);
          s.say({ en: 'Message 7 says “one more visit”. The processor will crash just after writing. (Sample values.)', fr: 'Le message 7 dit « une visite de plus ». Le processeur va planter juste après l’écriture. (Valeurs d’exemple.)' });
          const first = async o => {
            db.cls('bad', false).cls('good', false); res.say(''); show(10, o && 6);
            await s.fly(log, p, '7', 500); await s.fly(p, db, '+1', 500); show(11, o && 7);
            p.cls('bad').say({ en: 'Processor\ncrash!', fr: 'Processeur\npanne !' }); res.say({ en: 'crash before noting “7 is done”', fr: 'panne avant d’avoir noté « 7 est fait »' }); await s.wait(800);
            p.cls('bad', false).say({ en: 'Processor', fr: 'Processeur' }); res.say({ en: 'restart: message 7 comes again', fr: 'redémarrage : le message 7 revient' }); await s.fly(log, p, '7', 700);
          };
          s.button({ en: 'Just add one', fr: 'Ajouter un, c’est tout' }, async () => {
            await first(); await s.fly(p, db, '+1', 600); show(12); db.cls('bad');
            s.say({ en: '12 visits: one too many. Adding one is **not** idempotent, so doing it again changes the result.', fr: '12 visites : une de trop. Ajouter un n’est **pas** idempotent : le refaire change le résultat.' });
          });
          s.button({ en: 'Also store the offset', fr: 'Noter aussi l’offset' }, async () => {
            await first(true); await s.fly(p, db, '7 ?', 600); await s.fly(db, p, { en: 'done', fr: 'fait' }, 600); db.cls('good');
            s.say({ en: 'The database remembers that the last update came from message 7. The processor sees it and skips. Still 11.', fr: 'La base se souvient que la dernière mise à jour venait du message 7. Le processeur le voit et passe. Toujours 11.' });
          });
        },
      },
      quiz: {
        q: { en: 'Which of these operations is idempotent?', fr: 'Laquelle de ces opérations est idempotente ?' },
        options: [{ en: 'Send a welcome email', fr: 'Envoyer un e-mail de bienvenue' }, { en: 'Set the status to “paid”', fr: 'Mettre le statut à « payé »' }, { en: 'Add 1 to the counter', fr: 'Ajouter 1 au compteur' }],
        answer: 1,
        why: { en: 'Writing the same fixed value again changes nothing. A second email or a second +1 would be noticed.', fr: 'Réécrire la même valeur fixe ne change rien. Un second e-mail ou un second +1 se remarquerait.' },
      },
      cards: [
        { id: 'better-name', q: { en: 'Why is “effectively-once” a more accurate name than “exactly-once”?', fr: 'Pourquoi « effectively-once » décrit-il mieux la réalité que « exactly-once » ?' }, a: { en: 'Records may really be processed several times. Only the visible effect is as if it happened once.', fr: 'Les enregistrements peuvent vraiment être traités plusieurs fois. Seul l’effet visible est celui d’une seule fois.' } },
        { id: 'checkpoint-limit', q: { en: 'What can microbatches and checkpoints not protect on their own?', fr: 'Que ne protègent pas, à eux seuls, les microbatchs et les checkpoints ?' }, a: { en: 'Effects outside the framework, such as emails or writes to another database: a retry causes them again.', fr: 'Les effets hors du framework, comme des e-mails ou des écritures dans une autre base : une relance les provoque à nouveau.' } },
        { id: 'offset-trick', q: { en: 'How do you make a non-idempotent database update safe to repeat when reading from Kafka?', fr: 'Comment rendre sans danger la répétition d’une mise à jour non idempotente lue depuis Kafka ?' }, a: { en: 'Store the message’s offset with the value, and skip the update if that offset was already applied.', fr: 'Ranger l’offset du message avec la valeur, et sauter la mise à jour si cet offset est déjà appliqué.' } },
      ],
    },
  ],
});
