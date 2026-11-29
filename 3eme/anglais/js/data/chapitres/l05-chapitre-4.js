// Liste 5 — la liste complète d'Animal Farm : le chapitre 4.
//
// Les mots du chapitre 4 de la liste complète transmise par Denis, moins ceux
// des listes 1 et 2. Voir la liste 3.
//
// Les définitions suivent celles de la liste, sauf quand elles se trompent de
// sens ou donnent la réponse :
//   - sprung : la liste dit « jumped suddenly ». Dans le livre, c'est
//     l'embuscade qui « had been sprung » : déclenchée. Les deux sens sont
//     donnés ;
//   - rear : la liste donne le verbe (se cabrer), et le livre aussi ; mais
//     d'abord le nom, « in their rear », par derrière. Les deux sont donnés ;
//   - cowshed, pawing, hobnailed, hawthorn, disorder : la définition de la
//     liste contenait le mot.
// La liste ajoute un « knocker » (le heurtoir d'une porte) qui n'est pas dans
// le livre : c'est le knacker de la liste 1, reconnu là-bas.
//
// Pas de « spoiler » : les phrases s'arrêtent à la fin du chapitre 4.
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

// ═══ Séance 1 — La nouvelle se répand ═════════════════════════════════════

const voisins = [
  mot('c4-t-taproom', 'taproom', '(noun) the part of a pub where drinks are served at the bar', 'la salle (du bar) d\'un pub', {
    src: AF(4), accepte: ['tap room', 'tap-room', 'taprooms'],
    pieges: [{ si: 'tavern', resultat: 'presque', message: 'A tavern (liste 1) = le pub lui-même. La salle où l\'on sert à boire : the taproom.' }],
  }),
  mot('c4-t-property', 'property', '(noun) something owned; land or buildings that belong to someone', 'la propriété, les biens', {
    src: AF(4), accepte: ['properties'],
    pieges: [{ si: 'prosperity', message: 'Prosperity (liste 3) = la prospérité, la richesse. Ce qu\'on possède, la propriété : property.' }],
  }),
  mot('c4-t-adjoined', 'adjoined', '(verb, past) was right next to something, touching it', 'jouxtait, était voisin de', {
    src: AF(4), accepte: ['adjoin', 'adjoins', 'adjoining'],
  }),
  mot('c4-t-woodland', 'woodland', '(noun) an area covered with trees; a small forest', 'les bois, une région boisée', {
    src: AF(4), accepte: ['woodlands'],
    pieges: [{ si: ['woods', 'wood', 'forest', 'forests'], resultat: 'presque', message: 'C\'est bien l\'idée ; le mot du livre : woodland.' }],
  }),
  mot('c4-t-perpetually', 'perpetually', '(adv.) always, continuously, never stopping', 'perpétuellement, sans cesse', {
    src: AF(4),
    pieges: [{ si: 'perpetual', resultat: 'presque', message: 'Perpetual est l\'adjectif. L\'adverbe : perpetually.' }],
  }),
  mot('c4-t-bargains', 'bargains', '(noun) things bought at a low price; also, agreements to sell or to exchange', 'de bonnes affaires ; des marchés', {
    src: AF(4), accepte: ['bargain'],
    pieges: [{ si: ['drive a hard bargain', 'hard bargain', 'hard bargains'], resultat: 'presque', message: '« Drive a hard bargain » (liste 2) est l\'expression entière, être dur en affaires. Le nom seul : bargains.' }],
  }),
  mot('c4-t-fortnight', 'fortnight', '(noun) a period of two weeks', 'quinze jours', { src: AF(4), accepte: ['fortnights'] }),
  {
    id: 'c4-c-taproom', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Mr Jones spends most of his time sitting in the ___ of the Red Lion, complaining to anyone who will listen.',
    options: ['taproom', 'scullery', 'cowshed'], attendu: 'taproom',
    explication: 'The taproom = la salle du pub où l\'on sert à boire.',
  },
  {
    id: 'c4-c-adjoined', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Foxwood and Pinchfield were the two farms that ___ Animal Farm: they were right next to it.',
    options: ['adjoined', 'butted', 'alighted'], attendu: 'adjoined',
    explication: 'Adjoin = être voisin de, toucher.',
  },
  {
    id: 'c4-c-perpetually', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, Mr Frederick is "perpetually" involved in lawsuits. He is in lawsuits…',
    options: ['all the time', 'never', 'only once'], attendu: 'all the time',
    explication: 'Perpetually = sans cesse.',
  },
  {
    id: 'c4-c-fortnight', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, at first the neighbouring farmers say that the animals\' farm will be over in a ___.',
    options: ['fortnight', 'woodland', 'property'], attendu: 'fortnight',
    explication: 'A fortnight = quinze jours.',
  },
  {
    id: 'c4-c-woodland', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Foxwood is a large, neglected farm, much overgrown by ___: trees grow everywhere.',
    options: ['woodland', 'taproom', 'bargains'], attendu: 'woodland',
    explication: 'Woodland = les bois.',
  },
];

const chanson = [
  mot('c4-t-mingle', 'mingle', '(verb) to mix together; to move among people and talk to them', 'se mêler à', {
    src: AF(4), accepte: ['mingled', 'mingles', 'mingling'],
  }),
  mot('c4-t-scorn', 'scorn', '(noun) the feeling that someone or something is worthless — to "laugh to …" means to mock', 'le mépris ; laugh to scorn = tourner en ridicule', {
    src: AF(4), accepte: ['scorned', 'scorns'],
    pieges: [
      { si: 'contempt', resultat: 'presque', message: 'Contempt veut dire presque la même chose ; le mot du livre, « laugh to … » : scorn.' },
      { si: ['scores', 'score'], message: 'Scores (liste 2) = des dizaines. Le mépris : scorn.' },
    ],
  }),
  mot('c4-t-pail', 'pail', '(noun) a bucket for carrying liquids, such as milk', 'le seau', { src: AF(4), accepte: ['pails'] }),
  mot('c4-t-contemptible', 'contemptible', '(adj.) deserving no respect at all; very bad and worthless', 'méprisable', {
    src: AF(4),
    pieges: [{ si: ['scorn', 'contempt'], message: 'Scorn, contempt = le mépris, le nom. Qui mérite le mépris : contemptible.' }],
  }),
  mot('c4-t-flogging', 'flogging', '(noun) a beating with a whip or a stick, as a punishment', 'une volée de coups de fouet', {
    src: AF(4), accepte: ['flog', 'flogged', 'floggings'],
    pieges: [{ si: ['lash', 'lashing'], resultat: 'presque', message: 'Lash (liste 1) = frapper d\'un coup de fouet. La punition, les coups de fouet : a flogging.' }],
  }),
  mot('c4-t-irrepressible', 'irrepressible', '(adj.) impossible to control or to stop; full of energy', 'irrépressible, qu\'on ne peut pas arrêter', { src: AF(4) }),
  mot('c4-t-cooed', 'cooed', '(verb, past) made the soft, low sound of a dove or a pigeon', 'roucoula', {
    src: AF(4), accepte: ['coo', 'coos', 'cooing'],
  }),
  mot('c4-t-elms', 'elms', '(noun) tall trees with rough leaves, common in the English countryside', 'des ormes', { src: AF(4), accepte: ['elm', 'elm trees'] }),
  mot('c4-t-din', 'din', '(noun) a loud, unpleasant noise that goes on for a long time', 'le vacarme', { src: AF(4) }),
  {
    id: 'c4-c-mingle', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, flights of pigeons are sent out to ___ with the animals on the neighbouring farms and teach them the song.',
    options: ['mingle', 'recapture', 'scorn'], attendu: 'mingle',
    explication: 'Mingle with = se mêler à.',
  },
  {
    id: 'c4-c-scorn', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, at first the farmers "laugh to scorn" the idea of animals running a farm. They…',
    options: ['laugh at it as worthless', 'think it is a good idea', 'are afraid of it'], attendu: 'laugh at it as worthless',
    explication: 'Laugh to scorn = tourner en ridicule.',
  },
  {
    id: 'c4-c-pail', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the animals on other farms rebel too: the cows kick over the ___ of milk.',
    options: ['pail', 'din', 'elms'], attendu: 'pail',
    explication: 'A pail = un seau.',
  },
  {
    id: 'c4-c-irrepressible', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, animals are flogged for singing Beasts of England, and yet the song is "irrepressible". It…',
    options: ['cannot be stopped', 'is soon forgotten', 'is sung only by the pigs'], attendu: 'cannot be stopped',
    explication: 'Irrepressible = qu\'on ne peut pas arrêter.',
  },
  {
    id: 'c4-c-cooed', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the blackbirds whistle the song in the hedges, and the pigeons ___ it in the elms.',
    options: ['coo', 'whine', 'mingle'], attendu: 'coo',
    explication: 'Coo = roucouler, le chant doux du pigeon.',
  },
  {
    id: 'c4-c-din', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the song even gets into the ___ of the blacksmiths\' forges, their loud and endless noise.',
    options: ['din', 'pail', 'scorn'], attendu: 'din',
    explication: 'A din = un vacarme.',
  },
];

// ═══ Séance 2 — La bataille de l'étable ═══════════════════════════════════

const attaque = [
  mot('c4-t-whirling', 'whirling', '(verb) spinning, or moving round and round, quickly', 'tournoyer, tourbillonner', {
    src: AF(4), accepte: ['whirl', 'whirled', 'whirls'],
    pieges: [{ si: ['whir', 'whirr', 'whirring'], message: 'A whir (liste 2) = un bourdonnement continu, un bruit. Tournoyer : whirl, whirling.' }],
  }),
  mot('c4-t-alighted', 'alighted', '(verb, past) landed after flying, or got down from something', 'se posa', {
    src: AF(4), accepte: ['alight', 'alights', 'alit'],
  }),
  mot('c4-t-recapture', 'recapture', '(verb / noun) to take something back after losing it', 'reprendre, reconquérir ; la reprise', {
    src: AF(4), accepte: ['recaptured', 'recaptures', 'recapturing'],
  }),
  mot('c4-t-hobnailed', 'hobnailed', '(adj.) said of heavy boots with short metal studs hammered into their soles', 'ferré, clouté (des chaussures)', {
    src: AF(4), accepte: ['hobnail', 'hob-nailed', 'hobnailed boots', 'hobnails'],
  }),
  mot('c4-t-skirmishing', 'skirmishing', '(verb / adj.) fighting in small, short battles', 'faire des escarmouches ; une escarmouche', {
    src: AF(4), accepte: ['skirmish', 'skirmishes', 'skirmished'],
  }),
  mot('c4-t-manoeuvre', 'manoeuvre', '(noun) a planned movement or action, especially in a battle', 'une manœuvre', {
    src: AF(4), accepte: ['manoeuvres', 'maneuver', 'maneuvers'],
  }),
  mot('c4-t-disorder', 'disorder', '(noun) a state of confusion, when nothing is where or how it should be', 'le désordre', { src: AF(4) }),
  {
    id: 'c4-c-whirling', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, a flight of pigeons comes ___ through the air with the news: Jones is coming!',
    options: ['whirling', 'skirmishing', 'pawing'], attendu: 'whirling',
    explication: 'Whirl = tournoyer.',
  },
  {
    id: 'c4-c-alighted', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the pigeons ___ in the yard of Animal Farm in the wildest excitement.',
    options: ['alighted', 'adjoined', 'prodded'], attendu: 'alighted',
    explication: 'Alight = se poser.',
  },
  {
    id: 'c4-c-recapture', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Jones and his men come with sticks and a gun: they want to ___ the farm.',
    options: ['recapture', 'mingle', 'scorn'], attendu: 'recapture',
    explication: 'Recapture = reprendre.',
  },
  {
    id: 'c4-c-skirmishing', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, Snowball\'s first attack, with the pigeons and the geese, is only a light "skirmishing manoeuvre". It is…',
    options: ['a small fight, to create some confusion', 'the final and decisive battle', 'a peace agreement'], attendu: 'a small fight, to create some confusion',
    explication: 'A skirmish = une escarmouche ; a manoeuvre = une manœuvre.',
  },
  {
    id: 'c4-c-hobnailed', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the men are too strong for the animals, with their sticks and their heavy ___ boots.',
    options: ['hobnailed', 'five-barred', 'tarred'], attendu: 'hobnailed',
    explication: 'Hobnailed boots = des chaussures cloutées.',
  },
];

const bataille = [
  mot('c4-t-cowshed', 'cowshed', '(noun) the farm building where the cattle are kept', 'l\'étable', {
    src: AF(4), accepte: ['cow shed', 'cow-shed', 'cowsheds'],
  }),
  mot('c4-t-sprung', 'sprung', '(verb, past participle of spring) jumped suddenly — an ambush is "…" when the surprise attack is launched', 'bondi ; (une embuscade) déclenchée', {
    src: AF(4), accepte: ['spring', 'sprang', 'springs'],
  }),
  mot('c4-t-prodded', 'prodded', '(verb, past) poked with something pointed, such as a horn or a stick', 'piqua, poussa (du bout)', {
    src: AF(4), accepte: ['prod', 'prods', 'prodding'],
    pieges: [{ si: ['goad', 'goaded'], resultat: 'presque', message: 'Goad (liste 1) = pousser avec un bâton pointu, pour faire avancer. Piquer, pousser du bout : prod, prodded.' }],
  }),
  mot('c4-t-rear', 'rear', '(verb) to stand up on the back legs, like a horse — (noun) the back part: to attack "in the …"', 'se cabrer ; l\'arrière', {
    src: AF(4), accepte: ['reared', 'rearing', 'rears', 'rear up', 'reared up', 'rearing up', 'rears up'],
    pieges: [{ si: 'hind', message: 'Hind (liste 4) = de derrière, seulement devant legs : the hind legs. Se cabrer, ou l\'arrière : rear.' }],
  }),
  mot('c4-t-stallion', 'stallion', '(noun) an adult male horse', 'un étalon', {
    src: AF(4), accepte: ['stallions'],
    pieges: [{ si: ['mare', 'foal'], message: 'A mare (liste 2) est la jument, a foal le poulain. Le cheval mâle adulte : a stallion.' }],
  }),
  mot('c4-t-gored', 'gored', '(verb, past) wounded by an animal\'s horn or tusk', 'encorné, blessé à coups de cornes', {
    src: AF(4), accepte: ['gore', 'gores', 'goring'],
  }),
  mot('c4-t-stable-lad', 'stable-lad', '(noun) a boy or young man who looks after horses', 'un garçon d\'écurie, un lad', {
    src: AF(4), accepte: ['stablelad', 'stable-lads'],
    pieges: [{ si: ['stable boy', 'stableboy', 'groom'], resultat: 'presque', message: 'C\'est bien l\'idée ; le mot du livre : stable-lad.' }],
  }),
  mot('c4-t-pawing', 'pawing', '(verb) scraping or striking the ground, or something on it, with a hoof or a foot', 'frapper du sabot, gratter le sol', {
    src: AF(4), accepte: ['paw', 'pawed', 'paws'],
  }),
  {
    id: 'c4-c-cowshed', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the cows, the horses and the rest of the pigs hide in ambush in the ___; the battle is named after it.',
    options: ['cowshed', 'taproom', 'loft'], attendu: 'cowshed',
    explication: 'The cowshed = l\'étable : the Battle of the Cowshed.',
  },
  {
    id: 'c4-c-sprung', type: 'choix', consigne: CHOIX,
    phrase: 'The battle is named after the place where the ambush "had been sprung". An ambush that is sprung is…',
    options: ['launched by surprise', 'cancelled at the last minute', 'discovered by the enemy'], attendu: 'launched by surprise',
    explication: 'Spring an ambush = déclencher une embuscade.',
  },
  {
    id: 'c4-c-stallion', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Boxer fights like a powerful male horse, a ___, rising up and striking with his iron-shod hoofs.',
    options: ['stallion', 'foal', 'mare'], attendu: 'stallion',
    explication: 'A stallion = un étalon.',
  },
  {
    id: 'c4-c-rear', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, the most terrifying sight is Boxer "rearing up". He…',
    options: ['stands up on his back legs', 'lies down in the mud', 'runs away from the men'], attendu: 'stands up on his back legs',
    explication: 'Rear up = se cabrer.',
  },
  {
    id: 'c4-c-pawing', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, after the fight, Boxer is ___ with his hoof at the stable-lad lying in the mud, trying to turn him over.',
    options: ['pawing', 'whirling', 'skirmishing'], attendu: 'pawing',
    explication: 'Paw at = gratter, toucher du sabot.',
  },
  {
    id: 'c4-c-stable-lad', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Boxer\'s first blow hits a young ___ from Foxwood, who falls in the mud.',
    options: ['stable-lad', 'stallion', 'foreman'], attendu: 'stable-lad',
    explication: 'A stable-lad = un garçon d\'écurie.',
  },
];

// ═══ Séance 3 — Après la bataille ═════════════════════════════════════════

const fin = [
  mot('c4-t-sentimentality', 'sentimentality', '(noun) too much emotion; tender feelings that are out of place', 'la sensiblerie', {
    src: AF(4),
    pieges: [{ si: 'sentimental', resultat: 'presque', message: 'Sentimental est l\'adjectif. Le nom : sentimentality.' }],
  }),
  mot('c4-t-ignominious', 'ignominious', '(adj.) shameful; bringing public disgrace', 'honteux, ignominieux', { src: AF(4) }),
  mot('c4-t-manger', 'manger', '(noun) a long open box from which horses or cattle eat', 'la mangeoire', {
    src: AF(4), accepte: ['mangers'],
    pieges: [{ si: 'manager', message: 'A manager = un directeur, un gérant. La mangeoire : manger, sans a au milieu.' }],
  }),
  mot('c4-t-impromptu', 'impromptu', '(adj.) done without planning or preparation', 'impromptu, improvisé', {
    src: AF(4),
    pieges: [{ si: 'preliminary', message: 'Preliminary (liste 3) = préparé avant. Sans rien préparer : impromptu.' }],
  }),
  mot('c4-t-recounting', 'recounting', '(verb) telling, describing something that happened', 'racontant', {
    src: AF(4), accepte: ['recount', 'recounted', 'recounts'],
  }),
  {
    id: 'c4-c-ignominious', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, within five minutes the men are in "ignominious retreat". They run away…',
    options: ['in shame and disgrace', 'slowly and proudly', 'with many prisoners'], attendu: 'in shame and disgrace',
    explication: 'Ignominious = honteux.',
  },
  {
    id: 'c4-c-sentimentality', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Boxer is sad because he thinks he has killed the stable-lad. Snowball tells him there is no place for ___ in war.',
    options: ['sentimentality', 'propulsion', 'disorder'], attendu: 'sentimentality',
    explication: 'Sentimentality = la sensiblerie.',
  },
  {
    id: 'c4-c-manger', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Mollie is found hiding in her stall, with her head buried in the hay of the ___.',
    options: ['manger', 'pail', 'din'], attendu: 'manger',
    explication: 'A manger = une mangeoire.',
  },
  {
    id: 'c4-c-impromptu', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the celebration of the victory is held at once: nobody prepared it, it is ___.',
    options: ['impromptu', 'preliminary', 'ignominious'], attendu: 'impromptu',
    explication: 'Impromptu = improvisé. Preliminary (liste 3) = préparé avant.',
  },
  {
    id: 'c4-c-recounting', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the animals gather in the wildest excitement, each one ___ his own exploits in the battle.',
    options: ['recounting', 'pawing', 'whirling'], attendu: 'recounting',
    explication: 'Recount = raconter.',
  },
];

const honneurs = [
  mot('c4-t-conferred', 'conferred', '(verb, past) gave someone an honour or a title — or discussed something together', 'décerné ; s\'entretint', {
    src: AF(4), accepte: ['confer', 'confers', 'conferring'],
  }),
  mot('c4-t-posthumously', 'posthumously', '(adv.) after someone\'s death — a medal given to someone who has died', 'à titre posthume', {
    src: AF(4),
    pieges: [{ si: 'posthumous', resultat: 'presque', message: 'Posthumous est l\'adjectif. L\'adverbe : posthumously.' }],
  }),
  mot('c4-t-hawthorn', 'hawthorn', '(noun) a bush or small tree with sharp spikes, white flowers and red berries', 'l\'aubépine', {
    src: AF(4), accepte: ['hawthorns', 'hawthorn bush'],
  }),
  mot('c4-t-artillery', 'artillery', '(noun) large military guns, like cannons', 'l\'artillerie', { src: AF(4) }),
  mot('c4-t-cartridges', 'cartridges', '(noun) small cases holding the powder and the bullet (or shot) for a gun', 'des cartouches', {
    src: AF(4), accepte: ['cartridge'],
    pieges: [{ si: ['pellets', 'pellet'], message: 'Pellets (liste 2) = les plombs eux-mêmes. L\'étui avec la poudre et les plombs : a cartridge.' }],
  }),
  {
    id: 'c4-c-conferred', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the medal "Animal Hero, First Class" is ___ on Snowball and Boxer.',
    options: ['conferred', 'recounting', 'sprung'], attendu: 'conferred',
    explication: 'Confer = décerner (une décoration, un titre).',
  },
  {
    id: 'c4-c-posthumously', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, "Animal Hero, Second Class" is given "posthumously" to the dead sheep. It is given…',
    options: ['after her death', 'before the battle', 'every year on her birthday'], attendu: 'after her death',
    explication: 'Posthumously = à titre posthume, après la mort.',
  },
  {
    id: 'c4-c-hawthorn', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the dead sheep has a solemn funeral, and a ___ bush is planted on her grave.',
    options: ['hawthorn', 'elms', 'twig'], attendu: 'hawthorn',
    explication: 'Hawthorn = l\'aubépine.',
  },
  {
    id: 'c4-c-artillery', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Jones\'s gun is set up at the foot of the flagstaff, like a piece of ___, to be fired twice a year.',
    options: ['artillery', 'cartridges', 'manger'], attendu: 'artillery',
    explication: 'Artillery = l\'artillerie, les canons.',
  },
  {
    id: 'c4-c-cartridges', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, the animals know that there is a supply of ___ for the gun in the farmhouse.',
    options: ['cartridges', 'bargains', 'elms'], attendu: 'cartridges',
    explication: 'Cartridges = des cartouches.',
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
  id: 'l05',
  numero: 5,
  titre: 'Animal Farm, chapter 4: 41 more words',
  detail: 'La liste complète d\'Animal Farm : les mots du chapitre 4 qui ne sont pas encore dans tes listes',

  profilMerlin: 'Élève de 3e en section internationale, cours de langue et littérature britanniques. Contrôle de vocabulaire '
    + 'sur Animal Farm (chapitres 1 à 4 seulement). Les mots de cette liste (chapitre 4) et leur sens : taproom (room in a pub '
    + 'where drinks are served), property (something owned), adjoined (was next to), woodland (land covered with trees), '
    + 'perpetually (always), bargains (cheap things; agreements), fortnight (two weeks), mingle (mix, move among people), '
    + 'scorn (contempt; laugh to scorn = mock), pail (bucket), contemptible (deserving contempt), flogging (beating with a '
    + 'whip), irrepressible (impossible to stop), cooed (sound of a pigeon), elms (trees), din (loud continuous noise), '
    + 'whirling (spinning), alighted (landed), recapture (take back), hobnailed (boots with metal nails), skirmishing '
    + '(fighting in small battles), manoeuvre (planned movement in battle), disorder (confusion), cowshed (building for '
    + 'cows), sprung (jumped; an ambush is sprung = launched), prodded (poked), rear (stand on the back legs; the back part), '
    + 'stallion (adult male horse), gored (wounded by a horn), stable-lad (boy who looks after horses), pawing (scraping '
    + 'with a hoof), sentimentality (too much emotion), ignominious (shameful), manger (box animals eat from), impromptu '
    + '(without preparation), recounting (telling), conferred (gave an honour), posthumously (after death), hawthorn (thorny '
    + 'bush), artillery (big guns), cartridges (ammunition for a gun). Animal Farm, chapitre 4 : Snowball et Napoleon envoient '
    + 'des pigeons se mêler aux animaux des fermes voisines ; Jones se plaint dans la salle du Red Lion ; les deux fermes '
    + 'voisines : Foxwood, envahie par les bois, à Pilkington, et Pinchfield, à Frederick, sans cesse en procès, dur en '
    + 'affaires ; les fermiers d\'abord tournent l\'idée en ridicule, disent que ce sera fini en quinze jours ; la chanson, '
    + 'méprisable selon eux, punie du fouet, se répand quand même : les pigeons la roucoulent dans les ormes, elle passe dans '
    + 'le vacarme des forges ; des vaches renversent le seau. En octobre, les pigeons tournoient et se posent : Jones vient '
    + 'reprendre la ferme ; Snowball : une escarmouche pour semer le désordre, une fausse retraite, l\'embuscade dans '
    + 'l\'étable ; les hommes en chaussures cloutées ; les moutons piquent et chargent ; Boxer se cabre comme un étalon, '
    + 'frappe un garçon d\'écurie, le gratte du sabot, triste, croyant l\'avoir tué, et Snowball lui dit qu\'il n\'y a pas de place '
    + 'pour la sensiblerie ; les hommes fuient honteusement ; Mollie cachée la tête dans la mangeoire ; une fête improvisée, '
    + 'chacun raconte ses exploits ; médailles décernées à Snowball et Boxer, et à titre posthume au mouton tué, enterré '
    + 'sous une aubépine ; le fusil de Jones au pied du mât comme une pièce d\'artillerie, des cartouches dans la maison ; '
    + 'la Bataille de l\'Étable.',

  seances: [
    { numero: 1, partie: 'Chapter 4', titre: 'The news spreads' },
    { numero: 2, partie: 'Chapter 4', titre: 'The Battle of the Cowshed' },
    { numero: 3, partie: 'Chapter 4', titre: 'After the battle' },
  ],

  etapes: [
    {
      id: 'c4-voisins',
      seance: 1,
      titre: 'Jones and the neighbours',
      sousTitre: 'Le Red Lion, Foxwood et Pinchfield',
      duree: 4,
      fiche: [
        tableau('Jones and the neighbours', voisins),
        {
          type: 'piege',
          lignes: [
            '**a taproom** : la salle du pub où l\'on boit ; **a tavern** (liste 1) : le pub lui-même.',
            '**bargains** : de bonnes affaires, des marchés ; **drive a hard bargain** (liste 2) : être dur en affaires.',
          ],
        },
      ],
      items: voisins,
    },
    {
      id: 'c4-chanson',
      seance: 1,
      titre: 'The song spreads',
      sousTitre: 'Les pigeons, les fermes voisines, le fouet pour rien',
      duree: 5,
      fiche: [
        tableau('The song spreads', chanson),
        {
          type: 'piege',
          lignes: [
            '**scorn** est le nom (le mépris, *laugh to scorn*), **contemptible** l\'adjectif (méprisable).',
            '**flogging** : la punition à coups de fouet ; **lash** (liste 1) : frapper d\'un coup de fouet.',
          ],
        },
      ],
      items: chanson,
    },
    {
      id: 'c4-ecrire1',
      seance: 1,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« The song is irrepressible. » ne suffit pas : dis ce qui n\'arrive pas à l\'arrêter.',
          '**contemptible** : deserving no respect · **irrepressible** : impossible to stop · **scorn** : contempt; laugh to scorn = mock.'),
      ],
      items: [
        {
          id: 'c4-w1-phrases', type: 'decrire', sujet: 'Trois phrases avec contemptible, irrepressible et scorn', emoji: '✍️',
          indices: ['the neighbouring farmers', 'what the humans say about the song', 'the flogging', 'worthless', 'impossible to stop', 'laugh at'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'At first, the neighbouring farmers laugh to scorn the idea of animals running a farm. The humans say that Beasts of England is a contemptible song, not worth listening to. But the song is irrepressible: even a flogging cannot stop the animals from singing it.',
          criteres: [
            { id: 'contemptible', texte: 'contemptible, employé avec son sens (méprisable, qui ne mérite aucun respect), dans une phrase qui le montre' },
            { id: 'irrepressible', texte: 'irrepressible, employé avec son sens (qu\'on ne peut pas arrêter), dans une phrase qui le montre' },
            { id: 'scorn', texte: 'scorn, employé avec son sens (le mépris ; laugh to scorn = tourner en ridicule), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c4-attaque',
      seance: 2,
      titre: 'The attack',
      sousTitre: 'Jones revient : les pigeons, les oies, la première escarmouche',
      duree: 4,
      fiche: [
        tableau('The attack', attaque),
        {
          type: 'piege',
          lignes: [
            '**whirl** (tournoyer) n\'est pas **whir** (bourdonner, liste 2).',
            '**manoeuvre** s\'écrit *maneuver* aux États-Unis : les deux sont justes.',
          ],
        },
      ],
      items: attaque,
    },
    {
      id: 'c4-bataille',
      seance: 2,
      titre: 'The Battle of the Cowshed',
      sousTitre: 'L\'embuscade, Boxer, le garçon d\'écurie',
      duree: 5,
      fiche: [
        tableau('The Battle of the Cowshed', bataille),
        {
          type: 'piege',
          lignes: [
            'La liste dit **sprung** « jumped suddenly ». Dans le livre, c\'est l\'embuscade qui *had been sprung* : déclenchée. Les deux sens comptent.',
            '**rear** a deux sens dans le chapitre : Boxer *rearing up* (se cabrer), et les chevaux, les vaches et le reste des cochons qui surgissent de l\'étable *in their rear*, dans le dos des hommes.',
            '**a stallion** : l\'étalon ; **a mare** (liste 2) : la jument ; **a foal** : le poulain.',
          ],
        },
      ],
      items: bataille,
    },
    {
      id: 'c4-ecrire2',
      seance: 2,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Snowball makes a manoeuvre. » ne suffit pas : dis ce qu\'il prépare, et pourquoi.',
          '**recapture** : take back after losing · **manoeuvre** : a planned movement in battle · **disorder** : confusion.'),
      ],
      items: [
        {
          id: 'c4-w2-phrases', type: 'decrire', sujet: 'Trois phrases avec recapture, manoeuvre et disorder', emoji: '✍️',
          indices: ['Jones and his men', 'Snowball\'s plan', 'the geese and the pigeons', 'take back', 'a planned movement', 'confusion'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Jones and his men come with sticks and a gun to recapture the farm. Snowball\'s first attack is a clever manoeuvre, planned in advance. The pigeons and the geese create disorder among the men, who do not know where to look.',
          criteres: [
            { id: 'recapture', texte: 'recapture, employé avec son sens (reprendre ce qu\'on a perdu), dans une phrase qui le montre' },
            { id: 'manoeuvre', texte: 'manoeuvre, employé avec son sens (une manœuvre, un mouvement préparé dans une bataille), dans une phrase qui le montre' },
            { id: 'disorder', texte: 'disorder, employé avec son sens (le désordre, la confusion), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c4-fin',
      seance: 3,
      titre: 'After the fight',
      sousTitre: 'La fuite des hommes, Mollie, la fête',
      duree: 3,
      fiche: [
        tableau('After the fight', fin),
        {
          type: 'piege',
          lignes: [
            '**impromptu** : sans rien préparer ; **preliminary** (liste 3) : préparé avant.',
            '**sentimental** est l\'adjectif, **sentimentality** le nom (la sensiblerie).',
          ],
        },
      ],
      items: fin,
    },
    {
      id: 'c4-honneurs',
      seance: 3,
      titre: 'Medals and a funeral',
      sousTitre: 'Les décorations, le mouton enterré, le fusil de Jones',
      duree: 3,
      fiche: [
        tableau('Medals and a funeral', honneurs),
        {
          type: 'piege',
          lignes: [
            '**posthumous** est l\'adjectif, **posthumously** l\'adverbe : à titre posthume.',
            '**cartridges** : les cartouches ; **pellets** (liste 2) : les plombs qu\'elles contiennent.',
          ],
        },
      ],
      items: honneurs,
    },
    {
      id: 'c4-ecrire3',
      seance: 3,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« The retreat is ignominious. » ne suffit pas : dis qui fuit, et pourquoi c\'est honteux.',
          '**ignominious** : shameful · **impromptu** : without preparation · **posthumously** : after death.'),
      ],
      items: [
        {
          id: 'c4-w3-phrases', type: 'decrire', sujet: 'Trois phrases avec ignominious, impromptu et posthumously', emoji: '✍️',
          indices: ['the men running away', 'the celebration', 'the dead sheep', 'shameful', 'not prepared', 'after death'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Within five minutes, the men are in ignominious retreat, running away in shame. After the battle, the animals hold an impromptu celebration, without any preparation. The dead sheep is given a medal posthumously, after her death.',
          criteres: [
            { id: 'ignominious', texte: 'ignominious, employé avec son sens (honteux, humiliant), dans une phrase qui le montre' },
            { id: 'impromptu', texte: 'impromptu, employé avec son sens (improvisé, sans préparation), dans une phrase qui le montre' },
            { id: 'posthumously', texte: 'posthumously, employé avec son sens (à titre posthume, après la mort), dans une phrase qui le montre' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 8,
    tirage: [
      { etape: 'c4-voisins', nombre: 3 },
      { etape: 'c4-chanson', nombre: 3 },
      { etape: 'c4-attaque', nombre: 3 },
      { etape: 'c4-bataille', nombre: 3 },
      { etape: 'c4-fin', nombre: 3 },
      { etape: 'c4-honneurs', nombre: 3 },
    ],
  },
};
