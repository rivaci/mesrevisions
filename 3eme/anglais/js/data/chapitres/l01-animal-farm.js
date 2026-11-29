// Liste 1 — le vocabulaire d'Animal Farm (chapitres 1 à 4), de
// L'Internationale et de l'extrait de Mother (Gorki).
//
// D'après la feuille « Revision Vocabulary — English » d'Evan, pour le
// contrôle annoncé dans le cahier de textes : « a vocabulary test on chapters
// 1 to 4 of Animal Farm, the Internationale and the extract from Mother ».
//
// D'où vient chaque mot (vérifié dans les textes) : Animal Farm, chapitres
// 1 à 4 (tractable, shrewd, idle, shirk, knacker, paddock, enmity,
// overgrown, harvest, harness, count on, lash, hoarse, shrill) ; le chapitre
// 1 de Mother dans la traduction de 1907 (bellowed, shrill, begrimed,
// somber, hastened, commiseration, hoarse, peevish, malice, stern,
// languidly, foreman, tavern, vigor, burden, apprehension, dismal,
// perplexed, goading, lash, « blotted out ») ; L'Internationale (wretched,
// thrall, naught, condescending, shirk). Les autres mots de la feuille n'ont
// pas de source notée.
//
// La feuille a été recopiée avec des erreurs, corrigées ici d'après le
// Cambridge Dictionary, et reconnues comme pièges quand Evan les tape :
//   - des définitions fausses : shirker et sheer « ready to fight » (c'est
//     belligerent), belligerent « talks very loudly », shrewd « always
//     involved in conflicts » (ce qu'Orwell dit de Frederick juste après
//     shrewd), perplexed « annoyed », shudder « covered in unwanted plants »
//     (c'est overgrown), linger « let go of » ;
//   - des mots mal recopiés : Cavern pour tavern, Believe pour deceive,
//     Luncheon pour knacker, Blotched pour « blotted out » (Mother : la
//     journée est effacée) ;
//   - trois mots inconnus, laissés de côté en attendant la feuille du
//     professeur : « Rater » (to hurry), « Mole-begotten » (very busy),
//     « Razor » (somebody with a lot of energy).
//
// Pas de « spoiler » : les phrases sur Animal Farm s'arrêtent au chapitre 4,
// et Merlin a la même consigne. Les textes ne sont pas recopiés : les phrases
// sont écrites pour l'appli, et rien n'est cité de L'Internationale (pas de
// paroles de chanson dans le dépôt).
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const CHOIX = 'Choisis la bonne réponse :';
const MOT = 'Choisis le mot qui convient :';

/** Un mot de la liste : sa définition à retrouver, et ce qu'en dit la fiche. */
const mot = (id, attendu, definition, fr, autres = {}) => ({ id, type: 'terme', definition, attendu, fr, ...autres });

/** Le tableau de la fiche, tiré des mots de l'étape : la fiche et les questions disent la même chose. */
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

// ═══ Séance 1 — les gens ═══════════════════════════════════════════════════

const caractere = [
  mot('ca-t-tractable', 'tractable', '(adj.) easy to control or to manage; docile', 'docile, facile à mener', {
    src: AF(4),
    pieges: [{ si: ['thrall', 'in thrall'], message: 'In thrall = completely under someone\'s power. Easy to control, docile: tractable.' }],
  }),
  mot('ca-t-stern', 'stern', '(adj.) serious, strict and severe', 'sévère, austère', {
    src: MOTHER,
    pieges: [{ si: 'staid', message: 'Staid (liste 2) = posé, rangé. Sévère, strict : stern.' }],
  }),
  mot('ca-t-shrewd', 'shrewd', '(adj.) clever and good at judging situations, so hard to fool', 'malin, perspicace, avisé', {
    src: AF(4),
    pieges: [{ si: 'shrew', resultat: 'presque', message: 'A shrew = une musaraigne (ou une mégère). Malin, perspicace : shrewd, avec un d.' }],
  }),
  mot('ca-t-peevish', 'peevish', '(adj.) easily annoyed, irritable and always complaining', 'grincheux, irritable', {
    src: MOTHER,
    pieges: [{ si: 'perplexed', message: 'Perplexed = confused (la feuille dit « annoyed » : c\'est une erreur). Irritable and complaining: peevish.' }],
  }),
  mot('ca-t-complacent', 'complacent', '(adj.) too pleased with yourself or your situation to see a problem coming', 'trop content de soi, qui s\'endort sur ses lauriers'),
  mot('ca-t-condescending', 'condescending', '(adj.) talking down to people, as if they were less clever or less important', 'condescendant', { src: INTER }),
  mot('ca-t-belligerent', 'belligerent', '(adj.) hostile, eager to fight or to argue', 'belliqueux, agressif', {
    pieges: [
      { si: ['shirker', 'sheer'], message: 'La feuille donne « ready to fight » pour shirker et pour sheer : c\'est une erreur. Shirker = a person who avoids work ; sheer = complete, pure. Ready to fight: belligerent.' },
      { si: ['bellowed', 'bellow'], message: 'Bellow = shout in a loud, deep voice. Ready to fight or argue: belligerent.' },
      { si: 'shrewd', message: 'Shrewd = clever, hard to fool. Ready to fight or argue: belligerent.' },
    ],
  }),
  {
    id: 'ca-c-tractable', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, the news of the Rebellion spreads: even bulls that used to be "tractable" turn savage. Before, these bulls were…',
    options: ['easy to control', 'always angry', 'very clever'], attendu: 'easy to control',
    explication: 'Tractable = docile, facile à mener : c\'est pour ça qu\'il est surprenant de les voir devenir sauvages.',
  },
  {
    id: 'ca-c-shrewd', type: 'choix', consigne: CHOIX,
    phrase: 'In chapter 4, Mr Frederick of Pinchfield is described as a "shrewd" man. This means he is…',
    options: ['clever and hard to fool', 'always involved in fights', 'lazy and often drunk'], attendu: 'clever and hard to fool',
    explication: 'Shrewd = malin, perspicace. Orwell ajoute que Frederick a sans cesse des procès : c\'est une autre information, pas le sens de shrewd (la feuille les confond).',
  },
  {
    id: 'ca-c-stern', type: 'choix', consigne: MOT,
    phrase: 'The teacher gave us a ___ look: no talking during the test.',
    options: ['stern', 'tractable', 'shrill'], attendu: 'stern',
    explication: 'Stern = sévère. Un regard « tractable » ou « shrill » ne veut rien dire.',
  },
  {
    id: 'ca-c-condescending', type: 'choix', consigne: MOT,
    phrase: 'She explains everything to me very slowly, as if I were a small child. She is ___.',
    options: ['condescending', 'tractable', 'belligerent'], attendu: 'condescending',
    explication: 'Condescending = qui parle aux autres de haut, comme s\'ils étaient moins intelligents.',
  },
  {
    id: 'ca-c-complacent', type: 'choix', consigne: MOT,
    phrase: 'We won the first match so easily that we became ___, and we lost the second one.',
    options: ['complacent', 'shrewd', 'stern'], attendu: 'complacent',
    explication: 'Complacent = trop content de soi pour voir le danger venir.',
  },
];

const relations = [
  mot('co-t-count-on', 'count on', '(phrasal verb) to depend on someone, to be sure that they will do something', 'compter sur', {
    src: AF(3), accepte: ['count upon', 'counted on', 'counts on', 'counting on'],
  }),
  mot('co-t-deceive', 'deceive', '(verb) to trick someone into believing something that is not true', 'tromper, duper', {
    accepte: ['deceived', 'deceives', 'deceiving', 'delude', 'deluded', 'deludes'],
    pieges: [
      { si: 'believe', message: 'La feuille dit « Believe » : believe = croire. Faire croire quelque chose de faux : deceive (ou delude, le mot de L\'Internationale).' },
      { si: ['decieve', 'decieved'], resultat: 'presque', message: 'Après un c, c\'est « ei » : deceive.' },
    ],
  }),
  mot('co-t-treacherous', 'treacherous', '(adj.) disloyal, likely to betray the people who trust you', 'traître, perfide'),
  mot('co-t-enmity', 'enmity', '(noun) strong hatred between enemies', 'l\'inimitié, l\'hostilité', {
    src: AF(1),
    pieges: [{ si: 'malice', message: 'Malice = the wish to hurt someone. Hatred between enemies, on both sides: enmity.' }],
  }),
  mot('co-t-malice', 'malice', '(noun) the wish to hurt someone; bad intentions', 'la méchanceté, la malveillance', {
    src: MOTHER,
    pieges: [{ si: 'enmity', message: 'Enmity = hatred between enemies. The wish to hurt someone, bad intentions: malice.' }],
  }),
  mot('co-t-prejudice', 'prejudice', '(noun) an unfair opinion about someone, formed before you know them', 'un préjugé (pas un « préjudice »)'),
  mot('co-t-meddle', 'meddle', '(verb) to interfere in things that are not your business', 'se mêler de ce qui ne nous regarde pas', { accepte: ['meddled', 'meddles', 'meddling'] }),
  mot('co-t-commiseration', 'commiseration', '(noun) sympathy for someone who is unhappy or unlucky', 'la compassion', {
    src: MOTHER,
    pieges: [{ si: 'commisseration', resultat: 'presque', message: 'Un seul s : commiseration (la feuille en met deux).' }],
  }),
  {
    id: 'co-c-count-on', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Snowball and Napoleon never agree: when one makes a suggestion, you can ___ the other to oppose it.',
    options: ['count on', 'meddle', 'deceive'], attendu: 'count on',
    explication: 'Count on = compter sur, être sûr de : on est sûr que l\'autre s\'y opposera.',
  },
  {
    id: 'co-c-enmity', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major tells the animals that they must always feel ___ towards Man.',
    options: ['enmity', 'commiseration', 'vigour'], attendu: 'enmity',
    explication: 'Enmity = l\'hostilité, la haine entre ennemis : pour Old Major, l\'homme est l\'ennemi.',
  },
  {
    id: 'co-c-malice', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, the sleepy workers shout at each other in the morning, "with malice". They speak…',
    options: ['with the wish to hurt', 'with great joy', 'very quietly'], attendu: 'with the wish to hurt',
    explication: 'Malice = la méchanceté, l\'envie de faire du mal. Faux ami : la « malice » française est de l\'espièglerie.',
  },
  {
    id: 'co-c-prejudice', type: 'choix', consigne: MOT,
    phrase: 'He thinks all city people are rude, but he has never met one. That is a ___.',
    options: ['prejudice', 'burden', 'harvest'], attendu: 'prejudice',
    explication: 'Prejudice = un préjugé. Faux ami : un « préjudice » se dit harm ou damage.',
  },
  {
    id: 'co-c-commiseration', type: 'choix', consigne: MOT,
    phrase: 'When her dog died, all her friends came to show their ___.',
    options: ['commiseration', 'enmity', 'malice'], attendu: 'commiseration',
    explication: 'Commiseration = la compassion pour quelqu\'un qui souffre.',
  },
  {
    id: 'co-c-meddle', type: 'choix', consigne: CHOIX,
    phrase: '"Stop meddling in my affairs!" means…',
    options: ['Stop interfering in what is not your business!', 'Stop helping me so kindly!', 'Stop being so lazy!'],
    attendu: 'Stop interfering in what is not your business!',
    explication: 'Meddle = se mêler de ce qui ne nous regarde pas.',
  },
];

// ═══ Séance 2 — les voix, l'esprit, la grisaille ═══════════════════════════

const voix = [
  mot('vo-t-bellowed', 'bellowed', '(verb, past) shouted or roared in a very loud, deep voice', 'beugla, hurla', {
    src: MOTHER, accepte: ['bellow', 'bellows'],
    pieges: [{ si: 'belligerent', message: 'Belligerent = ready to fight. Shouted in a loud, deep voice: bellowed.' }],
  }),
  mot('vo-t-shrill', 'shrill', '(adj.) very high-pitched and unpleasant (a sound, a voice)', 'strident, perçant', {
    src: `${MOTHER} ; ${AF(2)}`,
    pieges: [{ si: 'hoarse', message: 'Hoarse = rough and damaged (a voice). Very high and sharp: shrill.' }],
  }),
  mot('vo-t-hoarse', 'hoarse', '(adj.) rough and weak, like a voice damaged by shouting or by a cold', 'rauque, enroué', {
    src: `${AF(1)} ; ${MOTHER}`,
    pieges: [
      { si: 'horse', resultat: 'presque', message: 'Horse = un cheval ! Une voix enrouée : hoarse, avec un a.' },
      { si: 'shrill', message: 'Shrill = very high and sharp. Rough and damaged: hoarse.' },
    ],
  }),
  mot('vo-t-shudder', 'shudder', '(verb) to shake suddenly, because of fear, cold or disgust', 'frissonner, frémir', { accepte: ['shuddered', 'shudders', 'shuddering'] }),
  {
    id: 'vo-c-shrill', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Squealer, the brilliant talker, has a ___ voice: high and sharp.',
    options: ['shrill', 'hoarse', 'stern'], attendu: 'shrill',
    explication: 'Shrill = aigu et perçant. Hoarse, c\'est la voix enrouée d\'Old Major.',
  },
  {
    id: 'vo-c-hoarse', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major is old: when he sings "Beasts of England", his voice is ___, rough and weak.',
    options: ['hoarse', 'shrill', 'sombre'], attendu: 'hoarse',
    explication: 'Hoarse = enroué, rauque. Shrill, c\'est la voix aiguë de Squealer.',
  },
  {
    id: 'vo-c-bellowed', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, every morning, the factory whistle "bellowed". It…',
    options: ['roared very loudly', 'whistled softly', 'stopped working'], attendu: 'roared very loudly',
    explication: 'Bellow = beugler, hurler d\'une voix forte et grave.',
  },
  {
    id: 'vo-c-shudder', type: 'choix', consigne: 'Quelle phrase emploie bien « shudder » ?',
    phrase: 'Shudder = to shake suddenly, with fear, cold or disgust.',
    options: ['She shuddered with fear in the dark forest.', 'The garden shuddered with weeds and wild plants.', 'He shuddered his homework very quickly.'],
    attendu: 'She shuddered with fear in the dark forest.',
    explication: 'Shudder = frissonner. La feuille lui donne le sens de overgrown (« covered in unwanted plants ») : c\'est une erreur.',
  },
];

const esprit = [
  mot('es-t-perceived', 'perceived', '(verb, past) noticed or understood something', 'perçut, remarqua, comprit', {
    accepte: ['perceive', 'perceives'],
    pieges: [{ si: ['percieved', 'percieve'], resultat: 'presque', message: 'Après un c, c\'est « ei » : perceived.' }],
  }),
  mot('es-t-perplexed', 'perplexed', '(adj.) confused, because something is hard to understand', 'perplexe, déconcerté', {
    src: MOTHER,
    pieges: [{ si: 'peevish', message: 'Peevish = irritable, always complaining. Confused: perplexed.' }],
  }),
  mot('es-t-incredulously', 'incredulously', '(adv.) in a way that shows you cannot believe something', 'd\'un air incrédule', {
    pieges: [{ si: ['incredulous', 'incredulity'], resultat: 'presque', message: 'C\'est la même famille (Mother dit « with incredulity »). Le mot de la liste est l\'adverbe : incredulously.' }],
  }),
  mot('es-t-apprehension', 'apprehension', '(noun) the fear that something bad is going to happen', 'l\'appréhension, l\'inquiétude', { src: MOTHER }),
  mot('es-t-thrall', 'thrall', '(noun) the state of being completely controlled by someone: to be "in …"', 'l\'asservissement : être sous l\'emprise de quelqu\'un', {
    src: INTER, accepte: ['in thrall'],
    pieges: [{ si: 'tractable', message: 'Tractable = easy to control, docile. Completely under someone\'s power: in thrall.' }],
  }),
  mot('es-t-sheer', 'sheer', '(adj.) complete, pure, nothing but — as in "by … luck"', 'pur, total, rien que'),
  {
    id: 'es-c-perplexed', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, the stranger\'s words cause "perplexed alarm" in some workers. Perplexed means…',
    options: ['confused', 'annoyed', 'delighted'], attendu: 'confused',
    explication: 'Perplexed = perplexe, déconcerté. La feuille dit « annoyed » : c\'est une erreur — irritable, c\'est peevish.',
  },
  {
    id: 'es-c-sheer', type: 'choix', consigne: CHOIX,
    phrase: '"We won by sheer luck!" means…',
    options: ['We won by pure luck, nothing else.', 'We won with a little bad luck.', 'We won and shared our luck.'],
    attendu: 'We won by pure luck, nothing else.',
    explication: 'Sheer = pur, total, rien que. La feuille dit « ready to fight » : c\'est une erreur.',
  },
  {
    id: 'es-c-apprehension', type: 'choix', consigne: MOT,
    phrase: 'The night before the test, he felt some ___: what if he forgot everything?',
    options: ['apprehension', 'commiseration', 'vigour'], attendu: 'apprehension',
    explication: 'Apprehension = la crainte que quelque chose de mal arrive.',
  },
  {
    id: 'es-c-thrall', type: 'choix', consigne: CHOIX,
    phrase: 'People who are "in thrall" to a tyrant are…',
    options: ['completely under his control', 'free to do what they want', 'fighting against him'], attendu: 'completely under his control',
    explication: 'In thrall = asservi, sous l\'emprise de quelqu\'un. L\'Internationale appelle les esclaves à ne plus l\'être.',
  },
];

const grisaille = [
  mot('so-t-sombre', 'sombre', '(adj.) dark in colour and serious-looking, like the black factory chimneys', 'sombre, grave', {
    src: `${MOTHER} (écrit somber)`, accepte: ['somber'],
    pieges: [{ si: 'dismal', resultat: 'presque', message: 'Dismal est proche (déprimant, sans espoir). Sombre et grave, de couleur sombre : sombre.' }],
  }),
  mot('so-t-dismal', 'dismal', '(adj.) depressing and without hope, like a dull, dreary life', 'lugubre, morne', {
    src: MOTHER,
    pieges: [{ si: ['sombre', 'somber'], resultat: 'presque', message: 'Sombre est proche (sombre, grave). Déprimant, sans espoir : dismal.' }],
  }),
  mot('so-t-wretched', 'wretched', '(adj.) very unhappy, miserable and suffering', 'misérable, malheureux', { src: INTER }),
  mot('so-t-stale', 'stale', '(adj.) no longer fresh (bread, air); boring because always the same', 'rassis ; usé, rebattu', {
    pieges: [{ si: ['stall', 'stalls'], message: 'A stall (liste 3) = le box d\'un animal à l\'écurie. Plus frais, rebattu : stale.' }],
  }),
  mot('so-t-begrimed', 'begrimed', '(adj.) covered in dirt, soot or grime', 'crasseux, noirci', { src: MOTHER, accepte: ['smoke-begrimed'] }),
  mot('so-t-blotted-out', 'blotted', '(adj. / verb) covered, stained or hidden from view by marks, ink or darkness — in Mother, the day is "… out"', 'taché, caché ; effacé (blotted out)', {
    src: MOTHER, accepte: ['blotted out', 'blot', 'blot out', 'blots out'],
    pieges: [{ si: ['blotched', 'blotch'], message: 'La feuille dit « Blotched » : c\'est un autre mot (couvert de taches). Dans Mother, la journée est « blotted out » : effacée.' }],
  }),
  mot('so-t-overgrown', 'overgrown', '(adj.) covered with plants that have grown wild', 'envahi par la végétation', {
    src: AF(4),
    pieges: [{ si: 'shudder', message: 'La feuille donne cette définition à shudder : c\'est une erreur. Shudder = frissonner. Covered in wild plants: overgrown.' }],
  }),
  {
    id: 'so-c-overgrown', type: 'choix', consigne: MOT,
    phrase: 'In chapter 4, Foxwood, Mr Pilkington\'s farm, is old-fashioned, neglected and ___ with woodland.',
    options: ['overgrown', 'begrimed', 'stale'], attendu: 'overgrown',
    explication: 'Overgrown = envahi par la végétation.',
  },
  {
    id: 'so-c-begrimed', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, the air of the workers\' suburb is "smoke-begrimed". It is…',
    options: ['dirty with smoke', 'fresh and clean', 'full of noise'], attendu: 'dirty with smoke',
    explication: 'Begrimed = noirci, couvert de crasse ou de suie.',
  },
  {
    id: 'so-c-stale', type: 'choix', consigne: MOT,
    phrase: 'This bread is three days old: it is ___.',
    options: ['stale', 'dismal', 'wretched'], attendu: 'stale',
    explication: 'Stale = rassis (le pain), ou usé, sans nouveauté (une idée, une blague).',
  },
  {
    id: 'so-c-wretched', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Jones forgets to feed the animals: they are hungry and ___.',
    options: ['wretched', 'tractable', 'shrewd'], attendu: 'wretched',
    explication: 'Wretched = misérable, malheureux.',
  },
];

// ═══ Séance 3 — le travail, la ferme ═══════════════════════════════════════

const travail = [
  mot('tr-t-idle', 'idle', '(adj.) doing nothing, not working; lazy', 'oisif, désœuvré, paresseux', {
    src: AF(2),
    pieges: [
      { si: 'idol', resultat: 'presque', message: 'An idol = une idole. Ne rien faire : idle.' },
      { si: 'idly', resultat: 'presque', message: 'Idly (liste 2) est l\'adverbe. Le mot demandé est l\'adjectif : idle.' },
    ],
  }),
  mot('tr-t-shirk', 'shirk', '(verb) to avoid work or a duty that you should do', 'se dérober (à une tâche), tirer au flanc', {
    src: `${AF(3)} ; ${INTER}`, accepte: ['shirked', 'shirks', 'shirking'],
    pieges: [{ si: 'shirker', resultat: 'presque', message: 'Shirker, c\'est la personne. Le verbe : to shirk.' }],
  }),
  mot('tr-t-shirker', 'shirker', '(noun) a person who avoids work or duty', 'un tire-au-flanc', {
    accepte: ['shirkers'],
    pieges: [{ si: 'shirk', resultat: 'presque', message: 'Shirk, c\'est le verbe. La personne : a shirker.' }],
  }),
  mot('tr-t-languidly', 'languidly', '(adv.) slowly, without energy or effort', 'mollement, avec langueur', {
    src: MOTHER,
    pieges: [
      { si: 'languid', resultat: 'presque', message: 'Languid est l\'adjectif. Le mot de la liste est l\'adverbe : languidly.' },
      { si: 'idly', message: 'Idly (liste 2) = sans rien faire d\'utile. Lentement, sans énergie : languidly.' },
    ],
  }),
  mot('tr-t-vigour', 'vigour', '(noun) strength and energy', 'la vigueur', { src: `${MOTHER} (écrit vigor)`, accepte: ['vigor'] }),
  mot('tr-t-hasten', 'hasten', '(verb) to hurry, to go or to act quickly', 'se hâter, se presser', { src: MOTHER, accepte: ['hastened', 'hastens', 'hastening'] }),
  mot('tr-t-linger', 'linger', '(verb) to stay somewhere longer than needed; to be slow to leave or to disappear', 's\'attarder ; persister', { accepte: ['lingered', 'lingers', 'lingering'] }),
  mot('tr-t-burden', 'burden', '(noun) a heavy load; something difficult that you have to carry or deal with', 'le fardeau', { src: MOTHER }),
  mot('tr-t-naught', 'naught', '(noun, old) nothing, zero', 'rien, le néant', { src: INTER, accepte: ['nought'] }),
  mot('tr-t-foreman', 'foreman', '(noun) the person in charge of a group of workers', 'le contremaître', { src: MOTHER }),
  {
    id: 'tr-c-shirk', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Mollie arrives late and leaves early, always with an excuse: she ___ her work.',
    options: ['shirks', 'hastens', 'reaps'], attendu: 'shirks',
    explication: 'Shirk = se dérober à une tâche, tirer au flanc.',
  },
  {
    id: 'tr-c-shirker', type: 'choix', consigne: CHOIX,
    phrase: 'A "shirker" is someone who…',
    options: ['avoids work', 'is ready to fight', 'works very hard'], attendu: 'avoids work',
    explication: 'A shirker = un tire-au-flanc. La feuille dit « ready to fight » : c\'est une erreur — ça, c\'est belligerent.',
  },
  {
    id: 'tr-c-idle', type: 'choix', consigne: MOT,
    phrase: 'In chapter 2, Mr Jones\'s men are ___ and dishonest, and the fields are full of weeds.',
    options: ['idle', 'stern', 'shrewd'], attendu: 'idle',
    explication: 'Idle = oisif, paresseux : ils ne travaillent pas.',
  },
  {
    id: 'tr-c-linger', type: 'choix', consigne: CHOIX,
    phrase: 'The smell of smoke lingered in the house for days. The smell…',
    options: ['stayed for a long time', 'disappeared at once', 'got much stronger'], attendu: 'stayed for a long time',
    explication: 'Linger = s\'attarder, persister. La feuille dit « let go of » : ce n\'est pas le sens.',
  },
  {
    id: 'tr-c-burden', type: 'choix', consigne: MOT,
    phrase: 'In Mother, the workers expect every change to make their ___ even heavier.',
    options: ['burden', 'vigour', 'foreman'], attendu: 'burden',
    explication: 'Burden = le fardeau, la charge qu\'on porte.',
  },
  {
    id: 'tr-c-foreman', type: 'choix', consigne: MOT,
    phrase: 'In Mother, the workers complain about the ___, the man in charge of them at the factory.',
    options: ['foreman', 'knacker', 'shirker'], attendu: 'foreman',
    explication: 'Foreman = le contremaître.',
  },
  {
    id: 'tr-c-hasten', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, the workers "hasten" to the factory in the cold morning. They…',
    options: ['hurry', 'walk slowly', 'refuse to go'], attendu: 'hurry',
    explication: 'Hasten = se hâter, se presser.',
  },
];

const ferme = [
  mot('fe-t-paddock', 'paddock', '(noun) a small field where horses or other animals are kept', 'l\'enclos, le pré', { src: `${AF(1)} ; ${AF(3)}` }),
  mot('fe-t-harness', 'harness', '(noun) the set of straps put on a horse to control it or to make it pull a cart', 'le harnais', { src: `${AF(2)} ; ${AF(3)}` }),
  mot('fe-t-harvest', 'harvest', '(noun) the gathering of the crops; also the season when it is done', 'la moisson, la récolte', {
    src: AF(3),
    pieges: [{ si: 'reap', message: 'Reap est le verbe : couper et ramasser. Le nom, la moisson : harvest.' }],
  }),
  mot('fe-t-reap', 'reap', '(verb) to cut and collect a crop; also, to get the results of what you did — as in "you … what you sow"', 'moissonner, récolter', {
    accepte: ['reaped', 'reaps', 'reaping'],
    pieges: [{ si: 'harvest', resultat: 'presque', message: 'To harvest se dit aussi pour les récoltes. Le mot de la liste, celui de « you … what you sow » : reap.' }],
  }),
  mot('fe-t-knacker', 'knacker', '(noun) a person who buys old or injured horses and kills them for their meat, bones and skin', 'l\'équarrisseur', {
    src: AF(1),
    pieges: [
      { si: 'luncheon', message: 'La feuille dit « Luncheon » : a luncheon = un déjeuner ! L\'homme qui achète les vieux chevaux pour les abattre : the knacker.' },
      { si: ['knocker', 'knockers'], message: 'La liste complète dit « knocker » : a knocker = le heurtoir d\'une porte, et il n\'est pas dans le livre. L\'homme qui achète les vieux chevaux pour les abattre : the knacker, avec un a.' },
    ],
  }),
  mot('fe-t-goad', 'goad', '(verb) to push an animal on with a pointed stick; to push someone into acting', 'aiguillonner ; pousser à', {
    src: MOTHER, accepte: ['goaded', 'goading', 'goads'],
    pieges: [
      { si: 'lash', message: 'Lash = hit with a whip. With a pointed stick, to push forward: goad.' },
      { si: 'spur', resultat: 'presque', message: 'Spur (liste 2) est proche : l\'éperon du cavalier. Le bâton pointu du bouvier : goad.' },
    ],
  }),
  mot('fe-t-lash', 'lash', '(verb) to hit hard with a whip', 'fouetter, cingler', {
    src: `${AF(2)} ; ${AF(4)} ; ${MOTHER}`, accepte: ['lashed', 'lashes', 'lashing'],
    pieges: [{ si: 'goad', message: 'Goad = push with a pointed stick. With a whip: lash.' }],
  }),
  mot('fe-t-tavern', 'tavern', '(noun, old) a pub, a place where people go to drink', 'la taverne, le cabaret', {
    src: MOTHER,
    pieges: [{ si: 'cavern', message: 'La feuille dit « Cavern » : a cavern = une grande grotte. Le pub : a tavern.' }],
  }),
  {
    id: 'fe-c-knacker', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Old Major warns Boxer: the day his muscles lose their power, Jones will sell him to the ___.',
    options: ['knacker', 'foreman', 'paddock'], attendu: 'knacker',
    explication: 'The knacker = l\'équarrisseur, qui achète les vieux chevaux pour les abattre.',
  },
  {
    id: 'fe-c-paddock', type: 'choix', consigne: MOT,
    phrase: 'In chapter 1, Benjamin and Boxer spend their Sundays grazing side by side in the small ___ beyond the orchard.',
    options: ['paddock', 'harness', 'tavern'], attendu: 'paddock',
    explication: 'A paddock = un petit pré, un enclos pour les chevaux.',
  },
  {
    id: 'fe-c-harness', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, Boxer and Clover ___ themselves to the horse-rake — with no bits or reins any more.',
    options: ['harness', 'shudder', 'reap'], attendu: 'harness',
    explication: 'Harness = le harnais ; to harness = atteler.',
  },
  {
    id: 'fe-c-harvest', type: 'choix', consigne: MOT,
    phrase: 'In chapter 3, the animals bring in the hay faster than Jones and his men ever did: the ___ is a great success.',
    options: ['harvest', 'burden', 'tavern'], attendu: 'harvest',
    explication: 'The harvest = la moisson, la récolte.',
  },
  {
    id: 'fe-c-lash', type: 'choix', consigne: MOT,
    phrase: 'During the Rebellion, in chapter 2, Jones and his men ___ out at the animals with their whips.',
    options: ['lash', 'goad', 'reap'], attendu: 'lash',
    explication: 'Lash = fouetter ; lash out = frapper dans tous les sens.',
  },
  {
    id: 'fe-c-tavern', type: 'choix', consigne: MOT,
    phrase: 'In Mother, on holidays, the young workers sit and drink in the ___.',
    options: ['tavern', 'cavern', 'paddock'], attendu: 'tavern',
    explication: 'A tavern = une taverne, un pub. A cavern = une grande grotte.',
  },
  {
    id: 'fe-c-goad', type: 'choix', consigne: CHOIX,
    phrase: 'In Mother, the tired workers "goad on" their stomachs with vodka. To goad means…',
    options: ['to push into action', 'to calm down', 'to fill completely'], attendu: 'to push into action',
    explication: 'Goad = pousser, aiguillonner — d\'abord un animal, avec un bâton pointu.',
  },
];

// ═══ Les écrits ════════════════════════════════════════════════════════════

const ECRIRE = 'Écris trois phrases en anglais, une avec chaque mot. Chaque phrase doit montrer ce que veut dire le mot — sur Animal Farm ou Mother si tu peux.';
const MODELE = 'Des phrases d\'exemple';

export default {
  id: 'l01',
  numero: 1,
  titre: 'Animal Farm, The Internationale, Mother',
  detail: 'Les 50 mots de la feuille de révision : Animal Farm (chapitres 1 à 4), The Internationale, l\'extrait de Mother (Gorki)',

  profilMerlin: 'Élève de 3e en section internationale, cours de langue et littérature britanniques. Contrôle de vocabulaire '
    + 'sur Animal Farm (chapitres 1 à 4 seulement), The Internationale et le chapitre 1 de Mother (Gorki). La liste et le sens '
    + 'attendu : tractable (easy to control), stern (severe), shrewd (clever, hard to fool), peevish (irritable, complaining), '
    + 'complacent (too pleased with oneself to see a problem), condescending (talking down to people), belligerent (eager to '
    + 'fight or argue), count on (depend on), deceive (make someone believe something false ; delude, synonyme, est juste aussi),treacherous (disloyal), enmity '
    + '(hatred between enemies), malice (wish to hurt), prejudice (unfair opinion formed in advance), meddle (interfere), '
    + 'commiseration (sympathy), bellowed (shouted loudly), shrill (high-pitched, unpleasant), hoarse (rough, damaged voice), '
    + 'shudder (shake with fear, cold or disgust), perceived (noticed, understood), perplexed (confused), incredulously (not '
    + 'believing), apprehension (fear that something bad will happen), thrall (being completely controlled: in thrall), sheer '
    + '(complete, pure), sombre (dark, gloomy), dismal (depressing), wretched (miserable), stale (not fresh; boring), begrimed '
    + '(covered in dirt), blotted (covered, stained or hidden ; blotted out = erased), overgrown (covered in wild plants), idle (doing nothing), shirk (avoid work), '
    + 'shirker (person who avoids work), languidly (without energy), vigour (energy), hasten (hurry), linger (stay longer, be '
    + 'slow to go), burden (heavy load), naught (nothing), foreman (person in charge of workers), paddock (small field for '
    + 'horses), harness (straps on a horse), harvest (gathering crops), reap (cut and collect crops), knacker (buys old horses '
    + 'to kill them), goad (push with a pointed stick; provoke), lash (hit with a whip), tavern (pub). Sa feuille contenait des '
    + 'erreurs, à ne pas reprendre : shirker et sheer « ready to fight », belligerent « talks very loudly », shrewd « always '
    + 'involved in conflicts », perplexed « annoyed », shudder « covered in unwanted plants », linger « let go of ». '
    + 'Animal Farm, chapitres 1 à 4 : le discours et le rêve d\'Old Major, sa voix enrouée, Beasts of England, l\'homme ennemi '
    + 'des animaux, l\'avertissement à Boxer (le knacker) ; Jones ivre, ses hommes paresseux, la Rébellion (Jones et ses hommes '
    + 'frappent avec leurs fouets), Snowball, Napoleon, Squealer à la voix aiguë, les Sept Commandements, le lait disparu ; la '
    + 'moisson réussie, Boxer qui travaille comme trois chevaux, Mollie qui se dérobe au travail, Benjamin, le petit enclos '
    + 'derrière le verger pour les animaux âgés, Snowball et Napoleon toujours en désaccord ; Foxwood (Pilkington, ferme '
    + 'négligée, envahie par les bois), Pinchfield (Frederick, homme dur et malin, toujours en procès), la bataille de '
    + 'l\'étable (Battle of the Cowshed). Mother, chapitre 1 : la sirène de l\'usine qui hurle chaque matin, l\'air noirci de '
    + 'fumée, les ouvriers aux visages sombres qui se hâtent, la boue, les voix enrouées et les injures pleines de méchanceté, '
    + 'le contremaître, la taverne, la vodka, la journée effacée par l\'usine, la méfiance envers l\'étranger, la vie morne. '
    + 'The Internationale : l\'appel aux misérables et aux esclaves à se lever, à ne plus être asservis, à refuser les sauveurs '
    + 'condescendants et ceux qui se dérobent au travail.',

  seances: [
    { numero: 1, partie: 'People', titre: 'What people are like, and how they treat others' },
    { numero: 2, partie: 'Sounds and moods', titre: 'Voices, the mind, gloom' },
    { numero: 3, partie: 'Work', titre: 'Working, or not — and the farm' },
  ],

  etapes: [
    {
      id: 'l1-caractere',
      seance: 1,
      titre: 'What people are like',
      sousTitre: 'Sept adjectifs de caractère',
      duree: 5,
      fiche: [
        tableau('What people are like', caractere),
        {
          type: 'piege',
          lignes: [
            '**shrewd** = malin, perspicace — pas « always involved in conflicts » comme sur la feuille. Au chapitre 4, Orwell dit de Frederick qu\'il est *shrewd* et qu\'il est toujours en procès : deux informations différentes.',
            '**belligerent** = prêt à se battre ou à se disputer — pas « talks very loudly ». Parler très fort, c\'est *bellow*.',
            '**stern** (sévère) et **shrewd** (malin) n\'ont rien à voir, malgré leurs débuts qui se ressemblent.',
            'Le glossaire écrit *tractible* : l\'orthographe standard est **tractable**.',
          ],
        },
      ],
      items: caractere,
    },
    {
      id: 'l1-relations',
      seance: 1,
      titre: 'Trust, hatred, harm',
      sousTitre: 'Compter sur les autres, les tromper, les haïr',
      duree: 5,
      fiche: [
        tableau('Trust, hatred, harm', relations),
        {
          type: 'piege',
          lignes: [
            'La feuille dit « **Believe** : trick someone into believing something that isn\'t true ». Le mot est **deceive** (tromper) — ou **delude**, qui veut dire la même chose et figure dans L\'Internationale ; *believe*, c\'est croire.',
            'Deux faux amis : **malice** = la méchanceté (pas l\'espièglerie) ; **prejudice** = un préjugé (pas un préjudice).',
            '**enmity** est entre deux ennemis ; **malice** est l\'envie de faire du mal.',
            '**commiseration** prend un seul s.',
          ],
        },
      ],
      items: relations,
    },
    {
      id: 'l1-ecrire',
      seance: 1,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Une phrase qui montre le sens',
          lignes: [
            '« Frederick is shrewd. » ne prouve pas que tu connais le mot. Ajoute ce qui le montre : *Frederick is shrewd: nobody can trick him in a deal.*',
            '**shrewd** : clever, hard to fool · **belligerent** : eager to fight or argue · **enmity** : hatred between enemies.',
          ],
        },
      ],
      items: [
        {
          id: 'l1-w-phrases', type: 'decrire', sujet: 'Trois phrases avec shrewd, belligerent et enmity', emoji: '✍️',
          indices: ['Frederick (ch. 4)', 'the Battle of the Cowshed', 'Old Major and Man', 'clever, hard to fool', 'ready to fight', 'hatred between enemies'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Mr Frederick is a shrewd farmer: nobody can trick him in a deal. When Jones and his men come back to take the farm, they are belligerent: they arrive with sticks and a gun, ready to fight. Old Major wants the animals to feel enmity towards Man, because humans are their enemies.',
          criteres: [
            { id: 'shrewd', texte: 'shrewd, employé avec son sens (malin, perspicace, difficile à tromper), dans une phrase qui le montre' },
            { id: 'belligerent', texte: 'belligerent, employé avec son sens (hostile, prêt à se battre ou à se disputer), dans une phrase qui le montre' },
            { id: 'enmity', texte: 'enmity, employé avec son sens (la haine entre ennemis), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'l2-voix',
      seance: 2,
      titre: 'Voices and shivers',
      sousTitre: 'Crier, grincer, s\'enrouer, frissonner',
      duree: 3,
      fiche: [
        tableau('Voices and shivers', voix),
        {
          type: 'piege',
          lignes: [
            '**shrill** = aigu (Squealer) ; **hoarse** = enroué (Old Major). Et *hoarse* n\'est pas *horse*, le cheval.',
            '**shudder** = frissonner — pas « covered in unwanted plants » comme sur la feuille : ça, c\'est *overgrown*.',
          ],
        },
      ],
      items: voix,
    },
    {
      id: 'l2-esprit',
      seance: 2,
      titre: 'In the mind',
      sousTitre: 'Comprendre, douter, craindre',
      duree: 4,
      fiche: [
        tableau('In the mind', esprit),
        {
          type: 'piege',
          lignes: [
            '**perplexed** = perplexe, déconcerté — pas « annoyed » comme sur la feuille. Agacé, grincheux : *peevish*.',
            '**sheer** = pur, total (*sheer luck*, *sheer terror*) — pas « ready to fight » comme sur la feuille.',
            '**perceived** et **deceive** : après un c, c\'est « ei ».',
          ],
        },
      ],
      items: esprit,
    },
    {
      id: 'l2-grisaille',
      seance: 2,
      titre: 'Dark, dirty, miserable',
      sousTitre: 'La grisaille de l\'usine et de la ferme',
      duree: 4,
      fiche: [
        tableau('Dark, dirty, miserable', grisaille),
        {
          type: 'piege',
          lignes: [
            'La feuille dit « **Blotched** : made unrecognisable ». Le glossaire dit **blotted** : couvert, taché ou caché — dans Mother, la journée est *blotted out*, effacée. *Blotched*, c\'est couvert de taches.',
            '**sombre** s\'écrit *somber* en anglais américain, comme dans la traduction de Mother. Les deux sont justes.',
          ],
        },
      ],
      items: grisaille,
    },
    {
      id: 'l2-ecrire',
      seance: 2,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Une phrase qui montre le sens',
          lignes: [
            '« The animals are perplexed. » ne suffit pas : dis ce qu\'ils ne comprennent pas.',
            '**perplexed** : confused · **shudder** : shake with fear, cold or disgust · **wretched** : miserable, suffering.',
          ],
        },
      ],
      items: [
        {
          id: 'l2-w-phrases', type: 'decrire', sujet: 'Trois phrases avec perplexed, shudder et wretched', emoji: '✍️',
          indices: ['the milk that disappears (ch. 2)', 'the cold factory morning', 'the animals under Jones', 'confused', 'shake with fear or cold', 'miserable'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'The animals are perplexed when the milk disappears: they do not understand where it has gone. I shudder when I imagine the cold, dark factory in Mother. Under Mr Jones, the animals are hungry, tired and wretched.',
          criteres: [
            { id: 'perplexed', texte: 'perplexed, employé avec son sens (perplexe, qui ne comprend pas), dans une phrase qui le montre' },
            { id: 'shudder', texte: 'shudder, employé avec son sens (frissonner de peur, de froid ou de dégoût), dans une phrase qui le montre' },
            { id: 'wretched', texte: 'wretched, employé avec son sens (misérable, malheureux), dans une phrase qui le montre' },
          ],
        },
      ],
    },

    {
      id: 'l3-travail',
      seance: 3,
      titre: 'Work, or not',
      sousTitre: 'Travailler dur, traîner, tirer au flanc',
      duree: 6,
      fiche: [
        tableau('Work, or not', travail),
        {
          type: 'piege',
          lignes: [
            '**shirker** = un tire-au-flanc — pas « ready to fight » comme sur la feuille. *Shirk* est le verbe, *shirker* la personne.',
            '**linger** = s\'attarder, persister — pas « let go of » comme sur la feuille.',
            '**idle** (oisif) n\'est pas **idol** (une idole) ; **vigour** s\'écrit *vigor* en américain, comme dans Mother.',
          ],
        },
      ],
      items: travail,
    },
    {
      id: 'l3-ferme',
      seance: 3,
      titre: 'On the farm',
      sousTitre: 'Le pré, le harnais, la moisson, le fouet',
      duree: 5,
      fiche: [
        tableau('On the farm', ferme),
        {
          type: 'piege',
          lignes: [
            'Deux mots mal recopiés sur la feuille : « **Cavern** : pub / bar » est **tavern** (a cavern = une grotte) ; « **Luncheon** : a person who buys or injures animals to kill them » est **knacker** (a luncheon = un déjeuner).',
            '**goad** : avec un bâton pointu ; **lash** : avec un fouet.',
            '**harvest** : la moisson (et aussi moissonner) ; **reap** : moissonner, récolter — *you reap what you sow*, on récolte ce qu\'on a semé.',
          ],
        },
      ],
      items: ferme,
    },
    {
      id: 'l3-ecrire',
      seance: 3,
      titre: 'Use them!',
      sousTitre: 'Trois phrases à toi, corrigées par Merlin',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Une phrase qui montre le sens',
          lignes: [
            '« Mollie is a shirker. » ne suffit pas : dis ce qu\'elle fait pour éviter le travail.',
            '**shirker** : a person who avoids work · **linger** : stay longer, be slow to leave · **burden** : a heavy load.',
          ],
        },
      ],
      items: [
        {
          id: 'l3-w-phrases', type: 'decrire', sujet: 'Trois phrases avec shirker, linger et burden', emoji: '✍️',
          indices: ['Mollie (ch. 3)', 'Boxer, who works like three horses (ch. 3)', 'the workers in Mother', 'avoids work', 'stay longer', 'a heavy load'],
          consigne: ECRIRE,
          titreModele: MODELE,
          modele: 'Mollie is a shirker: she arrives late and leaves work early with an excuse. After the test, we lingered in the classroom to compare our answers. Boxer carries the heaviest burden on the farm: he does the work of three horses.',
          criteres: [
            { id: 'shirker', texte: 'shirker, employé avec son sens (une personne qui évite le travail), dans une phrase qui le montre' },
            { id: 'linger', texte: 'linger, employé avec son sens (s\'attarder, rester plus longtemps), dans une phrase qui le montre' },
            { id: 'burden', texte: 'burden, employé avec son sens (un fardeau, une lourde charge), dans une phrase qui le montre' },
          ],
        },
      ],
    },
  ],

  // Le contrôle blanc : trois questions par étape de vocabulaire, sans indice.
  interro: {
    duree: 9,
    tirage: [
      { etape: 'l1-caractere', nombre: 3 },
      { etape: 'l1-relations', nombre: 3 },
      { etape: 'l2-voix', nombre: 3 },
      { etape: 'l2-esprit', nombre: 3 },
      { etape: 'l2-grisaille', nombre: 3 },
      { etape: 'l3-travail', nombre: 3 },
      { etape: 'l3-ferme', nombre: 3 },
    ],
  },
};
