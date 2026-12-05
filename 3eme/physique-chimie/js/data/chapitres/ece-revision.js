// Révision ECE — la feuille de révision, exercice par exercice.
//
// D'après la feuille « Révision ECE - 3e » du Drive d'Evan (5 décembre 2026) :
// I. la masse volumique d'une colonne du Parthénon, II. la solubilité du sel
// (le tableau de 50 à 100 °C), III. atomes et ions (l'acide chlorhydrique,
// l'ion chlorure, les masses des protons et des électrons). Ce n'est pas un
// chapitre du cours : l'appli l'affiche « Révision ECE ».
//
// Chaque résultat est recalculé dans tools/tester-moteur.mjs :
//   I.   V = π × 2² × 10 = 125,66… m³ (125,6 avec π ≈ 3,14) ;
//        ρ = 60 000 ÷ 125,66 = 477,5 kg/m³ (477,7 avec 125,6) ;
//   II.  50 °C : 367 × 3,5 = 1 284,5 g ; 80 °C : 379 × 0,75 = 284,25 g,
//        400 − 284,25 = 115,75 g restent solides : la solution est saturée ;
//   III. Cl⁻ : 17 protons, 18 électrons, 35 − 17 = 18 neutrons ;
//        protons : 17 × 1,67 = 28,39, soit 28,39 × 10⁻²⁷ = 2,839 × 10⁻²⁶ kg ;
//        électrons de l'atome : 17 × 9,109 = 154,853, soit 1,549 × 10⁻²⁹ kg ;
//        atome ≈ 35 × 1,67 × 10⁻²⁷ = 5,85 × 10⁻²⁶ kg : les électrons en font
//        environ 0,03 %.
// L'appli ne lit pas les puissances de dix tapées au clavier : on calcule le
// produit, puis on choisit la bonne écriture parmi trois.
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';
const PARTHENON = 'Une colonne du Parthénon : un cylindre de pierre de rayon r = 2 m et de hauteur h = 10 m, de masse 60 tonnes.';
const HCL = 'L\'acide chlorhydrique contient des ions H⁺ et des ions chlorure Cl⁻ (Z = 17, A = 35). Masse d\'un nucléon : 1,67 × 10⁻²⁷ kg ; masse d\'un électron : 9,109 × 10⁻³¹ kg.';

export default {
  id: 'ece',
  numero: 4,
  surtitre: 'Révision ECE',
  badge: '★',
  titre: 'La feuille de révision',
  detail: 'La masse volumique du Parthénon · La solubilité du sel · L\'ion chlorure et ses masses',

  profilMerlin: 'Élève de 3e. Physique-chimie, révision pour l\'ECE, d\'après sa feuille. I. Une colonne du Parthénon '
    + 'est un cylindre de rayon 2 m et de hauteur 10 m, de masse 60 tonnes : V = π × r² × h = π × 4 × 10 ≈ 125,7 m³ ; '
    + 'ρ = m ÷ V = 60 000 kg ÷ 125,7 m³ ≈ 477 kg/m³ (convertir les tonnes en kg). II. Masse maximale de sel (NaCl) '
    + 'dans 1 L d\'eau : 367 g à 50 °C, 370 à 60, 375 à 70, 379 à 80, 385 à 90, 390 g à 100 °C ; graphique avec la '
    + 'température en abscisse ; la solubilité augmente avec la température ; à 50 °C, dans 3,5 L : 367 × 3,5 = 1 284,5 g ; '
    + 'à 80 °C, dans 750 mL : 379 × 0,75 = 284,25 g au maximum, donc 400 g ne se dissolvent pas tous : mélange hétérogène, '
    + 'solution saturée, 400 − 284,25 = 115,75 g restent au fond. III. L\'acide chlorhydrique : ions H⁺ et Cl⁻. Cl⁻ est un '
    + 'anion : 17 protons, 18 électrons, 18 neutrons. Masse des protons du chlore : 17 × 1,67 × 10⁻²⁷ = 2,839 × 10⁻²⁶ kg ; '
    + 'des électrons de l\'atome : 17 × 9,109 × 10⁻³¹ ≈ 1,549 × 10⁻²⁹ kg ; l\'atome pèse environ 35 × 1,67 × 10⁻²⁷ = '
    + '5,85 × 10⁻²⁶ kg : les électrons en font environ 0,03 %, presque toute la masse est dans le noyau.',

  seances: [
    { numero: 1, partie: 'Exercices I et II', titre: 'La masse volumique et la solubilité' },
    { numero: 2, partie: 'Exercice III', titre: 'Atomes et ions' },
  ],

  etapes: [
    // ═══ Séance 1 — Le Parthénon, la solubilité ════════════════════════════

    {
      id: 'e1-parthenon',
      seance: 1,
      titre: 'I. Le Parthénon',
      sousTitre: 'Le volume d\'un cylindre, puis ρ = m ÷ V',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'La méthode',
          lignes: [
            'Le volume d\'un cylindre : **V = π × r² × h** (r au carré : r × r).',
            'Convertir la masse : **1 tonne = 1 000 kg**. Puis **ρ = m ÷ V**, en kg/m³.',
            'Colonne : V = π × 2² × 10 = π × 40 ≈ **125,7 m³** ; ρ = 60 000 ÷ 125,7 ≈ **477 kg/m³**.',
          ],
        },
        {
          type: 'piege',
          lignes: ['2 × π × r × h n\'est pas le volume (c\'est la surface du tour du cylindre) : ici, avec r = 2, il donne par hasard le même nombre, mais la formule est **π × r² × h**.'],
        },
      ],
      items: [
        { id: 'ec-t-masse-volumique', type: 'terme', definition: 'La masse d\'une unité de volume d\'un matériau, notée ρ', attendu: 'masse volumique', accepte: ['la masse volumique'] },
        {
          id: 'ec-c-formule', type: 'choix', consigne: BLOC, phrase: 'Le volume d\'un cylindre de rayon r et de hauteur h, c\'est…',
          options: ['π × r² × h', '2 × π × r × h', 'π × r × h'], attendu: 'π × r² × h',
          explication: 'π × r² est l\'aire du disque de base, multipliée par la hauteur.',
        },
        {
          id: 'ec-r-volume', type: 'reponse', question: `${PARTHENON} Calcule son volume, en m³, arrondi à l'unité.`, attendu: '126 m³',
          nombre: 125.66, ecart: 0.5, indice: 'V = π × r² × h = π × 2 × 2 × 10.',
          pieges: [
            { nombre: 62.83, message: 'Tu as oublié le carré : r² = 2 × 2 = 4, donc V = π × 4 × 10 ≈ 125,7 m³.' },
            { nombre: 502.65, ecart: 1, message: '2 m, c\'est le rayon, pas le diamètre : V = π × 2² × 10 ≈ 125,7 m³.' },
            { nombre: 40, message: 'Il manque π : V = π × 40 ≈ 125,7 m³.' },
          ],
          explication: 'V = π × 2² × 10 = π × 40 ≈ 125,7 m³ (125,6 avec π ≈ 3,14).',
        },
        {
          id: 'ec-r-tonnes', type: 'reponse', question: `${PARTHENON} Combien de kilogrammes font 60 tonnes ?`, attendu: '60 000 kg',
          nombre: 60000, ecart: 0, indice: '1 tonne = 1 000 kg.',
          pieges: [{ nombre: 6000, message: '1 tonne = 1 000 kg : 60 × 1 000 = 60 000 kg.' }, { nombre: 600, message: '1 tonne = 1 000 kg : 60 000 kg.' }],
          explication: '60 × 1 000 = 60 000 kg.',
        },
        {
          id: 'ec-r-rho', type: 'reponse', question: `${PARTHENON} Calcule la masse volumique de la pierre, en kg/m³, arrondie à l'unité.`, attendu: '477 kg/m³',
          nombre: 477.5, ecart: 1.5, indice: 'ρ = m ÷ V, avec m en kg et V en m³.',
          pieges: [
            { nombre: 0.4775, ecart: 0.002, message: 'Tu as gardé les tonnes : 60 t = 60 000 kg, donc ρ = 60 000 ÷ 125,7 ≈ 477 kg/m³.' },
            { nombre: 0.0021, ecart: 0.0002, message: 'La division est à l\'envers : ρ = m ÷ V = 60 000 ÷ 125,7.' },
            { nombre: 955, ecart: 2, message: 'Ton volume a oublié le carré (62,8 m³) : avec V ≈ 125,7 m³, ρ ≈ 477 kg/m³.' },
            { nombre: 119.4, ecart: 0.5, message: 'Ton volume a pris le diamètre (502,7 m³) : avec r = 2 m, V ≈ 125,7 m³ et ρ ≈ 477 kg/m³.' },
          ],
          explication: 'ρ = 60 000 ÷ 125,7 ≈ 477 kg/m³ (477,7 avec V = 125,6).',
        },
      ],
    },

    {
      id: 'e1-solubilite',
      seance: 1,
      titre: 'II. La solubilité du sel',
      sousTitre: 'Lire le tableau, proportionner, conclure',
      duree: 5,
      fiche: [
        {
          type: 'tableau',
          titre: 'Masse maximale de sel (NaCl) dissoute dans 1 L d\'eau',
          colonnes: ['50 °C', '60 °C', '70 °C', '80 °C', '90 °C', '100 °C'],
          lignes: [['367 g', '370 g', '375 g', '379 g', '385 g', '390 g']],
        },
        {
          type: 'regle',
          titre: 'La méthode',
          lignes: [
            'Le graphique : la **température en abscisse**, la **masse maximale** en ordonnée. Quand la température augmente, la solubilité **augmente**.',
            'Pour un autre volume d\'eau : on **multiplie** par le volume en litres (750 mL = **0,75 L**).',
            'Si on met **plus** de sel que la masse maximale, le surplus **reste solide** : le mélange est **hétérogène**, la solution est **saturée**.',
          ],
        },
      ],
      items: [
        {
          id: 'ec-c-abscisse', type: 'choix', consigne: BLOC, phrase: 'Pour tracer la solubilité en fonction de la température, que met-on en abscisse (l\'axe horizontal) ?',
          options: ['La température', 'La masse maximale de sel', 'Le volume d\'eau'], attendu: 'La température',
          explication: '« En fonction de la température » : la température en abscisse, la masse en ordonnée.',
        },
        {
          id: 'ec-c-evolution', type: 'choix', consigne: BLOC, phrase: 'La masse maximale de sel qu\'on peut dissoudre dans 1 L d\'eau passe de 367 g à 50 °C à 390 g à 100 °C. Quand la température augmente, la solubilité du sel…',
          options: ['augmente', 'diminue', 'ne change pas'], attendu: 'augmente',
          explication: 'De 367 g à 50 °C jusqu\'à 390 g à 100 °C : elle augmente.',
        },
        {
          id: 'ec-r-50', type: 'reponse', question: 'À 50 °C, on peut dissoudre au maximum 367 g de sel dans 1 L d\'eau. Quelle masse de sel peut-on dissoudre dans 3,5 L d\'eau (en g) ?', attendu: '1 284,5 g',
          nombre: 1284.5, ecart: 0.5, indice: '367 g pour 1 L : combien pour 3,5 L ?',
          pieges: [
            { nombre: 367, message: '367 g, c\'est pour 1 L. Pour 3,5 L : 367 × 3,5 = 1 284,5 g.' },
            { nombre: 104.86, ecart: 0.5, message: 'On multiplie, on ne divise pas : plus d\'eau, plus de sel. 367 × 3,5 = 1 284,5 g.' },
            { nombre: 379, message: '379 g, c\'est pour 1 L à 80 °C. À 50 °C : 367 g par litre, donc 367 × 3,5 = 1 284,5 g.' },
          ],
          explication: '367 × 3,5 = 1 284,5 g.',
        },
        {
          id: 'ec-r-80', type: 'reponse', question: 'À 80 °C, on peut dissoudre au maximum 379 g de sel dans 1 L d\'eau. Quelle masse de sel peut-on dissoudre au maximum dans 750 mL d\'eau (en g) ?', attendu: '284,25 g',
          nombre: 284.25, ecart: 0.5, indice: '750 mL = 0,75 L.',
          pieges: [
            { nombre: 284250, message: 'Convertis d\'abord : 750 mL = 0,75 L. 379 × 0,75 = 284,25 g.' },
            { nombre: 379, message: '379 g, c\'est pour 1 L. Pour 0,75 L : 379 × 0,75 = 284,25 g.' },
          ],
          explication: '379 × 0,75 = 284,25 g.',
        },
        {
          id: 'ec-c-melange', type: 'choix', consigne: BLOC, phrase: 'À 80 °C, on peut dissoudre au maximum 379 g de sel dans 1 L d\'eau. On essaie de dissoudre 400 g de sel dans 750 mL d\'eau. Le mélange sera…',
          options: ['hétérogène : du sel reste solide, la solution est saturée', 'homogène : tout le sel se dissout', 'homogène, mais la solution est saturée'],
          attendu: 'hétérogène : du sel reste solide, la solution est saturée',
          explication: '400 g > 284,25 g : le surplus reste au fond, la solution est saturée.',
        },
        {
          id: 'ec-t-saturee', type: 'terme', definition: 'Une solution qui ne peut plus dissoudre de soluté : le surplus reste solide', attendu: 'solution saturée',
          accepte: ['saturée', 'une solution saturée'],
        },
        {
          id: 'ec-r-reste', type: 'reponse', question: 'À 80 °C, 379 g de sel au maximum dans 1 L d\'eau. On met 400 g de sel dans 750 mL d\'eau : quelle masse de sel reste solide au fond (en g) ?', attendu: '115,75 g',
          nombre: 115.75, ecart: 0.5, indice: 'Ce qu\'on a mis, moins ce qui se dissout (379 × 0,75).',
          pieges: [
            { nombre: 284.25, message: '284,25 g, c\'est ce qui se dissout. Ce qui reste : 400 − 284,25 = 115,75 g.' },
            { nombre: 21, message: 'Avec 379 g, tu as pris la valeur pour 1 L. Pour 0,75 L : 284,25 g dissous, 400 − 284,25 = 115,75 g restent.' },
          ],
          explication: '400 − 284,25 = 115,75 g restent solides.',
        },
      ],
    },

    {
      id: 'e1-ecrire',
      seance: 1,
      titre: 'Rédiger : la solution saturée',
      sousTitre: 'Un calcul, une comparaison, une conclusion',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['**Calcule** la masse maximale, **compare** avec 400 g, puis **conclus** : homogène ou pas, et comment s\'appelle la solution.'],
        },
      ],
      items: [
        {
          id: 'ec-w-saturee', type: 'decrire', sujet: 'À 80 °C, j\'essaie de dissoudre 400 g de sel dans 750 mL d\'eau. Le mélange sera-t-il homogène ? Comment nomme-t-on cette solution ? Justifie avec un calcul.', emoji: '🧂',
          indices: ['379 g dans 1 L', '750 mL = 0,75 L', '379 × 0,75 = 284,25 g', '400 g > 284,25 g', 'hétérogène', 'saturée', '115,75 g'],
          consigne: 'Rédige quelques lignes : le calcul, la comparaison, la conclusion.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'À 80 °C, on peut dissoudre au maximum 379 g de sel dans 1 L d\'eau. Dans 750 mL, soit 0,75 L, on peut donc en dissoudre 379 × 0,75 = 284,25 g. Comme 400 g est plus que 284,25 g, tout le sel ne se dissout pas : le mélange sera hétérogène, et la solution est saturée. Il restera 400 − 284,25 = 115,75 g de sel au fond.',
          criteres: [
            { id: 'calcul', texte: 'Le calcul : 379 × 0,75 = 284,25 g (750 mL = 0,75 L)' },
            { id: 'comparaison', texte: 'La comparaison : 400 g est plus que 284,25 g, tout ne se dissout pas' },
            { id: 'conclusion', texte: 'La conclusion : mélange hétérogène, solution saturée (115,75 g restent solides)' },
          ],
        },
      ],
    },

    // ═══ Séance 2 — Atomes et ions ═════════════════════════════════════════

    {
      id: 'e2-chlore',
      seance: 2,
      titre: 'III. L\'acide chlorhydrique',
      sousTitre: 'L\'ion chlorure, ses masses',
      duree: 6,
      fiche: [
        {
          type: 'tableau',
          titre: 'L\'ion chlorure ³⁵₁₇Cl⁻',
          colonnes: ['Particule', 'Nombre', 'Pourquoi'],
          lignes: [
            ['protons', '**17**', 'Z = 17'],
            ['électrons', '**18**', 'un de plus (charge −) : c\'est un **anion**'],
            ['neutrons', '**18**', 'A − Z = 35 − 17'],
          ],
        },
        {
          type: 'regle',
          titre: 'Calculer avec des puissances de dix',
          lignes: [
            'On multiplie les nombres, on **garde la puissance de dix** : 17 × 1,67 × 10⁻²⁷ = **28,39 × 10⁻²⁷ kg**.',
            'Pour l\'écrire proprement (un seul chiffre avant la virgule), on décale la virgule et on ajoute 1 à la puissance : 28,39 × 10⁻²⁷ = **2,839 × 10⁻²⁶ kg**.',
            'Les électrons de l\'**atome** de chlore (17, pas 18) : 17 × 9,109 × 10⁻³¹ = 154,853 × 10⁻³¹ ≈ **1,549 × 10⁻²⁹ kg**. (Si ta copie parle de l\'ion Cl⁻, 18 électrons : 18 × 9,109 × 10⁻³¹ ≈ 1,640 × 10⁻²⁹ kg.)',
            'L\'atome pèse environ 35 × 1,67 × 10⁻²⁷ ≈ 5,85 × 10⁻²⁶ kg : les électrons n\'en font qu\'environ **0,03 %**. Presque toute la masse est dans le **noyau**.',
          ],
        },
      ],
      items: [
        {
          id: 'ec-c-hcl', type: 'choix', consigne: BLOC, phrase: 'L\'acide chlorhydrique est composé de deux ions. Lesquels ?',
          options: ['L\'ion hydrogène H⁺ et l\'ion chlorure Cl⁻', 'L\'ion sodium Na⁺ et l\'ion chlorure Cl⁻', 'L\'ion hydroxyde HO⁻ et l\'ion hydrogène H⁺'],
          attendu: 'L\'ion hydrogène H⁺ et l\'ion chlorure Cl⁻',
          explication: 'Acide chlorhydrique : H⁺ + Cl⁻ (son pH est inférieur à 7).',
        },
        {
          id: 'ec-t-anion', type: 'terme', definition: 'Un ion chargé négativement, qui a gagné un ou plusieurs électrons', attendu: 'anion', accepte: ['un anion'],
          pieges: [{ si: ['cation', 'un cation'], message: 'Un cation est positif : il a perdu des électrons. L\'ion négatif : un anion.' }],
        },
        {
          id: 'ec-c-anion', type: 'choix', consigne: BLOC, phrase: 'À quelle catégorie d\'ions appartient l\'ion chlorure ?',
          options: ['Aux anions', 'Aux cations', 'Aux atomes neutres'], attendu: 'Aux anions',
          explication: 'Il est chargé négativement (Cl⁻) : c\'est un anion.',
        },
        {
          id: 'ec-r-electrons', type: 'reponse', question: `${HCL} Combien d'électrons a l'ion chlorure ?`, attendu: '18',
          nombre: 18, ecart: 0, indice: 'Le signe − : un électron de plus que de protons.',
          pieges: [{ nombre: 17, message: '17, c\'est l\'atome neutre. L\'ion Cl⁻ a gagné un électron : 18.' }],
          explication: '17 + 1 = 18 électrons.',
        },
        {
          id: 'ec-r-neutrons', type: 'reponse', question: `${HCL} Combien de neutrons a l'ion chlorure ?`, attendu: '18',
          nombre: 18, ecart: 0, indice: 'A − Z.',
          pieges: [{ nombre: 35, message: '35, c\'est A. Les neutrons : 35 − 17 = 18.' }, { nombre: 17, message: '17, ce sont les protons. Les neutrons : 35 − 17 = 18.' }],
          explication: '35 − 17 = 18 neutrons.',
        },
        {
          id: 'ec-r-mp', type: 'reponse', question: `${HCL} La masse des protons du chlore, en × 10⁻²⁷ kg : multiplie son nombre de protons par 1,67.`, attendu: '28,39',
          nombre: 28.39, ecart: 0.011, indice: 'Le chlore a 17 protons ; chacun pèse 1,67 × 10⁻²⁷ kg.',
          pieges: [
            { nombre: 30.06, ecart: 0.011, message: '18 × 1,67 ? Le chlore a 17 protons (Z = 17) : 17 × 1,67 = 28,39.' },
            { nombre: 58.45, ecart: 0.011, message: '35 × 1,67, c\'est la masse de tous les nucléons. Les protons seuls : 17 × 1,67 = 28,39.' },
          ],
          explication: '17 × 1,67 = 28,39 : 28,39 × 10⁻²⁷ kg.',
        },
        {
          id: 'ec-c-mp', type: 'choix', consigne: BLOC, phrase: '28,39 × 10⁻²⁷ kg, en écriture scientifique (un seul chiffre avant la virgule), c\'est…',
          options: ['2,839 × 10⁻²⁶ kg', '2,839 × 10⁻²⁸ kg', '283,9 × 10⁻²⁶ kg'], attendu: '2,839 × 10⁻²⁶ kg',
          explication: 'La virgule recule d\'un cran (28,39 devient 2,839, dix fois plus petit) : on compense en montant la puissance d\'un cran, de 10⁻²⁷ à 10⁻²⁶.',
        },
        {
          id: 'ec-r-me', type: 'reponse', question: `${HCL} La masse des électrons de l'atome de chlore, en × 10⁻³¹ kg : multiplie son nombre d'électrons par 9,109, et arrondis au dixième.`, attendu: '154,9',
          nombre: 154.853, ecart: 0.05, indice: 'L\'atome de chlore (neutre) a autant d\'électrons que de protons.',
          pieges: [
            { nombre: 163.962, ecart: 0.05, message: '18 × 9,109, ce sont les électrons de l\'ion Cl⁻. La question demande l\'atome de chlore, neutre : 17 électrons, 17 × 9,109 ≈ 154,9.' },
          ],
          explication: '17 × 9,109 = 154,853 ≈ 154,9 : 1,549 × 10⁻²⁹ kg.',
        },
        {
          id: 'ec-c-me', type: 'choix', consigne: BLOC, phrase: '154,853 × 10⁻³¹ kg, en écriture scientifique (arrondie), c\'est environ…',
          options: ['1,549 × 10⁻²⁹ kg', '1,549 × 10⁻³³ kg', '15,49 × 10⁻²⁹ kg'], attendu: '1,549 × 10⁻²⁹ kg',
          explication: 'La virgule recule de deux crans : −31 + 2 = −29.',
        },
        {
          id: 'ec-c-part', type: 'choix', consigne: BLOC, phrase: 'Dans la masse de l\'atome de chlore, quelle part correspond aux électrons ?',
          options: ['Presque rien, environ 0,03 % : la masse est dans le noyau', 'Environ la moitié', 'Environ 10 %'],
          attendu: 'Presque rien, environ 0,03 % : la masse est dans le noyau',
          explication: '1,5 × 10⁻²⁹ kg d\'électrons pour un atome d\'environ 5,85 × 10⁻²⁶ kg : environ 0,03 %, soit 3 dix-millièmes de la masse.',
        },
      ],
    },

    {
      id: 'e2-ecrire',
      seance: 2,
      titre: 'Rédiger : l\'ion chlorure et ses masses',
      sousTitre: 'La composition, la part des électrons',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Donne la **composition** de l\'ion, les **deux masses** calculées, puis **conclus** sur la part des électrons.'],
        },
      ],
      items: [
        {
          id: 'ec-w-masses', type: 'decrire', sujet: 'Donne la composition de l\'ion chlorure, puis explique quelle part de la masse de l\'atome de chlore correspond aux électrons.', emoji: '⚖️',
          indices: ['17 protons', '18 électrons', '18 neutrons', '17 × 1,67 × 10⁻²⁷', '2,839 × 10⁻²⁶ kg', '17 × 9,109 × 10⁻³¹', '1,549 × 10⁻²⁹ kg', 'presque toute la masse dans le noyau'],
          consigne: 'Rédige quelques lignes : la composition, les masses, la conclusion.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'L\'ion chlorure Cl⁻ a 17 protons, 18 électrons et 18 neutrons. La masse des protons du chlore vaut 17 × 1,67 × 10⁻²⁷ = 2,839 × 10⁻²⁶ kg ; celle des 17 électrons de l\'atome, 17 × 9,109 × 10⁻³¹ ≈ 1,549 × 10⁻²⁹ kg, près de 2 000 fois moins. L\'atome pèse environ 35 × 1,67 × 10⁻²⁷ ≈ 5,85 × 10⁻²⁶ kg : les électrons n\'en représentent qu\'environ 0,03 %. Presque toute la masse de l\'atome est dans son noyau.',
          criteres: [
            { id: 'composition', texte: 'La composition : 17 protons, 18 électrons, 18 neutrons' },
            { id: 'masses', texte: 'Les masses : protons ≈ 2,8 × 10⁻²⁶ kg, électrons de l\'atome ≈ 1,5 × 10⁻²⁹ kg' },
            { id: 'conclusion', texte: 'La conclusion : les électrons pèsent presque rien (environ 0,03 %), la masse est dans le noyau' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 6,
    tirage: [
      { etape: 'e1-parthenon', nombre: 2 },
      { etape: 'e1-solubilite', nombre: 3 },
      { etape: 'e2-chlore', nombre: 4 },
    ],
  },
};
