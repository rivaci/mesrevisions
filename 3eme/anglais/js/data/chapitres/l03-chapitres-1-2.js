// Liste 3 — la liste complète d'Animal Farm : les chapitres 1 et 2.
//
// Denis a transmis, pour le même contrôle, la liste complète des mots
// d'Animal Farm (chapitres 1 à 4), avec leur définition « comme sur les
// feuilles ». Les mots qui ne sont ni dans la liste 1 ni dans la liste 2 font
// les listes 3 (chapitres 1 et 2), 4 (chapitre 3) et 5 (chapitre 4), chaque
// mot dans le chapitre où il apparaît (vérifié dans le texte).
//
// Les définitions suivent celles de la liste, sauf quand elles se trompent de
// sens ou donnent la réponse :
//   - whine : la liste lui donne la définition de whir (liste 2), « a low,
//     continuous humming ». Dans le livre, les chiens « whine » le chant : un
//     gémissement aigu, plaintif ;
//   - stirring : dans le livre, les deux sens, « a stirring tune » et « a
//     stirring and a fluttering » (un remue-ménage) ;
//   - five-barred, tarred : la définition de la liste contenait le mot.
//
// Pas de « spoiler » : les phrases restent dans les chapitres 1 et 2.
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

// ═══ Séance 1 — Chapitre 1 : la nuit de la réunion ═════════════════════════

const ferme = [
  mot('c12-t-pop-holes', 'pop-holes', '(noun) small openings for hens to go in and out of the hen-house', 'les trappes du poulailler', {
    src: AF(1), accepte: ['pop holes', 'popholes', 'pop-hole', 'pophole'],
  }),
  mot('c12-t-scullery', 'scullery', '(noun) a small room next to the kitchen, for washing dishes', 'l\'arrière-cuisine', {
    src: `${AF(1)} ; ${AF(2)}`, accepte: ['sculleries'],
  }),
  mot('c12-t-window-sills', 'window-sills', '(noun) the flat ledges at the bottom of the openings that let light into a house', 'les rebords de fenêtre', {
    src: AF(1), accepte: ['window sills', 'windowsills', 'window-sill', 'windowsill'],
  }),
  mot('c12-t-stall', 'stall', '(noun) a separate area in a stable, for one animal', 'la stalle, le box', {
    src: `${AF(1)} ; ${AF(4)}`, accepte: ['stalls'],
    pieges: [{ si: 'stale', message: 'Stale (liste 1) = rassis, rebattu. Le box d\'un animal à l\'écurie : a stall, avec deux l.' }],
  }),
  mot('c12-t-cud', 'cud', '(noun) food that cows bring back up from the stomach to chew again — they "chew the …"', 'le bol alimentaire ; chew the cud = ruminer', { src: AF(1) }),
  mot('c12-t-foreleg', 'foreleg', '(noun) one of the two front limbs of an animal that walks on four feet', 'la patte avant', {
    src: AF(1), accepte: ['forelegs', 'fore-leg', 'fore leg'],
    pieges: [
      { si: ['hind leg', 'hind legs', 'hind'], message: 'The hind legs (liste 4) = les pattes de derrière. Celle de devant : the foreleg.' },
      { si: ['forelock', 'forelocks'], message: 'A forelock (liste 4) = le toupet, les crins sur le front d\'un cheval. La patte de devant : foreleg.' },
    ],
  }),
  {
    id: 'c12-c-pop-holes', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Mr Jones is too drunk to remember to shut the ___ of the hen-houses.',
    options: ['pop-holes', 'window-sills', 'stall'], attendu: 'pop-holes',
    explication: 'Pop-holes = les trappes par où passent les poules.',
  },
  {
    id: 'c12-c-scullery', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, before going to bed, Mr Jones draws a last glass of beer from the barrel in the ___.',
    options: ['scullery', 'stall', 'cud'], attendu: 'scullery',
    explication: 'The scullery = l\'arrière-cuisine.',
  },
  {
    id: 'c12-c-cud', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the sheep and the cows lie down behind the pigs and begin to chew the ___.',
    options: ['cud', 'dung', 'tune'], attendu: 'cud',
    explication: 'Chew the cud = ruminer.',
  },
  {
    id: 'c12-c-foreleg', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Clover protects the lost ducklings: she makes a sort of wall round them with her great ___.',
    options: ['foreleg', 'window-sills', 'stall'], attendu: 'foreleg',
    explication: 'A foreleg = une patte de devant.',
  },
];

const major = [
  mot('c12-t-abundance', 'abundance', '(noun) a very large quantity of something — "in …" means more than enough', 'l\'abondance', {
    src: AF(1), accepte: ['in abundance'],
    pieges: [{ si: 'abundant', resultat: 'presque', message: 'Abundant est l\'adjectif. Le nom : abundance.' }],
  }),
  mot('c12-t-prosperity', 'prosperity', '(noun) the state of being successful and having a lot of money', 'la prospérité', {
    src: AF(1),
    pieges: [
      { si: 'property', message: 'Property (liste 5) = la propriété, ce qu\'on possède. La prospérité, la richesse : prosperity.' },
      { si: ['prosperous', 'prosper'], resultat: 'presque', message: 'La même famille. Le nom, la prospérité : prosperity.' },
    ],
  }),
  mot('c12-t-tyranny', 'tyranny', '(noun) cruel and unfair rule or control by a leader', 'la tyrannie', {
    src: AF(1),
    pieges: [{ si: ['tyrant', 'tyrants'], resultat: 'presque', message: 'A tyrant, c\'est le tyran. Le pouvoir cruel lui-même : tyranny.' }],
  }),
  mot('c12-t-astray', 'astray', '(adv.) away from the correct path; lost — to "lead someone …"', 'égaré ; mener sur la mauvaise voie', {
    src: AF(1), accepte: ['go astray', 'lead astray', 'led astray'],
    pieges: [{ si: 'stray', resultat: 'presque', message: 'Stray = errant, égaré (a stray dog). L\'adverbe, « lead someone … » : astray.' }],
  }),
  mot('c12-t-dung', 'dung', '(noun) solid waste from animals; manure', 'le fumier, la bouse', { src: `${AF(1)} ; ${AF(4)}` }),
  mot('c12-t-sturdy', 'sturdy', '(adj.) strong and solidly built', 'robuste, vigoureux', {
    src: `${AF(1)} ; ${AF(3)}`,
    pieges: [{ si: 'stout', resultat: 'presque', message: 'Stout (liste 2) = solide et un peu gros. Robuste, solidement bâti : sturdy.' }],
  }),
  {
    id: 'c12-c-tyranny', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major says that all the evils of the animals\' life come from the ___ of human beings.',
    options: ['tyranny', 'prosperity', 'abundance'], attendu: 'tyranny',
    explication: 'Tyranny = la tyrannie, le pouvoir cruel et injuste.',
  },
  {
    id: 'c12-c-abundance', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major says that England could give food "in abundance" to many more animals. This means…',
    options: ['more than enough food', 'hardly any food', 'food only in summer'], attendu: 'more than enough food',
    explication: 'In abundance = en abondance, plus qu\'il n\'en faut.',
  },
  {
    id: 'c12-c-prosperity', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major says it is a lie that Man and the animals share the same ___: what makes Man rich never helps the animals.',
    options: ['prosperity', 'tyranny', 'dung'], attendu: 'prosperity',
    explication: 'Prosperity = la prospérité.',
  },
  {
    id: 'c12-c-astray', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major warns that no argument must lead the animals "astray". They must not…',
    options: ['be led away from the right path', 'leave the farm at night', 'forget the tune of the song'],
    attendu: 'be led away from the right path',
    explication: 'Lead someone astray = égarer quelqu\'un, le mener sur la mauvaise voie.',
  },
];

// ═══ Séance 2 — Le chant ; les cochons (chapitres 1 et 2) ═════════════════

const chant = [
  mot('c12-t-tune', 'tune', '(noun) a series of musical notes that form a melody — "to change your …" means to change your opinion', 'l\'air (d\'une chanson) ; change your tune = changer de discours', {
    src: `${AF(1)} ; ${AF(4)}`, accepte: ['tunes'],
  }),
  mot('c12-t-stirring', 'stirring', '(adj.) causing strong feelings; exciting — (noun) a slight movement, as when people begin to wake and move', 'entraînant, exaltant ; un remue-ménage', { src: AF(1) }),
  mot('c12-t-preliminary', 'preliminary', '(adj.) coming before the main event; done in preparation', 'préliminaire, préalable', {
    src: AF(1),
    pieges: [{ si: 'impromptu', message: 'Impromptu (liste 5) = sans rien préparer. Ce qui vient avant, pour se préparer : preliminary.' }],
  }),
  mot('c12-t-tremendous', 'tremendous', '(adj.) extremely large, strong or impressive; huge', 'énorme, formidable', { src: `${AF(1)} ; ${AF(3)}` }),
  mot('c12-t-whine', 'whine', '(verb / noun) to make a long, high, sad sound, like a dog; to complain in an annoying voice', 'gémir, geindre ; un gémissement', {
    src: AF(1), accepte: ['whined', 'whines', 'whining'],
    pieges: [{ si: ['whir', 'whirr', 'whirring'], message: 'A whir (liste 2) = un bourdonnement grave et continu, celui des machines. Le chien qui gémit, aigu et plaintif : whine.' }],
  }),
  {
    id: 'c12-c-stirring', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 1, Old Major sings Beasts of England: it is a "stirring" tune. It is…',
    options: ['exciting and full of strong feeling', 'sad and slow', 'quiet and boring'], attendu: 'exciting and full of strong feeling',
    explication: 'Stirring = entraînant, exaltant.',
  },
  {
    id: 'c12-c-preliminary', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, after a few ___ tries, the whole farm bursts out singing Beasts of England together.',
    options: ['preliminary', 'tremendous', 'sturdy'], attendu: 'preliminary',
    explication: 'Preliminary tries = des essais préalables, pour se préparer.',
  },
  {
    id: 'c12-c-whine', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, the whole farm sings the song: the cows low it, the horses neigh it, and the dogs ___ it.',
    options: ['whine', 'whir', 'tune'], attendu: 'whine',
    explication: 'Whine = gémir, comme un chien. Un whir (liste 2) est le bourdonnement d\'une machine.',
  },
  {
    id: 'c12-c-tune', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major remembers an old song: his mother and the other sows knew only its ___ and the first three words.',
    options: ['tune', 'cud', 'dung'], attendu: 'tune',
    explication: 'The tune = l\'air, la mélodie. Au chapitre 4, Frederick et Pilkington « change their tune » : ils changent de discours.',
  },
];

const cochons = [
  mot('c12-t-pre-eminent', 'pre-eminent', '(adj.) more important, or better, than all the others', 'prééminent, le premier de tous', {
    src: AF(2), accepte: ['preeminent'],
  }),
  mot('c12-t-nimble', 'nimble', '(adj.) quick and light in movement', 'agile, leste', {
    src: AF(2),
    pieges: [{ si: 'nibble', message: 'Nibble = grignoter. Agile, leste : nimble, avec un m.' }],
  }),
  mot('c12-t-vivacious', 'vivacious', '(adj.) full of energy and enthusiasm; lively', 'plein de vivacité, enjoué', { src: AF(2) }),
  mot('c12-t-persuasive', 'persuasive', '(adj.) good at convincing people', 'persuasif, convaincant', {
    src: AF(2),
    pieges: [{ si: ['persuade', 'persuaded', 'persuasion'], resultat: 'presque', message: 'La même famille : persuade est le verbe, persuasion le nom. L\'adjectif, convaincant : persuasive.' }],
  }),
  mot('c12-t-counteract', 'counteract', '(verb) to work against something, to reduce or cancel its effect', 'contrecarrer, neutraliser', {
    src: AF(2), accepte: ['counteracted', 'counteracts', 'counteracting'],
  }),
  mot('c12-t-lounge', 'lounge', '(verb) to stand, sit or lie in a lazy, relaxed way', 'se prélasser, paresser', {
    src: AF(2), accepte: ['lounged', 'lounges', 'lounging'],
    pieges: [{ si: 'lunge', message: 'Lunge = se jeter en avant. Se prélasser : lounge.' }],
  }),
  mot('c12-t-disheartened', 'disheartened', '(adj.) having lost hope or confidence', 'découragé, abattu', { src: AF(2), accepte: ['dishearten'] }),
  {
    id: 'c12-c-pre-eminent', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the pigs are the cleverest animals, and two young boars, Snowball and Napoleon, are ___ among them.',
    options: ['pre-eminent', 'disheartened', 'preliminary'], attendu: 'pre-eminent',
    explication: 'Pre-eminent = au premier rang, plus important que les autres.',
  },
  {
    id: 'c12-c-nimble', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Squealer is a small, fat pig, but he moves quickly and lightly: he is ___.',
    options: ['nimble', 'disheartened', 'sturdy'], attendu: 'nimble',
    explication: 'Nimble = agile, leste.',
  },
  {
    id: 'c12-c-persuasive', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, when Squealer argues, he skips from side to side and whisks his tail: it makes him very ___.',
    options: ['persuasive', 'disheartened', 'pre-eminent'], attendu: 'persuasive',
    explication: 'Persuasive = convaincant.',
  },
  {
    id: 'c12-c-vivacious', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 2, Snowball is more "vivacious" than Napoleon. He is…',
    options: ['more lively and full of energy', 'more silent and secretive', 'older and slower'], attendu: 'more lively and full of energy',
    explication: 'Vivacious = plein de vivacité, enjoué.',
  },
  {
    id: 'c12-c-disheartened', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Mr Jones has lost money in a lawsuit and has become ___: he drinks and neglects the farm.',
    options: ['disheartened', 'vivacious', 'nimble'], attendu: 'disheartened',
    explication: 'Disheartened = découragé.',
  },
  {
    id: 'c12-c-lounge', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, for whole days, Mr Jones would ___ in his chair in the kitchen, reading the newspapers.',
    options: ['lounge', 'counteract', 'whine'], attendu: 'lounge',
    explication: 'Lounge = se prélasser, paresser.',
  },
];

// ═══ Séance 3 — Chapitre 2 : la Rébellion ═════════════════════════════════

const rebellion = [
  mot('c12-t-thrashing', 'thrashing', '(verb) beating someone violently; also, moving about wildly', 'rouer de coups ; se débattre', {
    src: AF(2), accepte: ['thrash', 'thrashed', 'thrashes'],
    pieges: [{ si: ['threshing', 'thresh', 'threshed'], resultat: 'presque', message: 'Threshing (liste 4), avec un e : battre le grain. Rouer de coups : thrashing, avec un a.' }],
  }),
  mot('c12-t-butted', 'butted', '(verb, past) hit with the head (or with the horns)', 'donna des coups de tête', {
    src: `${AF(2)} ; ${AF(4)}`, accepte: ['butt', 'butts', 'butting'],
  }),
  mot('c12-t-triumph', 'triumph', '(noun) a great victory or success; the joy of winning', 'le triomphe', {
    src: `${AF(2)} ; ${AF(4)}`, accepte: ['triumphs', 'in triumph'],
    pieges: [{ si: ['triumphant', 'triumphantly'], resultat: 'presque', message: 'La même famille. Le nom, le triomphe : triumph.' }],
  }),
  mot('c12-t-five-barred', 'five-barred', '(adj.) said of a farm gate with as many horizontal rails as you have fingers on one hand', 'à cinq barreaux (la barrière)', {
    src: `${AF(2)} ; ${AF(4)}`, accepte: ['fivebarred', 'five-bar', 'five-barred gate', '5-barred'],
  }),
  mot('c12-t-tarred', 'tarred', '(adj. / verb) covered with a black, sticky substance made from coal or wood', 'goudronné', {
    src: AF(2), accepte: ['tar', 'tarring'],
  }),
  mot('c12-t-unanimously', 'unanimously', '(adv.) with everyone agreeing', 'à l\'unanimité', {
    src: `${AF(4)} (ch. 2 : a unanimous resolution)`,
    pieges: [{ si: 'unanimous', resultat: 'presque', message: 'Unanimous est l\'adjectif. L\'adverbe : unanimously.' }],
  }),
  {
    id: 'c12-c-butted', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the hungry animals rebel: Jones and his men are suddenly ___ and kicked from all sides.',
    options: ['butted', 'tarred', 'trooped'], attendu: 'butted',
    explication: 'Butt = donner des coups de tête, de cornes.',
  },
  {
    id: 'c12-c-five-barred', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the animals chase Jones out on to the road and slam the ___ gate behind him.',
    options: ['five-barred', 'pre-eminent', 'tarred'], attendu: 'five-barred',
    explication: 'A five-barred gate = une barrière à cinq barreaux.',
  },
  {
    id: 'c12-c-tarred', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the Seven Commandments are painted in big white letters on the black, ___ wall of the barn.',
    options: ['tarred', 'butted', 'five-barred'], attendu: 'tarred',
    explication: 'Tarred = goudronné.',
  },
  {
    id: 'c12-c-unanimously', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 2, the animals pass a unanimous resolution: they decide "unanimously" to keep the farmhouse as a museum. This means that…',
    options: ['they all agree', 'most of them disagree', 'only the pigs vote'], attendu: 'they all agree',
    explication: 'Unanimously = à l\'unanimité : tout le monde est d\'accord.',
  },
];

const libres = [
  mot('c12-t-gambolled', 'gambolled', '(verb, past) jumped or ran around playfully', 'gambada', {
    src: AF(2), accepte: ['gambol', 'gambols', 'gambolling', 'gamboled', 'gamboling'],
  }),
  mot('c12-t-knoll', 'knoll', '(noun) a small hill', 'une butte, un monticule', { src: AF(2), accepte: ['knolls'] }),
  mot('c12-t-pastures', 'pastures', '(noun) fields of grass where animals graze', 'les pâturages', {
    src: `${AF(2)} ; ${AF(4)}`, accepte: ['pasture'],
    pieges: [{ si: ['paddock', 'paddocks'], resultat: 'presque', message: 'A paddock (liste 1) = un petit enclos. Les champs d\'herbe où les bêtes paissent : pastures.' }],
  }),
  mot('c12-t-hedges', 'hedges', '(noun) rows of bushes that form a boundary around a field', 'les haies', { src: `${AF(2)} ; ${AF(4)}`, accepte: ['hedge'] }),
  mot('c12-t-trooped', 'trooped', '(verb, past) walked together in a group', 'marcha en troupe, défila', {
    src: `${AF(2)} ; ${AF(3)}`, accepte: ['troop', 'troops', 'trooping'],
  }),
  {
    id: 'c12-c-gambolled', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the morning after the Rebellion, the animals were so happy that they ___ round and round and leapt in the air.',
    options: ['gambolled', 'trooped', 'butted'], attendu: 'gambolled',
    explication: 'Gambol = gambader.',
  },
  {
    id: 'c12-c-knoll', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, the animals run up a small hill in the pasture — the ___ — to look at the whole farm.',
    options: ['knoll', 'scullery', 'stall'], attendu: 'knoll',
    explication: 'A knoll = une butte, un monticule.',
  },
  {
    id: 'c12-c-trooped', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Napoleon said that the hay was waiting. So the animals ___ down to the hayfield together.',
    options: ['trooped', 'butted', 'tarred'], attendu: 'trooped',
    explication: 'Troop = marcher en groupe, en troupe.',
  },
  {
    id: 'c12-c-hedges', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Jones\'s farm is neglected: the fields are full of weeds and nobody cuts the ___ around them.',
    options: ['hedges', 'pastures', 'window-sills'], attendu: 'hedges',
    explication: 'Hedges = les haies.',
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
  id: 'l03',
  numero: 3,
  titre: 'Animal Farm, chapters 1 and 2: 35 more words',
  detail: 'La liste complète d\'Animal Farm : les mots des chapitres 1 et 2 qui ne sont pas encore dans tes listes',

  profilMerlin: 'Élève de 3e en section internationale, cours de langue et littérature britanniques. Contrôle de vocabulaire '
    + 'sur Animal Farm (chapitres 1 à 4 seulement). Les mots de cette liste (chapitres 1 et 2) et leur sens : pop-holes (small '
    + 'openings for hens), scullery (room for washing dishes), window-sills (ledges at the bottom of windows), stall (space for '
    + 'one animal in a stable), cud (food that cows chew again), foreleg (front leg), abundance (a very large quantity), '
    + 'prosperity (success and wealth), tyranny (cruel and unfair rule), astray (away from the right path), dung (animal '
    + 'waste), sturdy (strong and solidly built), tune (melody; change your tune = change your opinion), stirring (exciting; '
    + 'or a slight movement), preliminary (done in preparation), tremendous (huge), whine (a long, high, sad sound, like a dog '
    + '— pas « humming », qui est whir), pre-eminent (more important than the others), nimble (quick and light), vivacious '
    + '(lively), persuasive (good at convincing), counteract (act against), lounge (lie or sit lazily), disheartened (having '
    + 'lost hope), thrashing (beating violently), butted (hit with the head), triumph (great victory), five-barred (gate with '
    + 'five bars), tarred (covered with tar), unanimously (with everyone agreeing), gambolled (jumped playfully), knoll (small '
    + 'hill), pastures (fields of grass), hedges (rows of bushes), trooped (walked in a group). Animal Farm, chapitre 1 : Jones, '
    + 'ivre, oublie de fermer les trappes du poulailler et boit une dernière bière à l\'arrière-cuisine ; les animaux se '
    + 'réunissent dans la grange, les poules sur les rebords de fenêtre, les vaches qui ruminent, Clover qui protège les '
    + 'canetons de sa patte ; Old Major : la tyrannie de l\'Homme, la terre d\'Angleterre pourrait nourrir les animaux en '
    + 'abondance, la prospérité de l\'Homme n\'est pas celle des animaux, aucun argument ne doit les égarer ; Beasts of England, '
    + 'un air entraînant, chanté par toute la ferme après quelques essais. Chapitre 2 : Old Major meurt ; les cochons, les '
    + 'plus intelligents, Snowball et Napoleon au premier rang, Squealer agile et persuasif ; Jones, découragé, paresse dans '
    + 'sa cuisine ; la Rébellion : les animaux affamés chassent Jones à coups de tête et de pied, ferment la barrière à cinq '
    + 'barreaux, gambadent dans les pâturages, montent sur la butte, décident à l\'unanimité de garder la maison comme musée, '
    + 'peignent les Sept Commandements sur le mur goudronné, puis partent ensemble faire les foins.',

  seances: [
    { numero: 1, partie: 'Chapter 1', titre: 'The night of the meeting' },
    { numero: 2, partie: 'Chapters 1 and 2', titre: 'The song, and the pigs' },
    { numero: 3, partie: 'Chapter 2', titre: 'The Rebellion' },
  ],

  etapes: [
    {
      id: 'c12-ferme',
      seance: 1,
      titre: 'The farm at night',
      sousTitre: 'Les poules, l\'arrière-cuisine, les bêtes dans la grange',
      duree: 4,
      fiche: [
        tableau('The farm at night', ferme),
        {
          type: 'piege',
          lignes: [
            '**chew the cud** = ruminer : *cud* ne s\'emploie guère que dans cette expression.',
            '**stall** (le box, deux l) n\'est pas **stale** (rassis, liste 1).',
            '**foreleg** : la patte de devant ; les pattes de derrière sont les **hind legs** (liste 4).',
          ],
        },
      ],
      items: ferme,
    },
    {
      id: 'c12-major',
      seance: 1,
      titre: 'Old Major\'s speech',
      sousTitre: 'La tyrannie de l\'Homme, la terre qui pourrait nourrir tout le monde',
      duree: 4,
      fiche: [
        tableau('Old Major\'s speech', major),
        {
          type: 'piege',
          lignes: [
            '**in abundance** = en abondance ; **abundant** est l\'adjectif.',
            '**a tyrant** est le tyran, **tyranny** le pouvoir qu\'il exerce.',
            '**sturdy** (robuste) n\'est pas **stout** (costaud et un peu gros, liste 2).',
          ],
        },
      ],
      items: major,
    },
    {
      id: 'c12-ecrire1',
      seance: 1,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Old Major hates tyranny. » ne suffit pas : dis qui l\'exerce, et sur qui.',
          '**tyranny** : cruel and unfair rule · **prosperity** : success and wealth · **astray** : away from the right path.'),
      ],
      items: [
        {
          id: 'c12-w1-phrases', type: 'decrire', sujet: 'Trois phrases avec tyranny, prosperity et astray', emoji: '✍️',
          indices: ['Old Major\'s speech', 'Man and the animals', 'the arguments of humans', 'cruel and unfair rule', 'success and wealth', 'the wrong path'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Old Major says that the animals live under the tyranny of Man, who works them hard and then kills them. He says that the prosperity of Man is never the prosperity of the animals: Man gets rich, and the animals stay poor. No argument must lead the animals astray: they must remember that all men are their enemies.',
          criteres: [
            { id: 'tyranny', texte: 'tyranny, employé avec son sens (la tyrannie, un pouvoir cruel et injuste), dans une phrase qui le montre' },
            { id: 'prosperity', texte: 'prosperity, employé avec son sens (la prospérité, la richesse), dans une phrase qui le montre' },
            { id: 'astray', texte: 'astray, employé avec son sens (égaré, sur la mauvaise voie — souvent « lead someone astray »), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c12-chant',
      seance: 2,
      titre: 'Beasts of England',
      sousTitre: 'Un air entraînant, chanté par toute la ferme',
      duree: 3,
      fiche: [
        tableau('Beasts of England', chant),
        {
          type: 'piege',
          lignes: [
            'La liste donne à **whine** la définition de **whir** (liste 2), « a low, continuous humming ». Dans le livre, les chiens *whine* le chant : ils le gémissent, d\'une voix aiguë et plaintive.',
            '**stirring** a deux sens dans le chapitre 1 : *a stirring tune* (un air entraînant), et *a stirring and a fluttering* (un remue-ménage) quand les bêtes se réveillent.',
            '**preliminary** : préparé avant ; **impromptu** (liste 5) : sans rien préparer.',
          ],
        },
      ],
      items: chant,
    },
    {
      id: 'c12-cochons',
      seance: 2,
      titre: 'The pigs, and Mr Jones',
      sousTitre: 'Snowball, Napoleon, Squealer — et Jones qui se laisse aller',
      duree: 4,
      fiche: [
        tableau('The pigs, and Mr Jones', cochons),
        {
          type: 'piege',
          lignes: [
            '**persuade** est le verbe, **persuasive** l\'adjectif (convaincant).',
            '**vivacious** (plein de vie) se dit d\'une personne ; **nimble** (agile) de ses mouvements.',
          ],
        },
      ],
      items: cochons,
    },
    {
      id: 'c12-ecrire2',
      seance: 2,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« Squealer is persuasive. » ne suffit pas : dis ce qu\'il arrive à faire croire, ou comment.',
          '**nimble** : quick and light · **persuasive** : good at convincing · **disheartened** : having lost hope.'),
      ],
      items: [
        {
          id: 'c12-w2-phrases', type: 'decrire', sujet: 'Trois phrases avec nimble, persuasive et disheartened', emoji: '✍️',
          indices: ['Squealer', 'when Squealer talks', 'Mr Jones after the lawsuit', 'quick and light', 'good at convincing', 'having lost hope'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Squealer is a nimble pig: he skips quickly and lightly from side to side. When he argues, he is so persuasive that he can make the others believe almost anything. Mr Jones is disheartened after losing money in a lawsuit, so he drinks too much and neglects the farm.',
          criteres: [
            { id: 'nimble', texte: 'nimble, employé avec son sens (agile, leste, rapide et léger), dans une phrase qui le montre' },
            { id: 'persuasive', texte: 'persuasive, employé avec son sens (persuasif, convaincant), dans une phrase qui le montre' },
            { id: 'disheartened', texte: 'disheartened, employé avec son sens (découragé, qui a perdu espoir), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'c12-rebellion',
      seance: 3,
      titre: 'The Rebellion',
      sousTitre: 'Jones chassé, la barrière claquée, les Commandements au mur',
      duree: 4,
      fiche: [
        tableau('The Rebellion', rebellion),
        {
          type: 'piege',
          lignes: [
            '**thrashing** (avec un a) : rouer de coups ; **threshing** (avec un e, liste 4) : battre le grain.',
            '**unanimous** est l\'adjectif, **unanimously** l\'adverbe : à l\'unanimité.',
          ],
        },
      ],
      items: rebellion,
    },
    {
      id: 'c12-libres',
      seance: 3,
      titre: 'The farm is theirs',
      sousTitre: 'Le lendemain matin, dans les pâturages',
      duree: 3,
      fiche: [
        tableau('The farm is theirs', libres),
        {
          type: 'piege',
          lignes: [
            '**pastures** : les grands champs d\'herbe ; **paddock** (liste 1) : un petit enclos.',
            '**gambolled** prend deux l en anglais britannique (*gamboled* aux États-Unis : les deux sont justes).',
          ],
        },
      ],
      items: libres,
    },
    {
      id: 'c12-ecrire3',
      seance: 3,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        REGLE_ECRIRE('« The animals gambolled. » ne suffit pas : dis où, et pourquoi.',
          '**triumph** : a great victory, the joy of winning · **gambolled** : jumped playfully · **unanimously** : with everyone agreeing.'),
      ],
      items: [
        {
          id: 'c12-w3-phrases', type: 'decrire', sujet: 'Trois phrases avec triumph, gambolled et unanimously', emoji: '✍️',
          indices: ['Jones and his men on the road', 'the morning after the Rebellion', 'the farmhouse', 'a great victory', 'jumped playfully', 'everyone agrees'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'The animals chased Jones and his men down the road in triumph. The next morning, the animals were so happy that they gambolled round and round the pasture. The animals decided unanimously to keep the farmhouse as a museum: nobody disagreed.',
          criteres: [
            { id: 'triumph', texte: 'triumph, employé avec son sens (le triomphe, une grande victoire), dans une phrase qui le montre' },
            { id: 'gambolled', texte: 'gambolled (ou gambol), employé avec son sens (gambader, sauter de joie), dans une phrase qui le montre' },
            { id: 'unanimously', texte: 'unanimously, employé avec son sens (à l\'unanimité, tous d\'accord), dans une phrase qui le montre' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 8,
    tirage: [
      { etape: 'c12-ferme', nombre: 3 },
      { etape: 'c12-major', nombre: 3 },
      { etape: 'c12-chant', nombre: 3 },
      { etape: 'c12-cochons', nombre: 3 },
      { etape: 'c12-rebellion', nombre: 3 },
      { etape: 'c12-libres', nombre: 3 },
    ],
  },
};
