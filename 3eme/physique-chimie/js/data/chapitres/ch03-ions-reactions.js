// Chapitre 3 — Identifier les ions ; les réactions chimiques.
//
// D'après le cahier d'Evan (« Réaction chimique » : III. les tests
// d'identification et l'espèce chimique, IV. Réactions chimiques), la feuille
// « TP : Reconnaissance des ions » (soude et nitrate d'argent, six solutions
// possibles) et deux pages du manuel de révision transmises par Denis
// (« L'identification des ions » : couleurs des solutions, chlorure de baryum
// pour l'ion sulfate, ions aluminium, mesure du pH, trois solutions).
//
// Ce que les sources disent différemment, et ce que l'appli fait :
//   - Fe²⁺ avec la soude : « vert » (TP) ou « vert foncé » (manuel) ;
//   - le cahier écrit « Al + H⁺ → Al²⁺ + H₂ » : l'ion aluminium est Al³⁺ (le
//     manuel, le tableau de la feuille ECE), et l'équation équilibrée est
//     2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂ ; la fiche le dit ;
//   - éthanol C₂H₅OH : 2 carbones, 6 hydrogènes (5 + 1), 1 oxygène.
//
// Les solutions du TP, d'après ses deux tests :
//   chlorure de cuivre : bleu + blanc ; sulfate de cuivre : bleu + rien ;
//   chlorure ferrique (fer III) : rouille + blanc ; sulfate de fer II : vert +
//   rien ; chlorure de zinc : blanc + blanc ; sulfate de zinc : blanc + rien.
// Les trois solutions du manuel : A (vert foncé, blanc au chlorure de baryum)
// = sulfate de fer II ; B (rouille, blanc au nitrate d'argent) = chlorure de
// fer III ; C (blanc au nitrate d'argent, pH = 2) = acide chlorhydrique.
//
// La fiche résume en notes, sans recopier le manuel (le dépôt est public).
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';
const TP = 'Au TP, on teste une solution avec la soude, puis avec le nitrate d\'argent.';

export default {
  id: 'ch03',
  numero: 3,
  titre: 'Identifier les ions ; les réactions chimiques',
  detail: 'Les tests des ions et le TP · Les espèces chimiques et leur formule · Réactifs, produits, équation équilibrée',

  profilMerlin: 'Élève de 3e. Physique-chimie, chapitre « Réaction chimique », parties tests des ions, espèce chimique, '
    + 'réactions chimiques. Tests (réactif → précipité, solide peu soluble qui se dépose au fond du tube) : soude (hydroxyde '
    + 'de sodium) → précipité blanc pour Zn²⁺ (et Al³⁺), bleu pour Cu²⁺, vert (vert foncé) pour Fe²⁺ (fer II), rouille pour '
    + 'Fe³⁺ (fer III) ; nitrate d\'argent → précipité blanc (noircit à la lumière) pour Cl⁻ ; chlorure de baryum → '
    + 'précipité blanc pour SO₄²⁻ ; pH < 7 : ions H⁺, pH > 7 : ions HO⁻. La soude teste les cations (ions métalliques), pas '
    + 'les anions. Couleur des solutions : Cu²⁺ bleu, Fe²⁺ vert pâle, Fe³⁺ rouille, Zn²⁺ et Al³⁺ incolores. TP : quelques '
    + 'mL de solution dans un tube à essai, quelques gouttes de réactif, observer le précipité, comparer au tableau ; '
    + 'solutions possibles : chlorure de cuivre, chlorure ferrique, sulfate de zinc, sulfate de cuivre, sulfate de fer II, '
    + 'chlorure de zinc. Espèce chimique : un atome ou un groupe d\'atomes précis, distingué par sa formule (éléments et '
    + 'nombres) : atome, molécule ou ion ; CO₂ (1 C, 2 O), H₂O (2 H, 1 O), C₂H₅OH (2 C, 6 H, 1 O). Réaction chimique : des '
    + 'espèces disparaissent (réactifs) et d\'autres apparaissent (produits), contrairement à une transformation physique ; '
    + 'on la remarque à l\'apparition d\'un solide ou à un changement de couleur ; la masse se conserve (masse des réactifs = '
    + 'masse des produits) ; équation bilan réactifs → produits, équilibrée : éléments, nombres et charges conservés. '
    + 'Exemples : CH₄ + 2 O₂ → CO₂ + 2 H₂O ; 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂ (le cahier écrit Al²⁺ par erreur).',

  seances: [
    { numero: 1, partie: 'Le cours, III, le TP et le manuel', titre: 'Identifier les ions' },
    { numero: 2, partie: 'Le cours, III et IV', titre: 'Espèces chimiques et réactions' },
  ],

  etapes: [
    // ═══ Séance 1 — Identifier les ions ════════════════════════════════════

    {
      id: 'i1-tests',
      seance: 1,
      titre: 'Les tests des ions',
      sousTitre: 'Réactif, précipité, couleur',
      duree: 6,
      fiche: [
        {
          type: 'regle',
          titre: 'Deux mots',
          lignes: [
            'Un **réactif** : une espèce chimique qu\'on ajoute pour qu\'elle prenne part à une réaction (la soude, le nitrate d\'argent…).',
            'Un **précipité** : un solide peu soluble formé par la réaction, qui se dépose au fond du tube. **Sa couleur dit l\'ion.**',
          ],
        },
        {
          type: 'tableau',
          titre: 'Les tests (TP et manuel)',
          colonnes: ['Réactif', 'Précipité', 'Ion présent'],
          lignes: [
            ['**soude** (hydroxyde de sodium)', 'blanc', 'ion zinc **Zn²⁺** (ou aluminium Al³⁺)'],
            ['**soude**', 'bleu', 'ion cuivre **Cu²⁺**'],
            ['**soude**', 'vert (vert foncé)', 'ion fer II, ferreux, **Fe²⁺**'],
            ['**soude**', 'rouille', 'ion fer III, ferrique, **Fe³⁺**'],
            ['**nitrate d\'argent**', 'blanc, noircit à la lumière', 'ion chlorure **Cl⁻**'],
            ['**chlorure de baryum**', 'blanc', 'ion sulfate **SO₄²⁻**'],
          ],
        },
        {
          type: 'regle',
          titre: 'Sans précipité',
          lignes: [
            'La **couleur de la solution** donne un indice : bleue → Cu²⁺ ; vert pâle → Fe²⁺ ; rouille → Fe³⁺ ; Zn²⁺ et Al³⁺ sont incolores. Un test le confirme.',
            'Le **pH** : **pH < 7** → ions **H⁺** ; **pH > 7** → ions **HO⁻**.',
          ],
        },
        {
          type: 'piege',
          lignes: [
            'La **soude** teste les **cations** (les ions métalliques) ; pour les **anions**, nitrate d\'argent (Cl⁻) ou chlorure de baryum (SO₄²⁻).',
            '**Blanc avec la soude** : zinc **ou** aluminium ; **blanc avec le nitrate d\'argent** : chlorure.',
          ],
        },
      ],
      items: [
        { id: 'id-t-precipite', type: 'terme', definition: 'Un solide peu soluble formé par une réaction, qui se dépose au fond du tube', attendu: 'précipité', accepte: ['un précipité'] },
        { id: 'id-t-reactif', type: 'terme', definition: 'Une espèce chimique qu\'on ajoute pour qu\'elle prenne part à une réaction', attendu: 'réactif', accepte: ['un réactif', 'réactif testeur'] },
        { id: 'id-t-soude', type: 'terme', definition: 'L\'autre nom de la solution d\'hydroxyde de sodium', attendu: 'soude', accepte: ['la soude'] },
        {
          id: 'id-c-bleu', type: 'choix', consigne: BLOC, phrase: 'Avec la soude, un précipité bleu apparaît. Quel ion contient la solution ?',
          options: ['Cu²⁺', 'Fe²⁺', 'Zn²⁺'], attendu: 'Cu²⁺', explication: 'Bleu avec la soude : l\'ion cuivre Cu²⁺.',
        },
        {
          id: 'id-c-vert', type: 'choix', consigne: BLOC, phrase: 'Avec la soude, un précipité vert foncé apparaît. Quel ion contient la solution ?',
          options: ['Fe²⁺ (fer II)', 'Fe³⁺ (fer III)', 'Cu²⁺'], attendu: 'Fe²⁺ (fer II)', explication: 'Vert : l\'ion fer II, ferreux, Fe²⁺.',
        },
        {
          id: 'id-c-rouille', type: 'choix', consigne: BLOC, phrase: 'Avec la soude, un précipité couleur rouille apparaît. Quel ion contient la solution ?',
          options: ['Fe³⁺ (fer III)', 'Fe²⁺ (fer II)', 'Cu²⁺'], attendu: 'Fe³⁺ (fer III)', explication: 'Rouille : l\'ion fer III, ferrique, Fe³⁺.',
        },
        {
          id: 'id-c-blanc-soude', type: 'choix', consigne: BLOC, phrase: 'Avec la soude, un précipité blanc apparaît. Quel ion ce précipité met-il en évidence ?',
          options: ['Zn²⁺ (ou Al³⁺)', 'Cu²⁺', 'Cl⁻'], attendu: 'Zn²⁺ (ou Al³⁺)', explication: 'Blanc avec la soude : zinc ou aluminium. Cl⁻ se teste au nitrate d\'argent.',
        },
        {
          id: 'id-c-chlorure', type: 'choix', consigne: BLOC, phrase: 'Quel réactif met en évidence l\'ion chlorure Cl⁻ ?',
          options: ['Le nitrate d\'argent : précipité blanc', 'La soude : précipité blanc', 'Le chlorure de baryum : précipité blanc'],
          attendu: 'Le nitrate d\'argent : précipité blanc', explication: 'Nitrate d\'argent → précipité blanc qui noircit à la lumière : Cl⁻.',
        },
        {
          id: 'id-c-sulfate', type: 'choix', consigne: BLOC, phrase: 'Quel réactif met en évidence l\'ion sulfate SO₄²⁻ ?',
          options: ['Le chlorure de baryum : précipité blanc', 'Le nitrate d\'argent : précipité blanc', 'La soude : précipité bleu'],
          attendu: 'Le chlorure de baryum : précipité blanc', explication: 'Chlorure de baryum → précipité blanc : SO₄²⁻.',
        },
        {
          id: 'id-c-noircit', type: 'choix', consigne: BLOC, phrase: 'Le précipité blanc du test de l\'ion chlorure, laissé à la lumière…',
          options: ['noircit', 'devient bleu', 'disparaît'], attendu: 'noircit', explication: 'Il noircit à la lumière : c\'est un signe du chlorure.',
        },
        {
          id: 'id-c-anions', type: 'choix', consigne: BLOC, phrase: 'La soude permet-elle de tester la présence d\'anions ?',
          options: ['Non : elle teste les cations, les ions métalliques', 'Oui, tous les anions', 'Oui, seulement l\'ion chlorure'],
          attendu: 'Non : elle teste les cations, les ions métalliques', explication: 'La soude repère Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺, Al³⁺ : des cations.',
        },
        {
          id: 'id-c-ph-acide', type: 'choix', consigne: BLOC, phrase: 'Le pH d\'une solution vaut 2. Quels ions contient-elle ?',
          options: ['Des ions H⁺', 'Des ions HO⁻', 'Aucun ion'], attendu: 'Des ions H⁺', explication: 'pH < 7 : des ions H⁺.',
        },
        {
          id: 'id-c-ph-basique', type: 'choix', consigne: BLOC, phrase: 'Le pH d\'une solution vaut 12. Quels ions contient-elle ?',
          options: ['Des ions HO⁻', 'Des ions H⁺', 'Aucun ion'], attendu: 'Des ions HO⁻', explication: 'pH > 7 : des ions hydroxyde HO⁻.',
        },
        {
          id: 'id-c-couleur', type: 'choix', consigne: BLOC, phrase: 'Avant tout test, une solution est bleue. Quel ion contient-elle sans doute ?',
          options: ['Cu²⁺', 'Fe³⁺', 'Zn²⁺'], attendu: 'Cu²⁺', explication: 'Bleue : sans doute Cu²⁺ (un test à la soude le confirmera).',
        },
      ],
    },

    {
      id: 'i1-tp',
      seance: 1,
      titre: 'Le TP : trois solutions inconnues',
      sousTitre: 'Deux tests, une conclusion',
      duree: 5,
      fiche: [
        {
          type: 'tableau',
          titre: 'Les six solutions possibles du TP',
          colonnes: ['Solution', 'Avec la soude', 'Avec le nitrate d\'argent'],
          lignes: [
            ['chlorure de **cuivre**', 'bleu (Cu²⁺)', 'blanc (Cl⁻)'],
            ['sulfate de **cuivre**', 'bleu (Cu²⁺)', 'rien'],
            ['chlorure **ferrique** (fer III)', 'rouille (Fe³⁺)', 'blanc (Cl⁻)'],
            ['sulfate de **fer II**', 'vert (Fe²⁺)', 'rien'],
            ['chlorure de **zinc**', 'blanc (Zn²⁺)', 'blanc (Cl⁻)'],
            ['sulfate de **zinc**', 'blanc (Zn²⁺)', 'rien'],
          ],
        },
        {
          type: 'regle',
          titre: 'La démarche',
          lignes: [
            'La **soude** dit le **cation** (cuivre, fer, zinc) ; le **nitrate d\'argent** dit s\'il y a des ions **chlorure** — sinon, c\'est un sulfate (à confirmer au chlorure de baryum).',
            'Le nom de la solution : l\'**anion**, puis le **cation** (chlorure **de cuivre** = Cu²⁺ + 2 Cl⁻, neutre).',
          ],
        },
      ],
      items: [
        {
          id: 'id-o-protocole', type: 'ordre', consigne: 'Remets dans l\'ordre le protocole du TP :',
          elements: [
            'Mettre quelques mL de la solution à tester dans un tube à essai.',
            'Ajouter quelques gouttes du réactif testeur (soude ou nitrate d\'argent).',
            'Observer l\'apparition d\'un précipité et noter sa couleur.',
            'Comparer au tableau des tests pour identifier l\'ion.',
          ],
        },
        {
          id: 'id-c-cucl2', type: 'choix', consigne: TP, phrase: 'Précipité bleu avec la soude, blanc avec le nitrate d\'argent. Quelle solution ?',
          options: ['Chlorure de cuivre', 'Sulfate de cuivre', 'Chlorure de zinc'], attendu: 'Chlorure de cuivre',
          explication: 'Bleu : Cu²⁺ ; blanc au nitrate d\'argent : Cl⁻. Chlorure de cuivre.',
        },
        {
          id: 'id-c-cuso4', type: 'choix', consigne: TP, phrase: 'Précipité bleu avec la soude, rien avec le nitrate d\'argent. Quelle solution ?',
          options: ['Sulfate de cuivre', 'Chlorure de cuivre', 'Sulfate de fer II'], attendu: 'Sulfate de cuivre',
          explication: 'Bleu : Cu²⁺ ; pas d\'ions chlorure : le sulfate de cuivre.',
        },
        {
          id: 'id-c-fecl3', type: 'choix', consigne: TP, phrase: 'Précipité rouille avec la soude, blanc avec le nitrate d\'argent. Quelle solution ?',
          options: ['Chlorure ferrique (fer III)', 'Sulfate de fer II', 'Chlorure de cuivre'], attendu: 'Chlorure ferrique (fer III)',
          explication: 'Rouille : Fe³⁺ ; blanc : Cl⁻. Chlorure ferrique.',
        },
        {
          id: 'id-c-feso4', type: 'choix', consigne: TP, phrase: 'Précipité vert avec la soude, rien avec le nitrate d\'argent. Quelle solution ?',
          options: ['Sulfate de fer II', 'Chlorure ferrique (fer III)', 'Sulfate de zinc'], attendu: 'Sulfate de fer II',
          explication: 'Vert : Fe²⁺ ; pas de chlorure : le sulfate de fer II.',
        },
        {
          id: 'id-c-zncl2', type: 'choix', consigne: TP, phrase: 'Précipité blanc avec la soude, et blanc avec le nitrate d\'argent. Quelle solution ?',
          options: ['Chlorure de zinc', 'Sulfate de zinc', 'Chlorure de cuivre'], attendu: 'Chlorure de zinc',
          explication: 'Blanc à la soude : Zn²⁺ ; blanc au nitrate d\'argent : Cl⁻. Chlorure de zinc.',
        },
        {
          id: 'id-c-znso4', type: 'choix', consigne: TP, phrase: 'Précipité blanc avec la soude, rien avec le nitrate d\'argent. Quelle solution ?',
          options: ['Sulfate de zinc', 'Chlorure de zinc', 'Sulfate de cuivre'], attendu: 'Sulfate de zinc',
          explication: 'Zn²⁺, sans chlorure : le sulfate de zinc.',
        },
        {
          id: 'id-c-sulfate-chlorure', type: 'choix', consigne: BLOC,
          phrase: 'Une solution bleue contient des ions Cu²⁺. Pour savoir si c\'est du chlorure ou du sulfate de cuivre, que fais-tu ?',
          options: ['Je teste au nitrate d\'argent (Cl⁻) et au chlorure de baryum (SO₄²⁻)', 'Je teste à la soude', 'Je regarde sa couleur'],
          attendu: 'Je teste au nitrate d\'argent (Cl⁻) et au chlorure de baryum (SO₄²⁻)',
          explication: 'La soude et la couleur disent seulement Cu²⁺ ; ce sont les tests des anions qui tranchent.',
        },
        {
          id: 'id-c-acide', type: 'choix', consigne: BLOC, phrase: 'Une solution donne un précipité blanc avec le nitrate d\'argent, et son pH vaut 2. Quelle est-elle ?',
          options: ['De l\'acide chlorhydrique (H⁺ + Cl⁻)', 'Du chlorure de sodium (Na⁺ + Cl⁻)', 'De la soude'],
          attendu: 'De l\'acide chlorhydrique (H⁺ + Cl⁻)',
          explication: 'Blanc au nitrate d\'argent : Cl⁻ ; pH 2 : H⁺. L\'acide chlorhydrique.',
        },
      ],
    },

    {
      id: 'i1-ecrire',
      seance: 1,
      titre: 'Rédiger : reconnaître une solution',
      sousTitre: 'Le chlorure de cuivre',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Pour chaque test : le **réactif**, ce que tu **observes**, l\'**ion** que ça prouve. Puis conclus.'],
        },
      ],
      items: [
        {
          id: 'id-w-cucl2', type: 'decrire', sujet: 'Comment montres-tu qu\'une solution est du chlorure de cuivre ? Décris les deux tests et ce que tu observes.', emoji: '🧪',
          indices: ['tube à essai', 'soude', 'précipité bleu', 'Cu²⁺', 'nitrate d\'argent', 'précipité blanc', 'Cl⁻'],
          consigne: 'Rédige quelques lignes : les deux tests, les observations, la conclusion.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Je verse un peu de la solution dans deux tubes à essai. Dans le premier, j\'ajoute quelques gouttes de soude : un précipité bleu apparaît, la solution contient des ions cuivre Cu²⁺. Dans le second, j\'ajoute du nitrate d\'argent : un précipité blanc apparaît (il noircit à la lumière), la solution contient des ions chlorure Cl⁻. C\'est donc du chlorure de cuivre (Cu²⁺ + 2 Cl⁻).',
          criteres: [
            { id: 'soude', texte: 'Le test à la soude : précipité bleu → ions cuivre Cu²⁺' },
            { id: 'nitrate', texte: 'Le test au nitrate d\'argent : précipité blanc → ions chlorure Cl⁻' },
            { id: 'conclusion', texte: 'La conclusion : Cu²⁺ et Cl⁻, c\'est du chlorure de cuivre' },
          ],
        },
      ],
    },

    // ═══ Séance 2 — Espèces chimiques et réactions ═════════════════════════

    {
      id: 'i2-especes',
      seance: 2,
      titre: 'Espèce chimique et formule',
      sousTitre: 'Compter les atomes',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'L\'espèce chimique',
          lignes: [
            'Une **espèce chimique** est un atome ou un groupe d\'atomes précis : un **atome**, une **molécule** ou un **ion**.',
            'Sa **formule chimique** donne les **éléments** qui la composent et leur **nombre** (le petit chiffre en bas, après le symbole).',
          ],
        },
        {
          type: 'tableau',
          titre: 'Lire une formule',
          colonnes: ['Formule', 'Ce qu\'elle contient'],
          lignes: [
            ['**CO₂** (dioxyde de carbone)', '1 carbone + 2 oxygènes'],
            ['**H₂O** (eau)', '2 hydrogènes + 1 oxygène'],
            ['**C₂H₅OH** (éthanol)', '2 carbones + **6** hydrogènes (5 + 1) + 1 oxygène'],
            ['**CH₄** (méthane)', '1 carbone + 4 hydrogènes'],
          ],
        },
      ],
      items: [
        { id: 'id-t-espece', type: 'terme', definition: 'Un atome ou un groupe d\'atomes précis, reconnu par sa formule chimique', attendu: 'espèce chimique', accepte: ['une espèce chimique'] },
        { id: 'id-t-formule', type: 'terme', definition: 'L\'écriture qui donne les éléments d\'une espèce chimique et leur nombre', attendu: 'formule chimique', accepte: ['la formule chimique', 'formule'] },
        {
          id: 'id-r-co2', type: 'reponse', question: 'Combien d\'atomes d\'oxygène dans une molécule de CO₂ ?', attendu: '2',
          nombre: 2, ecart: 0, indice: 'Le petit chiffre après O.',
          pieges: [{ nombre: 1, message: 'Le petit 2 après le O compte les oxygènes : 2.' }, { nombre: 3, message: '3, c\'est le nombre total d\'atomes (1 C + 2 O). Les oxygènes : 2.' }],
          explication: 'CO₂ : 1 carbone et 2 oxygènes.',
        },
        {
          id: 'id-r-ethanol-h', type: 'reponse', question: 'Combien d\'atomes d\'hydrogène dans une molécule d\'éthanol C₂H₅OH ?', attendu: '6',
          nombre: 6, ecart: 0, indice: 'Il y a des H à deux endroits de la formule.',
          pieges: [{ nombre: 5, message: 'N\'oublie pas le H de « OH » à la fin : 5 + 1 = 6.' }],
          explication: 'C₂H₅OH : 5 + 1 = 6 hydrogènes.',
        },
        {
          id: 'id-r-ethanol-c', type: 'reponse', question: 'Combien d\'atomes de carbone dans une molécule d\'éthanol C₂H₅OH ?', attendu: '2',
          nombre: 2, ecart: 0, indice: 'Le petit chiffre après C.',
          pieges: [{ nombre: 1, message: 'Le petit 2 après le C : 2 carbones.' }],
          explication: 'C₂H₅OH : 2 carbones.',
        },
        {
          id: 'id-r-ethanol-tout', type: 'reponse', question: 'Combien d\'atomes en tout dans une molécule d\'éthanol C₂H₅OH ?', attendu: '9',
          nombre: 9, ecart: 0, indice: 'Carbones + hydrogènes + oxygènes.',
          pieges: [{ nombre: 8, message: 'Le H de « OH » compte aussi : 2 + 6 + 1 = 9.' }],
          explication: '2 C + 6 H + 1 O = 9 atomes.',
        },
        {
          id: 'id-c-espece', type: 'choix', consigne: BLOC, phrase: 'Une espèce chimique peut être…',
          options: ['un atome, une molécule ou un ion', 'seulement une molécule', 'un mélange de plusieurs corps'], attendu: 'un atome, une molécule ou un ion',
          explication: 'Un atome, une molécule ou un ion : chacun a sa formule.',
        },
      ],
    },

    {
      id: 'i2-reactions',
      seance: 2,
      titre: 'Réactifs, produits, équation',
      sousTitre: 'La masse se conserve, l\'équation s\'équilibre',
      duree: 6,
      fiche: [
        {
          type: 'regle',
          titre: 'La réaction chimique',
          lignes: [
            'Dans une **réaction chimique**, des espèces **disparaissent** (les **réactifs**) et d\'autres **apparaissent** (les **produits**). Dans une transformation **physique**, les espèces restent les mêmes.',
            'On la remarque souvent à l\'**apparition d\'un solide** ou à un **changement de couleur**.',
            'La **masse se conserve** : masse des réactifs = masse des produits.',
            'On l\'écrit avec une **équation bilan** : réactif 1 + réactif 2 → produit 1 + produit 2. Elle doit être **équilibrée** : les **éléments**, leur **nombre** et les **charges** sont les mêmes des deux côtés.',
          ],
        },
        {
          type: 'tableau',
          titre: 'Vérifier l\'équilibre : CH₄ + 2 O₂ → CO₂ + 2 H₂O',
          colonnes: ['Élément', 'À gauche', 'À droite'],
          lignes: [
            ['C', '1', '1'],
            ['H', '4', '2 × 2 = 4'],
            ['O', '2 × 2 = 4', '2 + 2 = 4'],
          ],
        },
        {
          type: 'piege',
          lignes: ['Ton cahier écrit « Al + H⁺ → Al²⁺ + H₂ ». L\'ion aluminium est **Al³⁺**, et l\'équation équilibrée est **2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂** : 2 Al, 6 H et 6 charges + de chaque côté.'],
        },
      ],
      items: [
        { id: 'id-t-reactifs', type: 'terme', definition: 'Les espèces présentes au départ, qui disparaissent pendant la réaction', attendu: 'réactifs', accepte: ['les réactifs', 'réactif'] },
        { id: 'id-t-produits', type: 'terme', definition: 'Les espèces qui apparaissent pendant la réaction et sont là à la fin', attendu: 'produits', accepte: ['les produits', 'produit'] },
        {
          id: 'id-t-equation', type: 'terme', definition: 'L\'écriture d\'une réaction : réactifs → produits', attendu: 'équation bilan',
          accepte: ['une équation bilan', 'l\'équation bilan', 'équation-bilan', 'équation de réaction', 'équation chimique', 'équation'],
        },
        {
          id: 'id-c-chimique', type: 'choix', consigne: BLOC, phrase: 'Qu\'est-ce qui distingue une réaction chimique d\'une transformation physique ?',
          options: ['Des espèces chimiques disparaissent et d\'autres apparaissent', 'La température change', 'L\'état change (solide, liquide, gaz)'],
          attendu: 'Des espèces chimiques disparaissent et d\'autres apparaissent',
          explication: 'Un changement d\'état est physique : l\'eau reste de l\'eau. Une réaction crée de nouvelles espèces.',
        },
        {
          id: 'id-c-signes', type: 'choix', consigne: BLOC, phrase: 'À quoi remarque-t-on souvent une réaction chimique ?',
          options: ['À l\'apparition d\'un solide ou à un changement de couleur', 'À un changement de récipient', 'On ne peut jamais la voir'],
          attendu: 'À l\'apparition d\'un solide ou à un changement de couleur',
          explication: 'Le précipité des tests des ions en est un exemple.',
        },
        {
          id: 'id-c-masse', type: 'choix', consigne: BLOC, phrase: 'Pendant une réaction chimique, la masse…',
          options: ['se conserve : masse des réactifs = masse des produits', 'augmente', 'diminue'], attendu: 'se conserve : masse des réactifs = masse des produits',
          explication: 'Les atomes ne disparaissent pas : ils se réarrangent.',
        },
        {
          id: 'id-r-masse', type: 'reponse', question: '12 g de carbone brûlent avec 32 g de dioxygène, et tout réagit. Quelle masse de dioxyde de carbone se forme (en g) ?', attendu: '44 g',
          nombre: 44, ecart: 0, indice: 'La masse se conserve.',
          pieges: [{ nombre: 20, message: 'On n\'enlève pas : la masse des produits égale la somme des masses des réactifs, 12 + 32 = 44 g.' }],
          explication: 'Masse conservée : 12 + 32 = 44 g.',
        },
        {
          id: 'id-c-equilibree', type: 'choix', consigne: BLOC, phrase: 'Une équation bilan équilibrée conserve…',
          options: ['les éléments, leur nombre et les charges', 'seulement les molécules', 'seulement la couleur'], attendu: 'les éléments, leur nombre et les charges',
          explication: 'Mêmes atomes, en même nombre, et même charge totale de chaque côté.',
        },
        {
          id: 'id-c-ch4', type: 'choix', consigne: BLOC, phrase: 'Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, pourquoi faut-il 2 H₂O ?',
          options: ['Pour retrouver les 4 hydrogènes de CH₄', 'Pour qu\'il y ait plus d\'eau', 'Parce que l\'eau est un produit'],
          attendu: 'Pour retrouver les 4 hydrogènes de CH₄',
          explication: 'CH₄ a 4 H ; une molécule d\'eau en a 2 : il en faut 2.',
        },
        {
          id: 'id-r-oxygene', type: 'reponse', question: 'Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, combien d\'atomes d\'oxygène y a-t-il de chaque côté ?', attendu: '4',
          nombre: 4, ecart: 0, indice: '2 O₂ à gauche ; CO₂ et 2 H₂O à droite.',
          pieges: [{ nombre: 2, message: 'Le 2 devant O₂ multiplie : 2 × 2 = 4. À droite : 2 (CO₂) + 2 (2 H₂O) = 4.' }, { nombre: 3, message: 'À droite, 2 H₂O donne 2 oxygènes, plus 2 dans CO₂ : 4.' }],
          explication: 'À gauche 2 × 2 = 4 ; à droite 2 + 2 = 4.',
        },
        {
          id: 'id-r-h2o', type: 'reponse', question: 'Complète pour équilibrer : 2 H₂ + O₂ → … H₂O. Quel nombre faut-il devant H₂O ?', attendu: '2',
          nombre: 2, ecart: 0, indice: 'Compte les oxygènes : 2 à gauche.',
          pieges: [{ nombre: 1, message: 'Avec 1 H₂O, il n\'y a qu\'un oxygène à droite, pour 2 à gauche. Il en faut 2 : 2 H₂ + O₂ → 2 H₂O.' }],
          explication: '2 H₂ + O₂ → 2 H₂O : 4 H et 2 O de chaque côté.',
        },
        {
          id: 'id-c-aluminium', type: 'choix', consigne: BLOC, phrase: 'Laquelle de ces équations est équilibrée ?',
          options: ['2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂', 'Al + H⁺ → Al³⁺ + H₂', 'Al + 2 H⁺ → Al³⁺ + H₂'], attendu: '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂',
          explication: '2 Al, 6 H et 6 charges + de chaque côté. « Al + 2 H⁺ → Al³⁺ + H₂ » a les bons atomes, mais 2 charges + à gauche et 3 à droite.',
        },
      ],
    },

    {
      id: 'i2-ecrire',
      seance: 2,
      titre: 'Rédiger : la combustion du méthane',
      sousTitre: 'Réactifs, produits, équilibre',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Nomme les **réactifs** et les **produits**, compte les atomes de **chaque élément** des deux côtés, et dis ce qui se **conserve**.'],
        },
      ],
      items: [
        {
          id: 'id-w-methane', type: 'decrire', sujet: 'Le méthane brûle : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Nomme les réactifs et les produits, et montre que l\'équation est équilibrée.', emoji: '🔥',
          indices: ['réactifs', 'méthane', 'dioxygène', 'produits', 'dioxyde de carbone', 'eau', 'C : 1 = 1', 'H : 4 = 4', 'O : 4 = 4', 'masse conservée'],
          consigne: 'Rédige quelques lignes : réactifs et produits, le compte des atomes, ce qui se conserve.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Les réactifs sont le méthane CH₄ et le dioxygène O₂ ; les produits sont le dioxyde de carbone CO₂ et l\'eau H₂O. L\'équation est équilibrée : il y a 1 carbone de chaque côté, 4 hydrogènes (4 dans CH₄, 2 × 2 dans 2 H₂O) et 4 oxygènes (2 × 2 dans 2 O₂ ; 2 dans CO₂ et 2 dans 2 H₂O). Les atomes sont conservés, donc la masse aussi : la masse des réactifs est égale à celle des produits.',
          criteres: [
            { id: 'especes', texte: 'Les réactifs (méthane, dioxygène) et les produits (dioxyde de carbone, eau)' },
            { id: 'equilibre', texte: 'L\'équilibre vérifié élément par élément : C 1 = 1, H 4 = 4, O 4 = 4' },
            { id: 'conservation', texte: 'Ce qui se conserve : les atomes, donc la masse (réactifs = produits)' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 10,
    tirage: [
      { etape: 'i1-tests', nombre: 5 },
      { etape: 'i1-tp', nombre: 4 },
      { etape: 'i2-especes', nombre: 3 },
      { etape: 'i2-reactions', nombre: 5 },
    ],
  },
};
