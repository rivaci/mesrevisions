// Liste 4 — la liste complète d'Animal Farm : le chapitre 3.
//
// Les mots du chapitre 3 de la liste complète transmise par Denis, moins ceux
// des listes 1 et 2 (shirked, toiled, paddock, orchard…). Voir la liste 3.
//
// Les définitions suivent celles de la liste, sauf quand elles se trompent de
// sens ou donnent la réponse :
//   - hind : la liste dit « a female deer » (une biche), un autre mot. Dans le
//     livre, ce sont les « hind legs », les pattes de derrière ;
//   - implemented : la liste dit « put a plan into action ». Dans le livre, ce
//     sont les « implements », les outils, faits pour les humains. Les deux
//     sens sont donnés, les deux formes acceptées ;
//   - treat : la liste donne le nom (une gâterie). Dans le livre, le verbe :
//     les animaux sauvages « treated with generosity » ;
//   - threshed et threshing ne font qu'un mot. La liste ajoute à threshed
//     « can also mean beaten badly » : un sens rare, d'ordinaire c'est thrash
//     (liste 3). Dans le livre, thresh veut seulement dire battre le grain ;
//   - horse-rake, flagstaff, wastage, stray grains : la définition de la liste
//     contenait le mot.
//
// Pas de « spoiler » : les phrases restent dans le chapitre 3. Rien sur ce que
// deviennent les chiots.
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const CHOIX = 'Choisis la bonne réponse :';
const MOT = 'Choisis le mot qui convient :';

const mot = (id, attendu, definition, fr, autres = {}) => ({ id, type: 'terme', definition, attendu, fr, ...autres });

const tableau = (titre, items) => ({
  type: 'tableau',
  titre,
  colonnes: ['Word', 'Meaning', 'En français'],
  lignes: items.filter((i) => i.type === 'terme').map((i) => [
    `**${i.attendu}**`,
    i.src ? `${i.definition} — *${i.src}*` : i.definition,
    i.fr,
  ]),
});

const AF = (ch) => `Animal Farm, ch. ${ch}`;

// ═══ Séance 1 — Les foins ═════════════════════════════════════════════════

const outils = [
  mot('c3-t-drawback', 'drawback', '(noun) a disadvantage or problem', 'un inconvénient', { src: AF(3), accepte: ['drawbacks'] }),
  mot('c3-t-implements', 'implements', '(noun) tools, especially for farm work — (verb) to put a plan or an idea into action', 'les outils ; mettre en œuvre', {
    src: AF(3), accepte: ['implement', 'implemented', 'implementing'],
  }),
  mot('c3-t-hind', 'hind', '(adj.) at the back — an animal\'s back legs are its "… legs"', 'de derrière (les pattes)', {
    src: `${AF(3)} ; ${AF(4)}`, accepte: ['hind legs', 'hind leg'],
    pieges: [
      { si: ['foreleg', 'forelegs'], message: 'A foreleg (liste 3) = une patte de devant. Celles de derrière : the hind legs.' },
      { si: 'rear', message: 'Rear (liste 5) = l\'arrière, ou se cabrer. Les pattes de derrière : the hind legs.' },
    ],
  }),
  mot('c3-t-cutter', 'cutter', '(noun) a tool or machine with a blade — on the farm, the mowing machine', 'la faucheuse (une machine à couper)', {
    src: AF(3), accepte: ['cutters'],
  }),
  mot('c3-t-horse-rake', 'horse-rake', '(noun) a big farm tool with long teeth, pulled by an animal, that gathers the cut hay', 'le râteau à cheval', {
    src: AF(3), accepte: ['horserake', 'horse-rakes'],
  }),
  mot('c3-t-bits', 'bits', '(noun) the metal pieces put in a horse\'s mouth, attached to the reins', 'les mors', {
    src: `${AF(2)} ; ${AF(3)}`, accepte: ['bit'],
  }),
  mot('c3-t-reins', 'reins', '(noun) the long straps used to control and guide a horse', 'les rênes', {
    src: `${AF(2)} ; ${AF(3)}`, accepte: ['rein'],
    pieges: [{ si: 'harness', message: 'A harness (liste 1) = tout le harnais. Les longues lanières pour guider le cheval : the reins.' }],
  }),
  {
    id: 'c3-c-drawback', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the tools were made for humans: it is a great ___ that no animal can stand up on its hind legs to use them.',
    options: ['drawback', 'cutter', 'reins'], attendu: 'drawback',
    explication: 'A drawback = un inconvénient.',
  },
  {
    id: 'c3-c-implements', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, the "implements" on the farm were designed for human beings. Implements are…',
    options: ['tools', 'laws', 'songs'], attendu: 'tools',
    explication: 'Implements = les outils. Le verbe to implement (mettre en œuvre) est un autre emploi du même mot.',
  },
  {
    id: 'c3-c-hind', type: 'choix', consigne: CHOIX,
    phrase: 'An animal that stands up on its "hind legs" stands on…',
    options: ['its back legs', 'its front legs', 'its tail'], attendu: 'its back legs',
    explication: 'Hind legs = les pattes de derrière (a hind, le nom, est une biche : un autre mot).',
  },
  {
    id: 'c3-c-bits', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Boxer and Clover pull the cutter on their own: no ___ or reins are needed any more.',
    options: ['bits', 'implements', 'drawback'], attendu: 'bits',
    explication: 'The bits = les mors, dans la bouche du cheval.',
  },
];

const foin = [
  mot('c3-t-sweated', 'sweated', '(verb, past) produced drops of liquid on the skin, because of heat or effort', 'transpira, sua', {
    src: AF(3), accepte: ['sweat', 'sweats', 'sweating'],
  }),
  mot('c3-t-mowing', 'mowing', '(verb) cutting grass or crops with a blade or a machine', 'faucher', {
    src: AF(3), accepte: ['mow', 'mowed', 'mows', 'mown'],
    pieges: [{ si: ['moving', 'move'], message: 'Moving = bouger. Faucher : mowing, avec un w.' }],
  }),
  mot('c3-t-raking', 'raking', '(verb) gathering, or smoothing, with a long-handled tool with teeth', 'ratisser, râteler', {
    src: AF(3), accepte: ['rake', 'raked', 'rakes'],
    pieges: [{ si: ['horse-rake', 'horserake'], resultat: 'presque', message: 'A horse-rake, c\'est la machine. Le verbe, ratisser : rake, raking.' }],
  }),
  mot('c3-t-wisps', 'wisps', '(noun) small, thin pieces or strands of something (hay, hair, smoke)', 'des brins, des mèches', { src: AF(3), accepte: ['wisp'] }),
  mot('c3-t-fro', 'fro', '(adv.) only in "to and …": backwards and forwards, back and forth', 'to and fro : de long en large, en va-et-vient', {
    src: `${AF(3)} ; ${AF(4)}`, accepte: ['to and fro'],
  }),
  mot('c3-t-wastage', 'wastage', '(noun) the amount of something that is lost because it is not used, or used badly', 'le gaspillage, les pertes', {
    src: AF(3),
    pieges: [{ si: 'waste', resultat: 'presque', message: 'Waste est le mot simple (le gaspillage). Le mot du livre : wastage.' }],
  }),
  {
    id: 'c3-c-sweated', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the hay harvest is hard work in the summer heat: the animals toil and ___.',
    options: ['sweat', 'whine', 'lounge'], attendu: 'sweat',
    explication: 'Sweat = transpirer, suer.',
  },
  {
    id: 'c3-c-mowing', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the horses know every inch of the field: they understand the business of ___ and raking better than Jones did.',
    options: ['mowing', 'hoisting', 'whelped'], attendu: 'mowing',
    explication: 'Mow = faucher.',
  },
  {
    id: 'c3-c-wisps', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, even the ducks and the hens help: they carry tiny ___ of hay in their beaks.',
    options: ['wisps', 'reins', 'cutter'], attendu: 'wisps',
    explication: 'Wisps = des brins.',
  },
  {
    id: 'c3-c-fro', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, the hens walk "to and fro" all day in the sun. They walk…',
    options: ['backwards and forwards', 'in a straight line, only once', 'in circles, very slowly'], attendu: 'backwards and forwards',
    explication: 'To and fro = de long en large, en va-et-vient.',
  },
  {
    id: 'c3-c-wastage', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, at the hay harvest, the hens and ducks gather up every last stalk: there is no ___ at all.',
    options: ['wastage', 'cutter', 'motto'], attendu: 'wastage',
    explication: 'Wastage = le gaspillage, les pertes.',
  },
];

// ═══ Séance 2 — Le grain ; Boxer, Benjamin, Mollie ════════════════════════

const grain = [
  mot('c3-t-chaff', 'chaff', '(noun) the dry husks of grain, separated from the seed', 'la balle (l\'enveloppe du grain)', { src: AF(3) }),
  mot('c3-t-threshing', 'threshing', '(noun / verb) separating the grain from the stalks by beating it — a "… machine"', 'le battage (du grain) ; battre le blé', {
    src: `${AF(3)} ; ${AF(4)}`, accepte: ['thresh', 'threshed', 'threshes'],
    pieges: [{ si: ['thrashing', 'thrash', 'thrashed'], resultat: 'presque', message: 'Thrashing (liste 3), avec un a : rouer de coups. Battre le grain : threshing, avec un e.' }],
  }),
  mot('c3-t-bushels', 'bushels', '(noun) old units for measuring grain (about 35 litres)', 'des boisseaux', {
    src: AF(3), accepte: ['bushel'],
    pieges: [{ si: ['bushes', 'bush'], message: 'Bushes = des buissons. L\'ancienne mesure de grain : bushels, avec un l.' }],
  }),
  mot('c3-t-stray-grains', 'stray grains', '(noun) seeds of corn that have fallen and lie scattered, away from the main heap', 'des grains épars, égarés', {
    src: AF(3), accepte: ['stray grain'],
    pieges: [{ si: ['stray', 'grains'], resultat: 'presque', message: 'Il manque un mot : stray grains, les grains égarés.' }],
  }),
  mot('c3-t-doled', 'doled', '(verb, past) gave out in small amounts — usually "… out"', 'distribué au compte-gouttes', {
    src: AF(3), accepte: ['doled out', 'dole out', 'dole', 'doles out', 'doling out'],
  }),
  mot('c3-t-grudging', 'grudging', '(adj.) given or done unwillingly; resentful', 'qui donne à contrecœur, réticent', {
    src: AF(3),
    pieges: [{ si: 'grudge', resultat: 'presque', message: 'A grudge = une rancune. L\'adjectif, à contrecœur : grudging.' }],
  }),
  {
    id: 'c3-c-chaff', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the farm has no threshing machine, so the animals blow away the ___ with their breath.',
    options: ['chaff', 'motto', 'bushels'], attendu: 'chaff',
    explication: 'The chaff = la balle, l\'enveloppe sèche du grain.',
  },
  {
    id: 'c3-c-bushels', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, by gathering up every stray grain, the hens and ducks save five ___ of corn.',
    options: ['bushels', 'cockerels', 'committees'], attendu: 'bushels',
    explication: 'A bushel = un boisseau, environ 35 litres.',
  },
  {
    id: 'c3-c-doled', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, the food is no longer "doled out" by a grudging master. It is no longer…',
    options: ['given out in small amounts', 'stolen at night', 'thrown away'], attendu: 'given out in small amounts',
    explication: 'Dole out = distribuer au compte-gouttes.',
  },
  {
    id: 'c3-c-grudging', type: 'choix', consigne: CHOIX,
    phrase: 'A "grudging" master gives food…',
    options: ['unwillingly, and as little as possible', 'generously, with pleasure', 'only on Sundays'], attendu: 'unwillingly, and as little as possible',
    explication: 'Grudging = qui donne à contrecœur.',
  },
];

const caracteres = [
  mot('c3-t-cockerels', 'cockerels', '(noun) young male chickens (young roosters)', 'des jeunes coqs', {
    src: AF(3), accepte: ['cockerel'],
    pieges: [{ si: ['hens', 'hen'], message: 'Hens (liste 2) = les poules. Les jeunes coqs : cockerels.' }],
  }),
  mot('c3-t-motto', 'motto', '(noun) a short phrase that expresses the beliefs of a person or a group', 'une devise', { src: AF(3), accepte: ['mottos', 'mottoes'] }),
  mot('c3-t-obstinate', 'obstinate', '(adj.) refusing to change your mind or your ways; very stubborn', 'obstiné, têtu', { src: AF(3) }),
  mot('c3-t-cryptic', 'cryptic', '(adj.) mysterious or hard to understand; with a hidden meaning', 'énigmatique, sibyllin', { src: AF(3) }),
  mot('c3-t-grumbled', 'grumbled', '(verb, past) complained in a low, unhappy voice', 'grommela, ronchonna', {
    src: `${AF(1)} ; ${AF(3)}`, accepte: ['grumble', 'grumbles', 'grumbling'],
  }),
  mot('c3-t-forelock', 'forelock', '(noun) the hair that grows at the front of a horse\'s head', 'le toupet (d\'un cheval)', {
    src: AF(3), accepte: ['forelocks'],
    pieges: [{ si: ['foreleg', 'forelegs'], message: 'A foreleg (liste 3) = une patte de devant. Les crins sur le front : the forelock.' }],
  }),
  mot('c3-t-twig', 'twig', '(noun) a small, thin branch of a tree', 'une brindille', { src: AF(3), accepte: ['twigs'] }),
  {
    id: 'c3-c-motto', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Boxer\'s answer to every problem is "I will work harder!": it is his personal ___.',
    options: ['motto', 'forelock', 'tune'], attendu: 'motto',
    explication: 'A motto = une devise.',
  },
  {
    id: 'c3-c-cockerels', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Boxer asks one of the ___ to wake him up half an hour before the others.',
    options: ['cockerels', 'bushels', 'committees'], attendu: 'cockerels',
    explication: 'Cockerels = de jeunes coqs.',
  },
  {
    id: 'c3-c-obstinate', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, Benjamin works in the same slow, "obstinate" way as in Jones\'s time. He is…',
    options: ['stubborn: nothing makes him change', 'quick and cheerful', 'lazy and dishonest'], attendu: 'stubborn: nothing makes him change',
    explication: 'Obstinate = obstiné, têtu.',
  },
  {
    id: 'c3-c-cryptic', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, when the others ask Benjamin if he is happier, he says something strange about donkeys living a long time: a ___ answer.',
    options: ['cryptic', 'grudging', 'sturdy'], attendu: 'cryptic',
    explication: 'Cryptic = énigmatique : on ne sait pas ce qu\'il veut dire.',
  },
  {
    id: 'c3-c-forelock', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Boxer tries hard to learn the alphabet, shaking his ___ as he thinks.',
    options: ['forelock', 'foreleg', 'twig'], attendu: 'forelock',
    explication: 'The forelock = le toupet, les crins sur le front. A foreleg (liste 3) est une patte de devant.',
  },
  {
    id: 'c3-c-twig', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Mollie makes the letters of her name with little pieces of ___, decorated with flowers.',
    options: ['twig', 'chaff', 'dung'], attendu: 'twig',
    explication: 'A twig = une brindille.',
  },
  {
    id: 'c3-c-grumbled', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, everyone was happy with the food: nobody ___ about the rations.',
    options: ['grumbled', 'whelped', 'trooped'], attendu: 'grumbled',
    explication: 'Grumble = ronchonner, se plaindre.',
  },
];

// ═══ Séance 3 — Les dimanches ; les chiots, les pommes ════════════════════

const dimanche = [
  mot('c3-t-hoisting', 'hoisting', '(verb) raising or lifting something up, often with ropes (a flag, a heavy load)', 'hisser', {
    src: AF(3), accepte: ['hoist', 'hoisted', 'hoists'],
  }),
  mot('c3-t-flagstaff', 'flagstaff', '(noun) the tall pole on which a banner is raised', 'le mât (du drapeau)', {
    src: `${AF(3)} ; ${AF(4)}`, accepte: ['flagstaffs', 'flag-staff'],
    pieges: [{ si: ['flagpole', 'flag pole'], resultat: 'presque', message: 'Flagpole veut dire la même chose ; le mot du livre : flagstaff.' }],
  }),
  mot('c3-t-committees', 'committees', '(noun) groups of people chosen to do a job or to make decisions', 'des comités', { src: AF(3), accepte: ['committee'] }),
  mot('c3-t-indefatigable', 'indefatigable', '(adj.) never getting tired; working tirelessly', 'infatigable', { src: AF(3) }),
  mot('c3-t-treat', 'treat', '(noun) something special and enjoyable, given as a reward — (verb) to behave towards someone in a certain way', 'une gâterie, un régal ; traiter', {
    src: AF(3), accepte: ['treats', 'treated', 'treating'],
  }),
  mot('c3-t-propulsion', 'propulsion', '(noun) the force that pushes something forward', 'la propulsion', { src: AF(3) }),
  mot('c3-t-mischief', 'mischief', '(noun) bad behaviour that causes trouble — playful, or meant to do harm', 'les bêtises, les méfaits', { src: AF(3) }),
  {
    id: 'c3-c-hoisting', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, every Sunday begins with the ___ of the flag, a green flag with a hoof and a horn.',
    options: ['hoisting', 'threshing', 'mowing'], attendu: 'hoisting',
    explication: 'Hoist = hisser.',
  },
  {
    id: 'c3-c-flagstaff', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the green flag is run up the ___ in the farmhouse garden every Sunday morning.',
    options: ['flagstaff', 'loft', 'knoll'], attendu: 'flagstaff',
    explication: 'The flagstaff = le mât.',
  },
  {
    id: 'c3-c-indefatigable', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, Snowball is "indefatigable" at forming committees. He…',
    options: ['never gets tired of it', 'soon gets bored with it', 'refuses to do it'], attendu: 'never gets tired of it',
    explication: 'Indefatigable = infatigable.',
  },
  {
    id: 'c3-c-propulsion', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Snowball explains to the birds that a wing is an organ of ___, not of manipulation: it pushes them forward.',
    options: ['propulsion', 'mischief', 'seclusion'], attendu: 'propulsion',
    explication: 'Propulsion = ce qui pousse en avant.',
  },
  {
    id: 'c3-c-treat', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, the wild animals are "treated with generosity", but they simply take advantage of it. They are…',
    options: ['dealt with kindly', 'punished severely', 'chased away from the farm'], attendu: 'dealt with kindly',
    explication: 'Treat someone with generosity = traiter quelqu\'un avec générosité.',
  },
];

const chiots = [
  mot('c3-t-whelped', 'whelped', '(verb, past) gave birth to puppies', 'mit bas (une chienne)', {
    src: AF(3), accepte: ['whelp', 'whelps', 'whelping'],
    pieges: [{ si: ['weaned', 'wean'], message: 'Wean = sevrer, arrêter le lait. Mettre bas : whelp, whelped.' }],
  }),
  mot('c3-t-weaned', 'weaned', '(verb, past) stopped feeding a baby animal with its mother\'s milk, so that it eats other food', 'sevré', {
    src: AF(3), accepte: ['wean', 'weans', 'weaning'],
    pieges: [{ si: ['whelped', 'whelp'], message: 'Whelp = mettre bas (une chienne). Sevrer : wean, weaned.' }],
  }),
  mot('c3-t-loft', 'loft', '(noun) a room or space under the roof of a building', 'un grenier, une soupente', {
    src: AF(3), accepte: ['lofts'],
    pieges: [{ si: 'rafters', message: 'Rafters (liste 2) = les poutres du toit. La pièce sous le toit : a loft.' }],
  }),
  mot('c3-t-seclusion', 'seclusion', '(noun) the state of being alone and away from other people', 'l\'isolement', { src: AF(3) }),
  mot('c3-t-windfalls', 'littered with windfalls', '(phrase) covered with apples or pears that have dropped from the trees by themselves', 'jonché de fruits tombés', {
    src: AF(3), accepte: ['littered with windfall', 'covered with windfalls'],
    pieges: [{ si: ['windfalls', 'windfall', 'littered'], resultat: 'presque', message: 'Presque : l\'herbe du verger est « littered with windfalls », couverte de fruits tombés.' }],
  }),
  {
    id: 'c3-c-whelped', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Jessie and Bluebell ___ soon after the hay harvest: nine sturdy puppies were born.',
    options: ['whelped', 'weaned', 'trooped'], attendu: 'whelped',
    explication: 'Whelp = mettre bas (une chienne). Wean = sevrer.',
  },
  {
    id: 'c3-c-weaned', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, as soon as the puppies are ___ and no longer drink their mothers\' milk, Napoleon takes them away.',
    options: ['weaned', 'whelped', 'hoisting'], attendu: 'weaned',
    explication: 'Weaned = sevrés : ils ne boivent plus le lait de leur mère.',
  },
  {
    id: 'c3-c-seclusion', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, Napoleon keeps the puppies in a loft, in such "seclusion" that the rest of the farm forgets them. They are…',
    options: ['kept alone, away from the others', 'trained in front of everyone', 'sold to a neighbour'], attendu: 'kept alone, away from the others',
    explication: 'Seclusion = l\'isolement.',
  },
  {
    id: 'c3-c-windfalls', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 3, the grass of the orchard is "littered with windfalls". It is covered with…',
    options: ['apples that have fallen from the trees', 'leaves blown by the wind', 'branches broken by a storm'],
    attendu: 'apples that have fallen from the trees',
    explication: 'Windfalls = les fruits tombés d\'eux-mêmes ; littered with = jonché de.',
  },
];

const ECRIRE = 'Écris trois phrases en anglais, une avec chaque mot. Chaque phrase doit montrer ce que veut dire le mot — sur Animal Farm si tu peux.';
const MODELE = 'Des phrases d\'exemple';
const REGLE_ECRIRE = (exemple, mots) => ({
  type: 'regle',
  titre: 'Une phrase qui montre le sens',
  lignes: [exemple, mots],
});

export default {
  id: 'l04',
  numero: 4,
  titre: 'Animal Farm, chapter 3: 38 more words',
  detail: 'La liste complète d\'Animal Farm : les mots du chapitre 3 qui ne sont pas encore dans tes listes',

  profilMerlin: 'Élève de 3e en section internationale, cours de langue et littérature britanniques. Contrôle de vocabulaire '
    + 'sur Animal Farm (chapitres 1 à 4 seulement). Les mots de cette liste (chapitre 3) et leur sens : drawback (a '
    + 'disadvantage), implements (tools; to implement = to put a plan into action), hind (at the back: hind legs — pas « a '
    + 'female deer », un autre mot), cutter (cutting machine), horse-rake (rake pulled by a horse), bits (metal pieces in a '
    + 'horse\'s mouth), reins (straps to guide a horse), sweated, mowing (cutting grass or crops), raking, wisps (thin '
    + 'strands), fro (to and fro = backwards and forwards), wastage (loss through waste), chaff (dry husks of grain), threshing '
    + '(separating grain by beating — pas thrashing, rouer de coups), bushels (units for grain), stray grains, doled (out) '
    + '(gave out in small amounts), grudging (unwilling), cockerels (young male chickens), motto (a short phrase of belief), '
    + 'obstinate (very stubborn), cryptic (mysterious), grumbled (complained), forelock (hair at the front of a horse\'s head), '
    + 'twig (small thin branch), hoisting (raising a flag), flagstaff (flag pole), committees, indefatigable (never tired), '
    + 'treat (something special; to treat = to behave towards), propulsion (force that pushes forward), mischief (bad '
    + 'behaviour, harm), whelped (gave birth to puppies), weaned (stopped drinking milk), loft (room under the roof), '
    + 'seclusion (being alone, away from others), littered with windfalls (covered with fallen fruit). Animal Farm, chapitre 3 : '
    + 'les foins, plus vite que du temps de Jones ; les outils faits pour les humains, un inconvénient pour des bêtes qui ne '
    + 'tiennent pas debout ; Boxer et Clover tirent la faucheuse et le râteau sans mors ni rênes ; les poules portent des '
    + 'brins de foin, pas de gaspillage, cinq boisseaux sauvés en ramassant les grains égarés ; pas de batteuse, la balle '
    + 'soufflée ; la nourriture n\'est plus distribuée au compte-gouttes par un maître avare ; Boxer, sa devise « I will work '
    + 'harder! », un jeune coq le réveille plus tôt, il secoue son toupet en apprenant l\'alphabet ; Benjamin, obstiné, '
    + 'réponse énigmatique ; Mollie forme son nom avec des brindilles ; le dimanche, le drapeau hissé au mât, les comités de '
    + 'Snowball, infatigable ; l\'aile, organe de propulsion ; la main, instrument des méfaits de l\'Homme ; les animaux '
    + 'sauvages traités avec générosité en profitent ; Jessie et Bluebell mettent bas neuf chiots robustes, que Napoleon, '
    + 'une fois sevrés, isole dans un grenier ; le lait disparaît, l\'herbe du verger jonchée de pommes tombées.',

  seances: [
    { numero: 1, partie: 'Chapter 3', titre: 'The hay harvest' },
    { numero: 2, partie: 'Chapter 3', titre: 'The corn, and the characters' },
    { numero: 3, partie: 'Chapter 3', titre: 'Sundays, the puppies, the apples' },
  ],

  etapes: [
    {
      id: 'c3-outils',
      seance: 1,
      titre: 'Tools and horses',
      sousTitre: 'Des outils faits pour les humains, des chevaux sans mors',
      duree: 4,
      fiche: [
        tableau('Tools and horses', outils),
        {
          type: 'piege',
          lignes: [
            'La liste dit **hind** « a female deer » : c\'est un autre mot, une biche. Dans le livre, les **hind legs** sont les pattes de derrière.',
            'La liste dit **implemented** « put a plan into action ». Dans le livre, ce sont les **implements**, les outils. Les deux sont acceptés.',
            '**bits** : les mors, dans la bouche ; **reins** : les rênes, dans la main ; **harness** (liste 1) : tout le harnais.',
          ],
        },
      ],
      items: outils,
    },
    {
      id: 'c3-foin',
      seance: 1,
      titre: 'Getting the hay in',
      sousTitre: 'Faucher, ratisser, et pas un brin de perdu',
      duree: 4,
      fiche: [
        tableau('Getting the hay in', foin),
        {
          type: 'piege',
          lignes: [
            '**to and fro** = de long en large : *fro* ne s\'emploie que dans cette expression.',
            '**rake, raking** : ratisser ; **a horse-rake** : la machine tirée par un cheval.',
          ],
        },
      ],
      items: foin,
    },
    {
      id: 'c3-ecrire1',
      seance: 1,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« There was no wastage. » ne suffit pas : dis ce qui n\'a pas été perdu, et pourquoi.',
          '**drawback** : a disadvantage · **sweated** : produced sweat, from heat or effort · **wastage** : loss through waste.'),
      ],
      items: [
        {
          id: 'c3-w1-phrases', type: 'decrire', sujet: 'Trois phrases avec drawback, sweated et wastage', emoji: '✍️',
          indices: ['the tools made for humans', 'the hay harvest in the heat', 'the hens and the stray grains', 'a disadvantage', 'hot and tired', 'nothing lost'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'The tools were made for humans, and it was a great drawback that the animals could not stand up to use them. The animals sweated in the summer heat to get the hay in. The hens picked up every stray grain, so there was no wastage at all.',
          criteres: [
            { id: 'drawback', texte: 'drawback, employé avec son sens (un inconvénient), dans une phrase qui le montre' },
            { id: 'sweated', texte: 'sweated (ou sweat), employé avec son sens (transpirer, suer, par la chaleur ou l\'effort), dans une phrase qui le montre' },
            { id: 'wastage', texte: 'wastage, employé avec son sens (le gaspillage, ce qui est perdu), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c3-grain',
      seance: 2,
      titre: 'The corn',
      sousTitre: 'Battre le grain, souffler la balle, ne rien laisser',
      duree: 4,
      fiche: [
        tableau('The corn', grain),
        {
          type: 'piege',
          lignes: [
            '**threshing** (avec un e) : battre le grain ; **thrashing** (avec un a, liste 3) : rouer de coups. La liste donne aussi à *threshed* le sens de « battre, rosser » : il existe, mais il est rare (on dit *thrashed*), et dans le livre *thresh* veut seulement dire battre le grain.',
            '**dole out** = distribuer au compte-gouttes ; **grudging** = à contrecœur.',
          ],
        },
      ],
      items: grain,
    },
    {
      id: 'c3-caracteres',
      seance: 2,
      titre: 'Boxer, Benjamin, Mollie',
      sousTitre: 'Une devise, une réponse énigmatique, des brindilles',
      duree: 4,
      fiche: [
        tableau('Boxer, Benjamin, Mollie', caracteres),
        {
          type: 'piege',
          lignes: [
            '**forelock** : le toupet, sur le front ; **foreleg** (liste 3) : la patte de devant.',
            '**cockerels** : les jeunes coqs ; **hens** (liste 2) : les poules.',
          ],
        },
      ],
      items: caracteres,
    },
    {
      id: 'c3-ecrire2',
      seance: 2,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Benjamin is obstinate. » ne suffit pas : dis ce qu\'il refuse de changer.',
          '**obstinate** : very stubborn · **cryptic** : mysterious, hard to understand · **grudging** : unwilling.'),
      ],
      items: [
        {
          id: 'c3-w2-phrases', type: 'decrire', sujet: 'Trois phrases avec obstinate, cryptic et grudging', emoji: '✍️',
          indices: ['Benjamin at work', 'Benjamin\'s answer about donkeys', 'Jones and the food', 'stubborn', 'mysterious', 'unwilling'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Benjamin is obstinate: he works in the same slow way as before, and nothing can change him. When the others ask him if he is happier, he gives a cryptic answer about donkeys living a long time. Under Jones, the food was given out by a grudging master who gave as little as he could.',
          criteres: [
            { id: 'obstinate', texte: 'obstinate, employé avec son sens (obstiné, têtu), dans une phrase qui le montre' },
            { id: 'cryptic', texte: 'cryptic, employé avec son sens (énigmatique, difficile à comprendre), dans une phrase qui le montre' },
            { id: 'grudging', texte: 'grudging, employé avec son sens (à contrecœur, qui donne sans en avoir envie), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c3-dimanche',
      seance: 3,
      titre: 'Sundays and committees',
      sousTitre: 'Le drapeau hissé, les comités de Snowball',
      duree: 4,
      fiche: [
        tableau('Sundays and committees', dimanche),
        {
          type: 'piege',
          lignes: [
            'La liste donne **treat** comme nom (une gâterie). Dans le livre, c\'est le verbe : les animaux sauvages *treated with generosity*, traités avec générosité.',
            '**propulsion** : ce qui pousse en avant (l\'aile de l\'oiseau, dit Snowball).',
          ],
        },
      ],
      items: dimanche,
    },
    {
      id: 'c3-chiots',
      seance: 3,
      titre: 'The puppies, and the apples',
      sousTitre: 'Neuf chiots mis à l\'écart, les pommes tombées',
      duree: 3,
      fiche: [
        tableau('The puppies, and the apples', chiots),
        {
          type: 'piege',
          lignes: [
            '**whelp** : mettre bas (une chienne) ; **wean** : sevrer. D\'abord *whelped*, puis *weaned*.',
            '**a loft** : la pièce sous le toit ; **rafters** (liste 2) : les poutres du toit.',
          ],
        },
      ],
      items: chiots,
    },
    {
      id: 'c3-ecrire3',
      seance: 3,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Snowball is indefatigable. » ne suffit pas : dis ce qu\'il fait sans jamais se fatiguer.',
          '**indefatigable** : never tired · **mischief** : bad behaviour, harm · **seclusion** : being alone, away from others.'),
      ],
      items: [
        {
          id: 'c3-w3-phrases', type: 'decrire', sujet: 'Trois phrases avec indefatigable, mischief et seclusion', emoji: '✍️',
          indices: ['Snowball and his committees', 'Snowball on Man\'s hand', 'Napoleon and the puppies', 'never tired', 'harm', 'kept apart'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Snowball is indefatigable: he forms one committee after another and never gets tired. Snowball says that the hand is the tool with which Man does all his mischief. Napoleon keeps the puppies in seclusion in a loft, away from all the other animals.',
          criteres: [
            { id: 'indefatigable', texte: 'indefatigable, employé avec son sens (infatigable), dans une phrase qui le montre' },
            { id: 'mischief', texte: 'mischief, employé avec son sens (les bêtises, les méfaits), dans une phrase qui le montre' },
            { id: 'seclusion', texte: 'seclusion, employé avec son sens (l\'isolement, à l\'écart des autres), dans une phrase qui le montre' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 8,
    tirage: [
      { etape: 'c3-outils', nombre: 3 },
      { etape: 'c3-foin', nombre: 3 },
      { etape: 'c3-grain', nombre: 3 },
      { etape: 'c3-caracteres', nombre: 3 },
      { etape: 'c3-dimanche', nombre: 3 },
      { etape: 'c3-chiots', nombre: 3 },
    ],
  },
};
