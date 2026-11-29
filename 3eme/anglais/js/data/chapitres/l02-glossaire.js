// Liste 2 — le glossaire imprimé : les mots qui ne sont pas sur la feuille
// d'Evan.
//
// Denis a transmis, pour le même contrôle (Animal Farm ch. 1 à 4, The
// Internationale, Mother), un glossaire imprimé de 66 mots, avec leur nature
// et leur définition. 20 sont déjà dans la liste 1, perched est fondu dans
// perch : ce sont les 45 autres. Les définitions suivent celles du glossaire, puisque
// c'est sans doute lui que reprendra le contrôle.
//
// D'où vient chaque mot (vérifié dans les textes) :
//   - Animal Farm, chapitres 1 à 4 : mare, foal, sows, hens, brood, tusks
//     (« tushes » dans le livre), stout, ensconced, perch(ed), rafters,
//     nestled, fluttering, trodden, lurched, pellets, orchard, benevolent,
//     cynical, seldom, falter, leisure, confinements, spur, drive a hard
//     bargain (Frederick, ch. 4) ;
//   - Mother, chapitre 1 (traduction de 1907) : atmosphere, suburb, whir,
//     snort, illumining, radiating, scores, staid, duly, idly, stiff,
//     respite, gladness, wearisome (le glossaire écrit « weirsome ») ;
//   - The Internationale : condemnation, disgorge, drain someone's blood,
//     plundered, restitution, languish, toil.
// Rien n'est cité de la chanson, ni de Beasts of England (des paroles).
//
// Pas de « spoiler » : les phrases sur Animal Farm restent dans les
// chapitres 1 à 4.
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
const MOTHER = 'Mother';
const INTER = 'The Internationale';

// ═══ Séance 1 — Animal Farm : les animaux, la grange ══════════════════════

const animaux = [
  mot('gl-t-mare', 'mare', '(noun) an adult female horse', 'une jument', {
    src: AF(1), accepte: ['mares'],
    pieges: [{ si: 'foal', message: 'A foal = un poulain, le petit. La jument adulte : a mare.' }],
  }),
  mot('gl-t-foal', 'foal', '(noun) a young horse or donkey', 'un poulain', {
    src: AF(1), accepte: ['foals'],
    pieges: [{ si: 'mare', message: 'A mare = la jument adulte. Le petit cheval : a foal.' }],
  }),
  mot('gl-t-sows', 'sows', '(noun) adult female pigs', 'des truies', { src: AF(1), accepte: ['sow'] }),
  mot('gl-t-hens', 'hens', '(noun) female chickens', 'des poules', { src: AF(1), accepte: ['hen'] }),
  mot('gl-t-brood', 'brood', '(noun) a family of young birds hatched together — (verb) to think deeply and gloomily', 'une couvée ; ruminer, broyer du noir', { src: AF(1), accepte: ['brooding', 'brooded', 'broods'] }),
  mot('gl-t-tusks', 'tusks', '(noun) long pointed teeth that stick out of the mouth, as on a boar', 'des défenses (d\'un sanglier)', {
    src: `${AF(1)} (le livre écrit tushes)`, accepte: ['tusk', 'tushes', 'tush'],
  }),
  mot('gl-t-stout', 'stout', '(adj.) solidly built and rather fat; strong and sturdy', 'corpulent, costaud', {
    src: AF(1),
    pieges: [{ si: 'stiff', message: 'Stiff = raide. Solide et un peu gros : stout.' }],
  }),
  {
    id: 'gl-c-mare', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Clover is a stout, motherly ___ who has had four foals.',
    options: ['mare', 'sow', 'hen'], attendu: 'mare',
    explication: 'Clover is a mare, a female horse; her young were foals.',
  },
  {
    id: 'gl-c-tusks', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major\'s tusks (the book says "tushes") have never been cut. Tusks are…',
    options: ['long pointed teeth that stick out of the mouth', 'the hairs on a pig\'s back', 'the hooves of a pig'],
    attendu: 'long pointed teeth that stick out of the mouth',
    explication: 'Tusks = des défenses, comme celles d\'un sanglier.',
  },
  {
    id: 'gl-c-brood', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, a ___ of ducklings that has lost its mother comes into the barn.',
    options: ['brood', 'perch', 'whir'], attendu: 'brood',
    explication: 'A brood = une couvée, des petits nés ensemble.',
  },
  {
    id: 'gl-c-stout', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major has "grown rather stout". He has become…',
    options: ['a little fat and solidly built', 'very thin and weak', 'very tall and fast'],
    attendu: 'a little fat and solidly built',
    explication: 'Stout = corpulent, solidement bâti.',
  },
];

const grange = [
  mot('gl-t-ensconced', 'ensconced', '(adj. / verb) settled firmly and comfortably in a place or a role', 'bien installé, calé', {
    src: AF(1), accepte: ['ensconce'],
    pieges: [{ si: ['nestled', 'nestle'], resultat: 'presque', message: 'Nestled est proche, mais c\'est se blottir, se pelotonner. Bien installé, solidement : ensconced.' }],
  }),
  mot('gl-t-perch', 'perch', '(noun / verb) a branch or high place where a bird rests; to sit high up on a narrow spot', 'un perchoir ; se percher', {
    src: AF(1), accepte: ['perched', 'perches', 'perching'],
  }),
  mot('gl-t-rafters', 'rafters', '(noun) the sloping wooden beams that hold up a roof', 'les chevrons, la charpente', { src: AF(1), accepte: ['rafter'] }),
  mot('gl-t-nestled', 'nestled', '(verb) curled up or settled snugly and comfortably', 'blotti, pelotonné', {
    src: AF(1), accepte: ['nestle', 'nestling', 'nestles', 'nestled down', 'nestle down'],
    pieges: [{ si: 'ensconced', resultat: 'presque', message: 'Ensconced est proche, mais c\'est bien installé, solidement. Blotti, pelotonné : nestled.' }],
  }),
  mot('gl-t-fluttering', 'fluttering', '(adj. / verb) flapping wings, or moving lightly and quickly in the air', 'qui bat des ailes, qui volette', {
    src: AF(1), accepte: ['flutter', 'fluttered', 'flutters'],
  }),
  mot('gl-t-trodden', 'trodden', '(verb, past participle) walked or stepped on', 'piétiné, foulé', {
    src: AF(1), accepte: ['trodden on', 'trod', 'trod on'],
    pieges: [{ si: ['tread', 'tread on'], resultat: 'presque', message: 'Tread est la base du verbe (tread, trod, trodden). Le mot de la liste, le participe : trodden.' }],
  }),
  mot('gl-t-lurched', 'lurched', '(verb) moved suddenly and unsteadily, like a drunk man', 'tituba, avança en titubant', { src: AF(1), accepte: ['lurch', 'lurches', 'lurching'] }),
  mot('gl-t-pellets', 'pellets', '(noun) small, hard, round balls — the shot from a gun, or animal feed', 'des plombs ; des granulés', { src: AF(1), accepte: ['pellet'] }),
  mot('gl-t-orchard', 'orchard', '(noun) a piece of land planted with fruit or nut trees', 'un verger', {
    src: AF(1), accepte: ['orchards'],
    pieges: [{ si: 'paddock', message: 'A paddock = un pré pour les chevaux. Les arbres fruitiers : an orchard.' }],
  }),
  {
    id: 'gl-c-ensconced', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major is already ___ on his bed of straw, under a lantern.',
    options: ['ensconced', 'lurched', 'trodden'], attendu: 'ensconced',
    explication: 'Ensconced = bien installé, confortablement.',
  },
  {
    id: 'gl-c-perched', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the hens ___ on the window-sills, and the pigeons flutter up to the rafters.',
    options: ['perch', 'lurch', 'disgorge'], attendu: 'perch',
    explication: 'To perch = se percher, en hauteur, sur un endroit étroit.',
  },
  {
    id: 'gl-c-rafters', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the pigeons flutter up to the ___, the wooden beams under the roof.',
    options: ['rafters', 'orchard', 'suburb'], attendu: 'rafters',
    explication: 'Rafters = les chevrons de la charpente.',
  },
  {
    id: 'gl-c-nestled', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the lost ducklings ___ down inside Clover\'s great foreleg and fall asleep.',
    options: ['nestle', 'lurch', 'falter'], attendu: 'nestle',
    explication: 'To nestle = se blottir.',
  },
  {
    id: 'gl-c-lurched', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Mr Jones is drunk: he ___ across the yard with his lantern.',
    options: ['lurches', 'nestles', 'perches'], attendu: 'lurches',
    explication: 'To lurch = tituber, avancer de travers.',
  },
  {
    id: 'gl-c-trodden', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the ducklings look for a place where they will not be ___ on.',
    options: ['trodden', 'perched', 'plundered'], attendu: 'trodden',
    explication: 'Trodden on = piétiné (tread, trod, trodden).',
  },
];

// ═══ Séance 2 — Animal Farm : les caractères ; The Internationale ══════════

const caracteres = [
  mot('gl-t-benevolent', 'benevolent', '(adj.) kind and generous, wishing good to others', 'bienveillant', {
    src: AF(1),
    pieges: [{ si: 'belligerent', message: 'Belligerent = prêt à se battre. Bienveillant : benevolent.' }],
  }),
  mot('gl-t-cynical', 'cynical', '(adj.) distrustful of people\'s motives; believing that people act mainly out of selfishness', 'cynique, désabusé', { src: AF(1) }),
  mot('gl-t-seldom', 'seldom', '(adv.) not often; rarely', 'rarement', { src: AF(1) }),
  mot('gl-t-falter', 'falter', '(verb) to lose strength, rhythm or confidence; to hesitate or stumble', 'faiblir, flancher, vaciller', { src: AF(1), accepte: ['faltered', 'falters', 'faltering'] }),
  mot('gl-t-leisure', 'leisure', '(noun) free time, away from work or duties', 'les loisirs, le temps libre', {
    src: AF(1),
    pieges: [{ si: 'respite', resultat: 'presque', message: 'A respite = un court répit, une pause dans quelque chose de pénible. Le temps libre en général : leisure.' }],
  }),
  mot('gl-t-bargain', 'drive a hard bargain', '(idiom) to negotiate toughly and demand strict terms to get the best deal', 'être dur en affaires', {
    src: AF(4), accepte: ['drives a hard bargain', 'driving a hard bargain', 'driving hard bargains', 'drive hard bargains', 'a hard bargain',
      'drove a hard bargain', 'drives hard bargains', 'driven a hard bargain', 'drove hard bargains'],
  }),
  mot('gl-t-confinements', 'confinements', '(noun) times of giving birth (old use); also, times of being shut in', 'des mises bas, des accouchements ; des enfermements', {
    src: AF(1), accepte: ['confinement'],
  }),
  mot('gl-t-spur', 'spur', '(noun) a sharp device on a rider\'s heel, to urge a horse on — (verb) to urge on', 'un éperon ; pousser, stimuler', {
    src: `${AF(1)} ; ${MOTHER}`, accepte: ['spurs', 'spurred', 'spurring', 'spur on', 'spurs on', 'spurred on', 'spurring on'],
    pieges: [{ si: ['goad', 'goading', 'goaded', 'goads'], resultat: 'presque', message: 'Goad est proche (un bâton pointu, pousser à agir). L\'éperon du cavalier : a spur.' }],
  }),
  {
    id: 'gl-c-benevolent', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major looks "wise and benevolent". He looks…',
    options: ['kind, and wishing good to others', 'cruel and dangerous', 'tired and bored'],
    attendu: 'kind, and wishing good to others',
    explication: 'Benevolent = bienveillant.',
  },
  {
    id: 'gl-c-cynical', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Benjamin the donkey makes "cynical" remarks. He…',
    options: ['does not trust people\'s good intentions', 'is always cheerful and hopeful', 'trusts everybody completely'],
    attendu: 'does not trust people\'s good intentions',
    explication: 'Cynical = cynique : il ne croit pas aux bonnes intentions des autres.',
  },
  {
    id: 'gl-c-seldom', type: 'choix', consigne: CHOIX,
    phrase: 'Benjamin "seldom" talks. This means he talks…',
    options: ['rarely', 'all the time', 'very loudly'], attendu: 'rarely',
    explication: 'Seldom = rarement.',
  },
  {
    id: 'gl-c-bargain', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, Mr Frederick has a name for "driving hard bargains". In business, he…',
    options: ['negotiates toughly to get the best deal', 'gives everything away', 'never sells anything'],
    attendu: 'negotiates toughly to get the best deal',
    explication: 'Drive a hard bargain = être dur en affaires.',
  },
  {
    id: 'gl-c-falter', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major says that the animals\' resolution must never falter. It must never…',
    options: ['weaken', 'be written down', 'be sung'], attendu: 'weaken',
    explication: 'Falter = faiblir, flancher.',
  },
];

const internationale = [
  mot('gl-t-condemnation', 'condemnation', '(noun) strong public disapproval or blame', 'la condamnation, le blâme', { src: INTER }),
  mot('gl-t-disgorge', 'disgorge', '(verb) to force out, or to give up something taken (often money or goods)', 'rendre gorge, régurgiter', { src: INTER, accepte: ['disgorged', 'disgorges', 'disgorging'] }),
  mot('gl-t-drain', 'drain someone\'s blood', '(idiom) to exhaust someone completely, or to exploit their energy, resources or life', 'saigner quelqu\'un à blanc, l\'épuiser', {
    src: INTER, accepte: ['drain someones blood', 'drain somebody\'s blood', 'drain somebodys blood', 'drain their blood', 'drain the blood', 'drain blood', 'drains someone\'s blood', 'drain the workers\' blood'],
  }),
  mot('gl-t-plundered', 'plundered', '(verb) robbed or looted goods or wealth, especially by force or in war', 'pillé', {
    src: INTER, accepte: ['plunder', 'plunders', 'plundering'],
    pieges: [{ si: ['disgorged', 'disgorge'], message: 'Disgorge, c\'est rendre ce qu\'on a pris. Prendre par la force : plunder.' }],
  }),
  mot('gl-t-restitution', 'restitution', '(noun) giving back something lost or stolen, or paying for damage or harm', 'la restitution, le dédommagement', { src: INTER }),
  mot('gl-t-languish', 'languish', '(verb) to grow weak, tired or unhappy in hard or restricted conditions', 'languir, dépérir', {
    src: INTER, accepte: ['languished', 'languishes', 'languishing'],
    pieges: [{ si: ['languidly', 'languid'], message: 'Languidly (liste 1) = mollement, sans énergie : la même famille, un autre mot. Le verbe, dépérir : languish.' }],
  }),
  mot('gl-t-toil', 'toil', '(noun / verb) hard, exhausting physical work; to work very hard', 'le dur labeur ; trimer', {
    src: `${INTER} ; ${AF(1)} ; ${MOTHER}`, accepte: ['toiled', 'toils', 'toiling'],
    pieges: [{ si: 'burden', message: 'A burden = un fardeau, une charge. Le travail épuisant lui-même : toil.' }],
  }),
  {
    id: 'gl-c-plundered', type: 'choix', consigne: MOT,
    phrase: 'The soldiers ___ the town: they took everything by force.',
    options: ['plundered', 'disgorged', 'languished'], attendu: 'plundered',
    explication: 'Plunder = piller.',
  },
  {
    id: 'gl-c-languish', type: 'choix', consigne: MOT,
    phrase: 'The prisoner ___ in a dark cell for years, growing weaker and weaker.',
    options: ['languished', 'plundered', 'disgorged'], attendu: 'languished',
    explication: 'Languish = dépérir, languir.',
  },
  {
    id: 'gl-c-restitution', type: 'choix', consigne: MOT,
    phrase: 'The thief had to make ___: he paid back everything he had stolen.',
    options: ['restitution', 'condemnation', 'confinements'], attendu: 'restitution',
    explication: 'Restitution = rendre ce qui a été pris, ou dédommager.',
  },
  {
    id: 'gl-c-drain', type: 'choix', consigne: CHOIX,
    phrase: 'In The Internationale, wage slavery drains the workers\' blood. This means that it…',
    options: ['exploits the workers until they are exhausted', 'gives the workers medical care', 'pays the workers well'],
    attendu: 'exploits the workers until they are exhausted',
    explication: 'Drain someone\'s blood = l\'exploiter jusqu\'à l\'épuiser.',
  },
];

// ═══ Séance 3 — Mother : la banlieue ouvrière ═════════════════════════════

const usine = [
  mot('gl-t-atmosphere', 'atmosphere', '(noun) the general mood or feeling of a place; also the air around it', 'l\'atmosphère, l\'ambiance', { src: MOTHER }),
  mot('gl-t-suburb', 'suburb', '(noun) a residential area on the edge of a town or city', 'une banlieue, un faubourg', { src: MOTHER, accepte: ['suburbs'] }),
  mot('gl-t-whir', 'whir', '(noun / verb) a low, continuous humming or buzzing sound', 'un ronronnement, un vrombissement', {
    src: MOTHER, accepte: ['whirr', 'whirring', 'whirs', 'whirred', 'whirrs'],
    pieges: [
      { si: 'snort', message: 'A snort = le bruit d\'un souffle par le nez. Un bourdonnement continu : a whir.' },
      { si: ['whine', 'whined', 'whining'], message: 'La liste complète donne à whine la définition de whir. Mais whine (liste 3) = gémir, un son aigu et plaintif, comme un chien. Un bourdonnement grave et continu : whir.' },
      { si: ['whirl', 'whirling', 'whirled'], message: 'Whirl (liste 5) = tournoyer. Un bourdonnement continu : whir, sans l.' },
    ],
  }),
  mot('gl-t-snort', 'snort', '(noun / verb) a sharp sound made by forcing air out through the nose', 'un ébrouement ; renâcler', {
    src: MOTHER, accepte: ['snorts', 'snorted', 'snorting'],
    pieges: [{ si: ['whir', 'whirr'], message: 'A whir = un bourdonnement continu. Le souffle brusque par le nez : a snort.' }],
  }),
  mot('gl-t-illumining', 'illumining', '(verb) lighting up; making something clear', 'éclairant, illuminant', {
    src: MOTHER, accepte: ['illumine', 'illumined'],
    pieges: [{ si: ['illuminating', 'illuminate'], resultat: 'presque', message: 'Illuminating est la forme moderne ; le mot de Mother et du glossaire : illumining.' }],
  }),
  mot('gl-t-radiating', 'radiating', '(verb) sending out light, heat, warmth or a strong feeling in all directions', 'qui rayonne, qui dégage', {
    src: MOTHER, accepte: ['radiate', 'radiated', 'radiates'],
  }),
  mot('gl-t-scores', 'scores', '(noun) large numbers — one of them is twenty; "… of people" means many people', 'des dizaines (a score = une vingtaine)', {
    src: MOTHER, accepte: ['scores of', 'a score'],
    pieges: [{ si: 'scorn', message: 'Scorn (liste 5) = le mépris. Des dizaines : scores.' }],
  }),
  {
    id: 'gl-c-whir', type: 'choix', consigne: MOT,
    phrase: 'In Mother, the factory greets the workers with the heavy ___ of machinery.',
    options: ['whir', 'gladness', 'respite'], attendu: 'whir',
    explication: 'A whir = un bourdonnement continu, celui des machines.',
  },
  {
    id: 'gl-c-snort', type: 'choix', consigne: MOT,
    phrase: 'A horse makes this sound by forcing air out through its nose: a ___.',
    options: ['snort', 'perch', 'brood'], attendu: 'snort',
    explication: 'A snort = un ébrouement. Dans Mother : « the snort of steam », le souffle de la vapeur.',
  },
  {
    id: 'gl-c-suburb', type: 'choix', consigne: MOT,
    phrase: 'In Mother, the workers live in a ___, on the edge of the town, near the factory.',
    options: ['suburb', 'orchard', 'paddock'], attendu: 'suburb',
    explication: 'A suburb = une banlieue, un faubourg.',
  },
  {
    id: 'gl-c-scores', type: 'choix', consigne: CHOIX,
    phrase: '"Scores of people" means…',
    options: ['many people', 'very few people', 'exactly two people'], attendu: 'many people',
    explication: 'A score = une vingtaine ; scores of = des dizaines de, beaucoup.',
  },
];

const ouvriers = [
  mot('gl-t-staid', 'staid', '(adj.) serious, respectable and settled; not adventurous', 'posé, rangé, sérieux', {
    src: MOTHER,
    pieges: [{ si: 'stern', message: 'Stern = sévère, strict. Posé, rangé, sans fantaisie : staid.' }],
  }),
  mot('gl-t-duly', 'duly', '(adv.) properly, at the right time, or as expected', 'dûment, comme il se doit', { src: MOTHER }),
  mot('gl-t-idly', 'idly', '(adv.) lazily, aimlessly, without doing anything useful', 'sans rien faire, oisivement', {
    src: MOTHER,
    pieges: [
      { si: 'idle', resultat: 'presque', message: 'Idle (liste 1) est l\'adjectif. Le mot demandé est l\'adverbe : idly.' },
      { si: 'languidly', message: 'Languidly (liste 1) = mollement, sans énergie. Sans rien faire d\'utile : idly.' },
    ],
  }),
  mot('gl-t-stiff', 'stiff', '(adj.) rigid, not bending easily; also formal, cold or tense', 'raide, courbaturé ; guindé', {
    src: MOTHER,
    pieges: [{ si: 'stout', message: 'Stout = solide et un peu gros. Raide : stiff.' }],
  }),
  mot('gl-t-respite', 'respite', '(noun) a short break or rest from something difficult, tiring or unpleasant', 'un répit', {
    src: MOTHER,
    pieges: [{ si: 'leisure', resultat: 'presque', message: 'Leisure = le temps libre en général. Une courte pause dans quelque chose de pénible : a respite.' }],
  }),
  mot('gl-t-gladness', 'gladness', '(noun) a feeling of joy, happiness or pleasure', 'la joie, l\'allégresse', { src: MOTHER }),
  mot('gl-t-wearisome', 'wearisome', '(adj.) tiring and boring, because it goes on too long', 'lassant, fastidieux', {
    src: `${MOTHER} (le glossaire écrit weirsome)`,
    pieges: [
      { si: 'weirsome', resultat: 'presque', message: 'Le glossaire écrit « weirsome », mais le mot de Mother est wearisome (de weary, fatigué).' },
      { si: 'stale', message: 'Stale (liste 1) = plus frais, ou usé, rebattu. Fatigant et ennuyeux parce que ça dure : wearisome.' },
    ],
  }),
  {
    id: 'gl-c-staid', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, on holidays, the "staid" and married people put on their best clothes. Staid means…',
    options: ['serious, respectable and settled', 'young and wild', 'poor and hungry'],
    attendu: 'serious, respectable and settled',
    explication: 'Staid = posé, rangé.',
  },
  {
    id: 'gl-c-respite', type: 'choix', consigne: MOT,
    phrase: 'In Mother, when the day at the factory is over, supper and a short ___ wait for the workers at home.',
    options: ['respite', 'toil', 'condemnation'], attendu: 'respite',
    explication: 'A respite = un répit, une courte pause.',
  },
  {
    id: 'gl-c-stiff', type: 'choix', consigne: MOT,
    phrase: 'In Mother, after too little sleep, the workers\' muscles are ___.',
    options: ['stiff', 'staid', 'stout'], attendu: 'stiff',
    explication: 'Stiff = raide, courbaturé.',
  },
  {
    id: 'gl-c-wearisome', type: 'choix', consigne: MOT,
    phrase: 'In Mother, the workers always talk about the same things: their talk is ___.',
    options: ['wearisome', 'benevolent', 'radiating'], attendu: 'wearisome',
    explication: 'Wearisome = lassant, toujours pareil.',
  },
];

const ECRIRE = 'Écris trois phrases en anglais, une avec chaque mot. Chaque phrase doit montrer ce que veut dire le mot — sur Animal Farm ou Mother si tu peux.';
const MODELE = 'Des phrases d\'exemple';
const REGLE_ECRIRE = (exemple, mots) => ({
  type: 'regle',
  titre: 'Une phrase qui montre le sens',
  lignes: [exemple, mots],
});

export default {
  id: 'l02',
  numero: 2,
  titre: 'The glossary: 45 more words',
  detail: 'Les mots du glossaire imprimé qui ne sont pas sur ta feuille : Animal Farm (chapitres 1 à 4), The Internationale, Mother',

  profilMerlin: 'Élève de 3e en section internationale, cours de langue et littérature britanniques. Contrôle de vocabulaire '
    + 'sur Animal Farm (chapitres 1 à 4 seulement), The Internationale et le chapitre 1 de Mother (Gorki). Les mots du glossaire '
    + 'et leur sens : mare (adult female horse), foal (young horse), sows (female pigs), hens (female chickens), brood (family '
    + 'of young birds; to think gloomily), tusks (long pointed teeth; « tushes » dans le livre), stout (solidly built, rather '
    + 'fat), ensconced (settled firmly and comfortably), perch / perched (a bird\'s resting place; to sit high up), rafters '
    + '(sloping beams of a roof), nestled (curled up snugly), fluttering (flapping wings), trodden (stepped on), lurched (moved '
    + 'unsteadily), pellets (small round balls, shot or feed), orchard (fruit trees), benevolent (kind, wishing good), cynical '
    + '(distrustful of people\'s motives), seldom (rarely), falter (lose strength or confidence), leisure (free time), drive a '
    + 'hard bargain (negotiate toughly), confinements (times of giving birth; being shut in), spur (device to urge a horse; to '
    + 'urge on), condemnation (strong disapproval), disgorge (give up what was taken), drain someone\'s blood (exhaust, exploit), '
    + 'plundered (robbed by force), restitution (giving back, compensation), languish (grow weak or unhappy), toil (hard work), '
    + 'atmosphere (mood of a place), suburb (area on the edge of a town), whir (low continuous humming), snort (sound through '
    + 'the nose), illumining (lighting up), radiating (sending out light, heat or feeling), scores (large numbers), staid '
    + '(serious, settled), duly (properly, as expected), idly (lazily, doing nothing useful), stiff (rigid), respite (short '
    + 'break), gladness (joy), wearisome (tiring and boring ; le glossaire écrit « weirsome »). Animal Farm, chapitre 1 : Old '
    + 'Major, gros cochon à l\'air sage et bienveillant, bien installé sur sa paille, aux défenses jamais coupées ; Clover, '
    + 'jument corpulente et maternelle, quatre poulains ; Benjamin, l\'âne, parle rarement, remarques cyniques ; les poules '
    + 'perchées, les pigeons sur les chevrons, des canetons perdus blottis contre la patte de Clover pour ne pas être '
    + 'piétinés ; Jones ivre qui titube, qui tire un coup de fusil (les plombs dans le mur) ; Old Major : aucun animal ne '
    + 'connaît le loisir, la résolution ne doit jamais faiblir ; chapitre 4 : Frederick, dur en affaires. Mother, chapitre 1 : '
    + 'l\'atmosphère enfumée de la banlieue ouvrière, le bourdonnement des machines, le souffle de la vapeur, les fenêtres qui '
    + 'éclairent la boue, les muscles raides, les gens posés et mariés en habits du dimanche, le répit du soir, la joie '
    + 'quand le travail finit, les conversations lassantes. The Internationale : le dur labeur des travailleurs, le salariat '
    + '(wage slavery) qui les saigne, les puissants qui ont pillé leur travail et doivent rendre ce qu\'ils ont pris.',

  seances: [
    { numero: 1, partie: 'Animal Farm', titre: 'The animals, and the barn' },
    { numero: 2, partie: 'Characters and the song', titre: 'Old Major, Benjamin, Frederick — and The Internationale' },
    { numero: 3, partie: 'Mother', titre: 'The workers\' suburb' },
  ],

  etapes: [
    {
      id: 'g1-animaux',
      seance: 1,
      titre: 'The animals',
      sousTitre: 'Jument, poulain, truies, poules, couvée, défenses',
      duree: 4,
      fiche: [
        tableau('The animals', animaux),
        {
          type: 'piege',
          lignes: [
            '**mare** est la jument adulte, **foal** son petit. **brood** est aussi un verbe : ruminer, broyer du noir.',
            '**tusks** : Orwell écrit *tushes*, le vieux mot. Les deux sont justes.',
          ],
        },
      ],
      items: animaux,
    },
    {
      id: 'g1-grange',
      seance: 1,
      titre: 'In the barn',
      sousTitre: 'La nuit du chapitre 1, dans la grange',
      duree: 5,
      fiche: [
        tableau('In the barn', grange),
        {
          type: 'piege',
          lignes: [
            '**ensconced** : bien installé, solidement (Old Major sur sa paille) ; **nestled** : blotti, pelotonné (les canetons).',
            '**tread, trod, trodden** : marcher sur ; *trodden on* = piétiné.',
          ],
        },
      ],
      items: grange,
    },
    {
      id: 'g1-ecrire',
      seance: 1,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Old Major is ensconced. » ne suffit pas : dis où, et comment.',
          '**ensconced** : settled firmly and comfortably · **nestled** : curled up snugly · **lurched** : moved suddenly and unsteadily.'),
      ],
      items: [
        {
          id: 'g1-w-phrases', type: 'decrire', sujet: 'Trois phrases avec ensconced, nestled et lurched', emoji: '✍️',
          indices: ['Old Major on his straw', 'the lost ducklings', 'Mr Jones, drunk', 'settled comfortably', 'curled up snugly', 'moved unsteadily'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Old Major is ensconced on his bed of straw, under a lantern, ready to speak to the animals. The lost ducklings nestled inside Clover\'s great foreleg and fell asleep. Drunk, Mr Jones lurched across the yard with his lantern.',
          criteres: [
            { id: 'ensconced', texte: 'ensconced, employé avec son sens (bien installé, confortablement, solidement), dans une phrase qui le montre' },
            { id: 'nestled', texte: 'nestled, employé avec son sens (blotti, pelotonné), dans une phrase qui le montre' },
            { id: 'lurched', texte: 'lurched, employé avec son sens (avancer brusquement, en titubant), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'g2-caracteres',
      seance: 2,
      titre: 'Characters',
      sousTitre: 'Old Major, Benjamin, Frederick',
      duree: 5,
      fiche: [
        tableau('Characters', caracteres),
        {
          type: 'piege',
          lignes: [
            '**benevolent** (bienveillant) n\'est pas **belligerent** (prêt à se battre, liste 1).',
            '**leisure** : le temps libre ; **respite** : une courte pause dans quelque chose de pénible.',
            '**spur** : l\'éperon du cavalier ; **goad** (liste 1) : le bâton pointu du bouvier. Les deux poussent à avancer.',
          ],
        },
      ],
      items: caracteres,
    },
    {
      id: 'g2-internationale',
      seance: 2,
      titre: 'The Internationale',
      sousTitre: 'Le labeur, le pillage, la restitution',
      duree: 4,
      fiche: [
        tableau('The Internationale', internationale),
        {
          type: 'piege',
          lignes: [
            '**plunder** : prendre par la force ; **disgorge** : rendre ce qu\'on a pris ; **restitution** : le fait de le rendre.',
            '**toil** : le travail épuisant lui-même ; **burden** (liste 1) : le fardeau qu\'on porte.',
          ],
        },
      ],
      items: internationale,
    },
    {
      id: 'g2-ecrire',
      seance: 2,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Benjamin is cynical. » ne suffit pas : dis ce qu\'il pense ou ce qu\'il dit.',
          '**benevolent** : kind, wishing good to others · **cynical** : distrustful of people\'s motives · **toil** : hard, exhausting work.'),
      ],
      items: [
        {
          id: 'g2-w-phrases', type: 'decrire', sujet: 'Trois phrases avec benevolent, cynical et toil', emoji: '✍️',
          indices: ['Old Major', 'Benjamin', 'the workers in Mother', 'kind', 'distrustful', 'hard work'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Old Major looks wise and benevolent: he wants a better life for all the animals. Benjamin is cynical: he does not believe that anything will really change. In Mother, the workers toil at the factory from morning to night.',
          criteres: [
            { id: 'benevolent', texte: 'benevolent, employé avec son sens (bienveillant, qui veut le bien des autres), dans une phrase qui le montre' },
            { id: 'cynical', texte: 'cynical, employé avec son sens (cynique, qui doute des bonnes intentions), dans une phrase qui le montre' },
            { id: 'toil', texte: 'toil, employé avec son sens (le dur labeur, trimer), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'g3-usine',
      seance: 3,
      titre: 'Sights and sounds',
      sousTitre: 'La banlieue ouvrière, l\'usine',
      duree: 4,
      fiche: [
        tableau('Sights and sounds', usine),
        {
          type: 'piege',
          lignes: [
            '**whir** : un bourdonnement continu (les machines) ; **snort** : un souffle brusque par le nez (la vapeur, un cheval).',
            '**illumining** est un mot ancien ; aujourd\'hui on dit *illuminating*.',
          ],
        },
      ],
      items: usine,
    },
    {
      id: 'g3-ouvriers',
      seance: 3,
      titre: 'The workers\' life',
      sousTitre: 'Raides, posés, lassés — et le répit du soir',
      duree: 4,
      fiche: [
        tableau('The workers\' life', ouvriers),
        {
          type: 'piege',
          lignes: [
            '**staid** (posé, rangé) n\'est pas **stern** (sévère) ; **stiff** (raide) n\'est pas **stout** (costaud).',
            '**idle** est l\'adjectif (liste 1), **idly** l\'adverbe.',
            'Le glossaire écrit « **weirsome** » : le mot de Mother est **wearisome**, lassant.',
          ],
        },
      ],
      items: ouvriers,
    },
    {
      id: 'g3-ecrire',
      seance: 3,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Their talk is wearisome. » ne suffit pas : dis pourquoi.',
          '**staid** : serious and settled · **respite** : a short break from something hard · **wearisome** : tiring and boring.'),
      ],
      items: [
        {
          id: 'g3-w-phrases', type: 'decrire', sujet: 'Trois phrases avec staid, respite et wearisome', emoji: '✍️',
          indices: ['the married workers on holidays', 'the evening, after the factory', 'their conversations', 'serious and settled', 'a short break', 'tiring and boring'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'On holidays, the staid and married workers put on their best clothes. In the evening, after a long day at the factory, supper at home gives the workers a short respite. Their conversations are wearisome: they always talk about the same things.',
          criteres: [
            { id: 'staid', texte: 'staid, employé avec son sens (posé, rangé, sérieux), dans une phrase qui le montre' },
            { id: 'respite', texte: 'respite, employé avec son sens (un court répit, une pause dans quelque chose de pénible), dans une phrase qui le montre' },
            { id: 'wearisome', texte: 'wearisome, employé avec son sens (lassant, fatigant et ennuyeux), dans une phrase qui le montre' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 8,
    tirage: [
      { etape: 'g1-animaux', nombre: 3 },
      { etape: 'g1-grange', nombre: 3 },
      { etape: 'g2-caracteres', nombre: 3 },
      { etape: 'g2-internationale', nombre: 3 },
      { etape: 'g3-usine', nombre: 3 },
      { etape: 'g3-ouvriers', nombre: 3 },
    ],
  },
};
