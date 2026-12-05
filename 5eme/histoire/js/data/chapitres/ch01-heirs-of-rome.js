// Chapitre 1 — « Heirs of the Roman Empire: the Carolingian and the Byzantine
// Empires » (au programme français : Byzance et l'Europe carolingienne).
//
// Publié d'abord comme chapitre 4 de l'histoire SI (5eme/histoire-si), il
// vient du cours d'histoire ordinaire d'Antonin, pas de la section
// internationale : il a rejoint cette appli le 5 décembre 2026. Son
// identifiant (ch04) et ceux de ses questions (h4-…) n'ont pas changé, pour
// que la progression d'Antonin le suive.
//
// D'après les photos du cahier d'Antonin transmises par Denis : une
// introduction, « I – Byzantine empire » (Constantinople, sa richesse, le
// pouvoir politique), la partie sur les Francs (la dynastie mérovingienne, la
// formation de l'empire de Charlemagne, la renaissance carolingienne, la
// montée des pouvoirs locaux), et la fiche d'exercices : la carte de
// Constantinople (Doc 1), le récit du couronnement de Charlemagne tiré du
// Liber Pontificalis (Doc 2), et la méthode pour présenter un document
// (nature, author, date, source, theme). Denis : il n'y a pas d'autre carte
// ni d'autre étude de cas.
//
// La liste de révision du professeur : présenter un document et y relever des
// informations, expliquer avec le vocabulaire et des exemples, lire une
// carte, connaître précisément les définitions (theocracy, despotic,
// basileus, dynasty). D'où une étape par document, des définitions à
// retrouver, et un écrit par séance.
//
// Là où le cours s'écarte des historiens, l'appli suit le cours, puisque
// c'est lui qui est évalué, et la question dit « according to your course » :
//   - la dynastie mérovingienne s'arrête en 750 (Pépin le Bref dépose
//     Childéric III en 751, Britannica) : 751 vaut « presque » ;
//   - l'empire est partagé entre les petits-fils « après la mort de
//     Charlemagne » (après celle de son fils Louis le Pieux, au traité de
//     Verdun en 843) : la fiche le dit, aucune question n'en dépend.
// La carte et le texte du couronnement sont décrits, pas reproduits ; la
// fiche résume le cours en notes, en anglais, sans le recopier.
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';
const CARTE = 'D\'après la carte de Constantinople (Doc 1) :';
const DOC2 = 'D\'après le récit du couronnement (Doc 2) :';
const ORDRE = 'Remets ces événements dans l\'ordre, du plus ancien au plus récent :';

export default {
  id: 'ch04',
  numero: 1,
  titre: 'Heirs of the Roman Empire',
  detail: 'The Byzantine Empire · Constantinople (Doc 1) · The Franks and Charlemagne · The coronation (Doc 2) · The Carolingian Renaissance',

  profilMerlin: 'Élève de 5e en section internationale : il suit l\'histoire en anglais. Chapitre en cours : « Heirs of the Roman '
    + 'Empire: the Carolingian and the Byzantine Empires ». Introduction : après une grande expansion du Ier au IIIe siècle, '
    + 'l\'Empire romain entre en crise ; les attaques barbares successives montrent qu\'il ne peut plus assurer sa défense ; les '
    + 'empereurs, remplacés les uns après les autres, ne peuvent mettre fin au chaos politique ; en 395 l\'empire est divisé en '
    + 'deux : l\'Empire romain d\'Occident (trône à Rome) et l\'Empire romain d\'Orient (trône à Constantinople) ; l\'Empire '
    + 'd\'Occident s\'effondre. I. Byzantine Empire. 1. Constantinople : en 330, l\'empereur Constantin transfère la capitale à '
    + 'Byzance, renommée Constantinople ; les institutions (les tribunaux, le palais de l\'empereur) y sont transférées, elle '
    + 'devient le nouveau centre du pouvoir ; en 395 elle devient la capitale de l\'Empire romain d\'Orient. 2. Wealth : '
    + 'Constantinople occupe une position privilégiée sur les routes commerciales terrestres reliant l\'Europe, l\'Asie et '
    + 'l\'Afrique ; la production agricole et l\'artisanat y sont bien plus importants qu\'en Occident ; elle devient vite la '
    + 'ville la plus importante d\'Europe. 3. Political power : une théocratie (theocracy : gouvernement fondé sur la religion), '
    + 'car le basileus se dit le représentant de Dieu sur terre ; un gouvernement despotique (despotic : pouvoir centralisé et '
    + 'entièrement contrôlé par l\'empereur) ; basileus est le mot grec pour « roi », titre de l\'empereur romain d\'Orient. '
    + 'Doc 1, carte de Constantinople : entre l\'Europe et l\'Asie, le détroit du Bosphore, la mer de Marmara, la Corne d\'Or ; '
    + 'muraille de Constantin (330), muraille de Théodose (413) ; influence romaine : l\'Hippodrome, le palais impérial, le '
    + 'Sénat, l\'aqueduc, les forums ; influence grecque : l\'acropole grecque ; influence chrétienne : Sainte-Sophie (Hagia '
    + 'Sophia) et les églises. II. Les Francs. 1. Merovingian dynasty (476-750 selon le cours) : après la chute de Rome, le '
    + 'royaume des Francs devient une grande puissance sous Clovis Ier ; sa dynastie règne jusqu\'en 750 (selon le cours ; les '
    + 'historiens disent 751, juste aussi), quand Pépin III le Bref dépose le dernier roi mérovingien ; une dynastie est une '
    + 'lignée de rois qui gouvernent un territoire. 2. Formation of Charlemagne\'s Empire : Charles, roi des Francs, voit son '
    + 'royaume comme l\'héritier de l\'Empire romain et veut restaurer la gloire des Romains ; pour être reconnu empereur romain, '
    + 'il fait une alliance solide avec l\'Église catholique et travaille à l\'expansion du christianisme ; en 800, le pape '
    + 'Léon III le couronne empereur : Charlemagne. Doc 2 : une notice biographique sur le pape Léon III, tirée du Liber '
    + 'Pontificalis (Livre des papes), 800, auteur non nommé ; le jour de Noël, dans la basilique Saint-Pierre de Rome, le pape '
    + 'couronne le roi Charles ; les Romains l\'acclament « très pieux Auguste », grand et pacifique empereur ; le pape oint '
    + 'Charles et son fils Louis d\'huile sainte ; sens : un nouvel Empire romain d\'Occident, allié à l\'Église. Méthode pour '
    + 'présenter un document : nature (le type de document), author (qui l\'a écrit), date, source (d\'où il vient), theme (de '
    + 'quoi il parle). 3. Carolingian Renaissance (800-814 selon le cours) : Charlemagne conquiert les terres voisines, '
    + 'centralise le pouvoir, nomme des nobles locaux (comtes, évêques) ses conseillers, sous son autorité directe ; il '
    + 'développe l\'éducation des jeunes garçons et fait du latin la langue officielle ; le christianisme est imposé, les '
    + 'populations converties ; la productivité et le commerce augmentent nettement. 4. Growth of local powers : après la mort '
    + 'de Charlemagne, son empire est partagé entre ses petits-fils, qui ne s\'entendent pas sur sa succession (selon le cours ; '
    + 'le partage date du traité de Verdun en 843, après la mort de Louis le Pieux : juste aussi, pas exigé) ; le pouvoir se '
    + 'fragmente, les nobles locaux deviennent de plus en plus puissants ; avec l\'extension du travail servile (slave labour), '
    + 'c\'est la base de la féodalité.',

  seances: [
    { numero: 1, partie: 'Introduction and I', titre: 'The Byzantine Empire' },
    { numero: 2, partie: 'II – 1 and 2', titre: 'From the Franks to Charlemagne' },
    { numero: 3, partie: 'II – 3 and 4', titre: 'The Carolingian Renaissance, and after' },
  ],

  etapes: [
    // ═══ Séance 1 — The Byzantine Empire ════════════════════════════════════

    {
      id: 'ch04-mots-byzance',
      seance: 1,
      titre: 'Key words',
      sousTitre: 'Le vocabulaire de l\'Empire romain et de Byzance',
      duree: 3,
      fiche: [
        {
          type: 'vocabulaire',
          titre: 'Key words',
          mots: [
            { en: 'an heir', fr: 'un héritier' },
            { en: 'barbarian attacks', fr: 'les attaques barbares' },
            { en: 'to split (split, split)', fr: 'diviser, partager' },
            { en: 'the throne', fr: 'le trône' },
            { en: 'the capital', fr: 'la capitale' },
            { en: 'trade routes', fr: 'les routes commerciales' },
            { en: 'craftsmanship', fr: 'l\'artisanat' },
            { en: 'wealth', fr: 'la richesse' },
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**heir** se prononce comme *air* : le *h* ne se prononce pas. *The heirs of the Roman Empire* = les héritiers de l\'Empire romain.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-t-heir', type: 'terme', fr: 'un héritier', attendu: 'heir', accepte: ['an heir', 'heirs', 'a heir'],
          pieges: [
            { si: 'air', resultat: 'presque', message: 'Ça se prononce pareil, mais ça s\'écrit heir, avec un h muet.' },
            { si: 'hair', resultat: 'presque', message: 'Hair, ce sont les cheveux ! L\'héritier : heir, avec un e (et le h ne se prononce pas).' },
          ],
        },
        {
          id: 'h4-t-barbarians', type: 'terme', fr: 'les attaques barbares', attendu: 'barbarian attacks',
          accepte: ['barbarian attack', 'barbarians attacks', 'barbarian invasions', 'the barbarian attacks', 'barbarian raids'],
        },
        { id: 'h4-t-split', type: 'terme', fr: 'diviser, partager', attendu: 'split', accepte: ['to split', 'divide', 'to divide', 'split in two', 'split up', 'to split up'] },
        { id: 'h4-t-throne', type: 'terme', fr: 'le trône', attendu: 'throne', accepte: ['the throne'] },
        {
          id: 'h4-t-capital', type: 'terme', fr: 'la capitale', attendu: 'capital', accepte: ['the capital', 'capital city'],
          pieges: [{ si: ['capitol'], resultat: 'presque', message: 'Capitol, c\'est un bâtiment (le Capitole). La ville : capital, avec un a.' }],
        },
        { id: 'h4-t-trade', type: 'terme', fr: 'les routes commerciales', attendu: 'trade routes', accepte: ['trade route', 'commercial routes', 'trading routes', 'overland trade routes'] },
        {
          id: 'h4-t-craft', type: 'terme', fr: 'l\'artisanat', attendu: 'craftsmanship', accepte: ['crafts', 'craft', 'handicraft', 'handicrafts'],
        },
        { id: 'h4-t-wealth', type: 'terme', fr: 'la richesse', attendu: 'wealth', accepte: ['riches', 'richness'] },
      ],
    },

    {
      id: 'ch04-constantinople',
      seance: 1,
      titre: 'From Rome to Constantinople',
      sousTitre: 'Introduction · I – 1. Constantinople · 2. Its wealth',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'Introduction — a crisis, then a split',
          lignes: [
            'After a great **expansion** (1st–3rd century), the Roman Empire faces a **major crisis**.',
            'The **barbarian attacks** show that the empire can no longer **defend** itself; **emperors are replaced one after the other** and cannot end the **political chaos**.',
            '**395**: the empire is **split in two** — the **Western** Roman Empire (throne in **Rome**) and the **Eastern** Roman Empire (throne in **Constantinople**). The Western empire later **collapses**.',
          ],
        },
        {
          type: 'regle',
          titre: '1. Constantinople',
          lignes: [
            '**330**: the emperor **Constantine** moves the capital to the city of **Byzantium** and renames it **Constantinople**.',
            'The Roman **institutions** move there too — the **tribunals**, the **emperor\'s palace**: it becomes the **new centre of power**.',
            '**395**: Constantinople becomes the **capital of the Eastern Roman Empire**.',
          ],
        },
        {
          type: 'regle',
          titre: '2. The wealth of the Byzantine Empire',
          lignes: [
            'A **privileged position** on the **overland trade routes** linking **Europe, Asia and Africa**.',
            '**Agriculture** and **craftsmanship** produce much more than in the Western empire.',
            'Constantinople soon becomes **the most important city in Europe**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**330** = Constantinople (Constantine) ; **395** = the split in two. Byzantium, Constantinople, Istanbul : la même ville, trois noms.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-crisis', type: 'choix', consigne: BLOC, phrase: 'After its great expansion between the 1st and the 3rd century, the Roman Empire…',
          options: ['started to face a major crisis', 'kept growing for five more centuries', 'had no more enemies'],
          attendu: 'started to face a major crisis',
          explication: 'A major crisis: barbarian attacks and political chaos.',
        },
        {
          id: 'h4-barbarians', type: 'choix', consigne: BLOC, phrase: 'What did the successive barbarian attacks show?',
          options: ['The empire was no longer able to defend itself', 'The empire had too many soldiers', 'The barbarians were afraid of Rome'],
          attendu: 'The empire was no longer able to defend itself',
          explication: 'The empire was incapable of guaranteeing its defences.',
        },
        {
          id: 'h4-chaos', type: 'choix', consigne: BLOC, phrase: 'Why could the emperors not end the political chaos?',
          options: ['They were replaced one after the other', 'They ruled for too long', 'There was no emperor any more'],
          attendu: 'They were replaced one after the other',
          explication: 'Emperors followed one another quickly: none of them could restore order.',
        },
        {
          id: 'h4-395', type: 'reponse', question: 'In which year was the Roman Empire split in two?',
          attendu: '395', accepte: ['in 395', 'AD 395', '395 AD', 'in AD 395', 'in 395 AD'],
          explication: '395: the Western and the Eastern Roman Empires.',
          pieges: [{ si: ['330', 'in 330'], message: '330, c\'est Constantinople, la nouvelle capitale. La division en deux : 395.' }],
        },
        {
          id: 'h4-thrones', type: 'choix', consigne: BLOC, phrase: 'According to your course, where were the two thrones after the split?',
          options: ['West: Rome — East: Constantinople', 'West: Constantinople — East: Rome', 'West: Rome — East: Athens'],
          attendu: 'West: Rome — East: Constantinople',
          explication: 'The Western Roman Empire in Rome, the Eastern Roman Empire in Constantinople.',
        },
        {
          id: 'h4-330', type: 'reponse', question: 'In which year did Constantine move the capital of the empire to Byzantium?',
          attendu: '330', accepte: ['in 330', 'AD 330', '330 AD', 'in AD 330', 'in 330 AD'],
          explication: '330: Byzantium becomes Constantinople.',
          pieges: [{ si: ['395', 'in 395'], message: '395, c\'est la division de l\'empire en deux. Constantinople : 330.' }],
        },
        {
          id: 'h4-renamed', type: 'reponse', question: 'What new name did Constantine give to the city of Byzantium?',
          attendu: 'Constantinople', accepte: ['Constantinopolis'],
          explication: 'Constantinople: the city of Constantine.',
          pieges: [{ si: ['Istanbul'], message: 'Istanbul, c\'est son nom aujourd\'hui. En 330, Constantine l\'appelle Constantinople.' }],
        },
        {
          id: 'h4-institutions', type: 'choix', consigne: BLOC, phrase: 'Which Roman institutions were moved to Constantinople?',
          options: ['The tribunals and the emperor\'s palace', 'The Pope and the Church of Rome', 'The barbarian kingdoms'],
          attendu: 'The tribunals and the emperor\'s palace',
          explication: 'Constantinople became the new centre of power.',
        },
        {
          id: 'h4-collapse', type: 'choix', consigne: BLOC, phrase: 'What happened to the Western Roman Empire?',
          options: ['It collapsed', 'It conquered the Eastern Empire', 'It moved its throne to Constantinople'],
          attendu: 'It collapsed',
          explication: 'The Western empire collapsed; the Eastern empire, the Byzantine Empire, lived on.',
        },
        {
          id: 'h4-trade', type: 'choix', consigne: BLOC, phrase: 'Why was Constantinople so rich? It had a privileged position on…',
          options: ['the overland trade routes linking Europe, Asia and Africa', 'the sea routes to America', 'the river Rhine, in the kingdom of the Franks'],
          attendu: 'the overland trade routes linking Europe, Asia and Africa',
          explication: 'At the crossroads of three continents.',
        },
        {
          id: 'h4-production', type: 'choix', consigne: BLOC, phrase: 'Compared with the Western empire, agriculture and craftsmanship in the Byzantine Empire produced…',
          options: ['much more', 'much less', 'exactly the same'],
          attendu: 'much more',
          explication: 'Much bigger production than in the West.',
        },
        {
          id: 'h4-city', type: 'choix', consigne: BLOC, phrase: 'Constantinople soon became…',
          options: ['the most important city in Europe', 'a small fishing village', 'the capital of the Franks'],
          attendu: 'the most important city in Europe',
          explication: 'Thanks to trade, agriculture and craftsmanship.',
        },
      ],
    },

    {
      id: 'ch04-pouvoir',
      seance: 1,
      titre: 'The political power',
      sousTitre: 'I – 3. Theocracy, despotic, basileus : trois définitions',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: '3. The political power — three definitions',
          lignes: [
            '**Theocracy**: a form of government **based on religion**. The Byzantine Empire is one, because the **basileus** claims to be **God\'s representative on earth**.',
            '**Despotic**: power is **centralised** and **entirely controlled by the emperor**.',
            '**Basileus**: the **Greek word for "king"** — the title of the **Eastern Roman emperor**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**Theocracy** dit d\'où vient le pouvoir (de Dieu, de la religion) ; **despotic** dit qui le tient (l\'empereur seul).',
          ],
        },
      ],
      items: [
        {
          id: 'h4-theocracy', type: 'reponse', question: 'What do we call a form of government based on religion?',
          attendu: 'theocracy', accepte: ['a theocracy', 'theocratic', 'theocratic government', 'a theocratic government'],
          explication: 'Theocracy: from the Greek theos, god, and kratos, power.',
          pieges: [
            { si: ['despotic', 'despotism', 'a despotic government'], message: 'Despotic : le pouvoir est entre les mains de l\'empereur seul. Fondé sur la religion : theocracy.' },
            { si: ['theocratie', 'théocratie'], resultat: 'presque', message: 'C\'est le mot français. En anglais : theocracy.' },
          ],
        },
        {
          id: 'h4-theocracy-why', type: 'choix', consigne: BLOC, phrase: 'Why is the Byzantine Empire considered a theocracy?',
          options: ['The basileus claimed to be God\'s representative on earth', 'The people elected the emperor', 'The emperor shared his power with the Senate'],
          attendu: 'The basileus claimed to be God\'s representative on earth',
          explication: 'His power came from God: a government based on religion.',
        },
        {
          id: 'h4-despotic', type: 'reponse', question: 'Power was centralised and entirely controlled by the emperor: what kind of government was it?',
          attendu: 'despotic', accepte: ['a despotic government', 'despotic government', 'despotism', 'a despotism', 'despotic power', 'a despotic regime', 'despotic regime'],
          explication: 'Despotic: one man holds all the power.',
          pieges: [
            { si: ['theocracy', 'a theocracy'], message: 'Theocracy : un pouvoir fondé sur la religion. Tout le pouvoir aux mains de l\'empereur : despotic.' },
            { si: ['autocratic', 'autocracy', 'an autocracy'], resultat: 'presque', message: 'Les historiens disent aussi autocracy. Le mot du cours : despotic.' },
          ],
        },
        {
          id: 'h4-despotic-def', type: 'choix', consigne: BLOC, phrase: 'A despotic government means that…',
          options: ['power is centralised and entirely controlled by the emperor', 'power is shared between the emperor and the people', 'power belongs to the Church alone'],
          attendu: 'power is centralised and entirely controlled by the emperor',
          explication: 'The emperor alone decides.',
        },
        {
          id: 'h4-basileus', type: 'reponse', question: 'What was the title of the Eastern Roman emperor?',
          attendu: 'basileus', accepte: ['the basileus'],
          explication: 'Basileus: the Greek word for "king".',
          pieges: [{ si: ['emperor', 'the emperor', 'king'], resultat: 'presque', message: 'C\'est le sens, mais le cours demande son titre grec : basileus.' }],
        },
        {
          id: 'h4-basileus-mean', type: 'choix', consigne: BLOC, phrase: '"Basileus" is the Greek word for…',
          options: ['king', 'god', 'pope'],
          attendu: 'king',
          explication: 'The Byzantine emperors spoke Greek: their title was basileus, "king".',
        },
      ],
    },

    {
      id: 'ch04-carte',
      seance: 1,
      titre: 'Doc 1: the map of Constantinople',
      sousTitre: 'Lire une carte : où, quoi, quelles influences',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Read a map',
          lignes: [
            'First the **title**, then the **legend** (the key: what each colour and symbol means), the **scale** (here 0 — 2,000 m, to measure real distances), the **orientation**.',
          ],
        },
        {
          type: 'regle',
          titre: 'Doc 1 — Constantinople',
          lignes: [
            'Where: between **Europe** and **Asia**, on the **Bosphorus strait** (détroit du Bosphore), with the **Sea of Marmara** to the south and the **Golden Horn** (Corne d\'Or) to the north.',
            'Two walls: **Constantine\'s wall (330)** and, further west, **Theodosius\'s wall (413)**. Inside: forums, main streets, an aqueduct, ports.',
            '**Roman** influence: the **Hippodrome**, the **Imperial Palace**, the **Senate**, the **aqueduct**, the **forums**.',
            '**Greek** influence: the **Greek acropolis**.',
            '**Christian** influence: **Hagia Sophia** (Sainte-Sophie) and the **churches**.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-c-continents', type: 'choix', consigne: CARTE, phrase: 'Constantinople lies between two continents:',
          options: ['Europe and Asia', 'Europe and Africa', 'Asia and Africa'],
          attendu: 'Europe and Asia',
          explication: 'Europe to the west of the Bosphorus, Asia to the east.',
        },
        {
          id: 'h4-c-bosphorus', type: 'choix', consigne: CARTE, phrase: 'Which strait separates Europe from Asia?',
          options: ['The Bosphorus', 'The Golden Horn', 'The Sea of Marmara'],
          attendu: 'The Bosphorus',
          explication: 'The Bosphorus strait (détroit du Bosphore). The Golden Horn is to the north of the city, the Sea of Marmara to the south.',
        },
        {
          id: 'h4-c-330', type: 'choix', consigne: CARTE, phrase: 'Which wall dates from 330?',
          options: ['Constantine\'s wall', 'Theodosius\'s wall', 'The aqueduct'],
          attendu: 'Constantine\'s wall',
          explication: '330, the year Constantine made the city his capital. Theodosius\'s wall, further west: 413.',
        },
        {
          id: 'h4-c-413', type: 'reponse', question: 'Doc 1: when was Theodosius\'s wall built?',
          attendu: '413', accepte: ['in 413', 'AD 413', '413 AD', 'in AD 413', 'in 413 AD'],
          explication: 'In 413, further west than Constantine\'s wall (330): the city had grown.',
          pieges: [{ si: ['330', 'in 330'], message: '330, c\'est la muraille de Constantin. Celle de Théodose : 413.' }],
        },
        {
          id: 'h4-c-roman', type: 'choix', consigne: CARTE, phrase: 'Which places show Roman influence?',
          options: ['The Hippodrome, the Imperial Palace, the Senate, the aqueduct and the forums', 'The Greek acropolis', 'Hagia Sophia and the churches'],
          attendu: 'The Hippodrome, the Imperial Palace, the Senate, the aqueduct and the forums',
          explication: 'Places of Roman power, games and city life.',
        },
        {
          id: 'h4-c-greek', type: 'choix', consigne: CARTE, phrase: 'Which place shows Greek influence?',
          options: ['The Greek acropolis', 'The aqueduct', 'Hagia Sophia'],
          attendu: 'The Greek acropolis',
          explication: 'Byzantium was a Greek city before it became Constantinople.',
        },
        {
          id: 'h4-c-christian', type: 'choix', consigne: CARTE, phrase: 'Which places show Christian influence?',
          options: ['Hagia Sophia and the churches', 'The forums', 'The Hippodrome'],
          attendu: 'Hagia Sophia and the churches',
          explication: 'Hagia Sophia (Sainte-Sophie), the great church of Constantinople, and the main churches.',
        },
        {
          id: 'h4-c-hagia', type: 'reponse', question: 'Doc 1: what is the name of the great church next to the Imperial Palace?',
          attendu: 'Hagia Sophia', accepte: ['Sainte-Sophie', 'Sainte Sophie', 'Saint Sophia', 'Saint-Sophia', 'Haghia Sophia', 'Santa Sophia', 'St Sophia', 'Hagia Sofia'],
          explication: 'Hagia Sophia — Sainte-Sophie on the map.',
        },
        {
          id: 'h4-c-legend', type: 'choix', consigne: BLOC, phrase: 'On a map, what tells you what each colour and symbol means?',
          options: ['The legend (the key)', 'The scale', 'The title'],
          attendu: 'The legend (the key)',
          explication: 'The legend, or key. Here: walls and gates, main streets, aqueduct, forums, monuments, churches.',
        },
        {
          id: 'h4-c-scale', type: 'choix', consigne: BLOC, phrase: 'What is the scale (0 — 2,000 m) for?',
          options: ['Measuring real distances on the map', 'Knowing when the map was made', 'Finding the main churches'],
          attendu: 'Measuring real distances on the map',
          explication: 'The bar shows how long 2,000 metres are on the map.',
        },
      ],
    },

    {
      id: 'ch04-ecrire-byzance',
      seance: 1,
      titre: 'Write: Constantinople',
      sousTitre: 'Pourquoi c\'est la ville la plus importante d\'Europe',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Explain in three steps',
          lignes: [
            '**A capital**: in 330 Constantine moves the capital and the institutions to Byzantium, renamed Constantinople; in 395 it becomes the capital of the Eastern Roman Empire.',
            '**Wealth**: trade routes linking Europe, Asia and Africa; much more agriculture and craftsmanship than in the West.',
            '**Power**: the basileus, God\'s representative on earth — a theocracy, and a despotic government.',
            'Useful words: *first, then, because, so, for example.*',
          ],
        },
      ],
      items: [
        {
          id: 'h4-w-constantinople', type: 'decrire', sujet: 'Constantinople: how it became a capital, why it was so rich, and who ruled it', emoji: '🏛️',
          indices: ['330', 'Constantine', 'institutions', '395', 'Eastern Roman Empire', 'trade routes', 'Europe, Asia and Africa', 'craftsmanship', 'basileus'],
          consigne: 'En anglais, écris trois ou quatre phrases : la capitale (avec une date), la richesse (avec un exemple), le pouvoir de l\'empereur.',
          titreModele: 'An example',
          modele: 'In 330, the emperor Constantine moved the capital of the Roman Empire to Byzantium and renamed it Constantinople; the tribunals and the emperor\'s palace moved there too. In 395, it became the capital of the Eastern Roman Empire. The city was very rich because it was on the trade routes linking Europe, Asia and Africa, and its agriculture and craftsmanship produced much more than in the West. Its emperor, the basileus, claimed to be God\'s representative on earth: it was a theocracy.',
          criteres: [
            { id: 'capitale', texte: 'La capitale : Constantin y transfère la capitale et les institutions en 330 (Byzance devient Constantinople), ou elle devient la capitale de l\'Empire d\'Orient en 395' },
            { id: 'richesse', texte: 'La richesse : les routes commerciales entre l\'Europe, l\'Asie et l\'Afrique, ou une agriculture et un artisanat plus productifs qu\'en Occident' },
            { id: 'pouvoir', texte: 'Le pouvoir : le basileus, représentant de Dieu sur terre (une théocratie), ou un pouvoir despotique' },
          ],
        },
      ],
    },

    // ═══ Séance 2 — From the Franks to Charlemagne ══════════════════════════

    {
      id: 'ch04-mots-francs',
      seance: 2,
      titre: 'Key words',
      sousTitre: 'Le vocabulaire des Francs et du couronnement',
      duree: 3,
      fiche: [
        {
          type: 'vocabulaire',
          titre: 'Key words',
          mots: [
            { en: 'the Franks', fr: 'les Francs' },
            { en: 'a dynasty', fr: 'une dynastie' },
            { en: 'to depose', fr: 'déposer (un roi)' },
            { en: 'the Pope', fr: 'le pape' },
            { en: 'to crown', fr: 'couronner' },
            { en: 'a coronation', fr: 'un couronnement, un sacre' },
            { en: 'Christianity', fr: 'le christianisme' },
            { en: 'the Catholic Church', fr: 'l\'Église catholique' },
          ],
        },
      ],
      items: [
        { id: 'h4-t-franks', type: 'terme', fr: 'les Francs', attendu: 'the Franks', accepte: ['Franks', 'the Frank'] },
        { id: 'h4-t-dynasty', type: 'terme', fr: 'une dynastie', attendu: 'dynasty', accepte: ['a dynasty'] },
        { id: 'h4-t-depose', type: 'terme', fr: 'déposer (un roi)', attendu: 'depose', accepte: ['to depose', 'deposed', 'overthrow', 'to overthrow', 'dethrone', 'to dethrone'] },
        { id: 'h4-t-pope', type: 'terme', fr: 'le pape', attendu: 'the Pope', accepte: ['Pope', 'a pope'] },
        {
          id: 'h4-t-crown', type: 'terme', fr: 'couronner', attendu: 'crown', accepte: ['to crown', 'crowned'],
          pieges: [{ si: ['coronation'], resultat: 'presque', message: 'Coronation, c\'est le nom (le couronnement). Le verbe : to crown.' }],
        },
        {
          id: 'h4-t-coronation', type: 'terme', fr: 'un couronnement, un sacre', attendu: 'coronation', accepte: ['a coronation', 'the coronation', 'crowning', 'consecration'],
          pieges: [{ si: ['crown', 'a crown'], message: 'A crown, c\'est la couronne (l\'objet), ou le verbe couronner. Le couronnement : a coronation.' }],
        },
        {
          id: 'h4-t-christianity', type: 'terme', fr: 'le christianisme', attendu: 'Christianity', accepte: ['the Christian religion'],
          pieges: [{ si: ['christianism', 'christianisme'], resultat: 'presque', message: 'C\'est calqué sur le français. En anglais : Christianity.' }],
        },
        { id: 'h4-t-church', type: 'terme', fr: 'l\'Église catholique', attendu: 'the Catholic Church', accepte: ['Catholic Church', 'the Church', 'the catholic church'] },
      ],
    },

    {
      id: 'ch04-charlemagne',
      seance: 2,
      titre: 'The Merovingians and Charlemagne',
      sousTitre: 'II – 1. The Merovingian dynasty · 2. Charlemagne\'s Empire',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: '1. The Merovingian dynasty (476–750, according to your course)',
          lignes: [
            'After the **fall of Rome**, the **kingdom of the Franks** grows into a big power under **Clovis I**.',
            'His **dynasty** rules until **750**, when **Pippin III the Short** deposes the **last Merovingian king**. (Historians usually say **751**: your course says 750.)',
            'A **dynasty** is a **lineage of kings who rule a territory**.',
          ],
        },
        {
          type: 'regle',
          titre: '2. The formation of Charlemagne\'s Empire',
          lignes: [
            '**Charles, King of the Franks**, sees his kingdom as the **heir of the Roman Empire**: he wants to **restore the glory of the Romans**.',
            'To be recognised as a **Roman Emperor**, he makes a **solid alliance with the Catholic Church** and works for the **expansion of Christianity**.',
            '**800**: **Pope Leo III** crowns him **emperor** — **Charlemagne**, Charles the Great.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            'Trois rois, trois rôles : **Clovis I** fait des Francs une grande puissance ; **Pippin III the Short** dépose le dernier Mérovingien ; **Charlemagne** est couronné empereur en 800.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-dynasty-def', type: 'choix', consigne: BLOC, phrase: 'What is a dynasty?',
          options: ['A lineage of kings who rule a territory', 'A form of government based on religion', 'A council of nobles who elect the king'],
          attendu: 'A lineage of kings who rule a territory',
          explication: 'The Merovingians, then the Carolingians, are dynasties.',
        },
        {
          id: 'h4-clovis', type: 'reponse', question: 'Under which king did the kingdom of the Franks become a big power?',
          attendu: 'Clovis I', accepte: ['Clovis', 'King Clovis', 'King Clovis I', 'Clovis the First', 'Clovis 1st', 'Clovis Ier', 'Clovis 1er'],
          explication: 'Clovis I, the first great Merovingian king.',
          pieges: [
            { si: ['Charlemagne', 'Charles'], message: 'Charlemagne vient bien plus tard (couronné en 800). La puissance des Francs commence avec Clovis I.' },
            { si: ['Pippin III', 'Pippin', 'Pippin the Short', 'Pepin'], message: 'Pippin III dépose le dernier Mérovingien. Celui qui fait des Francs une grande puissance : Clovis I.' },
          ],
        },
        {
          id: 'h4-750', type: 'reponse', question: 'According to your course, the Merovingian dynasty ruled from 476 until which year?',
          attendu: '750', accepte: ['in 750', 'until 750', '750 AD', 'AD 750', 'in AD 750', 'in 750 AD'],
          explication: '750, according to your course, when Pippin III the Short deposed the last Merovingian king.',
          pieges: [
            { si: ['751', 'in 751', 'until 751'], resultat: 'presque', message: 'Les historiens disent 751, mais ton cours dit 750 : au contrôle, écris 750.' },
            { si: ['800', 'in 800'], message: '800, c\'est le couronnement de Charlemagne. Les Mérovingiens s\'arrêtent avant : 750.' },
          ],
        },
        {
          id: 'h4-pippin', type: 'choix', consigne: BLOC, phrase: 'Who deposed the last Merovingian king?',
          options: ['Pippin III the Short', 'Clovis I', 'Pope Leo III'],
          attendu: 'Pippin III the Short',
          explication: 'Pippin III the Short, Charlemagne\'s father, began the Carolingian dynasty.',
        },
        {
          id: 'h4-heir', type: 'choix', consigne: BLOC, phrase: 'How did Charles, King of the Franks, see his kingdom?',
          options: ['As the heir of the Roman Empire', 'As a province of the Byzantine Empire', 'As a small kingdom with no ambitions'],
          attendu: 'As the heir of the Roman Empire',
          explication: 'He wanted to restore the glory of the Romans.',
        },
        {
          id: 'h4-alliance', type: 'choix', consigne: BLOC, phrase: 'To be recognised as a Roman Emperor, what did Charles do?',
          options: ['He made a solid alliance with the Catholic Church and spread Christianity', 'He moved his capital to Constantinople', 'He gave his kingdom to the Pope'],
          attendu: 'He made a solid alliance with the Catholic Church and spread Christianity',
          explication: 'The Church\'s support made him a Roman Emperor.',
        },
        {
          id: 'h4-800', type: 'reponse', question: 'In which year was Charles crowned emperor?',
          attendu: '800', accepte: ['in 800', 'AD 800', '800 AD', 'in AD 800', '25 December 800', 'Christmas 800', 'on Christmas Day 800', 'in 800 AD', 'Christmas Day 800', 'on 25 December 800', 'December 25, 800'],
          explication: '800, on Christmas Day, in Rome.',
          pieges: [
            { si: ['814', 'in 814'], message: '814, c\'est la mort de Charlemagne (la fin de la renaissance carolingienne, d\'après ton cours). Le couronnement : 800.' },
            { si: ['750', 'in 750'], message: '750, c\'est la fin des Mérovingiens. Le couronnement : 800.' },
          ],
        },
        {
          id: 'h4-leo', type: 'reponse', question: 'Which Pope crowned Charles emperor in 800?',
          attendu: 'Leo III', accepte: ['Pope Leo III', 'Leo', 'Pope Leo', 'Leo the Third', 'Pope Leo the Third', 'Leo 3rd', 'Léon III'],
          explication: 'Pope Leo III, in the Basilica of Saint Peter in Rome.',
        },
      ],
    },

    {
      id: 'ch04-doc2',
      seance: 2,
      titre: 'Doc 2: present a document',
      sousTitre: 'Nature, author, date, source, theme — et le couronnement',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'Present a document: five things',
          lignes: [
            '**Nature**: what type of document it is (a text, a map, a painting…).',
            '**Author**: who wrote it. **Date**: when. **Source**: where it comes from. **Theme**: what it talks about.',
          ],
        },
        {
          type: 'regle',
          titre: 'Doc 2 — The imperial coronation of Charlemagne',
          lignes: [
            '**Nature**: a **biographical note** on Pope Leo III (a text). **Source**: the ***Liber Pontificalis*** (the **Book of the Popes**). **Date**: **800**. **Author**: **not named**. **Theme**: the **imperial coronation of Charlemagne**.',
            'What it tells: on **Christmas Day**, in the **Basilica of Saint Peter in Rome**, **Pope Leo III** crowns King Charles; the Romans acclaim him as **"Augustus"**, a great and peaceful **emperor**; the Pope anoints Charles and his son with **holy oil**.',
            'Its meaning: Charlemagne becomes **emperor** — a **new Western Roman Empire**, allied with the **Church**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            'Le texte parle du pape Léon III, mais il n\'est pas **de** lui : c\'est une notice **sur** sa vie, dans le Livre des papes. Son auteur n\'est pas nommé.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-d-source-def', type: 'choix', consigne: BLOC, phrase: 'To present a document, its "source" is…',
          options: ['where it comes from', 'what it talks about', 'who wrote it'],
          attendu: 'where it comes from',
          explication: 'Source: where it comes from. Theme: what it talks about. Author: who wrote it.',
        },
        {
          id: 'h4-d-theme-def', type: 'choix', consigne: BLOC, phrase: 'The "theme" of a document is…',
          options: ['what it talks about', 'where it comes from', 'what type of document it is'],
          attendu: 'what it talks about',
          explication: 'Theme: what it talks about.',
        },
        {
          id: 'h4-d-nature-def', type: 'choix', consigne: BLOC, phrase: 'The "nature" of a document is…',
          options: ['what type of document it is', 'who wrote it', 'when it was written'],
          attendu: 'what type of document it is',
          explication: 'Nature: what type of document — a text, a map, a painting…',
        },
        {
          id: 'h4-d-nature', type: 'choix', consigne: DOC2, phrase: 'What is the nature of the document?',
          options: ['A biographical note (a text)', 'A map', 'A painting'],
          attendu: 'A biographical note (a text)',
          explication: 'A biographical note on Pope Leo III.',
        },
        {
          id: 'h4-d-source', type: 'reponse', question: 'Doc 2: what is the source of the document?',
          attendu: 'Liber Pontificalis', accepte: ['the Liber Pontificalis', 'Book of the Popes', 'the Book of the Popes', 'Liber Pontificalis (Book of the Popes)', 'Livre des papes'],
          explication: 'The Liber Pontificalis, the Book of the Popes.',
        },
        {
          id: 'h4-d-date', type: 'reponse', question: 'Doc 2: what is the date of the document?',
          attendu: '800', accepte: ['in 800', 'AD 800', '800 AD', 'in AD 800', 'in 800 AD', 'Christmas Day 800', 'on Christmas Day 800', '25 December 800', 'on 25 December 800', 'December 25, 800', 'Christmas 800'],
          explication: '800, the year of the coronation.',
        },
        {
          id: 'h4-d-author', type: 'choix', consigne: DOC2, phrase: 'Who is the author of the document?',
          options: ['The author is not named', 'Charlemagne', 'Pope Leo III'],
          attendu: 'The author is not named',
          explication: 'It is a note ABOUT Pope Leo III, in the Book of the Popes; its author is not named.',
        },
        {
          id: 'h4-d-theme', type: 'choix', consigne: DOC2, phrase: 'What is the theme of the document?',
          options: ['The imperial coronation of Charlemagne', 'The founding of Constantinople', 'The death of Clovis'],
          attendu: 'The imperial coronation of Charlemagne',
          explication: 'Its title says it: the imperial coronation of Charlemagne.',
        },
        {
          id: 'h4-d-where', type: 'reponse', question: 'Doc 2: where was Charlemagne crowned?',
          attendu: 'in the Basilica of Saint Peter in Rome',
          accepte: ['the Basilica of Saint Peter in Rome', 'Basilica of Saint Peter', 'the Basilica of Saint Peter', 'Saint Peter\'s Basilica', 'St Peter\'s Basilica',
            'St. Peter\'s Basilica', 'Saint Peter\'s Basilica in Rome', 'St Peter\'s Basilica in Rome', 'in Saint Peter\'s Basilica', 'in Rome', 'Rome',
            'in the Basilica of Saint Peter', 'Saint Peter in Rome', 'basilica of St Peter', 'in the basilica of St Peter in Rome',
            'Basilica of Saint Peter, Rome', 'St Peter\'s Basilica, Rome', 'In Rome, in the Basilica of Saint Peter', 'at Saint Peter\'s Basilica in Rome',
            'at St Peter\'s Basilica in Rome', 'Saint Peter\'s', 'in St Peter\'s', 'in Saint Peter\'s', 'St Peter\'s in Rome'],
          explication: 'In the Basilica of Saint Peter, in Rome.',
          pieges: [
            { si: ['Constantinople', 'in Constantinople'], message: 'Constantinople, c\'est la capitale de l\'empereur d\'Orient. Charlemagne est couronné à Rome, dans la basilique Saint-Pierre.' },
            { si: ['basilique Saint-Pierre', 'la basilique Saint-Pierre', 'basilique Saint-Pierre de Rome'], resultat: 'presque', message: 'C\'est ça, mais en anglais : in the Basilica of Saint Peter, in Rome.' },
          ],
        },
        {
          id: 'h4-d-when', type: 'choix', consigne: DOC2, phrase: 'On which day was Charlemagne crowned?',
          options: ['On Christmas Day (the Nativity)', 'On Easter Day', 'On New Year\'s Day'],
          attendu: 'On Christmas Day (the Nativity)',
          explication: '"On the day of the Nativity of our Lord": Christmas Day, 800.',
        },
        {
          id: 'h4-d-augustus', type: 'choix', consigne: DOC2, phrase: 'How did the Romans acclaim Charles?',
          options: ['As "Augustus", a great and peaceful emperor', 'As "Basileus", king of the Greeks', 'As the new Pope'],
          attendu: 'As "Augustus", a great and peaceful emperor',
          explication: 'Augustus: the title of the Roman emperors, since the first of them.',
        },
        {
          id: 'h4-d-meaning', type: 'choix', consigne: DOC2, phrase: 'What is the meaning of this coronation?',
          options: ['Charlemagne becomes emperor: a new Western Roman Empire, allied with the Church', 'Charlemagne becomes the new Pope', 'The basileus gives his throne to Charlemagne'],
          attendu: 'Charlemagne becomes emperor: a new Western Roman Empire, allied with the Church',
          explication: 'The Western Roman Empire is back, with the Pope\'s blessing.',
        },
      ],
    },

    {
      id: 'ch04-ecrire-doc2',
      seance: 2,
      titre: 'Write: present Doc 2',
      sousTitre: 'Présenter le document, puis l\'expliquer',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Present, then explain',
          lignes: [
            '**Present**: *This document is a biographical note on Pope Leo III, taken from the Liber Pontificalis (the Book of the Popes). It dates from 800; its author is not named. Its theme is the imperial coronation of Charlemagne.*',
            '**Explain**: by whom, where, when — and what it means.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-w-doc2', type: 'decrire', sujet: 'Present Doc 2, then explain: by whom, where and when was Charlemagne crowned, and what does it mean?', emoji: '👑',
          indices: ['nature', 'author', 'date', 'source', 'theme', 'Liber Pontificalis', 'Pope Leo III', 'Saint Peter', 'Christmas 800', 'Western Roman Empire'],
          consigne: 'En anglais, écris trois ou quatre phrases : présente le document (nature, auteur, date, source, thème), dis par qui, où et quand Charlemagne est couronné, puis ce que cela signifie.',
          titreModele: 'An example',
          modele: 'This document is a biographical note on Pope Leo III, taken from the Liber Pontificalis, the Book of the Popes; it dates from 800 and its author is not named. Its theme is the imperial coronation of Charlemagne. On Christmas Day 800, Pope Leo III crowned Charles in the Basilica of Saint Peter in Rome, and the Romans acclaimed him as Augustus and emperor. It means that Charlemagne became the emperor of a new Western Roman Empire, allied with the Church.',
          criteres: [
            { id: 'presentation', texte: 'La présentation : au moins trois des cinq éléments justes (nature : une notice biographique ; source : le Liber Pontificalis ; date : 800 ; auteur : non nommé, inconnu ou anonyme ; thème : le couronnement impérial de Charlemagne)' },
            { id: 'faits', texte: 'Par qui, où, quand : le pape Léon III, dans la basilique Saint-Pierre de Rome, en 800 (le jour de Noël)' },
            { id: 'sens', texte: 'Le sens : Charlemagne devient empereur, à la tête d\'un nouvel Empire romain d\'Occident (l\'alliance avec l\'Église n\'est pas exigée)' },
          ],
        },
      ],
    },

    // ═══ Séance 3 — The Carolingian Renaissance, and after ══════════════════

    {
      id: 'ch04-mots-renaissance',
      seance: 3,
      titre: 'Key words',
      sousTitre: 'Le vocabulaire de l\'empire carolingien',
      duree: 2,
      fiche: [
        {
          type: 'vocabulaire',
          titre: 'Key words',
          mots: [
            { en: 'counts', fr: 'les comtes' },
            { en: 'bishops', fr: 'les évêques' },
            { en: 'counsellors', fr: 'les conseillers' },
            { en: 'to convert', fr: 'convertir' },
            { en: 'local nobles', fr: 'les nobles locaux, les seigneurs' },
            { en: 'feudalism', fr: 'la féodalité' },
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**a count** = un comte (pas un compte !) ; **a counsellor** = un conseiller (*counselor* en anglais américain) ; *councillor*, un membre d\'un conseil, se prononce pareil.',
          ],
        },
      ],
      items: [
        { id: 'h4-t-counts', type: 'terme', fr: 'les comtes', attendu: 'counts', accepte: ['the counts', 'a count', 'count', 'earls'] },
        { id: 'h4-t-bishops', type: 'terme', fr: 'les évêques', attendu: 'bishops', accepte: ['the bishops', 'a bishop', 'bishop'] },
        { id: 'h4-t-counsellors', type: 'terme', fr: 'les conseillers', attendu: 'counsellors', accepte: ['counselors', 'councillors', 'councilors', 'counsellor', 'advisers', 'advisors', 'the counsellors'] },
        { id: 'h4-t-convert', type: 'terme', fr: 'convertir', attendu: 'convert', accepte: ['to convert', 'converted'] },
        { id: 'h4-t-nobles', type: 'terme', fr: 'les nobles locaux, les seigneurs', attendu: 'local nobles', accepte: ['nobles', 'the local nobles', 'lords', 'local lords', 'noblemen', 'local noblemen', 'nobility', 'the nobility'] },
        { id: 'h4-t-feudalism', type: 'terme', fr: 'la féodalité', attendu: 'feudalism', accepte: ['the feudal system', 'feudal system'] },
      ],
    },

    {
      id: 'ch04-renaissance',
      seance: 3,
      titre: 'The Carolingian Renaissance, and after',
      sousTitre: 'II – 3. The Carolingian Renaissance · 4. Growth of local powers',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: '3. The Carolingian Renaissance (800–814, according to your course)',
          lignes: [
            '**Conquests** of neighbouring lands, a **centralised** power: **local nobles** — **counts**, **bishops** — become his **counsellors**, under his **direct authority**.',
            'He develops **education** (for **young boys**) and makes **Latin** the empire\'s **official language**.',
            '**Christianity** is **imposed** as the official religion: the populations are **converted**.',
            'Thanks to this political and economic reorganisation, **productivity** and **trade** grow significantly.',
          ],
        },
        {
          type: 'regle',
          titre: '4. Growth of local powers',
          lignes: [
            'After Charlemagne\'s death, his empire is **split among his grandsons**, who **cannot agree** on who should be his successor. (In fact, his son **Louis the Pious** reigned first; the grandsons divided the empire in **843**, at the **Treaty of Verdun**. Your course goes straight to the grandsons.)',
            'Power is **fragmented**: **local nobles** become **more and more powerful**.',
            'Together with the spread of **slave labour** (your course; historians speak rather of **serfs**, peasants bound to the land), this is the **basis of feudalism**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            '**Latin** : la langue officielle de l\'empire de Charlemagne ; à Byzance, on parle **grec** (*basileus*).',
          ],
        },
      ],
      items: [
        {
          id: 'h4-r-dates', type: 'reponse', question: 'According to your course, what are the dates of the Carolingian Renaissance?',
          attendu: '800-814', accepte: ['800–814', 'from 800 to 814', '800 to 814', 'between 800 and 814', '800 - 814', 'from 800 until 814'],
          explication: '800–814, according to your course: from the coronation to Charlemagne\'s death.',
        },
        {
          id: 'h4-r-nobles', type: 'choix', consigne: BLOC, phrase: 'Who did Charlemagne name as his counsellors?',
          options: ['Local nobles, such as counts and bishops', 'Byzantine generals', 'Barbarian kings'],
          attendu: 'Local nobles, such as counts and bishops',
          explication: 'Counts and bishops, under his direct authority.',
        },
        {
          id: 'h4-r-authority', type: 'choix', consigne: BLOC, phrase: 'Why did Charlemagne make local nobles his counsellors?',
          options: ['So that they were under his direct authority', 'So that they could choose the next emperor', 'So that they could leave the empire'],
          attendu: 'So that they were under his direct authority',
          explication: 'A centralised power: everyone answers to the emperor.',
        },
        {
          id: 'h4-r-education', type: 'choix', consigne: BLOC, phrase: 'What did Charlemagne do for education?',
          options: ['He developed education for young boys', 'He closed the schools', 'He sent all children to Constantinople'],
          attendu: 'He developed education for young boys',
          explication: 'Schools for young boys, in Latin.',
        },
        {
          id: 'h4-r-latin', type: 'reponse', question: 'Which language did Charlemagne make the official language of his empire?',
          attendu: 'Latin', accepte: ['the Latin language'],
          explication: 'Latin, the language of the Romans and of the Church.',
          pieges: [{ si: ['Greek'], message: 'Le grec, c\'est la langue de Byzance. Chez Charlemagne : le latin.' }],
        },
        {
          id: 'h4-r-christianity', type: 'choix', consigne: BLOC, phrase: 'What happened to religion in Charlemagne\'s empire?',
          options: ['Christianity was imposed and the populations were converted', 'Every people kept its own religion', 'The emperor created a new religion'],
          attendu: 'Christianity was imposed and the populations were converted',
          explication: 'Christianity became the official religion.',
        },
        {
          id: 'h4-r-trade', type: 'choix', consigne: BLOC, phrase: 'Thanks to Charlemagne\'s political and economic reorganisation…',
          options: ['productivity and trade grew significantly', 'the empire became poorer', 'trade stopped completely'],
          attendu: 'productivity and trade grew significantly',
          explication: 'More production, more commercial activity.',
        },
        {
          id: 'h4-l-split', type: 'choix', consigne: BLOC, phrase: 'According to your course, what happened to the empire after Charlemagne\'s death?',
          options: ['It was split among his grandsons', 'It was conquered by the Byzantine Empire', 'It was given to the Pope'],
          attendu: 'It was split among his grandsons',
          explication: 'His grandsons divided it (at the Treaty of Verdun, in 843).',
        },
        {
          id: 'h4-l-why', type: 'choix', consigne: BLOC, phrase: 'Why was Charlemagne\'s empire split?',
          options: ['His grandsons could not agree on who should be his successor', 'The Pope ordered it', 'The barbarians conquered half of it'],
          attendu: 'His grandsons could not agree on who should be his successor',
          explication: 'No agreement on the succession: the empire was divided.',
        },
        {
          id: 'h4-l-fragmentation', type: 'choix', consigne: BLOC, phrase: 'What did the split of Charlemagne\'s empire produce?',
          options: ['A fragmentation of power: local nobles became more and more powerful', 'A stronger emperor than ever', 'A new capital in Constantinople'],
          attendu: 'A fragmentation of power: local nobles became more and more powerful',
          explication: 'Power passed from the emperor to the local nobles.',
        },
        {
          id: 'h4-l-feudalism', type: 'reponse', question: 'According to your course, local nobles gaining more and more power, together with slave labour, was the basis of…?',
          attendu: 'feudalism', accepte: ['the feudal system', 'feudal system', 'the feudalism'],
          explication: 'Feudalism: the lords hold power locally.',
        },
      ],
    },

    {
      id: 'ch04-chrono',
      seance: 3,
      titre: 'Chronology',
      sousTitre: 'Les dates du chapitre, dans l\'ordre',
      duree: 2,
      fiche: [
        {
          type: 'regle',
          titre: 'The dates to know',
          lignes: [
            '**330**: Constantine moves the capital to Byzantium, renamed Constantinople.',
            '**395**: the Roman Empire is split in two.',
            '**476**: the fall of Rome — the Merovingian dynasty begins (your course: 476–750).',
            '**750**: Pippin III the Short deposes the last Merovingian king (your course; historians say 751).',
            '**800**: Pope Leo III crowns Charlemagne emperor.',
            '**814**: Charlemagne\'s death — the end of the Carolingian Renaissance, according to your course.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-chrono', type: 'chrono', consigne: ORDRE,
          evenements: [
            { texte: 'Constantine moves the capital to Byzantium', date: '330' },
            { texte: 'The Roman Empire is split in two', date: '395' },
            { texte: 'The fall of Rome: the Merovingian dynasty begins', date: '476' },
            { texte: 'Pippin III the Short deposes the last Merovingian king', date: '750' },
            { texte: 'Pope Leo III crowns Charlemagne emperor', date: '800' },
            { texte: 'Charlemagne dies: the end of the Carolingian Renaissance (your course)', date: '814' },
          ],
        },
        {
          id: 'h4-476', type: 'reponse', question: 'According to your course, in which year did the Merovingian dynasty begin, after the fall of Rome?',
          attendu: '476', accepte: ['in 476', 'AD 476', '476 AD', 'in AD 476', 'in 476 AD'],
          explication: '476: the fall of Rome, the end of the Western Roman Empire.',
          pieges: [{ si: ['395', 'in 395'], message: '395, c\'est la division de l\'empire en deux. La chute de Rome : 476.' }],
        },
      ],
    },

    {
      id: 'ch04-ecrire-renaissance',
      seance: 3,
      titre: 'Write: Charlemagne\'s empire',
      sousTitre: 'Comment il gouverne, et ce qui suit sa mort',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Explain in three steps',
          lignes: [
            '**Governing**: conquests, a centralised power, counts and bishops as counsellors under his authority.',
            '**The Carolingian Renaissance**: education for young boys, Latin, Christianity imposed, more trade.',
            '**After his death**: the empire split among his grandsons, local nobles more and more powerful — the basis of feudalism.',
          ],
        },
      ],
      items: [
        {
          id: 'h4-w-renaissance', type: 'decrire', sujet: 'How did Charlemagne govern his empire, and what happened after his death?', emoji: '📜',
          indices: ['conquered', 'centralised', 'counts and bishops', 'counsellors', 'education', 'Latin', 'Christianity', 'grandsons', 'local nobles', 'feudalism'],
          consigne: 'En anglais, écris trois ou quatre phrases : comment Charlemagne gouverne, ce qu\'est la renaissance carolingienne (un exemple), et ce qui se passe après sa mort.',
          titreModele: 'An example',
          modele: 'Charlemagne made his empire bigger by conquering the lands around it, and he kept power in his own hands: counts and bishops became his counsellors and answered directly to him. During the Carolingian Renaissance, he developed education for young boys, made Latin the official language and imposed Christianity. When he died, his grandsons could not agree on who would succeed him, so the empire was divided between them. Local nobles became more and more powerful: this was the basis of feudalism.',
          criteres: [
            { id: 'gouverner', texte: 'Le gouvernement, au moins deux de ces points : des conquêtes, un pouvoir centralisé, des comtes et des évêques conseillers sous son autorité directe' },
            { id: 'renaissance', texte: 'Un exemple de la renaissance carolingienne : l\'éducation des jeunes garçons, le latin langue officielle, le christianisme imposé, ou plus de commerce' },
            { id: 'apres', texte: 'Après sa mort : l\'empire partagé entre ses petits-fils, et les nobles locaux de plus en plus puissants (la base de la féodalité)' },
          ],
        },
      ],
    },
  ],

  // ── Le contrôle blanc ───────────────────────────────────────────────────
  interro: {
    duree: 8,
    tirage: [
      { etape: 'ch04-mots-byzance', nombre: 2 },
      { etape: 'ch04-constantinople', nombre: 3 },
      { etape: 'ch04-pouvoir', nombre: 2 },
      { etape: 'ch04-carte', nombre: 2 },
      { etape: 'ch04-mots-francs', nombre: 2 },
      { etape: 'ch04-charlemagne', nombre: 2 },
      { etape: 'ch04-doc2', nombre: 3 },
      { etape: 'ch04-mots-renaissance', nombre: 1 },
      { etape: 'ch04-renaissance', nombre: 3 },
    ],
  },

  // ── Le quiz des dates ───────────────────────────────────────────────────
  //
  // Hors séances, hors budget : toutes les dates à chaque fois, dans le
  // désordre, une seule question par date (`groupe`), dans un sens ou dans
  // l'autre.
  quizDates: {
    duree: 3,
    items: [
      {
        id: 'h4-qd-330', groupe: '330', type: 'reponse', question: 'In which year did Constantine move the capital to Byzantium, renamed Constantinople?',
        attendu: '330', accepte: ['in 330', 'AD 330', '330 AD', 'in AD 330', 'in 330 AD'],
        explication: '330: Constantinople.',
        pieges: [{ si: ['395', 'in 395'], message: '395, c\'est la division de l\'empire. Constantinople : 330.' }],
      },
      {
        id: 'h4-qd-330-quoi', groupe: '330', type: 'choix', consigne: 'Que s\'est-il passé ?', phrase: '330',
        options: ['Constantine moves the capital to Byzantium, renamed Constantinople', 'The Roman Empire is split in two', 'Pope Leo III crowns Charlemagne'],
        attendu: 'Constantine moves the capital to Byzantium, renamed Constantinople',
        explication: '330: Byzantium becomes Constantinople.',
      },
      {
        id: 'h4-qd-395', groupe: '395', type: 'reponse', question: 'In which year was the Roman Empire split in two?',
        attendu: '395', accepte: ['in 395', 'AD 395', '395 AD', 'in AD 395', 'in 395 AD'],
        explication: '395: the Western and the Eastern Roman Empires.',
        pieges: [{ si: ['330', 'in 330'], message: '330, c\'est Constantinople. La division : 395.' }],
      },
      {
        id: 'h4-qd-395-quoi', groupe: '395', type: 'choix', consigne: 'Que s\'est-il passé ?', phrase: '395',
        options: ['The Roman Empire is split in two', 'Constantine founds Constantinople', 'The fall of Rome'],
        attendu: 'The Roman Empire is split in two',
        explication: '395: the split, West and East.',
      },
      {
        id: 'h4-qd-476', groupe: '476', type: 'reponse', question: 'In which year did Rome fall? (Your course makes the Merovingian dynasty begin then.)',
        attendu: '476', accepte: ['in 476', 'AD 476', '476 AD', 'in AD 476', 'in 476 AD'],
        explication: '476: the fall of Rome.',
      },
      {
        id: 'h4-qd-476-quoi', groupe: '476', type: 'choix', consigne: 'Que s\'est-il passé ?', phrase: '476',
        options: ['The fall of Rome: the Merovingian dynasty begins', 'The Roman Empire is split in two', 'Pippin III deposes the last Merovingian king'],
        attendu: 'The fall of Rome: the Merovingian dynasty begins',
        explication: '476: the end of the Western Roman Empire.',
      },
      {
        id: 'h4-qd-750', groupe: '750', type: 'reponse', question: 'According to your course, in which year did Pippin III the Short depose the last Merovingian king?',
        attendu: '750', accepte: ['in 750', 'AD 750', '750 AD', 'in AD 750', 'in 750 AD'],
        explication: '750 according to your course (historians say 751).',
        pieges: [{ si: ['751', 'in 751'], resultat: 'presque', message: 'Les historiens disent 751, mais ton cours dit 750 : au contrôle, écris 750.' }],
      },
      {
        id: 'h4-qd-750-quoi', groupe: '750', type: 'choix', consigne: 'Que s\'est-il passé, d\'après ton cours ?', phrase: '750',
        options: ['Pippin III the Short deposes the last Merovingian king', 'Clovis I makes the Franks a big power', 'Charlemagne dies'],
        attendu: 'Pippin III the Short deposes the last Merovingian king',
        explication: '750: the end of the Merovingian dynasty.',
      },
      {
        id: 'h4-qd-800', groupe: '800', type: 'reponse', question: 'In which year did Pope Leo III crown Charlemagne emperor?',
        attendu: '800', accepte: ['in 800', 'AD 800', 'Christmas 800', '800 AD', 'in AD 800', 'in 800 AD', 'Christmas Day 800', 'on Christmas Day 800', '25 December 800', 'on 25 December 800', 'December 25, 800'],
        explication: '800, on Christmas Day.',
        pieges: [{ si: ['814', 'in 814'], message: '814, c\'est la mort de Charlemagne. Le couronnement : 800.' }],
      },
      {
        id: 'h4-qd-800-quoi', groupe: '800', type: 'choix', consigne: 'Que s\'est-il passé ?', phrase: '800',
        options: ['Pope Leo III crowns Charlemagne emperor', 'Charlemagne dies', 'Pippin III deposes the last Merovingian king'],
        attendu: 'Pope Leo III crowns Charlemagne emperor',
        explication: '800: the imperial coronation, in Rome.',
      },
      {
        id: 'h4-qd-814', groupe: '814', type: 'reponse', question: 'In which year did Charlemagne die? (Your course ends the Carolingian Renaissance then.)',
        attendu: '814', accepte: ['in 814', 'AD 814', '814 AD', 'in AD 814', 'in 814 AD'],
        explication: '814: Charlemagne dies.',
        pieges: [{ si: ['800', 'in 800'], message: '800, c\'est le couronnement. La mort de Charlemagne : 814.' }],
      },
      {
        id: 'h4-qd-814-quoi', groupe: '814', type: 'choix', consigne: 'Que s\'est-il passé ?', phrase: '814',
        options: ['Charlemagne dies (the end of the Carolingian Renaissance, according to your course)', 'Pope Leo III crowns Charlemagne', 'The Roman Empire is split in two'],
        attendu: 'Charlemagne dies (the end of the Carolingian Renaissance, according to your course)',
        explication: '814: the death of Charlemagne.',
      },
    ],
  },
};
