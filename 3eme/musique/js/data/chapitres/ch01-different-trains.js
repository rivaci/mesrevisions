// Chapitre 1 — Different Trains, de Steve Reich (histoire des arts).
//
// D'après le cours d'éducation musicale d'Evan transmis par Denis (deux pages,
// « Histoire des arts — Musique et devoir de mémoire » : le compositeur et son
// œuvre, le contexte historique et autobiographique, le matériel sonore, le jeu
// des musiciens, le déroulement de l'extrait, l'œuvre de mémoire). Le nom du
// professeur n'est pas repris : le dépôt est public.
//
// La carte d'identité est vérifiée sur la notice de l'éditeur que cite le
// cours (Boosey & Hawkes) : création le 2 novembre 1988 au Queen Elizabeth
// Hall de Londres par le Kronos Quartet ; un quatuor à cordes et une bande ;
// les témoignages de Rachella, Paul et Rachel ; trois mouvements enchaînés.
//
// Pour bachoter une interro : surtout des QCM et du vocabulaire, l'ordre des
// mouvements et du déroulement, et deux réponses rédigées corrigées par
// Merlin, dont la problématique du cours. Le sujet est la Shoah : les
// questions restent sobres, et aucune option n'en plaisante.
//
// La fiche résume en notes, sans recopier le cours.
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';

export default {
  id: 'ch01',
  numero: 1,
  titre: 'Different Trains, de Steve Reich',
  detail: 'Le compositeur et l\'œuvre · Deux sortes de trains · Le matériel sonore · L\'ostinato et la mélodie de la parole · L\'extrait · Une œuvre de mémoire',

  profilMerlin: 'Élève de 3e. Éducation musicale, histoire des arts : Different Trains de Steve Reich, 2e mouvement « Europe – '
    + 'During the War ». Problématique : comment la musique et les témoignages sonores peuvent-ils évoquer la Shoah et transmettre '
    + 'la mémoire des victimes ? Steve Reich, compositeur américain né en 1936 à New York, figure de la musique minimaliste et '
    + 'répétitive (motifs courts répétés, rapports entre parole et musique ; Music for 18 Musicians 1976, City Life 1995). '
    + 'Different Trains : musique contemporaine, musique mixte, composée en 1988, créée à Londres le 2 novembre 1988 par le Kronos '
    + 'Quartet ; trois mouvements enchaînés (America – Before the War, Europe – During the War, environ 7 min 30, After the War). '
    + 'Contexte : de 1939 à 1942, enfant, Reich voyage en train entre New York et Los Angeles entre ses parents séparés ; juif, il '
    + 'aurait pu être déporté s\'il avait vécu en Europe nazie. La Shoah, pendant la Seconde Guerre mondiale (1939-1945) : persécution et assassinat systématique des '
    + 'Juifs d\'Europe par le régime nazi et ses collaborateurs, environ six millions de victimes ; des trains déportent vers les '
    + 'camps et les centres de mise à mort. Le titre oppose les trains de son enfance aux convois de déportation. Témoignages réels '
    + 'de survivants : Rachella, Paul et Rachel (dimension documentaire). Matériel : sur scène un quatuor à cordes (deux violons, '
    + 'alto, violoncelle) ; sur la bande trois autres quatuors, des voix, des bruits de trains et des sirènes, jusqu\'à seize parties '
    + 'de cordes. Musique mixte : instruments en direct et sons diffusés par haut-parleurs ; échantillonnage (sampling) : '
    + 'sélectionner, découper, assembler des enregistrements. Jeu : ostinato rythmique des cordes (cellules brèves répétées à '
    + 'l\'archet, attaques régulières : le roulement des roues sur les rails) ; mélodie de la parole (speech melody) : les '
    + 'instruments, surtout l\'alto et le violoncelle, reproduisent les hauteurs, durées et inflexions des voix, la voix devient un '
    + 'modèle musical sans être chantée ; superposition des motifs, synchronisation avec la bande ; notes aiguës et tendues, '
    + 'sifflements et sirènes contre la pulsation régulière. Déroulement : début, témoignages sur la guerre et l\'exclusion, cordes '
    + 'qui rappellent un train ; suite, la déportation, tempo variable, tension ; fin, flammes et fumée, le motif du train '
    + 's\'interrompt, suspension. Œuvre de mémoire : la parole des survivants au centre, la répétition peut renforcer leur présence dans '
    + 'notre mémoire, le contraste des trains américains et européens fait réfléchir à la persécution et à la responsabilité de '
    + 'transmettre (devoir de mémoire).',

  seances: [
    { numero: 1, partie: 'Le cours, 1 et 2', titre: 'L\'œuvre et son contexte' },
    { numero: 2, partie: 'Le cours, 4 et 5', titre: 'Le langage musical' },
    { numero: 3, partie: 'Le cours, 6 et 7', titre: 'L\'extrait, et la mémoire' },
  ],

  etapes: [
    // ═══ Séance 1 — L'œuvre et son contexte ════════════════════════════════

    {
      id: 'd1-oeuvre',
      seance: 1,
      titre: 'Steve Reich et Different Trains',
      sousTitre: 'La carte d\'identité de l\'œuvre',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'La problématique',
          lignes: ['Comment la musique et les **témoignages sonores** peuvent-ils évoquer la **Shoah** et **transmettre la mémoire** des victimes ?'],
        },
        {
          type: 'tableau',
          titre: 'La carte d\'identité',
          colonnes: ['', ''],
          lignes: [
            ['**Compositeur**', 'Steve **Reich**, américain, né en **1936** à **New York**'],
            ['**Courant**', 'la musique **minimaliste et répétitive** : des motifs courts, répétés ; les liens entre parole et musique'],
            ['**Genre**', 'musique **contemporaine**, musique **mixte**'],
            ['**Date**', 'composée en **1988**'],
            ['**Création**', 'à **Londres**, le **2 novembre 1988**, par le **Kronos Quartet**'],
            ['**Forme**', '**trois mouvements enchaînés** : 1. *America – Before the War* · 2. *Europe – During the War* (le nôtre, environ 7 min 30) · 3. *After the War*'],
            ['**Autres œuvres**', '*Music for 18 Musicians* (1976), *City Life* (1995)'],
          ],
        },
      ],
      items: [
        {
          id: 'dt-t-minimaliste', type: 'terme', definition: 'Le courant de Steve Reich : des motifs courts, répétés, qui évoluent peu à peu', attendu: 'musique minimaliste',
          accepte: ['minimaliste', 'musique minimaliste et répétitive', 'minimaliste et répétitive', 'musique répétitive', 'répétitive',
            'minimalisme', 'le minimalisme', 'courant minimaliste', 'le courant minimaliste', 'musique répétitive et minimaliste', 'répétitive et minimaliste'],
        },
        {
          id: 'dt-c-reich', type: 'choix', consigne: BLOC, phrase: 'Qui est Steve Reich ?',
          options: ['Un compositeur américain, né en 1936 à New York', 'Un compositeur allemand, né en 1936 à Berlin', 'Le violoniste du Kronos Quartet'],
          attendu: 'Un compositeur américain, né en 1936 à New York', explication: 'Américain, né à New York en 1936.',
        },
        {
          id: 'dt-c-date', type: 'choix', consigne: BLOC, phrase: 'En quelle année Different Trains a-t-il été composé ?',
          options: ['1988', '1976', '1945'], attendu: '1988', explication: '1988 ; 1976, c\'est Music for 18 Musicians.',
        },
        {
          id: 'dt-c-creation', type: 'choix', consigne: BLOC, phrase: 'Qui a joué Different Trains pour la première fois, le 2 novembre 1988 ?',
          options: ['Le Kronos Quartet, un quatuor à cordes', 'Un orchestre symphonique', 'Steve Reich, seul au piano'],
          attendu: 'Le Kronos Quartet, un quatuor à cordes', explication: 'Le Kronos Quartet, à Londres.',
        },
        {
          id: 'dt-c-ville', type: 'choix', consigne: BLOC, phrase: 'Dans quelle ville l\'œuvre a-t-elle été créée ?',
          options: ['Londres', 'New York', 'Berlin'], attendu: 'Londres', explication: 'À Londres, le 2 novembre 1988.',
        },
        {
          id: 'dt-o-mouvements', type: 'ordre', consigne: 'Remets les trois mouvements dans l\'ordre :',
          elements: ['America – Before the War', 'Europe – During the War', 'After the War'],
        },
        {
          id: 'dt-c-mouvement', type: 'choix', consigne: BLOC, phrase: 'Quel mouvement le cours étudie-t-il ?',
          options: ['Le 2ᵉ : Europe – During the War', 'Le 1er : America – Before the War', 'Le 3ᵉ : After the War'],
          attendu: 'Le 2ᵉ : Europe – During the War', explication: 'Le deuxième, « L\'Europe pendant la guerre », environ 7 min 30.',
        },
        {
          id: 'dt-c-enchaines', type: 'choix', consigne: BLOC, phrase: 'Les trois mouvements de l\'œuvre sont…',
          options: ['enchaînés, sans pause', 'séparés par un entracte', 'joués par trois ensembles différents'],
          attendu: 'enchaînés, sans pause', explication: 'Trois mouvements enchaînés.',
        },
        {
          id: 'dt-c-genre', type: 'choix', consigne: BLOC, phrase: 'Different Trains est une œuvre de…',
          options: ['musique contemporaine, mixte', 'musique baroque', 'musique de film'], attendu: 'musique contemporaine, mixte',
          explication: 'Contemporaine (1988), et mixte : instruments en direct et sons enregistrés.',
        },
        {
          id: 'dt-c-autre', type: 'choix', consigne: BLOC, phrase: 'Laquelle de ces œuvres est aussi de Steve Reich ?',
          options: ['Music for 18 Musicians', 'Le Boléro', 'La Symphonie du Nouveau Monde'], attendu: 'Music for 18 Musicians',
          explication: 'Music for 18 Musicians (1976) ; et City Life (1995).',
        },
      ],
    },

    {
      id: 'd1-contexte',
      seance: 1,
      titre: 'Deux sortes de trains',
      sousTitre: 'L\'enfance de Reich, la Shoah',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Les trains de son enfance',
          lignes: [
            '**1939-1942** : Reich enfant, en train entre **New York** et **Los Angeles**, d\'un **parent** à l\'autre (ils sont **séparés**).',
            'Plus tard, il le comprend : **juif**, en Europe nazie, il aurait pu être **déporté**.',
          ],
        },
        {
          type: 'regle',
          titre: 'Les trains de la Shoah',
          lignes: [
            'La **Shoah** : les **Juifs d\'Europe** persécutés et assassinés par les nazis et leurs collaborateurs, pendant la Seconde Guerre mondiale (1939-1945). Environ **six millions** de victimes.',
            'Les **trains** de déportation : vers les **camps** et les **centres de mise à mort**.',
          ],
        },
        {
          type: 'regle',
          titre: 'Le titre et les voix',
          lignes: [
            '*Different Trains*, « **trains différents** » : les voyages de son enfance **contre** les convois de déportation.',
            'Des **témoignages** de survivants : **Rachella, Paul, Rachel**. Des **voix réelles** → une dimension **documentaire**.',
          ],
        },
      ],
      items: [
        {
          id: 'dt-t-shoah', type: 'terme', definition: 'La persécution et l\'assassinat systématique des Juifs d\'Europe par le régime nazi et ses collaborateurs', attendu: 'Shoah',
          accepte: ['la Shoah', 'génocide des Juifs', 'le génocide des Juifs', 'génocide des Juifs d\'Europe', 'le génocide des Juifs d\'Europe', 'Holocauste', 'l\'Holocauste'],
        },
        {
          id: 'dt-t-temoignage', type: 'terme', definition: 'Le récit d\'une personne qui a vécu un événement et qui le raconte', attendu: 'témoignage',
          accepte: ['un témoignage', 'témoignages'],
        },
        {
          id: 'dt-c-trajets', type: 'choix', consigne: BLOC, phrase: 'Entre 1939 et 1942, enfant, Steve Reich voyage en train…',
          options: ['entre New York et Los Angeles, pour rejoindre ses parents séparés', 'entre Londres et Berlin, avec le Kronos Quartet', 'à travers l\'Europe, en tournée'],
          attendu: 'entre New York et Los Angeles, pour rejoindre ses parents séparés', explication: 'Aux États-Unis, entre ses deux parents.',
        },
        {
          id: 'dt-c-titre', type: 'choix', consigne: BLOC, phrase: 'Que veut dire le titre « Different Trains » ?',
          options: ['Trains différents : ses trains d\'enfance en Amérique, et les trains de déportation en Europe', 'Des trains de toutes les époques', 'Les trains qu\'il aimait dessiner'],
          attendu: 'Trains différents : ses trains d\'enfance en Amérique, et les trains de déportation en Europe',
          explication: 'Le titre oppose les deux sortes de trains, à la même époque.',
        },
        {
          id: 'dt-c-concerne', type: 'choix', consigne: BLOC, phrase: 'Pourquoi Steve Reich se sent-il concerné par la déportation ?',
          options: ['Il est juif : en Europe nazie, il aurait pu être déporté', 'Il a lui-même été déporté', 'Ses parents travaillaient dans les chemins de fer'],
          attendu: 'Il est juif : en Europe nazie, il aurait pu être déporté', explication: 'Il réalise, bien plus tard, que son sort aurait pu être celui des enfants déportés.',
        },
        {
          id: 'dt-c-victimes', type: 'choix', consigne: BLOC, phrase: 'Combien de Juifs ont été assassinés pendant la Shoah ?',
          options: ['Environ six millions', 'Environ six cent mille', 'Environ soixante mille'], attendu: 'Environ six millions',
          explication: 'Environ six millions.',
        },
        {
          id: 'dt-c-voix', type: 'choix', consigne: BLOC, phrase: 'Les voix qu\'on entend dans le deuxième mouvement sont…',
          options: ['celles de vrais survivants de la Shoah : Rachella, Paul et Rachel', 'celles d\'acteurs qui lisent un texte', 'celles d\'un chœur qui chante'],
          attendu: 'celles de vrais survivants de la Shoah : Rachella, Paul et Rachel', explication: 'Des témoignages réels, enregistrés.',
        },
        {
          id: 'dt-c-documentaire', type: 'choix', consigne: BLOC, phrase: 'Les voix réelles des survivants donnent à l\'œuvre une dimension…',
          options: ['documentaire', 'imaginaire', 'décorative'], attendu: 'documentaire',
          explication: 'Ce sont de vrais témoignages : l\'œuvre documente ce qu\'ils ont vécu.',
        },
      ],
    },

    // ═══ Séance 2 — Le langage musical ═════════════════════════════════════

    {
      id: 'd2-materiel',
      seance: 2,
      titre: 'Le matériel sonore',
      sousTitre: 'Sur scène, et sur la bande',
      duree: 4,
      fiche: [
        {
          type: 'tableau',
          titre: 'Ce qu\'on entend',
          colonnes: ['Sur scène', 'Sur la bande préenregistrée'],
          lignes: [['un **quatuor à cordes** : deux violons, un alto, un violoncelle', '**trois autres quatuors**, des **voix parlées**, des **bruits de trains** et des **signaux d\'alarme** (sirènes)']],
        },
        {
          type: 'regle',
          titre: 'Deux mots',
          lignes: [
            'Musique **mixte** : des instruments joués **en direct** et des sons **diffusés par haut-parleurs**. Quatre quatuors en tout : jusqu\'à **seize parties** de cordes.',
            '**Échantillonnage** (*sampling*) : le compositeur **sélectionne, découpe et assemble** des enregistrements.',
          ],
        },
      ],
      items: [
        { id: 'dt-t-quatuor', type: 'terme', definition: 'Un ensemble de deux violons, un alto et un violoncelle', attendu: 'quatuor à cordes', accepte: ['un quatuor à cordes', 'quatuor'] },
        {
          id: 'dt-t-mixte', type: 'terme', definition: 'Une musique qui associe des instruments joués en direct et des sons diffusés par haut-parleurs', attendu: 'musique mixte',
          accepte: ['mixte', 'la musique mixte'],
          pieges: [{ si: ['musique électronique', 'électronique'], resultat: 'presque', message: 'Pas seulement électronique : elle mêle des instruments en direct et des sons enregistrés. C\'est une musique mixte.' }],
        },
        {
          id: 'dt-t-echantillonnage', type: 'terme', definition: 'Le fait de sélectionner, découper et assembler des sons enregistrés', attendu: 'échantillonnage',
          accepte: ['l\'échantillonnage', 'sampling', 'le sampling'],
        },
        {
          id: 'dt-c-scene', type: 'choix', consigne: BLOC, phrase: 'Qui joue sur scène ?',
          options: ['Un quatuor à cordes', 'Un orchestre symphonique', 'Un piano et un chanteur'], attendu: 'Un quatuor à cordes',
          explication: 'Un quatuor à cordes, avec la bande.',
        },
        {
          id: 'dt-c-instruments', type: 'choix', consigne: BLOC, phrase: 'De quels instruments est fait un quatuor à cordes ?',
          options: ['Deux violons, un alto, un violoncelle', 'Un violon, un alto, un violoncelle, une contrebasse', 'Quatre violons'],
          attendu: 'Deux violons, un alto, un violoncelle', explication: 'Deux violons, un alto, un violoncelle.',
        },
        {
          id: 'dt-c-bande', type: 'choix', consigne: BLOC, phrase: 'Qu\'entend-on sur la bande préenregistrée ?',
          options: ['Trois autres quatuors, des voix parlées, des bruits de trains et des sirènes', 'Un chœur et un orgue', 'Seulement des bruits de trains'],
          attendu: 'Trois autres quatuors, des voix parlées, des bruits de trains et des sirènes', explication: 'Des cordes, des voix, des trains et des signaux d\'alarme.',
        },
        {
          id: 'dt-c-seize', type: 'choix', consigne: BLOC, phrase: 'Combien de parties de cordes peut-on entendre en tout ?',
          options: ['Jusqu\'à seize : quatre quatuors', 'Quatre : un seul quatuor', 'Huit : deux quatuors'], attendu: 'Jusqu\'à seize : quatre quatuors',
          explication: 'Le quatuor sur scène et trois quatuors sur la bande : 4 × 4 = 16.',
        },
      ],
    },

    {
      id: 'd2-jeu',
      seance: 2,
      titre: 'Comment jouent les musiciens',
      sousTitre: 'L\'ostinato, la mélodie de la parole',
      duree: 5,
      fiche: [
        {
          type: 'tableau',
          titre: 'Trois procédés',
          colonnes: ['Procédé', 'Ce qu\'on entend', 'Ce que ça évoque'],
          lignes: [
            ['**ostinato rythmique**', 'des cellules brèves **répétées** par les cordes, souvent à l\'archet, attaques régulières', 'le **roulement des roues sur les rails** : un mouvement mécanique'],
            ['**mélodie de la parole** (*speech melody*)', 'les cordes, surtout l\'**alto** et le **violoncelle**, rejouent les **hauteurs, durées et inflexions** des voix', 'la voix devient un **modèle musical**, **sans être chantée**'],
            ['**superposition**', 'des motifs qui **circulent** entre les parties, **synchronisés** avec la bande', 'une texture dense, qui avance'],
          ],
        },
        {
          type: 'regle',
          titre: 'Les contrastes',
          lignes: ['Contre la **pulsation régulière** : notes **aiguës et tendues**, **sifflements**, **sirènes** → l\'alarme, la tension.'],
        },
        {
          type: 'piege',
          lignes: ['L\'**ostinato** imite le **train** ; la **mélodie de la parole** imite la **voix**. Ne les confonds pas.'],
        },
      ],
      items: [
        {
          id: 'dt-t-ostinato', type: 'terme', definition: 'Une cellule courte, répétée sans cesse pendant tout un passage', attendu: 'ostinato',
          accepte: ['un ostinato', 'ostinato rythmique', 'ostinatos', 'ostinati'],
          pieges: [
            { si: ['mélodie de la parole', 'speech melody'], message: 'La mélodie de la parole imite une voix. La cellule répétée sans cesse : un ostinato.' },
            { si: ['répétition', 'la répétition'], resultat: 'presque', message: 'C\'est bien une répétition, mais le mot précis pour une cellule répétée sans cesse : un ostinato.' },
          ],
        },
        {
          id: 'dt-t-parole', type: 'terme', definition: 'Les instruments rejouent les hauteurs, les durées et les inflexions d\'une voix parlée', attendu: 'mélodie de la parole',
          accepte: ['la mélodie de la parole', 'speech melody', 'mélodies de la parole', 'speech melodies'],
          pieges: [{ si: ['ostinato', 'un ostinato'], message: 'L\'ostinato répète une cellule (le train). Imiter l\'intonation d\'une voix : la mélodie de la parole.' }],
        },
        { id: 'dt-t-superposition', type: 'terme', definition: 'Plusieurs motifs joués en même temps, qui passent d\'une partie à l\'autre', attendu: 'superposition', accepte: ['la superposition', 'superposition des motifs', 'la superposition des motifs'] },
        { id: 'dt-t-pulsation', type: 'terme', definition: 'Le battement régulier sur lequel repose la musique', attendu: 'pulsation', accepte: ['la pulsation', 'pulsation régulière', 'la pulsation régulière'] },
        {
          id: 'dt-c-train', type: 'choix', consigne: BLOC, phrase: 'Qu\'évoque l\'ostinato des cordes ?',
          options: ['Le roulement des roues d\'un train sur les rails', 'Une berceuse', 'Le chant des oiseaux'], attendu: 'Le roulement des roues d\'un train sur les rails',
          explication: 'Des cellules répétées, des attaques régulières : un mouvement mécanique, celui du train.',
        },
        {
          id: 'dt-c-alto', type: 'choix', consigne: BLOC, phrase: 'Quels instruments reprennent surtout la mélodie de la parole ?',
          options: ['L\'alto et le violoncelle', 'Les sirènes', 'Les deux violons, toujours ensemble'], attendu: 'L\'alto et le violoncelle',
          explication: 'Notamment l\'alto et le violoncelle.',
        },
        {
          id: 'dt-c-chantee', type: 'choix', consigne: BLOC, phrase: 'Dans la mélodie de la parole, la voix est…',
          options: ['parlée : les instruments imitent sa mélodie, elle n\'est pas chantée', 'chantée par un chœur', 'remplacée par une voix de synthèse'],
          attendu: 'parlée : les instruments imitent sa mélodie, elle n\'est pas chantée', explication: 'La voix parlée devient un modèle musical, sans être chantée.',
        },
        {
          id: 'dt-c-synchro', type: 'choix', consigne: BLOC, phrase: 'Pourquoi les musiciens doivent-ils être très précis ?',
          options: ['Ils jouent en même temps que la bande enregistrée', 'Ils improvisent sans partition', 'Ils jouent chacun dans une salle différente'],
          attendu: 'Ils jouent en même temps que la bande enregistrée', explication: 'Ils doivent rester synchronisés avec la bande.',
        },
        {
          id: 'dt-c-contraste', type: 'choix', consigne: BLOC, phrase: 'Qu\'est-ce qui contraste avec la pulsation régulière ?',
          options: ['Des notes aiguës et tendues, des sifflements et des sirènes', 'Un long solo de batterie', 'Un chœur d\'enfants'],
          attendu: 'Des notes aiguës et tendues, des sifflements et des sirènes', explication: 'Ils créent la tension, l\'alarme.',
        },
      ],
    },

    {
      id: 'd2-ecrire',
      seance: 2,
      titre: 'Rédiger : le train et la voix',
      sousTitre: 'Comment les cordes imitent',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Nomme le **procédé**, dis **ce qu\'on entend**, puis **ce qu\'il évoque** — pour le train, puis pour la voix ; termine par **ce que joue la bande**.'],
        },
      ],
      items: [
        {
          id: 'dt-w-procedes', type: 'decrire', sujet: 'Comment les musiciens font-ils entendre le train et les voix des témoins ? Explique les procédés.', emoji: '🎻',
          indices: ['quatuor à cordes', 'ostinato', 'cellules répétées', 'roues sur les rails', 'mélodie de la parole', 'alto et violoncelle', 'bande enregistrée', 'sirènes'],
          consigne: 'Rédige quelques lignes : les procédés, ce qu\'on entend, ce qu\'ils évoquent, puis ce que joue la bande.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Le quatuor à cordes joue un ostinato rythmique : des cellules brèves répétées à l\'archet, avec des attaques régulières, qui évoquent le roulement des roues du train sur les rails. Pour les voix, Reich utilise la mélodie de la parole : l\'alto et le violoncelle rejouent les hauteurs et les inflexions des témoins enregistrés, sans que la voix soit chantée. Le tout est synchronisé avec une bande où l\'on entend les voix, des bruits de trains et des sirènes : c\'est une musique mixte.',
          criteres: [
            { id: 'ostinato', texte: 'Le train : un ostinato, des cellules courtes répétées par les cordes, qui évoquent les roues sur les rails' },
            { id: 'parole', texte: 'Les voix : la mélodie de la parole, les instruments (alto, violoncelle) rejouent l\'intonation des témoins sans chanter' },
            { id: 'mixte', texte: 'La bande : le quatuor joue avec des sons enregistrés (voix, trains, sirènes) — une musique mixte' },
          ],
        },
      ],
    },

    // ═══ Séance 3 — L'extrait, et la mémoire ═══════════════════════════════

    {
      id: 'd3-extrait',
      seance: 3,
      titre: 'Le déroulement de l\'extrait',
      sousTitre: 'Du train à la suspension',
      duree: 3,
      fiche: [
        {
          type: 'tableau',
          titre: 'Le deuxième mouvement, en trois temps',
          colonnes: ['Moment', 'Les témoignages', 'La musique'],
          lignes: [
            ['**Début**', 'la guerre, l\'**exclusion**', 'les cordes rappellent un **train**'],
            ['**Suite**', 'la **déportation**', 'le **tempo varie** ; les signaux sonores et les couches d\'instruments renforcent la **tension**'],
            ['**Fin**', 'des **flammes** et de la **fumée**', 'le motif du train **s\'interrompt** : une impression de **suspension**'],
          ],
        },
        {
          type: 'regle',
          titre: 'Écouter l\'extrait',
          lignes: ['Le cours renvoie au site *Music and the Holocaust* (holocaustmusic.ort.org), qui présente le mouvement et le fait écouter. Le lien est sur l\'accueil de l\'appli.'],
        },
      ],
      items: [
        {
          id: 'dt-o-extrait', type: 'ordre', consigne: 'Remets le déroulement de l\'extrait dans l\'ordre :',
          elements: [
            'Les témoignages parlent de la guerre et de l\'exclusion ; les cordes rappellent un train.',
            'Les récits parlent de la déportation ; le tempo varie, la tension monte.',
            'Le récit parle de flammes et de fumée ; le motif du train s\'interrompt.',
          ],
        },
        {
          id: 'dt-c-fin', type: 'choix', consigne: BLOC, phrase: 'Comment se termine l\'extrait ?',
          options: ['Le motif du train s\'interrompt : une impression de suspension', 'Par un grand accord joyeux', 'Le train accélère jusqu\'à la dernière note'],
          attendu: 'Le motif du train s\'interrompt : une impression de suspension', explication: 'Le train s\'arrête : la musique reste comme suspendue.',
        },
        {
          id: 'dt-c-tension', type: 'choix', consigne: BLOC, phrase: 'Dans la suite de l\'extrait, qu\'est-ce qui renforce la tension ?',
          options: ['Le tempo qui varie, les signaux sonores et les couches d\'instruments', 'Un chœur qui entre', 'Un long silence'],
          attendu: 'Le tempo qui varie, les signaux sonores et les couches d\'instruments', explication: 'Le tempo change, les sirènes et les couches s\'ajoutent.',
        },
        {
          id: 'dt-c-debut', type: 'choix', consigne: BLOC, phrase: 'De quoi parlent les témoignages au début de l\'extrait ?',
          options: ['De la guerre et de l\'exclusion', 'De la fin de la guerre', 'Des voyages de Steve Reich enfant, en Amérique'], attendu: 'De la guerre et de l\'exclusion',
          explication: 'Le début évoque la guerre et l\'exclusion ; la déportation vient ensuite.',
        },
      ],
    },

    {
      id: 'd3-memoire',
      seance: 3,
      titre: 'Une œuvre de mémoire',
      sousTitre: 'Faire entendre les survivants',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Pourquoi c\'est une œuvre de mémoire',
          lignes: [
            'Reich ne fait pas qu\'**imiter un train** : il met la **parole des survivants** au **centre** de l\'œuvre.',
            'La **répétition** peut renforcer la présence de leurs voix dans **notre mémoire**.',
            '**Contraste** : voyages en Amérique / déportations en Europe → réfléchir à la **persécution** ; **transmettre** cette histoire : le **devoir de mémoire**.',
          ],
        },
        {
          type: 'regle',
          titre: 'Les sept mots à retenir',
          lignes: ['**témoignage** · **musique mixte** · **ostinato** · **répétition** · **échantillonnage** · **mélodie de la parole** · **devoir de mémoire**'],
        },
      ],
      items: [
        {
          id: 'dt-t-devoir', type: 'terme', definition: 'L\'obligation de se souvenir des victimes et de transmettre leur histoire', attendu: 'devoir de mémoire',
          accepte: ['le devoir de mémoire'],
        },
        {
          id: 'dt-t-repetition', type: 'terme', definition: 'Le procédé qui reprend sans cesse un motif ou une voix, et peut renforcer leur présence dans la mémoire', attendu: 'répétition',
          accepte: ['la répétition', 'répétitions', 'les répétitions'],
          pieges: [{ si: ['ostinato', 'un ostinato'], resultat: 'presque', message: 'Un ostinato est une répétition, mais le mot à retenir ici est plus large : la répétition.' }],
        },
        {
          id: 'dt-c-imiter', type: 'choix', consigne: BLOC, phrase: 'Au-delà d\'imiter un train, que fait Reich ?',
          options: ['Il met la parole des survivants au centre de l\'œuvre', 'Il étudie le bruit des machines', 'Il raconte l\'histoire des chemins de fer'],
          attendu: 'Il met la parole des survivants au centre de l\'œuvre', explication: 'Le train est là, mais ce sont les voix des survivants qui comptent.',
        },
        {
          id: 'dt-c-repetition', type: 'choix', consigne: BLOC, phrase: 'À quoi sert la répétition des fragments de voix ?',
          options: ['À renforcer leur présence dans notre mémoire', 'À remplir le temps', 'À cacher ce qu\'ils disent'],
          attendu: 'À renforcer leur présence dans notre mémoire', explication: 'Répétées, les voix s\'impriment dans la mémoire de l\'auditeur.',
        },
        {
          id: 'dt-c-reflexion', type: 'choix', consigne: BLOC, phrase: 'À quoi le contraste entre les trains américains et européens fait-il réfléchir ?',
          options: ['À la persécution, et à la responsabilité de transmettre cette histoire', 'Aux progrès des chemins de fer', 'À la vitesse des trains de l\'époque'],
          attendu: 'À la persécution, et à la responsabilité de transmettre cette histoire', explication: 'Les mêmes années, des enfants voyagent en Amérique, d\'autres sont déportés en Europe.',
        },
        {
          id: 'dt-c-problematique', type: 'choix', consigne: BLOC, phrase: 'La problématique du cours : comment la musique et les témoignages sonores peuvent-ils…',
          options: ['évoquer la Shoah et transmettre la mémoire des victimes', 'imiter tous les bruits d\'une gare', 'raconter l\'histoire des chemins de fer'],
          attendu: 'évoquer la Shoah et transmettre la mémoire des victimes', explication: 'C\'est la question à laquelle l\'œuvre répond.',
        },
      ],
    },

    {
      id: 'd3-ecrire',
      seance: 3,
      titre: 'Rédiger : la problématique',
      sousTitre: 'Une réponse complète',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Trois idées : les **témoignages** (qui, comment on les entend), la **musique** (les procédés), la **mémoire** (pourquoi l\'œuvre transmet).'],
        },
      ],
      items: [
        {
          id: 'dt-w-problematique', type: 'decrire',
          sujet: 'Comment, dans Different Trains, la musique et les témoignages sonores évoquent-ils la Shoah et transmettent-ils la mémoire des victimes ?', emoji: '🕯️',
          indices: ['Rachella, Paul et Rachel', 'voix réelles', 'échantillonnage', 'ostinato du train', 'mélodie de la parole', 'sirènes', 'deux sortes de trains', 'répétition', 'devoir de mémoire'],
          consigne: 'Rédige un paragraphe : les témoignages, la musique, la mémoire.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Dans Different Trains, Steve Reich fait entendre les voix réelles de survivants de la Shoah, Rachella, Paul et Rachel, enregistrées puis découpées par échantillonnage : leurs voix sont au centre de l\'œuvre, et leurs témoignages donnent à l\'œuvre une dimension documentaire. La musique les accompagne : l\'ostinato des cordes évoque les trains de la déportation, la mélodie de la parole fait rejouer leurs phrases par l\'alto et le violoncelle, et les sirènes créent la tension. Le titre oppose les trains de son enfance en Amérique à ceux qui déportaient les Juifs d\'Europe, et la répétition des voix les fixe dans notre mémoire : l\'œuvre participe au devoir de mémoire.',
          criteres: [
            { id: 'temoignages', texte: 'Les témoignages : les voix réelles de survivants (par exemple Rachella, Paul et Rachel), enregistrées, au centre de l\'œuvre' },
            { id: 'musique', texte: 'La musique : au moins deux procédés expliqués (ostinato du train, mélodie de la parole, sirènes et tension)' },
            { id: 'memoire', texte: 'La mémoire : le contraste des deux sortes de trains, ou la répétition qui fixe les voix, et le devoir de mémoire' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 8,
    tirage: [
      { etape: 'd1-oeuvre', nombre: 4 },
      { etape: 'd1-contexte', nombre: 3 },
      { etape: 'd2-materiel', nombre: 3 },
      { etape: 'd2-jeu', nombre: 4 },
      { etape: 'd3-extrait', nombre: 2 },
      { etape: 'd3-memoire', nombre: 3 },
    ],
  },
};
