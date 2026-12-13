// Chapitre 1 — Les objets et systèmes techniques (OST).
//
// D'après la fiche de cours d'une page transmise par Denis, « Les OST » :
// qu'est-ce qu'un OST (objet technique, système technique) ; les fonctions et
// les principes techniques ; les familles et les lignées d'objets, avec la
// frise des automobiles à moteur à explosion. Une séance par partie de la
// fiche.
//
// Pour un QCM : surtout des QCM, le vocabulaire à retrouver, la frise à
// remettre dans l'ordre ; aucune réponse rédigée.
//
// La fiche de l'appli résume en notes, sans recopier le cours ; les
// définitions courtes restent proches des siennes, puisque ce sont elles
// qu'Antonin doit reconnaître. Les exemples du cours : le marteau, le vélo, la
// pierre et le bois, « se diriger » et « freiner », les cinq automobiles.
// Ceux qui sont ajoutés pour les questions de classement ne prêtent pas à
// discussion : la cuillère, la fourchette, la voiture, l'ordinateur, la
// bougie et la lampe de poche, le moteur électrique contre le moteur à
// explosion pour faire tourner les roues (plutôt que « faire avancer la
// voiture », trop proche de sa fonction d'usage, se déplacer).
//
// La frise du cours nomme la première voiture « Daimler Benzomemwagen
// (1895) » : ce modèle n'existe pas — un mélange de Daimler et du Benz
// Patent-Motorwagen de 1886. Daimler construit bien des automobiles en 1895
// (la voiture à courroie, « Riemenwagen ») : l'appli garde la date et la
// marque, « la Daimler », sans le nom.
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';

export default {
  id: 'ch01',
  numero: 1,
  titre: 'Les objets et systèmes techniques',
  detail: 'Qu\'est-ce qu\'un OST ? · Fonctions et principes techniques · Familles et lignées d\'objets',

  // Ce que Merlin saurait du chapitre s'il avait une réponse rédigée à corriger.
  profilMerlin: 'Élève de 5e. Technologie, les OST. OST = objet ou système technique, fabriqué par l\'être humain pour '
    + 'un besoin. Objet technique : un seul objet fabriqué, qui a une utilité (marteau). Système technique : plusieurs objets '
    + 'techniques qui marchent ensemble pour un même besoin (vélo). Avant : objets naturels pris tels quels (pierre, bois), '
    + 'puis adaptés ou remplacés par des objets techniques. Fonction d\'usage : à quoi sert l\'objet. Fonctions techniques : '
    + 'ce qu\'il réalise pour fonctionner (se diriger, freiner). Principe technique : comment il fonctionne ; une même '
    + 'fonction technique peut avoir plusieurs principes. Famille : même besoin. Lignée : même besoin et même principe, sur '
    + 'une frise du plus ancien au plus récent. Frise des automobiles à moteur à explosion : Daimler 1895, Ford T 1908, '
    + 'Citroën 2CV 1949, Renault 5 1972, Toyota Auris hybride 2010.',

  seances: [
    { numero: 1, partie: 'Partie 1 du cours', titre: 'Qu\'est-ce qu\'un OST ?' },
    { numero: 2, partie: 'Partie 2 du cours', titre: 'Fonctions et principes techniques' },
    { numero: 3, partie: 'Partie 3 du cours', titre: 'Familles et lignées d\'objets' },
  ],

  etapes: [
    // ═══ Séance 1 — Qu'est-ce qu'un OST ? ═══════════════════════════════════

    {
      id: 't1-ost',
      seance: 1,
      titre: 'Objet ou système technique ?',
      sousTitre: 'L\'OST, le marteau, le vélo',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'L\'OST',
          lignes: ['Un **OST**, c\'est un **objet ou système technique** : il est **fabriqué par l\'être humain** pour **répondre à un besoin**.'],
        },
        {
          type: 'tableau',
          titre: 'Objet ou système ?',
          colonnes: ['', 'Ce que c\'est', 'Exemple'],
          lignes: [
            ['**Objet technique**', 'un objet fabriqué par l\'être humain, qui répond à un **besoin** et qui a une **utilité**', 'le **marteau**'],
            ['**Système technique**', 'un **ensemble d\'objets techniques** qui **fonctionnent ensemble** pour répondre à un **même besoin**', 'le **vélo**'],
          ],
        },
        {
          type: 'piege',
          lignes: ['Un système, c\'est **plusieurs objets techniques** qui travaillent **ensemble** : sur le vélo, les roues, le guidon, les freins, les pédales…'],
        },
      ],
      items: [
        {
          id: 'ost-sigle', type: 'choix', consigne: BLOC, phrase: 'Le sigle OST veut dire…',
          options: ['objet ou système technique', 'outil simple et technique', 'objet sans transformation'], attendu: 'objet ou système technique',
          explication: 'Objet ou Système Technique.',
        },
        {
          id: 'ost-qui', type: 'choix', consigne: BLOC, phrase: 'Qui fabrique un OST ?',
          options: ['L\'être humain', 'La nature', 'Personne : on le ramasse tel quel'], attendu: 'L\'être humain',
          explication: 'Un OST est fabriqué par l\'être humain.',
        },
        {
          id: 'ost-pourquoi', type: 'choix', consigne: BLOC, phrase: 'Un OST est fabriqué pour…',
          options: ['répondre à un besoin', 'être exposé dans un musée', 'remplacer la nature'], attendu: 'répondre à un besoin',
          explication: 'Il est fabriqué pour répondre à un besoin de l\'être humain.',
        },
        {
          id: 'ost-t-objet', type: 'terme', definition: 'Un objet fabriqué par l\'être humain, qui répond à un besoin et qui a une utilité, comme le marteau',
          attendu: 'objet technique', accepte: ['objets techniques'],
          pieges: [
            { si: ['OST', 'objet ou système technique'], resultat: 'presque', message: 'Le marteau est bien un OST, mais OST veut dire objet OU système. Un seul objet, comme le marteau : un objet technique.' },
            { si: ['système technique', 'systèmes techniques'], message: 'Un système technique, c\'est plusieurs objets techniques qui fonctionnent ensemble, comme le vélo. Le marteau est un objet technique.' },
            { si: ['objet naturel'], message: 'Un objet naturel n\'est pas fabriqué : on le trouve dans la nature. Le marteau est fabriqué par l\'être humain : un objet technique.' },
          ],
        },
        {
          id: 'ost-t-systeme', type: 'terme', definition: 'Un ensemble d\'objets techniques qui fonctionnent ensemble pour répondre à un même besoin, comme le vélo',
          attendu: 'système technique', accepte: ['systèmes techniques'],
          pieges: [
            { si: ['objet technique', 'objets techniques'], message: 'Plusieurs objets techniques qui fonctionnent ensemble : c\'est un système technique.' },
            { si: ['OST', 'objet ou système technique'], resultat: 'presque', message: 'Le vélo est bien un OST ; plusieurs objets techniques qui fonctionnent ensemble : un système technique.' },
          ],
        },
        {
          id: 'ost-marteau', type: 'choix', consigne: BLOC, phrase: 'Le marteau est…',
          options: ['un objet technique', 'un système technique', 'un objet naturel'], attendu: 'un objet technique',
          explication: 'Fabriqué par l\'être humain, il répond à un besoin : enfoncer des clous.',
        },
        {
          id: 'ost-velo', type: 'choix', consigne: BLOC, phrase: 'Le vélo est…',
          options: ['un système technique', 'un objet naturel', 'une fonction d\'usage'], attendu: 'un système technique',
          explication: 'Un ensemble d\'objets techniques (roues, guidon, freins…) qui fonctionnent ensemble.',
        },
        {
          id: 'ost-velo-pourquoi', type: 'choix', consigne: BLOC, phrase: 'Pourquoi le vélo est-il un système technique ?',
          options: [
            'Ses objets techniques (roues, guidon, freins…) fonctionnent ensemble pour un même besoin',
            'On le trouve tel quel dans la nature',
            'Il ne répond à aucun besoin',
          ],
          attendu: 'Ses objets techniques (roues, guidon, freins…) fonctionnent ensemble pour un même besoin',
          explication: 'Plusieurs objets techniques qui fonctionnent ensemble : un système technique.',
        },
        {
          id: 'ost-utilite', type: 'choix', consigne: BLOC, phrase: 'Un objet technique répond à un besoin, et il a…',
          options: ['une utilité', 'un moteur', 'une batterie'], attendu: 'une utilité',
          explication: 'Un objet technique a toujours une utilité.',
        },
      ],
    },

    {
      id: 't1-classer',
      seance: 1,
      titre: 'Classer des objets',
      sousTitre: 'Objet, système, ou pas un OST ?',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour classer un objet',
          lignes: [
            'Pas fabriqué par l\'être humain (un caillou ramassé) → **pas un OST**.',
            'Fabriqué pour répondre à un besoin → un **OST**.',
            'Plusieurs objets techniques qui fonctionnent ensemble → un **système technique** ; sinon → un **objet technique**.',
          ],
        },
        {
          type: 'tableau',
          titre: 'Des exemples',
          colonnes: ['Objet technique', 'Système technique'],
          lignes: [
            ['le marteau', 'le vélo'],
            ['la cuillère', 'la voiture'],
            ['la fourchette', 'l\'ordinateur (écran, clavier, souris…)'],
          ],
        },
      ],
      items: [
        {
          id: 'cla-cuillere', type: 'choix', consigne: BLOC, phrase: 'Une cuillère est…',
          options: ['un objet technique', 'un système technique', 'un objet naturel'], attendu: 'un objet technique',
          explication: 'Fabriquée par l\'être humain pour manger : un objet technique.',
        },
        {
          id: 'cla-voiture', type: 'choix', consigne: BLOC, phrase: 'Une voiture est…',
          options: ['un système technique', 'un objet naturel', 'une lignée'], attendu: 'un système technique',
          explication: 'Moteur, roues, volant, freins… : des objets techniques qui fonctionnent ensemble.',
        },
        {
          id: 'cla-caillou', type: 'choix', consigne: BLOC, phrase: 'Lequel n\'est pas un OST ?',
          options: ['un caillou ramassé par terre', 'un marteau', 'un vélo'], attendu: 'un caillou ramassé par terre',
          explication: 'Le caillou n\'est pas fabriqué par l\'être humain.',
        },
        {
          id: 'cla-systeme', type: 'choix', consigne: BLOC, phrase: 'Lequel est un système technique ?',
          options: ['une voiture', 'une cuillère', 'un caillou'], attendu: 'une voiture',
          explication: 'La voiture réunit plusieurs objets techniques qui fonctionnent ensemble.',
        },
        {
          id: 'cla-objet', type: 'choix', consigne: BLOC, phrase: 'Lequel est un objet technique, et pas un système technique ?',
          options: ['un marteau', 'un vélo', 'une voiture'], attendu: 'un marteau',
          explication: 'Le vélo et la voiture réunissent plusieurs objets techniques qui fonctionnent ensemble.',
        },
        {
          id: 'cla-ordinateur', type: 'choix', consigne: BLOC, phrase: 'Un ordinateur, avec son écran, son clavier et sa souris, est…',
          options: ['un système technique', 'un objet naturel', 'une lignée'], attendu: 'un système technique',
          explication: 'Écran, clavier, souris : des objets techniques qui fonctionnent ensemble.',
        },
        {
          id: 'cla-ensemble', type: 'choix', consigne: BLOC, phrase: 'Les roues, le guidon et les freins d\'un vélo sont…',
          options: ['des objets techniques qui fonctionnent ensemble', 'des objets naturels', 'des lignées'],
          attendu: 'des objets techniques qui fonctionnent ensemble',
          explication: 'Ensemble, ils forment un système technique : le vélo.',
        },
      ],
    },

    // ═══ Séance 2 — Fonctions et principes techniques ═══════════════════════

    {
      id: 't2-naturel',
      seance: 2,
      titre: 'Des objets naturels aux objets techniques',
      sousTitre: 'La pierre, le bois',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Au début, puis ensuite',
          lignes: [
            'Les **premiers objets** utilisés par les humains : des **objets naturels**, **non transformés** (une pierre, un morceau de bois).',
            'Puis les humains les ont **adaptés**, ou ont **créé** des **objets techniques**.',
          ],
        },
        {
          type: 'piege',
          lignes: ['Une pierre **ramassée** : un objet naturel. La même pierre **taillée** par l\'être humain : un objet technique.'],
        },
      ],
      items: [
        {
          id: 'nat-t-naturel', type: 'terme', definition: 'Un objet trouvé dans la nature et utilisé sans être transformé, comme une pierre ou un morceau de bois',
          attendu: 'objet naturel', accepte: ['objet naturel non transformé', 'objets naturels'],
          pieges: [{ si: ['objet technique', 'objets techniques'], message: 'Un objet technique est fabriqué par l\'être humain. Une pierre ramassée, non transformée : un objet naturel.' }],
        },
        {
          id: 'nat-premiers', type: 'choix', consigne: BLOC, phrase: 'Les premiers objets utilisés par les humains étaient…',
          options: ['des objets naturels non transformés', 'des systèmes techniques', 'des objets en plastique'], attendu: 'des objets naturels non transformés',
          explication: 'Une pierre, un morceau de bois, utilisés tels quels.',
        },
        {
          id: 'nat-ensuite', type: 'choix', consigne: BLOC, phrase: 'Ensuite, qu\'ont fait les humains ?',
          options: ['Ils ont adapté les objets naturels, ou créé des objets techniques', 'Ils ont arrêté d\'utiliser des objets', 'Ils ont gardé les objets naturels sans jamais les changer'],
          attendu: 'Ils ont adapté les objets naturels, ou créé des objets techniques',
          explication: 'Ils les ont adaptés, ou ont créé des objets techniques.',
        },
        {
          id: 'nat-pierre', type: 'choix', consigne: BLOC, phrase: 'Une pierre ramassée et utilisée telle quelle pour casser une noix est…',
          options: ['un objet naturel', 'un objet technique', 'un système technique'], attendu: 'un objet naturel',
          explication: 'Elle n\'est pas transformée : c\'est un objet naturel.',
        },
        {
          id: 'nat-taillee', type: 'choix', consigne: BLOC, phrase: 'Une pierre taillée par l\'être humain pour couper devient…',
          options: ['un objet technique', 'un objet naturel', 'un système technique'], attendu: 'un objet technique',
          explication: 'L\'être humain l\'a transformée pour répondre à un besoin : un objet technique.',
        },
        {
          id: 'nat-bois', type: 'choix', consigne: BLOC, phrase: 'Lequel est un objet naturel ?',
          options: ['un morceau de bois ramassé', 'une cuillère en bois', 'un manche de marteau en bois'], attendu: 'un morceau de bois ramassé',
          explication: 'La cuillère et le manche sont en bois, mais fabriqués par l\'être humain.',
        },
      ],
    },

    {
      id: 't2-usage',
      seance: 2,
      titre: 'La fonction d\'usage',
      sousTitre: 'Le besoin, l\'utilité',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'La fonction d\'usage',
          lignes: [
            'Chaque objet technique **répond à un besoin** : il a toujours une **utilité**.',
            'Cette utilité, c\'est sa **fonction d\'usage** : **à quoi sert** l\'objet ?',
          ],
        },
        {
          type: 'tableau',
          titre: 'Des exemples',
          colonnes: ['Objet', 'Fonction d\'usage'],
          lignes: [
            ['le **vélo**', 'permettre à une personne de **se déplacer**'],
            ['le **marteau**', '**enfoncer des clous**'],
          ],
        },
      ],
      items: [
        {
          id: 'usa-t-usage', type: 'terme', definition: 'L\'utilité d\'un objet technique : ce à quoi il sert',
          attendu: 'fonction d\'usage', accepte: ['sa fonction d\'usage'],
          pieges: [
            { si: ['besoin', 'un besoin'], message: 'L\'objet répond à un besoin grâce à son utilité. Cette utilité, ce à quoi il sert : sa fonction d\'usage.' },
            { si: ['fonction technique', 'fonctions techniques'], message: 'Une fonction technique, c\'est ce que l\'objet doit réaliser pour fonctionner (freiner, se diriger). Ce à quoi il sert : sa fonction d\'usage.' },
            { si: ['principe technique'], message: 'Le principe technique, c\'est la manière dont l\'objet fonctionne. Ce à quoi il sert : sa fonction d\'usage.' },
          ],
        },
        {
          id: 'usa-toujours', type: 'choix', consigne: BLOC, phrase: 'Chaque objet technique répond à un besoin, car il a toujours…',
          options: ['une utilité', 'un écran', 'plusieurs pièces'], attendu: 'une utilité',
          explication: 'Il a toujours une utilité : sa fonction d\'usage.',
        },
        {
          id: 'usa-nom', type: 'choix', consigne: BLOC, phrase: 'L\'utilité d\'un objet technique s\'appelle…',
          options: ['sa fonction d\'usage', 'sa fonction technique', 'son principe technique'], attendu: 'sa fonction d\'usage',
          explication: 'Sa fonction d\'usage : à quoi il sert.',
        },
        {
          id: 'usa-velo', type: 'choix', consigne: BLOC, phrase: 'Quelle est la fonction d\'usage du vélo ?',
          options: ['Permettre à une personne de se déplacer', 'Freiner', 'Se diriger'], attendu: 'Permettre à une personne de se déplacer',
          explication: 'Freiner et se diriger sont des fonctions techniques : ce que le vélo doit réaliser pour fonctionner.',
        },
        {
          id: 'usa-marteau', type: 'choix', consigne: BLOC, phrase: 'Quelle est la fonction d\'usage du marteau ?',
          options: ['Enfoncer des clous', 'Se déplacer', 'Freiner'], attendu: 'Enfoncer des clous',
          explication: 'C\'est ce à quoi il sert.',
        },
        {
          id: 'usa-question', type: 'choix', consigne: BLOC, phrase: 'Pour trouver la fonction d\'usage d\'un objet, on se demande…',
          options: ['À quoi sert-il ?', 'Comment fonctionne-t-il ?', 'En quelle année a-t-il été inventé ?'], attendu: 'À quoi sert-il ?',
          explication: '« Comment fonctionne-t-il ? », c\'est la question du principe technique.',
        },
      ],
    },

    {
      id: 't2-fonctions',
      seance: 2,
      titre: 'Les fonctions techniques',
      sousTitre: 'Se diriger, freiner',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Les fonctions techniques',
          lignes: [
            'Pour **fonctionner**, un objet technique a **plusieurs fonctions techniques**.',
            'Le **vélo** : « **se diriger** » (le guidon), « **freiner** » (les freins)…',
          ],
        },
        {
          type: 'piege',
          lignes: ['La **fonction d\'usage** : à quoi sert l\'objet (le vélo : se déplacer). Une **fonction technique** : ce qu\'il doit réaliser pour **fonctionner** (freiner, se diriger).'],
        },
      ],
      items: [
        {
          id: 'fon-t-technique', type: 'terme', definition: 'Ce qu\'un objet technique doit réaliser pour fonctionner, comme « se diriger » ou « freiner » pour le vélo',
          attendu: 'fonction technique', accepte: ['fonctions techniques', 'sa fonction technique', 'ses fonctions techniques'],
          pieges: [
            { si: ['fonction d\'usage'], message: 'La fonction d\'usage, c\'est à quoi sert l\'objet : se déplacer, pour le vélo. Se diriger, freiner : des fonctions techniques.' },
            { si: ['principe technique'], message: 'Le principe technique, c\'est la manière dont l\'objet fonctionne. Se diriger, freiner : des fonctions techniques.' },
          ],
        },
        {
          id: 'fon-combien', type: 'choix', consigne: BLOC, phrase: 'Pour fonctionner, un objet technique possède…',
          options: ['plusieurs fonctions techniques', 'une seule fonction technique', 'aucune fonction technique'], attendu: 'plusieurs fonctions techniques',
          explication: 'Plusieurs : se diriger, freiner…',
        },
        {
          id: 'fon-freiner', type: 'choix', consigne: BLOC, phrase: '« Freiner », pour un vélo, c\'est…',
          options: ['une fonction technique', 'sa fonction d\'usage', 'sa famille'], attendu: 'une fonction technique',
          explication: 'Le vélo doit freiner pour bien fonctionner ; il sert à se déplacer.',
        },
        {
          id: 'fon-diriger', type: 'choix', consigne: BLOC, phrase: '« Se diriger », pour un vélo, c\'est…',
          options: ['une fonction technique', 'sa fonction d\'usage', 'un objet naturel'], attendu: 'une fonction technique',
          explication: 'Comme « freiner » : une fonction technique.',
        },
        {
          id: 'fon-laquelle', type: 'choix', consigne: BLOC, phrase: 'Laquelle est une fonction technique du vélo, et pas sa fonction d\'usage ?',
          options: ['Freiner', 'Permettre à une personne de se déplacer', 'Être fabriqué par l\'être humain'], attendu: 'Freiner',
          explication: 'Se déplacer, c\'est sa fonction d\'usage.',
        },
        {
          id: 'fon-guidon', type: 'choix', consigne: BLOC, phrase: 'Sur le vélo, quelle partie assure la fonction technique « se diriger » ?',
          options: ['le guidon', 'les freins', 'la selle'], attendu: 'le guidon',
          explication: 'Le guidon fait tourner la roue avant.',
        },
      ],
    },

    {
      id: 't2-principes',
      seance: 2,
      titre: 'Les principes techniques',
      sousTitre: 'Comment l\'objet fonctionne',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Le principe technique',
          lignes: [
            'Le **principe technique**, c\'est **la manière dont fonctionne** l\'objet : **comment** ça marche ?',
            'Pour **une même fonction technique**, il existe **différents principes techniques**.',
            'Par exemple, pour **faire tourner les roues d\'une voiture** : un **moteur à explosion** (il brûle de l\'essence) ou un **moteur électrique** (il utilise l\'électricité d\'une batterie).',
          ],
        },
        {
          type: 'tableau',
          titre: 'Trois questions, trois mots',
          colonnes: ['La question', 'Le mot'],
          lignes: [
            ['À quoi sert l\'objet ?', 'sa **fonction d\'usage**'],
            ['Que doit-il réaliser pour fonctionner ?', 'ses **fonctions techniques**'],
            ['Comment fonctionne-t-il ?', 'son **principe technique**'],
          ],
        },
      ],
      items: [
        {
          id: 'pri-t-principe', type: 'terme', definition: 'La manière dont fonctionne un objet technique',
          attendu: 'principe technique', accepte: ['principes techniques', 'son principe technique'],
          pieges: [
            { si: ['fonction technique', 'fonctions techniques'], message: 'Une fonction technique, c\'est ce que l\'objet doit réaliser (freiner). La manière dont il fonctionne : son principe technique.' },
            { si: ['fonction d\'usage'], message: 'La fonction d\'usage, c\'est à quoi sert l\'objet. La manière dont il fonctionne : son principe technique.' },
          ],
        },
        {
          id: 'pri-nom', type: 'choix', consigne: BLOC, phrase: 'La manière dont fonctionne un objet technique s\'appelle…',
          options: ['son principe technique', 'sa fonction d\'usage', 'sa lignée'], attendu: 'son principe technique',
          explication: 'Son principe technique : comment il fonctionne.',
        },
        {
          id: 'pri-plusieurs', type: 'choix', consigne: BLOC, phrase: 'Pour une même fonction technique…',
          options: ['il existe différents principes techniques', 'il n\'existe qu\'un seul principe technique', 'il n\'y a jamais de principe technique'],
          attendu: 'il existe différents principes techniques',
          explication: 'Par exemple, un moteur à explosion ou un moteur électrique pour faire tourner les roues d\'une voiture.',
        },
        {
          id: 'pri-moteurs', type: 'choix', consigne: BLOC, phrase: 'Pour faire tourner les roues d\'une voiture : un moteur à explosion, ou un moteur électrique. Ce sont…',
          options: ['deux principes techniques pour la même fonction technique', 'deux fonctions d\'usage différentes', 'deux objets naturels'],
          attendu: 'deux principes techniques pour la même fonction technique',
          explication: 'La même fonction technique (faire tourner les roues), deux manières de fonctionner.',
        },
        {
          id: 'pri-explosion', type: 'choix', consigne: BLOC, phrase: 'Le moteur à explosion, qui fait tourner les roues de la voiture, c\'est…',
          options: ['son principe technique', 'sa fonction d\'usage', 'sa famille'], attendu: 'son principe technique',
          explication: 'C\'est la manière dont la voiture fonctionne ; elle sert à se déplacer : sa fonction d\'usage.',
        },
        {
          id: 'pri-question', type: 'choix', consigne: BLOC, phrase: 'Quelle question pose-t-on pour trouver le principe technique d\'un objet ?',
          options: ['Comment fonctionne-t-il ?', 'À quoi sert-il ?', 'Qui l\'a fabriqué ?'], attendu: 'Comment fonctionne-t-il ?',
          explication: '« À quoi sert-il ? », c\'est la question de la fonction d\'usage.',
        },
      ],
    },

    // ═══ Séance 3 — Familles et lignées d'objets ════════════════════════════

    {
      id: 't3-famille',
      seance: 3,
      titre: 'Les familles d\'objets',
      sousTitre: 'Le même besoin',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'La famille',
          lignes: [
            'Des objets qui **répondent au même besoin** sont de la **même famille**.',
            'Le **vélo**, la **voiture**, la **trottinette** : la famille des objets pour **se déplacer**.',
          ],
        },
        {
          type: 'piege',
          lignes: ['**Système** : des objets qui fonctionnent **ensemble** (les roues et le guidon du vélo). **Famille** : des objets qui répondent **chacun** au même besoin (on prend le vélo **ou** la trottinette).'],
        },
      ],
      items: [
        {
          id: 'fam-t-famille', type: 'terme', definition: 'Des objets qui répondent chacun au même besoin, comme le vélo, la voiture et la trottinette',
          attendu: 'famille', accepte: ['famille d\'objets', 'famille d\'objets techniques', 'même famille'],
          pieges: [{ si: ['lignée', 'lignée d\'objets', 'même lignée'], message: 'Une lignée, c\'est en plus le même principe technique. Le vélo et la voiture ne fonctionnent pas de la même manière : la même famille seulement.' }],
        },
        {
          id: 'fam-def', type: 'choix', consigne: BLOC, phrase: 'Des objets qui répondent au même besoin font partie…',
          options: ['de la même famille', 'du même système technique', 'des objets naturels'], attendu: 'de la même famille',
          explication: 'Même besoin : même famille.',
        },
        {
          id: 'fam-deplacer', type: 'choix', consigne: BLOC, phrase: 'Le vélo, la voiture et la trottinette servent tous à se déplacer. Ils sont…',
          options: ['de la même famille', 'de la même lignée', 'un seul système technique'], attendu: 'de la même famille',
          explication: 'Même besoin : même famille. Mais ils ne fonctionnent pas de la même manière : pas la même lignée.',
        },
        {
          id: 'fam-intrus', type: 'choix', consigne: BLOC, phrase: 'Lequel n\'est pas de la famille des objets pour se déplacer ?',
          options: ['le marteau', 'la trottinette', 'la voiture'], attendu: 'le marteau',
          explication: 'Le marteau répond à un autre besoin : enfoncer des clous.',
        },
      ],
    },

    {
      id: 't3-lignee',
      seance: 3,
      titre: 'Les lignées d\'objets',
      sousTitre: 'Le même besoin, le même principe',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'La lignée',
          lignes: [
            'Une **lignée** : l\'**évolution** d\'objets qui répondent au **même besoin**, avec le **même principe technique**.',
            'On la représente par une **frise chronologique**, du plus **ancien** au plus **récent**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**Famille** : le même besoin. **Lignée** : le même besoin **et** le même principe technique.',
            'Une voiture **électrique** est de la même famille que les voitures à moteur à explosion, mais pas de leur lignée.',
          ],
        },
      ],
      items: [
        {
          id: 'lig-t-lignee', type: 'terme', definition: 'L\'évolution d\'objets qui répondent au même besoin, avec le même principe technique',
          attendu: 'lignée', accepte: ['lignée d\'objets', 'lignée d\'objets techniques', 'même lignée'],
          pieges: [{ si: ['famille', 'famille d\'objets', 'même famille'], message: 'Une famille : seulement le même besoin. Avec en plus le même principe technique, et l\'évolution dans le temps : une lignée.' }],
        },
        {
          id: 'lig-t-frise', type: 'terme', definition: 'Le schéma qui range des objets dans le temps, du plus ancien au plus récent',
          attendu: 'frise chronologique', accepte: ['frise'],
        },
        {
          id: 'lig-meme', type: 'choix', consigne: BLOC, phrase: 'Les objets d\'une lignée répondent au même besoin…',
          options: ['avec le même principe technique', 'avec des principes techniques différents', 'sans principe technique'], attendu: 'avec le même principe technique',
          explication: 'Même besoin et même principe technique.',
        },
        {
          id: 'lig-sens', type: 'choix', consigne: BLOC, phrase: 'La frise chronologique d\'une lignée range les objets…',
          options: ['du plus ancien au plus récent', 'du plus récent au plus ancien', 'du plus petit au plus grand'], attendu: 'du plus ancien au plus récent',
          explication: 'Du plus ancien, à gauche, au plus récent.',
        },
        {
          id: 'lig-difference', type: 'choix', consigne: BLOC, phrase: 'Quelle est la différence entre une famille et une lignée ?',
          options: ['La lignée demande en plus le même principe technique', 'La famille demande en plus le même principe technique', 'Il n\'y en a pas : c\'est la même chose'],
          attendu: 'La lignée demande en plus le même principe technique',
          explication: 'Famille : même besoin. Lignée : même besoin et même principe technique.',
        },
        {
          id: 'lig-electrique', type: 'choix', consigne: BLOC, phrase: 'Une voiture électrique et une voiture à moteur à explosion sont…',
          options: ['de la même famille, mais pas de la même lignée', 'de la même lignée', 'ni de la même famille, ni de la même lignée'],
          attendu: 'de la même famille, mais pas de la même lignée',
          explication: 'Même besoin (se déplacer), mais pas le même principe technique.',
        },
        {
          id: 'fam-eclairer', type: 'choix', consigne: BLOC, phrase: 'Une bougie et une lampe de poche servent toutes les deux à s\'éclairer. Elles sont…',
          options: ['de la même famille, mais pas de la même lignée', 'de la même lignée', 'des objets naturels'],
          attendu: 'de la même famille, mais pas de la même lignée',
          explication: 'Même besoin, mais pas le même principe technique : une flamme, ou l\'électricité d\'une pile.',
        },
        {
          id: 'lig-pourquoi', type: 'choix', consigne: BLOC, phrase: 'Pourquoi la voiture électrique n\'est-elle pas dans la lignée des voitures à moteur à explosion ?',
          options: ['Son principe technique est différent', 'Elle ne répond pas au même besoin', 'Elle n\'est pas fabriquée par l\'être humain'],
          attendu: 'Son principe technique est différent',
          explication: 'Elle répond au même besoin, se déplacer, mais avec un moteur électrique.',
        },
      ],
    },

    {
      id: 't3-autos',
      seance: 3,
      titre: 'La lignée des automobiles',
      sousTitre: 'La frise du cours',
      duree: 5,
      fiche: [
        {
          type: 'tableau',
          titre: 'La lignée des automobiles à moteur à explosion',
          colonnes: ['Année', 'Automobile'],
          lignes: [
            ['**1895**', 'une **Daimler**, l\'une des premières automobiles'],
            ['**1908**', 'la **Ford T**'],
            ['**1949**', 'la **Citroën 2CV**'],
            ['**1972**', 'la **Renault 5**'],
            ['**2010**', 'la **Toyota Auris hybride**'],
          ],
        },
        {
          type: 'regle',
          titre: 'Ce qu\'elles ont en commun',
          lignes: [
            'Le même **besoin**, se déplacer, et le même **principe technique** : le **moteur à explosion**.',
            'L\'Auris **hybride** garde un moteur à explosion, aidé par un moteur électrique.',
          ],
        },
      ],
      items: [
        {
          id: 'aut-o-frise', type: 'ordre', consigne: 'Remets la lignée dans l\'ordre, de la plus ancienne à la plus récente :',
          elements: ['la Daimler', 'la Ford T', 'la Citroën 2CV', 'la Renault 5', 'la Toyota Auris hybride'],
        },
        {
          id: 'aut-ford', type: 'choix', consigne: BLOC, phrase: 'Sur la frise, quelle année pour la Ford T ?',
          options: ['1908', '1949', '1972'], attendu: '1908',
          explication: 'La Ford T : 1908.',
        },
        {
          id: 'aut-2cv', type: 'choix', consigne: BLOC, phrase: 'Sur la frise, quelle année pour la Citroën 2CV ?',
          options: ['1949', '1908', '2010'], attendu: '1949',
          explication: 'La Citroën 2CV : 1949.',
        },
        {
          id: 'aut-daimler', type: 'choix', consigne: BLOC, phrase: 'Sur la frise, quelle année pour la Daimler ?',
          options: ['1895', '1908', '1949'], attendu: '1895',
          explication: 'La Daimler : 1895, au début de la frise.',
        },
        {
          id: 'aut-2010', type: 'choix', consigne: BLOC, phrase: 'Quelle automobile de la frise date de 2010 ?',
          options: ['la Toyota Auris hybride', 'la Renault 5', 'la Citroën 2CV'], attendu: 'la Toyota Auris hybride',
          explication: 'La Toyota Auris hybride : 2010, à la fin de la frise.',
        },
        {
          id: 'aut-1972', type: 'choix', consigne: BLOC, phrase: 'Quelle automobile de la frise date de 1972 ?',
          options: ['la Renault 5', 'la Ford T', 'la Citroën 2CV'], attendu: 'la Renault 5',
          explication: 'La Renault 5 : 1972.',
        },
        {
          id: 'aut-ancienne', type: 'choix', consigne: BLOC, phrase: 'Quelle est l\'automobile la plus ancienne de la frise ?',
          options: ['la Daimler, en 1895', 'la Ford T, en 1908', 'la Renault 5, en 1972'], attendu: 'la Daimler, en 1895',
          explication: 'La Daimler de 1895 ouvre la frise.',
        },
        {
          id: 'aut-recente', type: 'choix', consigne: BLOC, phrase: 'Quelle est l\'automobile la plus récente de la frise ?',
          options: ['la Toyota Auris hybride, en 2010', 'la Citroën 2CV, en 1949', 'la Ford T, en 1908'], attendu: 'la Toyota Auris hybride, en 2010',
          explication: 'La Toyota Auris hybride de 2010 ferme la frise.',
        },
        {
          id: 'aut-principe', type: 'choix', consigne: BLOC, phrase: 'Quel principe technique ont en commun toutes les automobiles de cette lignée ?',
          options: ['le moteur à explosion', 'le moteur électrique seul', 'la traction par des chevaux'], attendu: 'le moteur à explosion',
          explication: 'C\'est la lignée des automobiles à moteur à explosion.',
        },
        {
          id: 'aut-besoin', type: 'choix', consigne: BLOC, phrase: 'À quel besoin répondent toutes les automobiles de la frise ?',
          options: ['se déplacer', 's\'éclairer', 'enfoncer des clous'], attendu: 'se déplacer',
          explication: 'Le même besoin, et le même principe technique : une lignée.',
        },
        {
          id: 'aut-hybride', type: 'choix', consigne: BLOC, phrase: 'Pourquoi la Toyota Auris hybride est-elle dans cette lignée ?',
          options: ['Elle garde un moteur à explosion, aidé par un moteur électrique', 'Elle roule seulement avec une batterie', 'Elle n\'a pas de moteur'],
          attendu: 'Elle garde un moteur à explosion, aidé par un moteur électrique',
          explication: 'Hybride : un moteur à explosion et un moteur électrique.',
        },
      ],
    },
  ],

  interro: {
    duree: 7,
    tirage: [
      { etape: 't1-ost', nombre: 2 },
      { etape: 't1-classer', nombre: 1 },
      { etape: 't2-naturel', nombre: 1 },
      { etape: 't2-usage', nombre: 2 },
      { etape: 't2-fonctions', nombre: 2 },
      { etape: 't2-principes', nombre: 2 },
      { etape: 't3-famille', nombre: 1 },
      { etape: 't3-lignee', nombre: 2 },
      { etape: 't3-autos', nombre: 2 },
    ],
  },
};
