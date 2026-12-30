chapter('ddia', {
  id: 'ch8', n: 8, p: [273, 318],
  title: { en: 'The trouble with distributed systems', fr: 'Les ennuis des systèmes distribués' },
  line: {
    en: 'Put your program on several machines and three things stop being trustworthy: the network, the clocks, and even a node’s idea of itself.',
    fr: 'Mettez votre programme sur plusieurs machines et trois choses cessent d’être sûres : le réseau, les horloges et même l’idée qu’un nœud se fait de lui-même.',
  },
  story: {
    en: ['On one computer, a program works or it does not. Spread it over several machines and a new situation appears: some parts are broken, others are fine, and **nobody can tell you exactly which**.',
      'This chapter is openly pessimistic. Messages get lost or arrive late. Clocks drift and jump. A program can fall asleep in the middle of a line and wake up without knowing it.',
      'Learn these traps first. The next chapter builds the answers on top of them.'],
    fr: ['Sur un seul ordinateur, un programme marche ou ne marche pas. Répartissez-le sur plusieurs machines et une situation nouvelle apparaît : certaines pièces sont cassées, d’autres vont bien, et **personne ne peut vous dire exactement lesquelles**.',
      'Ce chapitre est franchement pessimiste. Les messages se perdent ou arrivent en retard. Les horloges dérivent et sautent. Un programme peut s’endormir au milieu d’une ligne et se réveiller sans le savoir.',
      'Apprenez d’abord ces pièges. Le chapitre suivant construit les réponses par-dessus.'],
  },
  terms: [
    { id: 'partial-failure', p: 275, name: { en: 'partial failure', fr: 'défaillance partielle' }, def: {
      en: 'Some parts of a distributed system are broken in an unpredictable way while the others still work.',
      fr: 'Certaines parties d’un système distribué sont cassées de façon imprévisible pendant que les autres fonctionnent encore.' } },
    { id: 'nondeterministic', p: [274, 275], name: { en: 'nondeterministic', fr: 'non déterministe' }, def: {
      en: 'The same operation may work one time and fail the next, unpredictably. A healthy single computer is the opposite: same operation, same result.',
      fr: 'La même opération peut réussir une fois et échouer la suivante, sans prévenir. Un ordinateur seul en bon état fait l’inverse : même opération, même résultat.' } },
    { id: 'checkpoint-restart', p: 275, name: { en: 'checkpoint', fr: 'point de reprise (checkpoint)' }, def: {
      en: 'A saved copy of a computation’s state on durable storage, from which it can restart after a fault.',
      fr: 'Une copie de l’état d’un calcul, gardée sur un stockage durable, à partir de laquelle on peut repartir après un défaut.' } },
    { id: 'asynchronous-network', p: 278, name: { en: 'asynchronous packet network', fr: 'réseau asynchrone à paquets' }, def: {
      en: 'A network that promises neither when a message will arrive nor that it will arrive at all. The internet and most datacenter networks are like this.',
      fr: 'Un réseau qui ne promet ni quand un message arrivera, ni même qu’il arrivera. Internet et la plupart des réseaux de datacenter sont ainsi.' } },
    { id: 'network-partition', p: 279, name: { en: 'network partition (netsplit)', fr: 'partition réseau (netsplit)' }, def: {
      en: 'A network fault that cuts one part of the network off from the rest. Unrelated to partitions (shards) of a database.',
      fr: 'Un défaut qui coupe une partie du réseau du reste. Rien à voir avec les partitions (shards) d’une base de données.' } },
    { id: 'timeout', p: 279, name: { en: 'timeout', fr: 'délai d’attente (timeout)' }, def: {
      en: 'The moment you stop waiting and assume no answer will come. It does not tell you whether the other side got your request.',
      fr: 'Le moment où l’on cesse d’attendre en supposant qu’aucune réponse ne viendra. Il ne dit pas si l’autre a reçu la requête.' } },
    { id: 'unbounded-delay', p: 282, name: { en: 'unbounded delay', fr: 'délai non borné' }, def: {
      en: 'A delay with no upper limit: a packet may take any amount of time to arrive.',
      fr: 'Un délai sans limite supérieure : un paquet peut mettre n’importe quel temps à arriver.' } },
    { id: 'network-congestion', p: 282, name: { en: 'network congestion', fr: 'congestion du réseau' }, def: {
      en: 'A link is so busy that packets must queue for their turn. If the switch’s queue fills up, packets are dropped.',
      fr: 'Un lien est si chargé que les paquets font la queue. Si la file du switch se remplit, des paquets sont jetés.' } },
    { id: 'flow-control', p: 282, name: { en: 'flow control (backpressure)', fr: 'contrôle de flux (backpressure)' }, def: {
      en: 'A sender slows itself down to avoid overloading a link or the receiver. TCP does this.',
      fr: 'L’émetteur ralentit de lui-même pour ne pas surcharger un lien ou le destinataire. TCP le fait.' } },
    { id: 'noisy-neighbor', p: 284, name: { en: 'noisy neighbor', fr: 'voisin bruyant' }, def: {
      en: 'Another customer on the same shared machines or links who uses a lot of resources and makes your delays vary.',
      fr: 'Un autre client des mêmes machines ou liens partagés, qui consomme beaucoup et fait varier vos délais.' } },
    { id: 'circuit', p: [284, 285], name: { en: 'circuit', fr: 'circuit' }, def: {
      en: 'A fixed amount of bandwidth reserved along the whole route of a phone call, until the call ends.',
      fr: 'Une quantité fixe de bande passante réservée sur tout le trajet d’un appel téléphonique, jusqu’à la fin de l’appel.' } },
    { id: 'ntp', p: 288, name: { en: 'NTP (Network Time Protocol)', fr: 'NTP (Network Time Protocol)' }, def: {
      en: 'The most common way to synchronize clocks: a computer adjusts its clock to the time reported by a group of servers.',
      fr: 'Le moyen le plus courant de synchroniser les horloges : l’ordinateur règle la sienne sur l’heure donnée par un groupe de serveurs.' } },
    { id: 'time-of-day-clock', p: 288, name: { en: 'time-of-day clock (wall-clock)', fr: 'horloge calendaire (wall-clock)' }, def: {
      en: 'The clock that gives the date and time. It can be reset and jump backward.',
      fr: 'L’horloge qui donne la date et l’heure. Elle peut être remise à l’heure et revenir en arrière.' } },
    { id: 'monotonic-clock', p: [288, 289], name: { en: 'monotonic clock', fr: 'horloge monotone' }, def: {
      en: 'A clock that always moves forward, made to measure durations. Its value means nothing on its own or on another machine.',
      fr: 'Une horloge qui avance toujours, faite pour mesurer des durées. Sa valeur seule, ou sur une autre machine, ne veut rien dire.' } },
    { id: 'clock-drift', p: 289, name: { en: 'clock drift', fr: 'dérive d’horloge' }, def: {
      en: 'A computer’s quartz clock running a little faster or slower than it should.',
      fr: 'L’horloge à quartz d’un ordinateur qui avance un peu trop vite ou trop lentement.' } },
    { id: 'logical-clock', p: 293, name: { en: 'logical clock', fr: 'horloge logique' }, def: {
      en: 'A counter that goes up with events. It says what came before what, and nothing about the time of day.',
      fr: 'Un compteur qui augmente au fil des événements. Il dit ce qui précède quoi, et rien sur l’heure.' } },
    { id: 'confidence-interval', p: [293, 294], name: { en: 'confidence interval (of a clock)', fr: 'intervalle de confiance (d’une horloge)' }, def: {
      en: 'The range of times in which the real time most likely falls. A clock reading is better seen as this range than as one instant.',
      fr: 'La plage de temps où se trouve très probablement l’heure réelle. Mieux vaut voir une lecture d’horloge ainsi que comme un instant précis.' } },
    { id: 'lease', p: 295, name: { en: 'lease', fr: 'bail (lease)' }, def: {
      en: 'A lock with an end time. Its holder must renew it regularly, otherwise another node can take over.',
      fr: 'Un verrou avec une date de fin. Celui qui le tient doit le renouveler régulièrement, sinon un autre nœud peut prendre la place.' } },
    { id: 'stop-the-world', p: 296, name: { en: 'stop-the-world pause', fr: 'pause stop-the-world' }, def: {
      en: 'A moment when the garbage collector freezes every running thread to clean up memory.',
      fr: 'Un moment où le garbage collector fige tous les threads pour nettoyer la mémoire.' } },
    { id: 'hard-real-time', p: 298, name: { en: 'hard real-time system', fr: 'système temps réel dur' }, def: {
      en: 'A system that must respond before a set deadline, because missing it may cause a failure of the whole system. Aircraft and airbags are examples.',
      fr: 'Un système qui doit répondre avant une échéance fixée, car la manquer peut faire échouer tout le système. Exemples : avions et airbags.' } },
    { id: 'majority-quorum', p: 301, name: { en: 'majority quorum', fr: 'quorum majoritaire' }, def: {
      en: 'A decision counts only if more than half of the nodes vote for it. Two opposite majorities cannot exist at once.',
      fr: 'Une décision ne compte que si plus de la moitié des nœuds votent pour. Deux majorités opposées ne peuvent pas exister en même temps.' } },
    { id: 'fencing-token', p: 303, name: { en: 'fencing token', fr: 'jeton de clôture (fencing token)' }, def: {
      en: 'A number given with each lock, higher every time. The storage refuses a write whose number is older than one it has already seen.',
      fr: 'Un numéro donné avec chaque verrou, plus grand à chaque fois. Le stockage refuse une écriture dont le numéro est plus ancien qu’un numéro déjà vu.' } },
    { id: 'byzantine-fault', p: 304, name: { en: 'Byzantine fault', fr: 'défaut byzantin' }, def: {
      en: 'A node that “lies”: it sends faulty or corrupted answers, such as claiming to have received a message it never got.',
      fr: 'Un nœud qui « ment » : il envoie des réponses fausses ou corrompues, par exemple en prétendant avoir reçu un message jamais arrivé.' } },
    { id: 'system-model', p: 307, name: { en: 'system model', fr: 'modèle de système' }, def: {
      en: 'A description of what an algorithm is allowed to assume about timing and faults.',
      fr: 'Une description de ce qu’un algorithme a le droit de supposer sur le temps et les défauts.' } },
    { id: 'safety-liveness', p: [308, 309], name: { en: 'safety and liveness', fr: 'sûreté et vivacité' }, def: {
      en: 'Safety: once the promise is broken, the damage is done. Liveness: the promise may not hold yet, but it can still be kept later.',
      fr: 'Sûreté : une fois la promesse rompue, le mal est fait. Vivacité : la promesse n’est peut-être pas encore tenue, mais elle peut l’être plus tard.' } },
  ],
  concepts: [
    {
      id: 'partial-failures', p: [274, 277],
      link: { en: 'first, accept being half-broken', fr: 'd’abord, accepter d’être à moitié cassé' },
      title: { en: 'Many machines means half-broken is normal', fr: 'Avec plusieurs machines, être à moitié cassé est normal' },
      line: {
        en: 'One computer is either fine or broken. A group of computers can be both at once, and your software has to live with it.',
        fr: 'Un ordinateur marche ou il est cassé. Un groupe d’ordinateurs peut être les deux à la fois, et votre logiciel doit vivre avec.',
      },
      story: {
        en: ['A soloist who loses her voice stops the concert. Everyone knows at once: no more music.',
          'Now picture a choir of a thousand singers. Tonight, someone surely has a cold. If the whole choir stopped each time, there would never be a concert. So the others keep singing.',
          'A **supercomputer** tends to behave like the soloist. An **internet service** has to be the choir.'],
        fr: ['Une soliste qui perd sa voix arrête le concert. Tout le monde le sait aussitôt : plus de musique.',
          'Imaginez maintenant un chœur de mille chanteurs. Ce soir, quelqu’un est forcément enrhumé. Si tout le chœur s’arrêtait à chaque fois, il n’y aurait jamais de concert. Alors les autres continuent.',
          'Un **supercalculateur** se comporte plutôt comme la soliste. Un **service internet** doit être le chœur.'],
      },
      terms: ['partial-failure', 'nondeterministic', 'checkpoint-restart', 'rolling-upgrade'],
      ideas: [
        { group: { en: 'What changes', fr: 'Ce qui change' }, p: 274,
          label: { en: 'One computer: all or nothing', fr: 'Un ordinateur : tout ou rien' },
          text: { en: 'With good software, one machine works fully or stops. Designers chose this: a clean crash is easier to deal with than a wrong result.', fr: 'Avec un bon logiciel, une machine marche complètement ou s’arrête. C’est un choix de conception : un arrêt net est plus facile à gérer qu’un résultat faux.' },
          quote: { en: 'we prefer a computer to crash completely rather than returning a wrong result', fr: 'nous préférons qu’un ordinateur plante complètement plutôt que de renvoyer un résultat faux' } },
        { group: { en: 'What changes', fr: 'Ce qui change' }, p: 275,
          label: { en: 'Many computers: sometimes, unpredictably', fr: 'Plusieurs ordinateurs : parfois, sans prévenir' },
          text: { en: 'Anything that involves several nodes and the network may work now and fail later. You may not even learn whether it worked.', fr: 'Tout ce qui implique plusieurs nœuds et le réseau peut marcher maintenant et échouer ensuite. Vous ne saurez peut-être même pas si cela a marché.' },
          quote: { en: 'it may sometimes work and sometimes unpredictably fail', fr: 'cela peut parfois marcher et parfois échouer de manière imprévisible' } },
        { group: { en: 'Two ways to cope', fr: 'Deux façons de réagir' }, p: 275,
          label: { en: 'Supercomputer: stop everything', fr: 'Supercalculateur : tout arrêter' },
          text: { en: 'The job saves its state from time to time. When a node fails, a common answer is to stop the whole cluster, repair, and restart from the last checkpoint. Fine for weather forecasts.', fr: 'Le calcul enregistre son état de temps en temps. Quand un nœud tombe, on arrête souvent tout le cluster, on répare, puis on repart du dernier point de reprise. Parfait pour la météo.' },
          quote: { en: 'it deals with partial failure by letting it escalate into total failure', fr: 'il traite la défaillance partielle en la laissant devenir une défaillance totale' } },
        { group: { en: 'Two ways to cope', fr: 'Deux façons de réagir' }, p: 276,
          label: { en: 'Internet service: keep going', fr: 'Service internet : continuer' },
          text: { en: 'Users need an answer at any time, so stopping for repairs is not acceptable. Surviving a lost node also lets you update one machine at a time.', fr: 'Les utilisateurs veulent une réponse à tout moment : s’arrêter pour réparer n’est pas acceptable. Survivre à la perte d’un nœud permet aussi de mettre à jour une machine à la fois.' },
          quote: { en: 'in a system with thousands of nodes, it is reasonable to assume that something is always broken', fr: 'dans un système de milliers de nœuds, il est raisonnable de supposer que quelque chose est toujours cassé' } },
        { group: { en: 'How it can work', fr: 'Comment cela peut marcher' }, p: 277,
          label: { en: 'Reliable things from unreliable parts', fr: 'Du fiable avec des pièces peu fiables' },
          text: { en: 'IP may lose, delay, repeat or shuffle packets. TCP, built on top, resends what is missing, removes duplicates and restores the order. It still cannot remove delays.', fr: 'IP peut perdre, retarder, répéter ou mélanger les paquets. TCP, construit au-dessus, renvoie ce qui manque, retire les doublons et rétablit l’ordre. Il ne peut pas supprimer les délais.' },
          quote: { en: 'there is always a limit to how much more reliable it can be', fr: 'il y a toujours une limite au gain de fiabilité possible' } },
        { group: { en: 'How it can work', fr: 'Comment cela peut marcher' }, p: 277,
          label: { en: 'Expect faults and rehearse them', fr: 'Prévoir les défauts et s’entraîner' },
          text: { en: 'Think about a wide range of faults, even unlikely ones, and create them on purpose in your test environment.', fr: 'Pensez à toutes sortes de défauts, même peu probables, et provoquez-les exprès dans votre environnement de test.' },
          quote: { en: 'In distributed systems, suspicion, pessimism, and paranoia pay off.', fr: 'Dans les systèmes distribués, la méfiance, le pessimisme et la paranoïa sont payants.' } },
      ],
      scene: {
        title: { en: 'The same broken node in a supercomputer and in an internet service', fr: 'Le même nœud cassé dans un supercalculateur et dans un service internet' },
        setup(s) {
          s.text(88, 18, { en: 'Supercomputer', fr: 'Supercalculateur' }); s.text(272, 18, { en: 'Internet service', fr: 'Service internet' });
          const four = x => [0, 1, 2, 3].map(i => s.box(x + (i % 2) * 78, 38 + (i >> 1) * 52, 66, 40, { en: `Node ${i + 1}`, fr: `Nœud ${i + 1}` }));
          const sup = four(16), web = four(200);
          const job = s.box(16, 164, 144, 54), svc = s.box(200, 164, 144, 54);
          let done = 0, saved = 0, broken = false;
          const paint = () => {
            sup.forEach((n, i) => n.cls('bad', broken && i === 1).cls('off', broken));
            web.forEach((n, i) => n.cls('bad', broken && i === 1).cls('off', broken && i === 1).cls('good', broken && i !== 1));
            job.say(broken ? { en: 'All stopped', fr: 'Tout est arrêté' } : { en: `Job: ${done}%\nSaved: ${saved}%`, fr: `Calcul : ${done} %\nGardé : ${saved} %` }).cls('bad', broken);
            svc.say(broken ? { en: 'Still serving\n3 nodes of 4', fr: 'Sert toujours\n3 nœuds sur 4' } : { en: 'Serving users\n4 nodes of 4', fr: 'Sert les clients\n4 nœuds sur 4' }).cls('good');
          };
          paint();
          s.say({ en: 'Let them work, then break node 2 on both sides. (Sample values.)', fr: 'Laissez-les travailler, puis cassez le nœud 2 des deux côtés. (Valeurs d’exemple.)' });
          s.button({ en: 'Work', fr: 'Travailler' }, async () => {
            const ok = web.filter((n, i) => !broken || i !== 1);
            await Promise.all([...ok.map(n => s.fly(svc, n, '?', 700)), ...(broken ? [] : sup.map(n => s.fly(n, job, '+5%', 700)))]);
            if (broken) return s.say({ en: 'The service answers with three nodes. The supercomputer waits for a repair.', fr: 'Le service répond avec trois nœuds. Le supercalculateur attend la réparation.' });
            if (done < 100) { saved = done; done += 20; }
            paint();
            s.say({ en: 'Both move on. The supercomputer also saves its state from time to time.', fr: 'Les deux avancent. Le supercalculateur enregistre aussi son état de temps en temps.' });
          });
          s.button({ en: 'Break node 2', fr: 'Casser le nœud 2' }, async () => {
            broken = true; paint();
            s.say({ en: 'Same fault, two answers. Left: stop everything. Right: carry on without it.', fr: 'Même défaut, deux réponses. À gauche : tout arrêter. À droite : continuer sans lui.' });
          });
          s.button({ en: 'Repair', fr: 'Réparer' }, async () => {
            if (!broken) return s.say({ en: 'Nothing to repair.', fr: 'Rien à réparer.' });
            broken = false; done = saved; paint();
            s.say({ en: `The job restarts from its last checkpoint, ${saved}%. The service never stopped.`, fr: `Le calcul repart du dernier point de reprise, ${saved} %. Le service, lui, ne s’est jamais arrêté.` });
          });
        },
      },
      quiz: {
        q: { en: 'Why can’t an internet service handle a broken node the way a supercomputer often does?', fr: 'Pourquoi un service internet ne peut-il pas traiter un nœud cassé comme le fait souvent un supercalculateur ?' },
        options: [{ en: 'Its nodes never fail', fr: 'Ses nœuds ne tombent jamais' }, { en: 'It has no way to save data', fr: 'Il n’a aucun moyen d’enregistrer des données' }, { en: 'Users need it at any time, so it cannot stop for repairs', fr: 'Les utilisateurs en ont besoin à tout moment : il ne peut pas s’arrêter pour réparer' }],
        answer: 2,
        why: { en: 'An offline job can stop and restart with little harm. An online service cannot stop the cluster each time a node breaks.', fr: 'Un calcul hors ligne peut s’arrêter et repartir sans grand dommage. Un service en ligne ne peut pas arrêter le cluster à chaque nœud cassé.' },
      },
      cards: [
        { id: 'define', q: { en: 'What is a partial failure?', fr: 'Qu’est-ce qu’une défaillance partielle ?' }, a: { en: 'Some parts of a distributed system are broken, unpredictably, while others work fine.', fr: 'Certaines parties d’un système distribué sont cassées, de façon imprévisible, alors que d’autres vont bien.' } },
        { id: 'tcp-ip', q: { en: 'How does TCP show that you can build something reliable from something unreliable?', fr: 'En quoi TCP montre-t-il qu’on peut construire du fiable sur du peu fiable ?' }, a: { en: 'IP can lose, repeat or reorder packets. TCP resends, removes duplicates and reorders. But it cannot remove delays.', fr: 'IP peut perdre, répéter ou mélanger les paquets. TCP les renvoie, retire les doublons et les remet en ordre. Mais il ne peut pas supprimer les délais.' } },
      ],
    },
    {
      id: 'no-answer', p: [277, 281],
      parent: 'partial-failures', link: { en: 'you may not even know, because', fr: 'on ne le sait même pas, car' },
      title: { en: 'Silence tells you nothing', fr: 'Le silence ne vous apprend rien' },
      line: {
        en: 'You sent a request and got no reply. Was it lost? Was the other machine down? Was the job done and only the reply lost? You cannot tell.',
        fr: 'Vous avez envoyé une requête et rien ne revient. Perdue ? Machine en panne ? Travail fait mais réponse perdue ? Impossible à savoir.',
      },
      story: {
        en: ['You post a letter to your grandmother asking her to feed your cat. A week goes by. No answer.',
          'Maybe the letter was lost. Maybe she is away. Maybe she fed the cat and **her reply** was lost. From your mailbox, all three look the same: empty.',
          'If you send a second letter, the cat may be fed twice.'],
        fr: ['Vous écrivez à votre grand-mère pour lui demander de nourrir votre chat. Une semaine passe. Pas de réponse.',
          'La lettre s’est peut-être perdue. Elle est peut-être absente. Elle a peut-être nourri le chat et c’est **sa réponse** qui s’est perdue. Vu de votre boîte aux lettres, les trois se ressemblent : elle est vide.',
          'Si vous envoyez une deuxième lettre, le chat sera peut-être nourri deux fois.'],
      },
      terms: ['asynchronous-network', 'timeout'],
      ideas: [
        { group: { en: 'What the network promises', fr: 'Ce que promet le réseau' }, p: 278,
          label: { en: 'Machines share only a network', fr: 'Les machines ne partagent qu’un réseau' },
          text: { en: 'In a shared-nothing system each machine keeps its own memory and disk. Messages are the only link, and the network guarantees neither their arrival nor their delay.', fr: 'Dans un système shared-nothing, chaque machine a sa mémoire et son disque. Les messages sont le seul lien, et le réseau ne garantit ni leur arrivée ni leur délai.' },
          quote: { en: 'the network gives no guarantees as to when it will arrive, or whether it will arrive at all', fr: 'le réseau ne garantit ni quand il arrivera, ni même s’il arrivera' } },
        { group: { en: 'What the network promises', fr: 'Ce que promet le réseau' }, p: 279,
          label: { en: 'Six causes, one symptom', fr: 'Six causes, un seul symptôme' },
          text: { en: 'Request lost, request queued, node dead, node paused, reply lost, reply late. From where you stand they look identical.', fr: 'Requête perdue, requête en file, nœud mort, nœud en pause, réponse perdue, réponse en retard. De votre place, tout se ressemble.' },
          quote: { en: 'the only information you have is that you haven’t received a response yet', fr: 'la seule information que vous avez est que vous n’avez pas encore reçu de réponse' } },
        { group: { en: 'What you can do', fr: 'Ce que vous pouvez faire' }, p: 279,
          label: { en: 'Give up after a timeout', fr: 'Abandonner après un délai' },
          text: { en: 'This is the usual answer. Beware: your request may still be waiting in a queue and get delivered after you gave up.', fr: 'C’est la réponse habituelle. Attention : votre requête attend peut-être encore dans une file et sera livrée après votre abandon.' },
          quote: { en: 'when a timeout occurs, you still don’t know whether the remote node got your request or not', fr: 'quand le délai expire, vous ne savez toujours pas si le nœud distant a reçu votre requête ou non' } },
        { group: { en: 'What you can do', fr: 'Ce que vous pouvez faire' }, p: 280,
          label: { en: 'Use the hints when they come', fr: 'Profiter des indices quand il y en a' },
          text: { en: 'The operating system may refuse a connection if the process is gone. A script can announce a crash to the other nodes, as in HBase. Handy, yet you cannot count on it.', fr: 'Le système d’exploitation peut refuser la connexion si le processus a disparu. Un script peut annoncer un crash aux autres nœuds, comme dans HBase. C’est utile, mais on ne peut pas compter dessus.' },
          quote: { en: 'the uncertainty about the network makes it difficult to tell whether a node is working or not', fr: 'l’incertitude du réseau rend difficile de savoir si un nœud fonctionne ou non' } },
        { group: { en: 'What you can do', fr: 'Ce que vous pouvez faire' }, p: 281,
          label: { en: 'Only the application can say “done”', fr: 'Seule l’application peut dire « c’est fait »' },
          text: { en: 'TCP may confirm that a packet was delivered while the application crashed before handling it. Success needs a clear yes from the application.', fr: 'TCP peut confirmer la livraison d’un paquet alors que l’application a planté avant de le traiter. Pour être sûr, il faut un oui clair de l’application.' },
          quote: { en: 'you need a positive response from the application itself', fr: 'il vous faut une réponse positive de l’application elle-même' } },
      ],
      scene: {
        title: { en: 'Guess why the answer never came', fr: 'Devinez pourquoi la réponse n’est jamais venue' },
        setup(s) {
          const you = s.user(20, 60, { en: 'You', fr: 'Vous' }), net = s.box(136, 58, 88, 54, { en: 'Network', fr: 'Réseau' }), node = s.db(264, 52, 84, 66, 'Service');
          const know = s.box(20, 160, 320, 48, { en: 'What you know: nothing sent yet', fr: 'Ce que vous savez : rien d’envoyé' });
          s.line(you, net); s.line(net, node);
          const why = [
            { en: 'The **request** was lost. Nothing was done.', fr: 'La **requête** s’est perdue. Rien n’a été fait.' },
            { en: 'The request arrived, but the node was **down**. Nothing was done.', fr: 'La requête est arrivée, mais le nœud était **en panne**. Rien n’a été fait.' },
            { en: 'The work **was done**. Only the reply was lost. Asking again would do it twice.', fr: 'Le travail **a été fait**. Seule la réponse s’est perdue. Redemander le ferait deux fois.' },
          ];
          let n = -1, waiting = false;
          const clear = () => { net.cls('bad', false); node.cls('bad', false).cls('off', false).cls('good', false).say('Service'); };
          s.say({ en: 'Send a request. Guess what happened, then look behind the curtain. Do it three times.', fr: 'Envoyez une requête. Devinez ce qui s’est passé, puis regardez derrière le rideau. Faites-le trois fois.' });
          s.button({ en: 'Send a request', fr: 'Envoyer une requête' }, async () => {
            clear(); n = (n + 1) % 3; waiting = true;
            know.say({ en: 'What you know: waiting...', fr: 'Ce que vous savez : on attend...' });
            await s.fly(you, net, '?', 700); await s.wait(1200);
            know.say({ en: 'What you know: no answer', fr: 'Ce que vous savez : pas de réponse' });
            s.say({ en: 'Time is up. Lost request? Dead node? Lost reply? It looks the same every time.', fr: 'Le délai est passé. Requête perdue ? Nœud mort ? Réponse perdue ? Cela se ressemble à chaque fois.' });
          });
          s.button({ en: 'Show what happened', fr: 'Montrer ce qui s’est passé' }, async () => {
            if (!waiting) return s.say({ en: 'Send a request first.', fr: 'Envoyez d’abord une requête.' });
            waiting = false; clear();
            if (n === 1) node.cls('bad').cls('off').say({ en: 'Service\ndown', fr: 'Service\nen panne' });
            await s.fly(you, net, '?', 700);
            if (n === 0) net.cls('bad'); else await s.fly(net, node, '?', 700);
            if (n === 2) { node.cls('good').say({ en: 'Service\ndone', fr: 'Service\nfait' }); await s.fly(node, net, 'ok', 700); net.cls('bad'); }
            s.say(why[n]);
          });
        },
      },
      quiz: {
        q: { en: 'Your payment request times out. What do you know for sure?', fr: 'Votre requête de paiement dépasse le délai. Que savez-vous avec certitude ?' },
        options: [{ en: 'Only that no answer has arrived so far', fr: 'Seulement qu’aucune réponse n’est arrivée pour l’instant' }, { en: 'The payment did not happen', fr: 'Le paiement n’a pas eu lieu' }, { en: 'The other server has crashed', fr: 'L’autre serveur a planté' }],
        answer: 0,
        why: { en: 'The request may have been lost, may still be queued, or may have been processed with only the reply lost.', fr: 'La requête a pu se perdre, attendre encore dans une file, ou être traitée alors que seule la réponse s’est perdue.' },
      },
      cards: [
        { id: 'causes', q: { en: 'You get no reply. Name three possible reasons.', fr: 'Vous n’avez pas de réponse. Citez trois raisons possibles.' }, a: { en: 'The request was lost or is queued, the node is down or paused, or the reply was lost or is late.', fr: 'La requête est perdue ou en file, le nœud est en panne ou en pause, ou la réponse est perdue ou en retard.' } },
        { id: 'tcp-ack', q: { en: 'TCP says the packet was delivered. Why is that not enough?', fr: 'TCP dit que le paquet est livré. Pourquoi cela ne suffit-il pas ?' }, a: { en: 'The application may have crashed before handling it. You need a yes from the application.', fr: 'L’application a pu planter avant de le traiter. Il faut un oui de l’application.' } },
      ],
    },
    {
      id: 'network-faults-seen', kind: 'case', p: [279, 280],
      parent: 'no-answer', link: { en: 'it happens for real', fr: 'cela arrive pour de vrai' },
      title: { en: 'Network faults people really saw', fr: 'Des pannes de réseau vraiment observées' },
      line: {
        en: 'Unplugged racks, misconfigured switches, a link that works one way only, even sharks. It happens inside well-run datacenters too.',
        fr: 'Des racks coupés, des switchs mal configurés, un lien qui ne marche que dans un sens, et même des requins. Cela arrive aussi dans des datacenters bien tenus.',
      },
      story: {
        en: ['After decades of building networks, are they reliable by now? The book collects the evidence.',
          '**The count.** A study of one medium-sized datacenter found about **12 network faults a month**. Half cut off a single machine. The other half cut off a whole rack.',
          '**The disappointment.** Another study looked at switches and load balancers. Doubling the equipment did not reduce faults as much as you might hope. People still misconfigure switches, and that is a major cause of outages.',
          '**The odd ones.** During a switch’s software upgrade, a problem could delay packets for more than a minute. One network interface sometimes dropped everything coming in while sending out just fine. Sharks might bite undersea cables.',
          '**The lesson.** Untested error handling can do arbitrary damage: a cluster stuck for good even after the network is back, or even all your data deleted.'],
        fr: ['Après des décennies de réseaux, sont-ils enfin fiables ? Le livre rassemble les preuves.',
          '**Le compte.** Une étude d’un datacenter de taille moyenne a relevé environ **12 pannes de réseau par mois**. La moitié coupait une seule machine. L’autre moitié coupait un rack entier.',
          '**La déception.** Une autre étude s’est penchée sur les switchs et les répartiteurs de charge. Doubler le matériel ne réduit pas les pannes autant qu’on l’espère. Les humains configurent toujours mal des switchs, et c’est une cause majeure de coupures.',
          '**Les bizarreries.** Pendant la mise à jour logicielle d’un switch, un problème a pu retarder des paquets de plus d’une minute. Une carte réseau perdait parfois tout ce qui entrait, tout en envoyant très bien. Des requins peuvent mordre les câbles sous-marins.',
          '**La leçon.** Une gestion d’erreurs non testée peut faire n’importe quel dégât : un cluster bloqué pour de bon même après le retour du réseau, voire toutes vos données effacées.'],
      },
      terms: ['network-partition', 'fault'],
      ideas: [
        { group: { en: 'What was measured', fr: 'Ce qui a été mesuré' }, p: 279,
          label: { en: 'About a dozen faults a month', fr: 'Environ une douzaine de pannes par mois' },
          text: { en: 'That was one medium-sized datacenter. Half of the faults took a full rack off the network.', fr: 'C’était un datacenter de taille moyenne. La moitié des pannes coupait un rack entier du réseau.' },
          quote: { en: 'about 12 network faults per month, of which half disconnected a single machine', fr: 'environ 12 pannes de réseau par mois, dont la moitié déconnectait une seule machine' } },
        { group: { en: 'What was measured', fr: 'Ce qui a été mesuré' }, p: 279,
          label: { en: 'Spare gear does not fix people', fr: 'Le matériel en double ne corrige pas l’humain' },
          text: { en: 'A second switch helps less than expected, since a wrong setting can still break things.', fr: 'Un deuxième switch aide moins que prévu, car un mauvais réglage peut toujours tout casser.' },
          quote: { en: 'it doesn’t guard against human error (e.g., misconfigured switches), which is a major cause of outages', fr: 'cela ne protège pas de l’erreur humaine (par exemple des switchs mal configurés), une cause majeure de coupures' } },
        { group: { en: 'What was measured', fr: 'Ce qui a été mesuré' }, p: 279,
          label: { en: 'A link can work in one direction only', fr: 'Un lien peut ne marcher que dans un sens' },
          text: { en: 'A machine that you can hear may be unable to hear you.', fr: 'Une machine que vous entendez ne vous entend peut-être pas.' },
          quote: { en: 'just because a network link works in one direction doesn’t guarantee it’s also working in the opposite direction', fr: 'qu’un lien réseau marche dans un sens ne garantit pas qu’il marche aussi dans l’autre' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 280,
          label: { en: 'Decide what happens, then test it', fr: 'Décider ce qui se passe, puis le tester' },
          text: { en: 'Trigger network problems on purpose and check that the system recovers. This is the idea behind Chaos Monkey.', fr: 'Provoquez exprès des problèmes de réseau et vérifiez que le système s’en remet. C’est l’idée de Chaos Monkey.' },
          quote: { en: 'you do need to know how your software reacts to network problems and ensure that the system can recover', fr: 'vous devez savoir comment votre logiciel réagit aux problèmes de réseau et vous assurer que le système peut s’en remettre' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 280,
          label: { en: 'Handling can be as simple as an error', fr: 'Gérer peut se limiter à un message d’erreur' },
          text: { en: 'You do not have to survive every fault. If your network is normally fairly reliable, telling users about the problem may be enough.', fr: 'Vous n’avez pas à survivre à toutes les pannes. Si votre réseau est d’habitude assez fiable, prévenir les utilisateurs peut suffire.' },
          quote: { en: 'a valid approach may be to simply show an error message to users', fr: 'une approche valable peut être de simplement afficher un message d’erreur aux utilisateurs' } },
      ],
      scene: {
        title: { en: 'A tour of real network faults, one rack at a time', fr: 'Une visite des vraies pannes de réseau, sur un rack' },
        setup(s) {
          const chips = [...Array(12)].map((_, i) => s.box(13 + i * 28, 12, 24, 24, '!', 'off'));
          const sw = s.box(68, 72, 92, 44, 'Switch'), sw2 = s.box(200, 72, 92, 44, 'Switch 2', 'off');
          const m = [0, 1, 2, 3].map(i => s.box(18 + i * 84, 172, 72, 46, `Machine\n${i + 1}`));
          m.forEach(x => s.line(sw, x));
          const calm = () => { chips.forEach(c => c.cls('off').cls('on', false)); [sw, sw2, ...m].forEach(x => x.cls('bad', false).cls('good', false)); m.forEach(x => x.cls('off', false)); };
          s.steps([
            { say: { en: 'One rack in a datacenter. Four machines talk through a switch. All is well.', fr: 'Un rack dans un datacenter. Quatre machines se parlent par un switch. Tout va bien.' }, run: () => Promise.all([s.fly(m[0], sw, { en: 'hi', fr: 'salut' }, 700), s.fly(m[3], sw, { en: 'hi', fr: 'salut' }, 700)]) },
            { say: { en: 'A study counted about **12 network faults a month** in a medium-sized datacenter. Half of them cut off a **single machine**.', fr: 'Une étude a compté environ **12 pannes de réseau par mois** dans un datacenter de taille moyenne. La moitié coupait **une seule machine**.' }, run: async () => { for (const c of chips) { c.cls('off', false); await s.wait(80); } chips.slice(0, 6).forEach(c => c.cls('on')); m[1].cls('bad').cls('off'); } },
            { say: { en: 'The other half cut off an **entire rack**. All four machines vanish together.', fr: 'L’autre moitié coupait **un rack entier**. Les quatre machines disparaissent ensemble.' }, run: async () => { chips.forEach((c, i) => c.cls('on', i > 5)); sw.cls('bad'); m.forEach(x => x.cls('bad').cls('off')); } },
            { say: { en: 'So you add a second switch. It helps less than you might hope: someone can **misconfigure** it.', fr: 'Vous ajoutez donc un deuxième switch. Il aide moins qu’espéré : quelqu’un peut **mal le configurer**.' }, run: async () => { calm(); m.forEach(x => s.line(sw2, x)); sw2.cls('off', false); await s.wait(900); sw2.cls('bad'); sw.cls('bad'); } },
            { say: { en: 'Stranger: a network interface that sends well but sometimes drops **everything that comes in**.', fr: 'Plus étrange : une carte réseau qui envoie bien mais perd parfois **tout ce qui entre**.' }, run: async () => { calm(); m[2].cls('bad'); await s.fly(m[2], sw, { en: 'hi', fr: 'salut' }, 800); sw.cls('good'); await s.fly(sw, m[2], { en: 'hello?', fr: 'allô ?' }, 800); } },
            { say: { en: 'And a problem during a switch upgrade can hold packets back for **more than a minute**. Your code must be ready for all of this.', fr: 'Et un problème pendant la mise à jour d’un switch peut retenir des paquets **plus d’une minute**. Votre code doit être prêt à tout cela.' }, run: async () => { calm(); sw.cls('bad').say({ en: 'Switch\nupgrading', fr: 'Switch\nmise à jour' }); await s.fly(m[0], m[3], { en: 'late', fr: 'retard' }, 3000); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'You install a second switch “to be safe”. What did the study suggest?', fr: 'Vous installez un deuxième switch « pour être tranquille ». Que suggère l’étude ?' },
        options: [{ en: 'Faults should disappear', fr: 'Les pannes devraient disparaître' }, { en: 'Faults drop less than hoped, since people still make mistakes', fr: 'Les pannes baissent moins qu’espéré, car les humains se trompent encore' }, { en: 'Faults double', fr: 'Les pannes doublent' }],
        answer: 1,
        why: { en: 'Redundant equipment does not protect against human error, such as misconfigured switches.', fr: 'Le matériel redondant ne protège pas de l’erreur humaine, comme un switch mal configuré.' },
      },
      cards: [
        { id: 'untested', q: { en: 'What can happen if network errors are not handled and tested?', fr: 'Que peut-il arriver si les erreurs de réseau ne sont ni gérées ni testées ?' }, a: { en: 'Anything: a cluster stuck even after the network recovers, or even deleted data.', fr: 'N’importe quoi : un cluster bloqué même après le retour du réseau, voire des données effacées.' } },
        { id: 'handle-tolerate', q: { en: 'Does handling network faults mean your service must survive them?', fr: 'Gérer les pannes de réseau oblige-t-il à y survivre ?' }, a: { en: 'No. An error message can be enough if the network is normally reliable. But you must know how your software reacts and that it recovers.', fr: 'Non. Un message d’erreur peut suffire si le réseau est d’habitude fiable. Mais vous devez savoir comment votre logiciel réagit et qu’il s’en remet.' } },
      ],
    },
    {
      id: 'timeouts-and-queues', p: [281, 287],
      parent: 'no-answer', link: { en: 'so you must guess when to give up', fr: 'il faut donc deviner quand abandonner' },
      title: { en: 'There is no perfect timeout', fr: 'Le délai d’attente parfait n’existe pas' },
      line: {
        en: 'Wait too long and users suffer. Give up too soon and you bury a machine that was only slow. Queues make the right number move all the time.',
        fr: 'Attendez trop et les utilisateurs souffrent. Abandonnez trop tôt et vous enterrez une machine qui était juste lente. Les files d’attente font bouger sans cesse la bonne valeur.',
      },
      story: {
        en: ['You wait for a friend at the cinema. Leave after two minutes and you may miss her: she was only stuck in traffic. Wait two hours and you miss the film.',
          'If the road always took ten minutes, choosing would be easy. But a road has traffic jams, and so does a network.',
          'You could reserve a private lane for her, empty all day long. She would always be on time. It would also cost a fortune.'],
        fr: ['Vous attendez une amie au cinéma. Partez après deux minutes et vous risquez de la manquer : elle était juste dans les bouchons. Attendez deux heures et vous manquez le film.',
          'Si la route prenait toujours dix minutes, le choix serait simple. Mais une route a des bouchons, et un réseau aussi.',
          'Vous pourriez lui réserver une voie privée, vide toute la journée. Elle serait toujours à l’heure. Cela coûterait aussi une fortune.'],
      },
      terms: ['timeout', 'unbounded-delay', 'network-congestion', 'flow-control', 'noisy-neighbor', 'circuit'],
      ideas: [
        { group: { en: 'Choosing a timeout', fr: 'Choisir un délai' }, p: 281,
          label: { en: 'Long waits or false deaths', fr: 'Longue attente ou fausse mort' },
          text: { en: 'A short timeout spots faults sooner but may condemn a node that is just slow. Then another node may repeat its action, such as sending the same email twice.', fr: 'Un délai court repère plus vite les défauts mais peut condamner un nœud simplement lent. Un autre nœud risque alors de refaire son action, comme envoyer deux fois le même e-mail.' },
          quote: { en: 'A short timeout detects faults faster, but carries a higher risk of incorrectly declaring a node dead', fr: 'Un délai court détecte les défauts plus vite, mais augmente le risque de déclarer un nœud mort à tort' } },
        { group: { en: 'Choosing a timeout', fr: 'Choisir un délai' }, p: 281,
          label: { en: 'False alarms can spread', fr: 'Les fausses alertes se propagent' },
          text: { en: 'A “dead” node’s work moves to the others. If they are already overloaded, they slow down too, and the whole system can fall.', fr: 'Le travail d’un nœud « mort » passe aux autres. S’ils sont déjà surchargés, ils ralentissent aussi, et tout le système peut tomber.' },
          quote: { en: 'transferring its load to other nodes can cause a cascading failure', fr: 'transférer sa charge à d’autres nœuds peut provoquer une défaillance en cascade' } },
        { group: { en: 'Choosing a timeout', fr: 'Choisir un délai' }, p: 284,
          label: { en: 'Measure, then let it adapt', fr: 'Mesurer, puis laisser s’adapter' },
          text: { en: 'Observe round-trip times over a long period and many machines. Better: let the system adjust by itself, as the Phi Accrual failure detector does in Akka and Cassandra.', fr: 'Observez les temps d’aller-retour sur une longue période et beaucoup de machines. Mieux : laissez le système s’ajuster seul, comme le détecteur Phi Accrual dans Akka et Cassandra.' },
          quote: { en: 'systems can continually measure response times and their variability (jitter), and automatically adjust timeouts', fr: 'les systèmes peuvent mesurer en continu les temps de réponse et leur variabilité (jitter), et ajuster automatiquement les délais' } },
        { group: { en: 'Why delays vary', fr: 'Pourquoi les délais varient' }, p: 282,
          label: { en: 'Queues everywhere', fr: 'Des files d’attente partout' },
          text: { en: 'Packets wait in the switch, in the operating system, in the virtual machine monitor, and at the sender. When a system runs close to its maximum, queues grow very fast.', fr: 'Les paquets attendent dans le switch, dans le système d’exploitation, dans l’hyperviseur et chez l’émetteur. Quand un système approche de son maximum, les files grandissent très vite.' },
          quote: { en: 'the variability of packet delays on computer networks is most often due to queueing', fr: 'la variabilité des délais des paquets sur les réseaux informatiques vient le plus souvent des files d’attente' } },
        { group: { en: 'Why delays vary', fr: 'Pourquoi les délais varient' }, p: 283,
          label: { en: 'TCP for completeness, UDP for freshness', fr: 'TCP pour tout recevoir, UDP pour l’instant présent' },
          text: { en: 'TCP resends lost packets, which adds delay. UDP does not. In an internet call, a late piece of sound is useless, so a short silence is better.', fr: 'TCP renvoie les paquets perdus, ce qui ajoute du délai. UDP ne le fait pas. Dans un appel par internet, un son en retard ne sert plus à rien : mieux vaut un court silence.' },
          quote: { en: 'UDP is a good choice in situations where delayed data is worthless.', fr: 'UDP est un bon choix quand des données en retard ne valent plus rien.' } },
        { group: { en: 'Could it be otherwise?', fr: 'Pourrait-il en être autrement ?' }, p: [284, 286],
          label: { en: 'Fixed delays exist, and cost more', fr: 'Des délais fixes existent, mais coûtent plus' },
          text: { en: 'A phone call reserves its own bandwidth, so nothing queues. Shared networks were chosen because web pages, emails and files come in bursts, and sharing uses the wire better.', fr: 'Un appel téléphonique réserve sa bande passante : rien ne fait la queue. On a choisi des réseaux partagés parce que pages web, e-mails et fichiers arrivent par rafales, et que le partage utilise mieux le câble.' },
          quote: { en: 'Variable delays in networks are not a law of nature, but simply the result of a cost/ benefit trade-off.', fr: 'Les délais variables des réseaux ne sont pas une loi de la nature, mais simplement le résultat d’un compromis entre coût et bénéfice.' } },
      ],
      scene: {
        title: { en: 'Set the timeout: who gets declared dead?', fr: 'Réglez le délai : qui est déclaré mort ?' },
        setup(s) {
          const base = [18, 30, 24, 52, 20, 38, 26, 64], names = 'ABCDEFGH';
          const bars = base.map((h, i) => s.bar(16 + i * 36, 206, 24, h, names[i]));
          const dead = s.bar(308, 206, 30, 186, { en: 'dead', fr: 'mort' }, 'off');
          const a = s.text(0, 0, ''), b = s.text(360, 0, ''), cut = s.line(a, b);
          let limit = 45, busy = false;
          const show = () => {
            const y = 206 - limit;
            cut.setAttribute('y1', y); cut.setAttribute('y2', y);
            const wrong = bars.filter((x, i) => { const h = base[i] * (busy ? 1.9 : 1); x.set(h).cls('bad', h > limit).cls('good', h <= limit); return h > limit; }).length;
            const ms = limit * 10, fr = ms > 999 ? `1 ${String(ms).slice(1)}` : ms;
            s.say(wrong ? { en: `Timeout ${ms} ms (dashed line). The dead node is spotted after ${ms} ms, but **${wrong}** living node${wrong > 1 ? 's are' : ' is'} declared dead by mistake.`, fr: `Délai ${fr} ms (ligne pointillée). Le nœud mort est repéré après ${fr} ms, mais **${wrong}** nœud${wrong > 1 ? 's vivants sont déclarés morts' : ' vivant est déclaré mort'} à tort.` }
              : { en: `Timeout ${ms} ms (dashed line). No mistakes, but users wait ${ms} ms before the dead node is noticed. (Sample values.)`, fr: `Délai ${fr} ms (ligne pointillée). Aucune erreur, mais on attend ${fr} ms avant de repérer le nœud mort. (Valeurs d’exemple.)` });
          };
          dead.el.setAttribute('aria-hidden', 'true');
          s.range({ en: 'Timeout', fr: 'Délai' }, 15, 180, 45, v => { limit = v; show(); });
          s.button({ en: 'Busy network on/off', fr: 'Réseau chargé oui/non' }, async () => { busy = !busy; show(); });
        },
      },
      quiz: {
        q: { en: 'Your servers are overloaded and slow. Someone shortens the timeout “to react faster”. What is the danger?', fr: 'Vos serveurs sont surchargés et lents. Quelqu’un raccourcit le délai « pour réagir plus vite ». Quel est le danger ?' },
        options: [{ en: 'Dead nodes will be noticed too late', fr: 'Les nœuds morts seront repérés trop tard' }, { en: 'Packets will get lost more often', fr: 'Les paquets se perdront plus souvent' }, { en: 'Living nodes get declared dead and their load crushes the others', fr: 'Des nœuds vivants sont déclarés morts et leur charge écrase les autres' }],
        answer: 2,
        why: { en: 'Slow is taken for dead, work moves to nodes that already struggle, and the failure can cascade.', fr: 'Un nœud lent passe pour mort, son travail part vers des nœuds déjà en difficulté, et la défaillance peut se propager en cascade.' },
      },
      cards: [
        { id: 'tradeoff', q: { en: 'What do you trade when you choose a timeout?', fr: 'Que mettez-vous en balance en choisissant un délai ?' }, a: { en: 'How fast you notice a dead node against how often you wrongly declare a slow one dead.', fr: 'La vitesse de détection d’un nœud mort contre le risque d’en déclarer mort un qui est juste lent.' } },
        { id: 'why-packets', q: { en: 'Why don’t datacenter networks reserve bandwidth like a phone line?', fr: 'Pourquoi les réseaux de datacenter ne réservent-ils pas la bande passante comme le téléphone ?' }, a: { en: 'Their traffic comes in bursts. Reserving would waste capacity, sharing uses the wire better and costs less. The price is queueing.', fr: 'Leur trafic arrive par rafales. Réserver gaspillerait de la capacité, partager utilise mieux le câble et coûte moins. Le prix à payer : les files d’attente.' } },
        { id: 'udp', q: { en: 'When is UDP a better choice than TCP?', fr: 'Quand UDP est-il un meilleur choix que TCP ?' }, a: { en: 'When late data is worthless, as in voice or video calls.', fr: 'Quand une donnée en retard ne vaut plus rien, comme dans un appel vocal ou vidéo.' } },
      ],
    },
    {
      id: 'two-clocks', p: [287, 291],
      link: { en: 'then, distrust the clocks', fr: 'ensuite, se méfier des horloges' },
      title: { en: 'Your computer has two clocks: pick the right one', fr: 'Votre ordinateur a deux horloges : choisissez la bonne' },
      line: {
        en: 'One clock tells the date and can jump. The other only moves forward and is made for measuring durations.',
        fr: 'Une horloge donne la date et peut faire des sauts. L’autre ne fait qu’avancer et sert à mesurer des durées.',
      },
      story: {
        en: ['You want to know how long you ran. You look at the kitchen clock when you leave, and again when you return.',
          'While you were out, someone noticed the clock was fast and turned it back ten minutes. According to the clock, you came home **before you left**.',
          'A stopwatch has no such problem. It cannot tell you the date. It can tell you how long you ran.'],
        fr: ['Vous voulez savoir combien de temps vous avez couru. Vous regardez l’horloge de la cuisine en partant, puis en rentrant.',
          'Pendant ce temps, quelqu’un a vu qu’elle avançait et l’a reculée de dix minutes. D’après l’horloge, vous êtes rentré **avant d’être parti**.',
          'Un chronomètre n’a pas ce problème. Il ne connaît pas la date. Il sait dire combien de temps vous avez couru.'],
      },
      terms: ['ntp', 'time-of-day-clock', 'monotonic-clock', 'clock-drift'],
      ideas: [
        { group: { en: 'The two clocks', fr: 'Les deux horloges' }, p: 288,
          label: { en: 'Time-of-day: for dates', fr: 'Calendaire : pour les dates' },
          text: { en: 'Use it for “when was this article published?”. In Java it is `System.currentTimeMillis()`. NTP keeps it in step, sometimes by forcing it backward.', fr: 'Elle sert à « quand cet article a-t-il été publié ? ». En Java, c’est `System.currentTimeMillis()`. NTP la garde à l’heure, parfois en la forçant à reculer.' },
          quote: { en: 'it may be forcibly reset and appear to jump back to a previous point in time', fr: 'elle peut être remise à l’heure de force et sembler revenir à un moment passé' } },
        { group: { en: 'The two clocks', fr: 'Les deux horloges' }, p: [288, 289],
          label: { en: 'Monotonic: for durations', fr: 'Monotone : pour les durées' },
          text: { en: 'Use it for timeouts and response times. In Java it is `System.nanoTime()`. Read it twice and subtract. Never compare it between two machines.', fr: 'Elle sert aux délais d’attente et aux temps de réponse. En Java, c’est `System.nanoTime()`. Lisez-la deux fois et faites la différence. Ne la comparez jamais entre deux machines.' },
          quote: { en: 'A monotonic clock is suitable for measuring a duration (time interval)', fr: 'Une horloge monotone convient pour mesurer une durée (un intervalle de temps)' } },
        { group: { en: 'Why clocks are wrong', fr: 'Pourquoi les horloges se trompent' }, p: 289,
          label: { en: 'Quartz drifts', fr: 'Le quartz dérive' },
          text: { en: 'Speed changes with temperature. Google assumes a drift of 17 seconds for a clock synchronized once a day, and 6 milliseconds if it is done every 30 seconds.', fr: 'La vitesse varie avec la température. Google suppose 17 secondes de dérive pour une horloge synchronisée une fois par jour, et 6 millisecondes si on le fait toutes les 30 secondes.' },
          quote: { en: 'The quartz clock in a computer is not very accurate: it drifts', fr: 'L’horloge à quartz d’un ordinateur n’est pas très précise : elle dérive' } },
        { group: { en: 'Why clocks are wrong', fr: 'Pourquoi les horloges se trompent' }, p: 290,
          label: { en: 'Synchronizing has limits', fr: 'La synchronisation a ses limites' },
          text: { en: 'NTP depends on the network’s delays. Some servers are off by hours. Leap seconds have crashed many large systems. On a device you do not control, the user may have set a false date.', fr: 'NTP dépend des délais du réseau. Certains serveurs se trompent de plusieurs heures. Des secondes intercalaires ont fait planter beaucoup de grands systèmes. Sur un appareil que vous ne contrôlez pas, l’utilisateur a pu régler une fausse date.' },
          quote: { en: 'NTP synchronization can only be as good as the network delay', fr: 'la synchronisation NTP ne peut pas être meilleure que le délai du réseau' } },
        { group: { en: 'What to do', fr: 'Que faire' }, p: 291,
          label: { en: 'Watch your clocks', fr: 'Surveiller vos horloges' },
          text: { en: 'A bad clock makes no noise: things seem fine while data quietly goes missing. If you depend on synchronized clocks, monitor the gaps and remove any node that drifts too far.', fr: 'Une mauvaise horloge ne fait pas de bruit : tout semble aller pendant que des données disparaissent. Si vous dépendez d’horloges synchronisées, surveillez les écarts et retirez tout nœud qui dérive trop.' },
          quote: { en: 'the result is more likely to be silent and subtle data loss than a dramatic crash', fr: 'le résultat sera plus probablement une perte de données discrète et silencieuse qu’un crash spectaculaire' } },
      ],
      scene: {
        title: { en: 'Time the same task with two clocks', fr: 'Chronométrer la même tâche avec deux horloges' },
        setup(s) {
          const ntp = s.box(16, 14, 130, 38, { en: 'NTP server', fr: 'Serveur NTP' }), task = s.box(214, 14, 130, 38, { en: 'Task: ready', fr: 'Tâche : prête' });
          const wall = s.box(16, 86, 130, 50), mono = s.box(214, 86, 130, 50), r1 = s.box(16, 166, 130, 50), r2 = s.box(214, 166, 130, 50);
          s.line(ntp, wall); s.line(wall, r1); s.line(mono, r2);
          let w = 20, m = 7300;
          const paint = () => { const d = `12:00:${String(w).padStart(2, '0')}`; wall.say({ en: `Time-of-day\n${d}`, fr: `Calendaire\n${d}` }); mono.say({ en: `Monotonic\n${m} s`, fr: `Monotone\n${m} s` }); };
          const res = (o, v) => o.say(v === null ? { en: 'Measured: ?', fr: 'Mesuré : ?' } : { en: `Measured:\n${v < 0 ? '−' : ''}${Math.abs(v)} s`, fr: `Mesuré :\n${v < 0 ? '−' : ''}${Math.abs(v)} s` }).cls('good', v === 5).cls('bad', v !== null && v !== 5);
          paint(); res(r1, null); res(r2, null);
          s.say({ en: 'The task really takes 5 seconds. Time it, first in peace, then with an NTP correction in the middle. (Sample values.)', fr: 'La tâche dure vraiment 5 secondes. Chronométrez-la, d’abord au calme, puis avec une correction NTP au milieu. (Valeurs d’exemple.)' });
          const run = async reset => {
            res(r1, null); res(r2, null); if (w > 40) w = 20;
            const w0 = w, m0 = m;
            for (let i = 1; i <= 5; i++) {
              task.say({ en: `Task: ${i} s`, fr: `Tâche : ${i} s` }).cls('on');
              await s.wait(350); w++; m++;
              if (reset && i === 3) { await s.fly(ntp, wall, { en: 'reset', fr: 'recalage' }, 600); w -= 8; wall.cls('bad'); }
              paint();
            }
            task.cls('on', false); wall.cls('bad', false); res(r1, w - w0); res(r2, m - m0);
            s.say(reset ? { en: 'NTP pulled the first clock back 8 seconds. It claims the task took **minus 3 seconds**. The monotonic clock is right.', fr: 'NTP a reculé la première horloge de 8 secondes. Elle prétend que la tâche a duré **moins 3 secondes**. L’horloge monotone a raison.' }
              : { en: 'Both clocks agree: 5 seconds. The bug sleeps until the day of a correction.', fr: 'Les deux horloges sont d’accord : 5 secondes. Le bug dort jusqu’au jour d’une correction.' });
          };
          s.button({ en: 'Time the task', fr: 'Chronométrer' }, () => run(false));
          s.button({ en: 'Time it, with an NTP reset', fr: 'Chronométrer avec un recalage NTP' }, () => run(true));
        },
      },
      quiz: {
        q: { en: 'You measure how long a request takes. Which clock do you use?', fr: 'Vous mesurez la durée d’une requête. Quelle horloge prenez-vous ?' },
        options: [{ en: 'The time-of-day clock, since NTP keeps it accurate', fr: 'L’horloge calendaire, puisque NTP la garde exacte' }, { en: 'The monotonic clock', fr: 'L’horloge monotone' }, { en: 'Either, they are the same', fr: 'Peu importe, elles sont identiques' }],
        answer: 1,
        why: { en: 'The time-of-day clock may be reset during the request. The monotonic clock always moves forward.', fr: 'L’horloge calendaire peut être recalée pendant la requête. L’horloge monotone avance toujours.' },
      },
      cards: [
        { id: 'compare', q: { en: 'Why is it senseless to compare monotonic clocks of two machines?', fr: 'Pourquoi comparer les horloges monotones de deux machines n’a-t-il aucun sens ?' }, a: { en: 'The value is arbitrary, for example the time since the machine started. Only a difference on one machine means something.', fr: 'La valeur est arbitraire, par exemple le temps depuis le démarrage. Seule une différence sur une même machine a un sens.' } },
        { id: 'silent', q: { en: 'Why is a wrong clock more sneaky than a broken processor?', fr: 'Pourquoi une horloge fausse est-elle plus sournoise qu’un processeur cassé ?' }, a: { en: 'A broken processor is noticed quickly. With a bad clock most things seem fine while data is silently lost.', fr: 'Un processeur cassé se remarque vite. Avec une mauvaise horloge, presque tout semble normal pendant que des données se perdent en silence.' } },
      ],
    },
    {
      id: 'vanished-write', kind: 'case', p: [291, 293],
      parent: 'two-clocks', link: { en: 'order events with them, and', fr: 's’en servir pour ordonner, et' },
      title: { en: 'Three milliseconds that erased a write', fr: 'Trois millisecondes qui effacent une écriture' },
      line: {
        en: 'The book’s example: client B adds 1 after client A, but B’s clock is slightly late. The database keeps the older value and throws the newer one away.',
        fr: 'L’exemple du livre : le client B ajoute 1 après le client A, mais l’horloge est un peu en retard de son côté. La base garde l’ancienne valeur et jette la nouvelle.',
      },
      story: {
        en: ['This is the book’s own example: a database with three nodes, where writes can arrive on any of them. Each write carries a timestamp from the node that received it.',
          '**First.** Client A writes `x = 1` on node 1. The clock there says **42.004** seconds. The write is copied to node 3.',
          '**Then.** Client B, on node 3, adds 1 to `x`. Now `x = 2`. But node 3’s clock says **42.003**.',
          '**The mistake.** Both writes reach node 2. Its rule is “last write wins”: keep the highest timestamp. It keeps `x = 1` and drops `x = 2`. Client B’s addition is gone, and no error is shown.',
          '**The worrying part.** These two clocks differ by less than 3 milliseconds. That is probably better than what you can expect in practice.'],
        fr: ['C’est un exemple du livre : une base à trois nœuds, où les écritures peuvent arriver sur n’importe lequel. Chaque écriture porte l’horodatage du nœud qui l’a reçue.',
          '**D’abord.** Le client A écrit `x = 1` sur le nœud 1. L’horloge y indique **42,004** secondes. L’écriture est copiée vers le nœud 3.',
          '**Ensuite.** Le client B, sur le nœud 3, ajoute 1 à `x`. On a donc `x = 2`. Mais l’horloge du nœud 3 indique **42,003**.',
          '**L’erreur.** Les deux écritures arrivent au nœud 2. Sa règle est « la dernière écriture gagne » : garder le plus grand horodatage. Il garde `x = 1` et jette `x = 2`. L’ajout du client B a disparu, sans aucune erreur affichée.',
          '**Le plus inquiétant.** Ces deux horloges diffèrent de moins de 3 millisecondes. C’est sans doute mieux que ce qu’on peut espérer en pratique.'],
      },
      terms: ['time-of-day-clock', 'ntp', 'logical-clock'],
      ideas: [
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 292,
          label: { en: 'The later write looked older', fr: 'L’écriture la plus récente semblait plus vieille' },
          text: { en: 'B clearly acted after A, since it added to A’s value. The timestamps said the opposite.', fr: 'B a clairement agi après A, puisqu’il a ajouté 1 à sa valeur. Les horodatages disaient le contraire.' },
          quote: { en: 'In effect, client B’s increment operation will be lost.', fr: 'En pratique, l’incrément du client B sera perdu.' } },
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 292,
          label: { en: 'A node with a slow clock keeps losing', fr: 'Un nœud à l’horloge lente perd toujours' },
          text: { en: 'It cannot overwrite what a faster-clock node wrote until the gap has passed. Cassandra and Riak are named as users of last write wins.', fr: 'Il ne peut pas remplacer ce qu’a écrit un nœud à l’horloge rapide tant que l’écart n’est pas passé. Cassandra et Riak sont cités parmi ceux qui utilisent cette règle.' },
          quote: { en: 'Database writes can mysteriously disappear', fr: 'Des écritures peuvent disparaître mystérieusement de la base' }, },
        { group: { en: 'What went wrong', fr: 'Ce qui a mal tourné' }, p: 293,
          label: { en: '“Recent” is only a local opinion', fr: '« Récent » n’est qu’une opinion locale' },
          text: { en: 'A packet can seem to arrive before it was sent: it leaves at 100 ms on one clock and lands at 99 ms on another.', fr: 'Un paquet peut sembler arriver avant son départ : il part à 100 ms sur une horloge et arrive à 99 ms sur une autre.' },
          quote: { en: 'the definition of “recent” depends on a local time-of-day clock, which may well be incorrect', fr: 'la définition de « récent » dépend d’une horloge locale, qui peut très bien être fausse' } },
        { group: { en: 'What to use instead', fr: 'Que faire à la place' }, p: 293,
          label: { en: 'Better sync will not save you', fr: 'Mieux synchroniser ne suffit pas' },
          text: { en: 'NTP’s accuracy is limited by the network’s own delay. To order events, the clock would have to be much more precise than that delay.', fr: 'La précision de NTP est limitée par le délai du réseau. Pour ordonner des événements, l’horloge devrait être bien plus précise que ce délai.' },
          quote: { en: 'you would need the clock source to be significantly more accurate than the thing you are measuring', fr: 'il faudrait que la source d’horloge soit nettement plus précise que ce que vous mesurez' } },
        { group: { en: 'What to use instead', fr: 'Que faire à la place' }, p: 293,
          label: { en: 'Count events, forget the hour', fr: 'Compter les événements, oublier l’heure' },
          text: { en: 'A logical clock is a counter. It only answers “which came first?”, and that is what you need here. Chapter 9 goes further.', fr: 'Une horloge logique est un compteur. Elle répond seulement à « lequel est arrivé en premier ? », et c’est ce qu’il faut ici. Le chapitre 9 va plus loin.' },
          quote: { en: 'based on incrementing counters rather than an oscillating quartz crystal, are a safer alternative for ordering events', fr: 'fondées sur des compteurs qui augmentent plutôt que sur un quartz, elles sont une solution plus sûre pour ordonner des événements' } },
      ],
      scene: {
        title: { en: 'How a correct write gets thrown away', fr: 'Comment une écriture correcte est jetée' },
        setup(s) {
          const a = s.user(8, 34, 'A'), b = s.user(8, 158, 'B');
          const n1 = s.db(88, 26, 84, 64, { en: 'Node 1\nx = 0', fr: 'Nœud 1\nx = 0' }), n3 = s.db(88, 150, 84, 64, { en: 'Node 3\nx = 0', fr: 'Nœud 3\nx = 0' }), n2 = s.db(252, 88, 92, 64, { en: 'Node 2\nx = 0', fr: 'Nœud 2\nx = 0' });
          const c1 = s.text(130, 14, ''), c3 = s.text(130, 228, ''), c2 = s.text(298, 170, '');
          s.line(a, n1); s.line(b, n3); s.line(n1, n3); s.line(n1, n2); s.line(n3, n2);
          const set = (o, i, v) => o.say({ en: `Node ${i}\nx = ${v}`, fr: `Nœud ${i}\nx = ${v}` });
          s.steps([
            { say: { en: 'Client A writes `x = 1` on node 1. The clock there reads **42.004**.', fr: 'Le client A écrit `x = 1` sur le nœud 1. L’horloge y indique **42,004**.' }, run: async () => { await s.fly(a, n1, 'x = 1'); set(n1, 1, 1); c1.say({ en: 'stamp 42.004', fr: 'horodatage 42,004' }); } },
            { say: { en: 'The write travels to node 3.', fr: 'L’écriture est copiée vers le nœud 3.' }, run: async () => { await s.fly(n1, n3, 'x = 1', 1100); set(n3, 3, 1); } },
            { say: { en: 'Client B sees 1 and adds 1. Clearly later. But node 3’s clock is a hair behind: **42.003**.', fr: 'Le client B voit 1 et ajoute 1. C’est clairement plus tard. Mais l’horloge du nœud 3 a un cheveu de retard : **42,003**.' }, run: async () => { await s.fly(b, n3, 'x + 1'); set(n3, 3, 2); n3.cls('good'); c3.say({ en: 'stamp 42.003', fr: 'horodatage 42,003' }); } },
            { say: { en: 'Both writes reach node 2, each with its stamp.', fr: 'Les deux écritures arrivent au nœud 2, chacune avec son horodatage.' }, run: async () => { await Promise.all([s.fly(n1, n2, 'x = 1', 1300), s.fly(n3, n2, 'x = 2', 1300)]); c2.say('42.004 > 42.003'.replace(/\./g, tr({ en: '.', fr: ',' }))); } },
            { say: { en: 'Highest stamp wins, so node 2 keeps **1** and drops **2**. B’s work is lost, and nobody gets an error.', fr: 'Le plus grand horodatage gagne : le nœud 2 garde **1** et jette **2**. Le travail de B est perdu, et personne ne voit d’erreur.' }, run: async () => { set(n2, 2, 1); n2.cls('bad'); await s.wait(400); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'What would really fix the lost write in this example?', fr: 'Qu’est-ce qui corrigerait vraiment l’écriture perdue dans cet exemple ?' },
        options: [{ en: 'Ordering writes with counters rather than clocks', fr: 'Ordonner les écritures avec des compteurs plutôt que des horloges' }, { en: 'Synchronizing the clocks more often with NTP', fr: 'Synchroniser plus souvent les horloges avec NTP' }, { en: 'Taking the timestamp on the client', fr: 'Prendre l’horodatage chez le client' }],
        answer: 0,
        why: { en: 'NTP’s accuracy is limited by network delay, and client timestamps have the same flaw. Logical clocks track the order itself.', fr: 'La précision de NTP est limitée par le délai du réseau, et l’horodatage du client a le même défaut. Les horloges logiques suivent l’ordre lui-même.' },
      },
      cards: [
        { id: 'lww-risk', q: { en: 'Why can “last write wins” lose the newest write?', fr: 'Pourquoi « la dernière écriture gagne » peut-il perdre l’écriture la plus récente ?' }, a: { en: '“Last” is judged by timestamps from different clocks. If the newer write came from a slower clock, it looks older and is dropped.', fr: '« Dernière » est jugé avec des horodatages d’horloges différentes. Si la plus récente vient d’une horloge en retard, elle semble plus vieille et est jetée.' } },
        { id: 'logical', q: { en: 'What does a logical clock measure?', fr: 'Que mesure une horloge logique ?' }, a: { en: 'Only the relative order of events, with counters. Neither the hour nor the seconds elapsed.', fr: 'Seulement l’ordre relatif des événements, avec des compteurs. Ni l’heure, ni les secondes écoulées.' } },
      ],
    },
    {
      id: 'time-is-a-range', p: [293, 295],
      parent: 'vanished-write', link: { en: 'safer: admit the doubt', fr: 'plus sûr : admettre le doute' },
      title: { en: 'A clock reading is a range, not an instant', fr: 'L’heure lue est une plage, pas un instant' },
      line: {
        en: 'If you only know the time to within 100 ms, say so. Google’s Spanner does, and uses the doubt to order transactions safely.',
        fr: 'Si vous ne connaissez l’heure qu’à 100 ms près, dites-le. Spanner, de Google, le fait et se sert de ce doute pour ordonner les transactions sans erreur.',
      },
      story: {
        en: ['Two children say when they arrived. “Around three.” “A bit after three.” Who was first? You cannot say.',
          'If the first says “between 3:00 and 3:05” and the second “between 3:10 and 3:15”, there is no doubt any more. **The ranges do not touch.**',
          'So here is a trick: before you announce that you arrived, wait until your own doubt has passed.'],
        fr: ['Deux enfants disent quand ils sont arrivés. « Vers trois heures. » « Un peu après trois heures. » Qui était le premier ? Impossible à dire.',
          'Si l’un dit « entre 15 h 00 et 15 h 05 » et l’autre « entre 15 h 10 et 15 h 15 », il n’y a plus de doute. **Les plages ne se touchent pas.**',
          'D’où cette astuce : avant d’annoncer votre arrivée, attendez que votre propre doute soit passé.'],
      },
      terms: ['confidence-interval', 'clock-drift', 'ntp'],
      ideas: [
        { group: { en: 'The doubt', fr: 'Le doute' }, p: 293,
          label: { en: 'Many digits, little truth', fr: 'Beaucoup de chiffres, peu de vérité' },
          text: { en: 'A clock may show microseconds while being tens of milliseconds off. With a public NTP server, errors may easily pass 100 ms when the network is congested.', fr: 'Une horloge peut afficher des microsecondes en se trompant de dizaines de millisecondes. Avec un serveur NTP public, l’erreur peut facilement dépasser 100 ms quand le réseau est congestionné.' },
          quote: { en: 'it doesn’t make sense to think of a clock reading as a point in time', fr: 'cela n’a pas de sens de voir une lecture d’horloge comme un point dans le temps' } },
        { group: { en: 'The doubt', fr: 'Le doute' }, p: 294,
          label: { en: 'Most systems hide it', fr: 'La plupart des systèmes le cachent' },
          text: { en: 'Ask Linux for the time with `clock_gettime()` and nothing tells you the possible error.', fr: 'Demandez l’heure à Linux avec `clock_gettime()` : rien ne vous indique l’erreur possible.' },
          quote: { en: 'the return value doesn’t tell you the expected error of the timestamp', fr: 'la valeur renvoyée ne vous dit pas l’erreur probable de l’horodatage' } },
        { group: { en: 'Spanner’s answer', fr: 'La réponse de Spanner' }, p: 294,
          label: { en: 'TrueTime returns two times', fr: 'TrueTime donne deux heures' },
          text: { en: 'The earliest possible and the latest possible. The real time is somewhere between them.', fr: 'La plus tôt possible et la plus tard possible. L’heure réelle est quelque part entre les deux.' },
          quote: { en: 'explicitly reports the confidence interval on the local clock', fr: 'indique explicitement l’intervalle de confiance de l’horloge locale' } },
        { group: { en: 'Spanner’s answer', fr: 'La réponse de Spanner' }, p: 295,
          label: { en: 'Wait out the doubt, then commit', fr: 'Attendre la fin du doute, puis valider' },
          text: { en: 'Before committing, Spanner waits for the length of the interval. A later transaction then gets a range that does not overlap, so the order is certain.', fr: 'Avant de valider, Spanner attend la durée de l’intervalle. Une transaction suivante obtient alors une plage qui ne chevauche pas la première : l’ordre est certain.' },
          quote: { en: 'Spanner deliberately waits for the length of the confidence interval before committing a read-write transaction', fr: 'Spanner attend volontairement la durée de l’intervalle de confiance avant de valider une transaction de lecture-écriture' } },
        { group: { en: 'Spanner’s answer', fr: 'La réponse de Spanner' }, p: 295,
          label: { en: 'Good clocks make short waits', fr: 'De bonnes horloges, une attente courte' },
          text: { en: 'Google puts a GPS receiver or an atomic clock in each datacenter and keeps clocks within about 7 ms. The book notes that mainstream databases outside Google had not yet done this.', fr: 'Google installe un récepteur GPS ou une horloge atomique dans chaque datacenter et garde les horloges à environ 7 ms près. Le livre note que les bases courantes hors de Google ne le faisaient pas encore.' },
          quote: { en: 'Google deploys a GPS receiver or atomic clock in each datacenter', fr: 'Google installe un récepteur GPS ou une horloge atomique dans chaque datacenter' } },
        { group: { en: 'Why bother', fr: 'Pourquoi se donner ce mal' }, p: 294,
          label: { en: 'A global counter is a bottleneck', fr: 'Un compteur mondial est un goulot' },
          text: { en: 'Snapshot isolation needs transaction IDs that always grow. Easy on one node. Across many datacenters, every ID needs coordination, so trusted timestamps are tempting.', fr: 'L’isolation par snapshot a besoin d’identifiants de transaction toujours croissants. Facile sur un nœud. Entre plusieurs datacenters, chaque identifiant demande une coordination : des horodatages sûrs sont donc tentants.' },
          quote: { en: 'The transaction ID must reflect causality', fr: 'L’identifiant de transaction doit refléter la causalité' } },
      ],
      scene: {
        title: { en: 'Two events, two ranges: can you tell which came first?', fr: 'Deux événements, deux plages : lequel est arrivé en premier ?' },
        setup(s) {
          const l = s.text(8, 200, ''), r = s.text(352, 200, ''); s.line(l, r); s.text(322, 218, { en: 'time', fr: 'temps' });
          const a = s.box(100, 60, 40, 44, 'A'), b = s.box(200, 126, 40, 44, 'B');
          const verdict = s.text(180, 26, '');
          const span = (o, c, u) => { const q = o.el.querySelector('rect'); q.setAttribute('x', c - u); q.setAttribute('width', 2 * u); o.el.querySelectorAll('tspan').forEach(t => t.setAttribute('x', c)); };
          let u = 30, wait = false;
          const show = () => {
            const ca = 104, cb = wait ? ca + 2 * u + 12 : 184;
            span(a, ca, u); span(b, cb, u);
            const clear = cb - u > ca + u;
            [a, b].forEach(o => o.cls('good', clear).cls('bad', !clear));
            verdict.say(clear ? { en: 'A came first, for sure', fr: 'A est arrivé avant, c’est sûr' } : { en: 'Nobody can say', fr: 'Personne ne peut le dire' });
            s.say(clear ? (wait ? { en: `With the wait, B starts only once A’s doubt is over. No overlap, whatever the doubt. The bigger the doubt, the longer the wait.`, fr: `Avec l’attente, B ne commence qu’une fois le doute de A passé. Aucun chevauchement, quel que soit le doute. Plus il est grand, plus l’attente est longue.` }
              : { en: 'The ranges do not touch, so the order is certain. Increase the doubt.', fr: 'Les plages ne se touchent pas : l’ordre est certain. Augmentez le doute.' })
              : { en: 'The ranges overlap. The true order could be either. Now try waiting, as Spanner does.', fr: 'Les plages se chevauchent. L’ordre réel peut être l’un ou l’autre. Essayez d’attendre, comme Spanner.' });
          };
          s.range({ en: 'Doubt of the clocks', fr: 'Doute des horloges' }, 12, 64, 30, v => { u = v; show(); });
          s.button({ en: 'Wait before commit on/off', fr: 'Attendre avant de valider oui/non' }, async () => { wait = !wait; show(); });
        },
      },
      quiz: {
        q: { en: 'Why does Google spend money on atomic clocks for Spanner?', fr: 'Pourquoi Google paie-t-il des horloges atomiques pour Spanner ?' },
        options: [{ en: 'To know the exact time with no error', fr: 'Pour connaître l’heure exacte sans aucune erreur' }, { en: 'To avoid needing a network', fr: 'Pour se passer de réseau' }, { en: 'To shrink the doubt, and so the wait before each commit', fr: 'Pour réduire le doute, et donc l’attente avant chaque validation' }],
        answer: 2,
        why: { en: 'Some error always remains. Spanner waits as long as the interval, so a small interval means a short wait.', fr: 'Une erreur reste toujours. Spanner attend la durée de l’intervalle : un petit intervalle donne une courte attente.' },
      },
      cards: [
        { id: 'overlap', q: { en: 'When can two timestamps with error ranges be ordered with certainty?', fr: 'Quand peut-on ordonner avec certitude deux horodatages avec leur marge d’erreur ?' }, a: { en: 'When their ranges do not overlap.', fr: 'Quand leurs plages ne se chevauchent pas.' } },
        { id: 'truetime', q: { en: 'What does Google’s TrueTime give you when you ask for the time?', fr: 'Que répond TrueTime, de Google, quand on lui demande l’heure ?' }, a: { en: 'Two values: the earliest and the latest possible time.', fr: 'Deux valeurs : l’heure la plus tôt et la plus tard possibles.' } },
      ],
    },
    {
      id: 'paused-node', p: [295, 302],
      link: { en: 'a node even misjudges itself', fr: 'un nœud se trompe même sur lui-même' },
      title: { en: 'A node can be declared dead and not know it', fr: 'Un nœud peut être déclaré mort sans le savoir' },
      line: {
        en: 'A program can freeze for seconds at any line. When it wakes, the others may have voted it out. The majority decides what is true.',
        fr: 'Un programme peut se figer plusieurs secondes à n’importe quelle ligne. À son réveil, les autres l’ont peut-être exclu. C’est la majorité qui décide de ce qui est vrai.',
      },
      story: {
        en: ['A goalkeeper falls asleep standing up. The team shouts. No reply. They vote and send in another goalkeeper.',
          'The first one opens his eyes. For him, not a second has passed. He walks back to the goal, sure it is his.',
          'He is not lying. He is **wrong**. So the rule must be: what counts is what most of the team decided, even if you feel wide awake.'],
        fr: ['Un gardien de but s’endort debout. L’équipe crie. Pas de réponse. Elle vote et fait entrer un autre gardien.',
          'Le premier rouvre les yeux. Pour lui, pas une seconde n’a passé. Il retourne dans le but, certain que c’est sa place.',
          'Il ne ment pas. Il **se trompe**. La règle doit donc être : ce qui compte, c’est ce que la majorité de l’équipe a décidé, même si vous vous sentez bien réveillé.'],
      },
      terms: ['lease', 'stop-the-world', 'hard-real-time', 'majority-quorum'],
      ideas: [
        { group: { en: 'Falling asleep', fr: 'S’endormir' }, p: [296, 298],
          label: { en: 'Any line can be followed by a pause', fr: 'Une pause peut suivre n’importe quelle ligne' },
          text: { en: 'Garbage collection, a suspended virtual machine, a slow disk, memory swapping, even Ctrl-Z in a shell. Some garbage collection pauses have lasted several minutes.', fr: 'Garbage collection, machine virtuelle suspendue, disque lent, mémoire échangée avec le disque, et même Ctrl-Z dans un shell. Certaines pauses du garbage collector ont duré plusieurs minutes.' },
          quote: { en: 'A node in a distributed system must assume that its execution can be paused for a significant length of time at any point', fr: 'Un nœud d’un système distribué doit supposer que son exécution peut être suspendue longtemps à n’importe quel moment' } },
        { group: { en: 'Falling asleep', fr: 'S’endormir' }, p: 296,
          label: { en: 'Checking first is not enough', fr: 'Vérifier avant ne suffit pas' },
          text: { en: 'A leader checks that its lease is valid, then handles the request. If it sleeps 15 seconds between the two, the lease has likely expired and another leader is in place.', fr: 'Un leader vérifie que son bail est valide, puis traite la requête. S’il dort 15 secondes entre les deux, le bail a probablement expiré et un autre leader est en place.' },
          quote: { en: 'there is nothing to tell this thread that it was paused for so long', fr: 'rien ne dit à ce thread qu’il a été suspendu aussi longtemps' } },
        { group: { en: 'Avoiding pauses', fr: 'Éviter les pauses' }, p: [298, 299],
          label: { en: 'Real-time guarantees are costly', fr: 'Les garanties temps réel coûtent cher' },
          text: { en: 'An airbag must not wait for a garbage collector. Such systems need support at every level and a huge amount of testing. For most servers it is not worth the price.', fr: 'Un airbag ne peut pas attendre un garbage collector. Ces systèmes demandent un soutien à tous les niveaux et énormément de tests. Pour la plupart des serveurs, cela n’en vaut pas le prix.' },
          quote: { en: 'developing real-time systems is very expensive, and they are most commonly used in safetycritical embedded devices', fr: 'développer des systèmes temps réel coûte très cher, et on les trouve surtout dans des appareils embarqués où la sécurité est critique' } },
        { group: { en: 'Avoiding pauses', fr: 'Éviter les pauses' }, p: 299,
          label: { en: 'Plan the pause instead', fr: 'Planifier la pause' },
          text: { en: 'A node that will soon need to clean its memory stops taking requests, finishes the current ones, cleans up while others work. Some financial trading systems do this.', fr: 'Un nœud qui devra bientôt nettoyer sa mémoire cesse de recevoir des requêtes, finit celles en cours, puis nettoie pendant que les autres travaillent. Certains systèmes de trading financier le font.' },
          quote: { en: 'treat GC pauses like brief planned outages of a node', fr: 'traiter les pauses du GC comme de courtes interruptions planifiées d’un nœud' } },
        { group: { en: 'Who decides', fr: 'Qui décide' }, p: 301,
          label: { en: 'You cannot be your own judge', fr: 'On ne peut pas être son propre juge' },
          text: { en: 'If a quorum of nodes declares you dead, you are considered dead and must step down, however alive you feel.', fr: 'Si un quorum de nœuds vous déclare mort, vous êtes considéré comme mort et devez vous retirer, même si vous vous sentez en pleine forme.' },
          quote: { en: 'a node cannot necessarily trust its own judgment of a situation', fr: 'un nœud ne peut pas forcément se fier à son propre jugement sur une situation' } },
        { group: { en: 'Who decides', fr: 'Qui décide' }, p: 301,
          label: { en: 'Only one majority can exist', fr: 'Il ne peut exister qu’une majorité' },
          text: { en: 'More than half must agree, so two opposite decisions cannot both pass. Three nodes survive one failure, five survive two.', fr: 'Plus de la moitié doit être d’accord : deux décisions opposées ne peuvent pas passer ensemble. Trois nœuds supportent une panne, cinq en supportent deux.' },
          quote: { en: 'there cannot be two majorities with conflicting decisions at the same time', fr: 'il ne peut pas y avoir en même temps deux majorités aux décisions contradictoires' } },
      ],
      scene: {
        title: { en: 'A leader freezes, gets replaced, and wakes up', fr: 'Un leader se fige, est remplacé, puis se réveille' },
        setup(s) {
          const n = [s.box(16, 84, 104, 60, { en: 'Node 1\nleader', fr: 'Nœud 1\nleader' }, 'on'), s.box(240, 18, 104, 60, { en: 'Node 2', fr: 'Nœud 2' }), s.box(240, 160, 104, 60, { en: 'Node 3', fr: 'Nœud 3' })];
          s.line(n[0], n[1]); s.line(n[0], n[2]); s.line(n[1], n[2]);
          const mind = s.text(68, 162, { en: '“I am the leader”', fr: '« Je suis leader »' }), lease = s.text(68, 66, { en: 'Lease: valid', fr: 'Bail : valide' });
          s.steps([
            { say: { en: 'Node 1 is the leader. It checks its lease: still valid. It is about to handle a request...', fr: 'Le nœud 1 est leader. Il vérifie son bail : encore valide. Il va traiter une requête...' } },
            { say: { en: '...and it **freezes** right there. A garbage collection pause, 15 seconds long.', fr: '...et il **se fige** à cet instant. Une pause du garbage collector, 15 secondes.' }, run: async () => { n[0].cls('off').say({ en: 'Node 1\nasleep', fr: 'Nœud 1\nendormi' }); mind.say('zzz'); await s.wait(500); } },
            { say: { en: 'The others call. Nobody answers. The lease runs out.', fr: 'Les autres appellent. Personne ne répond. Le bail expire.' }, run: async () => { for (let i = 0; i < 2; i++) await Promise.all([s.fly(n[1], n[0], '?', 700), s.fly(n[2], n[0], '?', 700)]); lease.say({ en: 'Lease: expired', fr: 'Bail : expiré' }); n[0].cls('on', false).cls('bad'); } },
            { say: { en: 'They vote. Two out of three is a majority: node 1 is dead, node 2 is the new leader.', fr: 'Ils votent. Deux sur trois, c’est une majorité : le nœud 1 est mort, le nœud 2 est le nouveau leader.' }, run: async () => { await Promise.all([s.fly(n[2], n[1], 'vote', 900)]); n[1].cls('on').say({ en: 'Node 2\nleader', fr: 'Nœud 2\nleader' }); } },
            { say: { en: 'Node 1 wakes up. For it, no time has passed. It finishes its line of code and handles the request **as if it were leader**.', fr: 'Le nœud 1 se réveille. Pour lui, aucun temps n’a passé. Il finit sa ligne de code et traite la requête **comme s’il était leader**.' }, run: async () => { n[0].cls('off', false).say({ en: 'Node 1\nleader?', fr: 'Nœud 1\nleader ?' }); mind.say({ en: '“I am the leader”', fr: '« Je suis leader »' }); await s.fly(n[0], n[2], { en: 'order', fr: 'ordre' }, 1200); n[2].cls('bad'); } },
            { say: { en: 'It must accept the vote and step down. What a node believes about itself does not count: the majority does.', fr: 'Il doit accepter le vote et se retirer. Ce qu’un nœud croit de lui-même ne compte pas : la majorité, si.' }, run: async () => { await s.fly(n[1], n[0], { en: 'no', fr: 'non' }, 800); n[2].cls('bad', false).cls('good'); n[1].cls('good'); n[0].cls('bad', false).say({ en: 'Node 1\nfollower', fr: 'Nœud 1\nfollower' }); mind.say({ en: '“Very well”', fr: '« D’accord »' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Your code checks “is my lease still valid?” just before writing. Why can it still go wrong?', fr: 'Votre code vérifie « mon bail est-il encore valide ? » juste avant d’écrire. Pourquoi cela peut-il quand même mal tourner ?' },
        options: [{ en: 'A pause between the check and the write can outlast the lease', fr: 'Une pause entre la vérification et l’écriture peut durer plus que le bail' }, { en: 'Leases cannot be checked in code', fr: 'On ne peut pas vérifier un bail dans du code' }, { en: 'The check is too slow', fr: 'La vérification est trop lente' }],
        answer: 0,
        why: { en: 'The thread can be paused at any point and nothing tells it so. It would only notice at the next check.', fr: 'Le thread peut être suspendu à tout moment sans que rien ne le lui dise. Il ne s’en rendrait compte qu’à la vérification suivante.' },
      },
      cards: [
        { id: 'pause-causes', q: { en: 'Name three things that can freeze a running program.', fr: 'Citez trois choses qui peuvent figer un programme en cours.' }, a: { en: 'Garbage collection, a suspended or preempted virtual machine, slow disk access, swapping, or a SIGSTOP signal.', fr: 'Le garbage collector, une machine virtuelle suspendue ou mise de côté, un accès disque lent, l’échange de mémoire avec le disque ou un signal SIGSTOP.' } },
        { id: 'majority-why', q: { en: 'Why is a majority vote safe?', fr: 'Pourquoi un vote à la majorité est-il sûr ?' }, a: { en: 'There can be only one majority, so two conflicting decisions cannot both be adopted.', fr: 'Il ne peut y avoir qu’une majorité : deux décisions contradictoires ne peuvent pas être adoptées ensemble.' } },
        { id: 'gc-plan', q: { en: 'How can you hide garbage collection pauses from users?', fr: 'Comment cacher les pauses du garbage collector aux utilisateurs ?' }, a: { en: 'Treat them as short planned outages: move requests to other nodes, then collect.', fr: 'Les traiter comme de courtes interruptions planifiées : envoyer les requêtes aux autres nœuds, puis nettoyer.' } },
      ],
    },
    {
      id: 'hbase-lock', kind: 'case', p: [301, 304],
      parent: 'paused-node', link: { en: 'for example, in HBase', fr: 'par exemple, dans HBase' },
      title: { en: 'The lock that let two writers in', fr: 'Le verrou qui laissait entrer deux écrivains' },
      line: {
        en: 'A client holding a lock fell asleep, woke up too late and corrupted a file. HBase had this very bug. A simple number fixes it.',
        fr: 'Un client qui tenait un verrou s’est endormi, s’est réveillé trop tard et a corrompu un fichier. HBase a eu ce bug. Un simple numéro le corrige.',
      },
      story: {
        en: ['The book stresses that this bug is not theoretical: **HBase used to have it**.',
          '**The rule.** A file in a storage service must be written by one client at a time, otherwise it is corrupted. So each client must first obtain a lease from a lock service.',
          '**The accident.** Client 1 gets the lease, then freezes in a long garbage collection pause. The lease expires. Client 2 gets it and writes. Client 1 wakes up, still sure of its lease, and writes too. The file is corrupted.',
          '**The fix.** The lock service hands out a number with every lease, always higher than the last. Client 1 has 33, client 2 has 34. Each write shows its number.',
          '**The result.** Storage has already seen 34. When client 1 comes back with 33, storage refuses. This is called **fencing**.'],
        fr: ['Le livre insiste : ce bug n’a rien de théorique. **HBase l’a eu.**',
          '**La règle.** Un fichier d’un service de stockage doit être écrit par un seul client à la fois, sinon il est corrompu. Chaque client doit donc d’abord obtenir un bail auprès d’un service de verrous.',
          '**L’accident.** Le client 1 obtient le bail, puis se fige dans une longue pause du garbage collector. Le bail expire. Le client 2 l’obtient et écrit. Le client 1 se réveille, toujours sûr de son bail, et écrit aussi. Le fichier est corrompu.',
          '**La correction.** Le service de verrous donne un numéro avec chaque bail, toujours plus grand que le précédent. Le client 1 a le 33, le client 2 a le 34. Chaque écriture montre son numéro.',
          '**Le résultat.** Le stockage a déjà vu le 34. Quand le client 1 revient avec le 33, le stockage refuse. Cela s’appelle le **fencing**.'],
      },
      terms: ['lease', 'fencing-token', 'stop-the-world'],
      ideas: [
        { group: { en: 'The bug', fr: 'Le bug' }, p: 302,
          label: { en: 'Two clients believe they hold the lock', fr: 'Deux clients croient tenir le verrou' },
          text: { en: 'A holder that slept past its lease does not know it. Its write clashes with the new holder’s.', fr: 'Un détenteur qui a dormi au-delà de son bail ne le sait pas. Son écriture entre en conflit avec celle du nouveau.' },
          quote: { en: 'it believes (incorrectly) that it still has a valid lease and proceeds to also write to the file', fr: 'il croit (à tort) avoir encore un bail valide et se met lui aussi à écrire dans le fichier' } },
        { group: { en: 'The bug', fr: 'Le bug' }, p: 301,
          label: { en: '“Only one” is a common need', fr: '« Un seul » est un besoin courant' },
          text: { en: 'One leader per partition, one lock holder per resource, one owner per username. Each needs the same care.', fr: 'Un leader par partition, un détenteur de verrou par ressource, un propriétaire par nom d’utilisateur. Chacun demande le même soin.' },
          quote: { en: 'Frequently, a system requires there to be only one of some thing.', fr: 'Souvent, un système exige qu’une chose n’existe qu’en un seul exemplaire.' } },
        { group: { en: 'The fix', fr: 'La correction' }, p: 303,
          label: { en: 'A number that only goes up', fr: 'Un numéro qui ne fait que monter' },
          text: { en: 'With ZooKeeper as the lock service, its transaction ID `zxid` or the node version `cversion` can play this role.', fr: 'Avec ZooKeeper comme service de verrous, son identifiant de transaction `zxid` ou la version de nœud `cversion` peut jouer ce rôle.' },
          quote: { en: 'a number that increases every time a lock is granted', fr: 'un nombre qui augmente chaque fois qu’un verrou est accordé' } },
        { group: { en: 'The fix', fr: 'La correction' }, p: 303,
          label: { en: 'The storage must do the checking', fr: 'C’est au stockage de vérifier' },
          text: { en: 'Asking clients to check their own lock is not sufficient, since the sleeping client is the one that is mistaken.', fr: 'Demander aux clients de vérifier leur propre verrou ne suffit pas, puisque c’est justement le client endormi qui se trompe.' },
          quote: { en: 'this mechanism requires the resource itself to take an active role in checking tokens', fr: 'ce mécanisme demande à la ressource elle-même de vérifier activement les jetons' } },
        { group: { en: 'The lesson', fr: 'La leçon' }, p: 304,
          label: { en: 'Protect yourself from your clients', fr: 'Se protéger de ses clients' },
          text: { en: 'A service should not assume that its clients behave well. Checking on the server is arguably a good thing.', fr: 'Un service ne devrait pas supposer que ses clients se comportent bien. Vérifier côté serveur est plutôt une bonne chose.' },
          quote: { en: 'it is a good idea for any service to protect itself from accidentally abusive clients', fr: 'c’est une bonne idée pour tout service de se protéger de clients abusifs par accident' } },
      ],
      scene: {
        title: { en: 'The file is corrupted, then saved by a number', fr: 'Le fichier est corrompu, puis sauvé par un numéro' },
        setup(s) {
          const lock = s.box(122, 10, 116, 42, { en: 'Lock service', fr: 'Verrous' }), store = s.db(126, 164, 108, 64, { en: 'File', fr: 'Fichier' });
          const c1 = s.user(24, 86, 'Client 1'), c2 = s.user(302, 86, 'Client 2');
          [c1, c2].forEach(c => { s.line(lock, c); s.line(c, store); });
          const h1 = s.text(60, 152, ''), h2 = s.text(302, 152, '');
          s.steps([
            { say: { en: '**Without numbers.** Client 1 asks for the lease and gets it. Only it may write.', fr: '**Sans numéros.** Le client 1 demande le bail et l’obtient. Lui seul peut écrire.' }, run: async () => { await s.fly(c1, lock, '?', 600); await s.fly(lock, c1, { en: 'lease', fr: 'bail' }, 700); h1.say({ en: 'has lease', fr: 'a le bail' }); } },
            { say: { en: 'Client 1 freezes. Its lease expires. Client 2 gets the lease and writes.', fr: 'Le client 1 se fige. Son bail expire. Le client 2 obtient le bail et écrit.' }, run: async () => { c1.cls('off'); h1.say('zzz'); await s.fly(lock, c2, { en: 'lease', fr: 'bail' }, 800); h2.say({ en: 'has lease', fr: 'a le bail' }); await s.fly(c2, store, { en: 'write', fr: 'écrit' }, 800); store.cls('good'); } },
            { say: { en: 'Client 1 wakes, believes it still has the lease, and writes too. **The file is corrupted.** HBase used to have this problem.', fr: 'Le client 1 se réveille, croit avoir encore le bail et écrit aussi. **Le fichier est corrompu.** HBase a eu ce problème.' }, run: async () => { c1.cls('off', false); h1.say({ en: 'has lease?', fr: 'a le bail ?' }); await s.fly(c1, store, { en: 'write', fr: 'écrit' }, 900); store.cls('good', false).cls('bad').say({ en: 'File\ncorrupted', fr: 'Fichier\ncorrompu' }); } },
            { say: { en: '**With numbers.** Start again. Client 1 gets token 33, then falls asleep.', fr: '**Avec des numéros.** On recommence. Le client 1 reçoit le jeton 33, puis s’endort.' }, run: async () => { store.cls('bad', false).say({ en: 'File', fr: 'Fichier' }); h1.say(''); h2.say(''); await s.fly(lock, c1, '33', 800); h1.say({ en: 'token 33', fr: 'jeton 33' }); await s.wait(400); c1.cls('off'); } },
            { say: { en: 'Client 2 gets token 34 and writes. The storage remembers: highest number seen, 34.', fr: 'Le client 2 reçoit le jeton 34 et écrit. Le stockage retient : plus grand numéro vu, 34.' }, run: async () => { await s.fly(lock, c2, '34', 800); h2.say({ en: 'token 34', fr: 'jeton 34' }); await s.fly(c2, store, '34', 800); store.cls('good').say({ en: 'File\nseen: 34', fr: 'Fichier\nvu : 34' }); } },
            { say: { en: 'Client 1 wakes and writes with 33. Too old: **refused**. The file is safe.', fr: 'Le client 1 se réveille et écrit avec le 33. Trop vieux : **refusé**. Le fichier est sauf.' }, run: async () => { c1.cls('off', false); await s.fly(c1, store, '33', 900); await s.fly(store, c1, { en: 'no', fr: 'non' }, 700); h1.say({ en: 'refused', fr: 'refusé' }); } },
          ]);
        },
      },
      quiz: {
        q: { en: 'Who must compare the tokens for fencing to work?', fr: 'Qui doit comparer les jetons pour que le fencing fonctionne ?' },
        options: [{ en: 'Each client, before it writes', fr: 'Chaque client, avant d’écrire' }, { en: 'The lock service, when a lease expires', fr: 'Le service de verrous, quand un bail expire' }, { en: 'The storage that receives the writes', fr: 'Le stockage qui reçoit les écritures' }],
        answer: 2,
        why: { en: 'A client that slept is wrong about its own lock. Only the resource sees that a higher number has already come through.', fr: 'Un client qui a dormi se trompe sur son propre verrou. Seule la ressource voit qu’un numéro plus grand est déjà passé.' },
      },
      cards: [
        { id: 'how-corrupt', q: { en: 'How can a lock with an expiry time still let two clients write?', fr: 'Comment un verrou à durée limitée peut-il laisser deux clients écrire ?' }, a: { en: 'The first pauses past the expiry, a second gets the lock, then the first wakes and writes without knowing.', fr: 'Le premier dort au-delà de l’expiration, un second obtient le verrou, puis le premier se réveille et écrit sans le savoir.' } },
        { id: 'token-rule', q: { en: 'What is the rule of a fencing token?', fr: 'Quelle est la règle d’un jeton de clôture ?' }, a: { en: 'The number grows with each lock granted. The storage rejects any write with a number older than one already processed.', fr: 'Le numéro augmente à chaque verrou accordé. Le stockage rejette toute écriture dont le numéro est plus ancien qu’un numéro déjà traité.' } },
      ],
    },
    {
      id: 'state-your-assumptions', p: [304, 310],
      link: { en: 'so what can you still promise?', fr: 'alors, que peut-on encore promettre ?' },
      title: { en: 'Say what you assume, then promise', fr: 'Dites ce que vous supposez, puis promettez' },
      line: {
        en: 'Can nodes lie? Can they come back? How late can a message be? An algorithm is only correct once you have answered.',
        fr: 'Les nœuds peuvent-ils mentir ? Revenir ? Quel retard un message peut-il prendre ? Un algorithme n’est correct qu’une fois ces questions tranchées.',
      },
      story: {
        en: ['Before a board game you agree on the rules. Are players allowed to cheat? Can someone leave and come back? Is there a time limit?',
          'Then you make two kinds of promises. “**No card is ever dealt twice.**” Break it once and the game is spoiled: you can point to the very moment.',
          '“**Everyone gets a turn in the end.**” You may still be waiting, yet the promise is not broken. Your turn can still come.'],
        fr: ['Avant un jeu de société, on s’accorde sur les règles. A-t-on le droit de tricher ? Peut-on partir et revenir ? Le temps est-il limité ?',
          'Puis on fait deux sortes de promesses. « **Aucune carte n’est distribuée deux fois.** » Rompez-la une seule fois et la partie est gâchée : on peut montrer le moment exact.',
          '« **Chacun finira par avoir son tour.** » Vous attendez peut-être encore, mais la promesse n’est pas rompue. Votre tour peut encore venir.'],
      },
      terms: ['byzantine-fault', 'system-model', 'safety-liveness', 'fencing-token'],
      ideas: [
        { group: { en: 'Can nodes lie?', fr: 'Les nœuds peuvent-ils mentir ?' }, p: [304, 305],
          label: { en: 'Here, nodes are late but honest', fr: 'Ici, les nœuds sont lents mais honnêtes' },
          text: { en: 'The book assumes that a node that answers says what it believes true. In your own datacenter this is usually safe. Lying nodes matter in aerospace, or in networks like Bitcoin where nobody trusts anybody.', fr: 'Le livre suppose qu’un nœud qui répond dit ce qu’il croit vrai. Dans votre propre datacenter, c’est en général sans risque. Les nœuds menteurs comptent dans l’aérospatial, ou dans des réseaux comme Bitcoin où personne ne se fait confiance.' },
          quote: { en: 'In this book we assume that nodes are unreliable but honest', fr: 'Dans ce livre, nous supposons que les nœuds sont peu fiables mais honnêtes' } },
        { group: { en: 'Can nodes lie?', fr: 'Les nœuds peuvent-ils mentir ?' }, p: 306,
          label: { en: 'Still, guard against small lies', fr: 'Se protéger quand même des petits mensonges' },
          text: { en: 'Checksums for corrupted packets, checks on user input, several NTP servers so that a wrong one stands out. Simple and practical.', fr: 'Des sommes de contrôle contre les paquets corrompus, des vérifications sur les saisies, plusieurs serveurs NTP pour repérer celui qui se trompe. Simple et concret.' },
          quote: { en: 'they are nevertheless simple and pragmatic steps toward better reliability', fr: 'ce sont malgré tout des pas simples et pragmatiques vers une meilleure fiabilité' } },
        { group: { en: 'Choose a model', fr: 'Choisir un modèle' }, p: 307,
          label: { en: 'Three views of time', fr: 'Trois visions du temps' },
          text: { en: 'Synchronous: delays have a known limit. Partially synchronous: usually so, sometimes not. Asynchronous: no assumption about time, not even a clock.', fr: 'Synchrone : les délais ont une limite connue. Partiellement synchrone : d’habitude oui, parfois non. Asynchrone : aucune hypothèse sur le temps, pas même une horloge.' },
          quote: { en: 'a system behaves like a synchronous system most of the time, but it sometimes exceeds the bounds', fr: 'un système se comporte la plupart du temps comme un système synchrone, mais dépasse parfois les limites' } },
        { group: { en: 'Choose a model', fr: 'Choisir un modèle' }, p: [307, 308],
          label: { en: 'The most useful pair', fr: 'Le duo le plus utile' },
          text: { en: 'Nodes may crash for good, crash and return with their disk intact, or lie. For real systems, take crash-and-return together with mostly well-behaved timing.', fr: 'Un nœud peut tomber pour toujours, tomber puis revenir avec son disque intact, ou mentir. Pour de vrais systèmes, prenez « tomber puis revenir » avec des délais qui se tiennent bien la plupart du temps.' },
          quote: { en: 'the partially synchronous model with crash-recovery faults is generally the most useful model', fr: 'le modèle partiellement synchrone avec des pannes suivies d’un retour est en général le plus utile' } },
        { group: { en: 'Make promises', fr: 'Faire des promesses' }, p: 309,
          label: { en: 'Safety always, liveness when possible', fr: 'La sûreté toujours, la vivacité si possible' },
          text: { en: 'Never return a wrong result, even if everything crashes. As for answering, you may add conditions, such as “if a majority of nodes is up”.', fr: 'Ne jamais donner un résultat faux, même si tout tombe. Pour ce qui est de répondre, on peut poser des conditions, comme « si une majorité de nœuds fonctionne ».' },
          quote: { en: 'it is common to require that safety properties always hold, in all possible situations of a system model', fr: 'il est courant d’exiger que les propriétés de sûreté soient toujours respectées, dans toutes les situations possibles du modèle' } },
        { group: { en: 'Make promises', fr: 'Faire des promesses' }, p: [309, 310],
          label: { en: 'A proof does not replace a test', fr: 'Une preuve ne remplace pas un test' },
          text: { en: 'A model is a simplification: a real disk can lose data that the model says is safe. Prove the algorithm and test the system.', fr: 'Un modèle simplifie : un vrai disque peut perdre des données que le modèle dit à l’abri. Prouvez l’algorithme et testez le système.' },
          quote: { en: 'Theoretical analysis and empirical testing are equally important.', fr: 'L’analyse théorique et les tests sur le terrain sont aussi importants l’un que l’autre.' } },
      ],
      scene: {
        title: { en: 'A token service breaks two different promises', fr: 'Un service de jetons rompt deux promesses différentes' },
        setup(s) {
          const u = s.user(18, 88, 'Client'), srv = s.box(240, 82, 104, 60, { en: 'Token\nservice', fr: 'Service\nde jetons' });
          s.line(u, srv);
          const got = s.box(18, 14, 326, 36, ''), safe = s.box(18, 184, 156, 44, ''), live = s.box(188, 184, 156, 44, '');
          let list = [33], late = false, broken = false;
          const paint = () => {
            got.say({ en: `Tokens received: ${list.join(', ')}`, fr: `Jetons reçus : ${list.join(', ')}` });
            safe.say(broken ? { en: 'Never twice:\nbroken forever', fr: 'Jamais deux fois :\nrompu à jamais' } : { en: 'Never twice:\nkept', fr: 'Jamais deux fois :\ntenu' }).cls('bad', broken).cls('good', !broken);
            live.say(late ? { en: 'Answer in the end:\nstill waiting', fr: 'Réponse un jour :\non attend' } : { en: 'Answer in the end:\nkept', fr: 'Réponse un jour :\ntenu' }).cls('off', late).cls('good', !late);
          };
          paint();
          s.say({ en: 'Two promises: no token twice (**safety**), and every request gets an answer in the end (**liveness**). Try to break each.', fr: 'Deux promesses : aucun jeton en double (**sûreté**), et toute requête finit par avoir une réponse (**vivacité**). Essayez de rompre chacune.' });
          const next = () => Math.max(...list) + 1;
          const give = async v => { await s.fly(srv, u, String(v), 700); if (list.length > 6) list = list.slice(-6); list.push(v); };
          s.button({ en: 'Ask for a token', fr: 'Demander un jeton' }, async () => {
            await s.fly(u, srv, '?', 700); await give(next());
            const was = late; late = false; paint();
            s.say(was ? { en: 'The answer came at last. The liveness promise is kept: late was not broken.', fr: 'La réponse est enfin venue. La promesse de vivacité est tenue : en retard ne voulait pas dire rompue.' }
              : broken ? { en: 'New tokens are fine, but the duplicate has been handed out. Nothing can undo it.', fr: 'Les nouveaux jetons sont bons, mais le doublon a été distribué. Rien ne peut l’annuler.' } : { en: 'A new number, higher than the last. Both promises hold.', fr: 'Un nouveau numéro, plus grand que le précédent. Les deux promesses tiennent.' });
          });
          s.button({ en: 'Lose the answer', fr: 'Perdre la réponse' }, async () => {
            await s.fly(u, srv, '?', 700); late = true; paint();
            s.say({ en: 'No answer yet. Is that promise broken? No: there is still hope. Ask again.', fr: 'Pas encore de réponse. La promesse est-elle rompue ? Non : il reste de l’espoir. Redemandez.' });
          });
          s.button({ en: 'Hand out a duplicate', fr: 'Donner un doublon' }, async () => {
            await s.fly(u, srv, '?', 700); await give(Math.max(...list)); broken = true; late = false; paint();
            s.say({ en: 'The same number twice. You can point at the exact moment it broke, and the damage is done.', fr: 'Deux fois le même numéro. On peut montrer le moment exact de la rupture, et le mal est fait.' });
          });
        },
      },
      quiz: {
        q: { en: '“Every request eventually gets a response.” What kind of property is this?', fr: '« Toute requête finit par recevoir une réponse. » De quel type de propriété s’agit-il ?' },
        options: [{ en: 'Safety, because it protects the user', fr: 'Sûreté, car elle protège l’utilisateur' }, { en: 'Liveness, because it can still come true later', fr: 'Vivacité, car elle peut encore se réaliser plus tard' }, { en: 'Neither, because it mentions time', fr: 'Aucune des deux, car elle parle de temps' }],
        answer: 1,
        why: { en: 'The word “eventually” gives it away. At any moment it may not hold yet, but there is always hope.', fr: 'Le « finit par » la trahit. À un instant donné, elle n’est peut-être pas encore tenue, mais il reste toujours de l’espoir.' },
      },
      cards: [
        { id: 'byzantine', q: { en: 'What is a Byzantine fault, and when does it matter?', fr: 'Qu’est-ce qu’un défaut byzantin, et quand compte-t-il ?' }, a: { en: 'A node that sends false or corrupted answers. It matters in aerospace and among parties that do not trust each other. In your own datacenter you can usually ignore it.', fr: 'Un nœud qui envoie des réponses fausses ou corrompues. Cela compte dans l’aérospatial et entre parties qui ne se font pas confiance. Dans votre propre datacenter, on peut en général l’ignorer.' } },
        { id: 'safety-live', q: { en: 'How do you tell a safety property from a liveness one?', fr: 'Comment distinguer une propriété de sûreté d’une propriété de vivacité ?' }, a: { en: 'Safety: you can point to the moment it was violated, and it cannot be undone. Liveness: it may not hold now but may later.', fr: 'Sûreté : on peut montrer le moment de la violation, et on ne peut pas l’annuler. Vivacité : elle n’est peut-être pas tenue maintenant, mais peut l’être plus tard.' } },
        { id: 'model', q: { en: 'Which system model is generally most useful for real systems?', fr: 'Quel modèle est en général le plus utile pour de vrais systèmes ?' }, a: { en: 'Partially synchronous timing, with nodes that may crash and come back.', fr: 'Des délais partiellement synchrones, avec des nœuds qui peuvent tomber et revenir.' } },
      ],
    },
  ],
});
