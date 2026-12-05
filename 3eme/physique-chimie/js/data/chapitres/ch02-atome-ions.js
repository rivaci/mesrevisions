// Chapitre 2 — L'atome et les ions.
//
// D'après le cahier d'Evan (« Réaction chimique » : I. L'atome, II. Le
// tableau périodique, III. Espèce chimique – Ions), la feuille « Révision ECE »
// (le tableau des trois premières lignes, l'ion chlorure) et deux pages du
// manuel de révision transmises par Denis (« La structure de la matière » :
// l'évolution des modèles de l'atome, les solutions ioniques). Les tests
// d'identification des ions et les réactions chimiques font le chapitre 3 ;
// les calculs de la feuille ECE, le module « Révision ECE ».
//
// Le cahier et le manuel disent la même chose, sauf deux mots : le cahier
// écrit « nombre atomique » et « numéro atomique » (les deux sont acceptés),
// le manuel « classification périodique » pour le tableau (accepté aussi).
//
// Chaque composition est recalculée dans tools/tester-moteur.mjs :
//   ²⁴⁵₉₉Es : 245 − 99 = 146 neutrons ; ²¹⁷₈₉Ac : 217 − 89 = 128 ;
//   ⁷¹₃₁Ga : 71 − 31 = 40 ; ²³₁₁Na : 12 ; ²⁷₁₃Al : 14 ; ³⁵₁₇Cl : 18 ;
//   Cl⁻ : 17 + 1 = 18 électrons ; Na⁺ : 11 − 1 = 10 ; Mg²⁺ : 12 − 2 = 10 ;
//   Al³⁺ : 13 − 3 = 10 ; O²⁻ : 8 + 2 = 10.
//
// La fiche résume en notes, sans recopier le manuel (le dépôt est public).
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const BLOC = 'Choisis la bonne réponse :';

// Une notation et sa composition, pour les calculs : « ²³₁₁Na (A = 23, Z = 11) ».
const HAUT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const BAS = '₀₁₂₃₄₅₆₇₈₉';
const chiffres = (n, jeu) => String(n).split('').map((c) => jeu[Number(c)]).join('');
const notation = (a, z, s) => `${chiffres(a, HAUT)}${chiffres(z, BAS)}${s} (A = ${a}, Z = ${z})`;

const LES_18 = [
  ['1', 'H', 'hydrogène', '1'], ['2', 'He', 'hélium', '4'], ['3', 'Li', 'lithium', '7'], ['4', 'Be', 'béryllium', '9'],
  ['5', 'B', 'bore', '11'], ['6', 'C', 'carbone', '12'], ['7', 'N', 'azote', '14'], ['8', 'O', 'oxygène', '16'],
  ['9', 'F', 'fluor', '19'], ['10', 'Ne', 'néon', '20'], ['11', 'Na', 'sodium', '23'], ['12', 'Mg', 'magnésium', '24'],
  ['13', 'Al', 'aluminium', '27'], ['14', 'Si', 'silicium', '28'], ['15', 'P', 'phosphore', '31'], ['16', 'S', 'soufre', '32'],
  ['17', 'Cl', 'chlore', '35'], ['18', 'Ar', 'argon', '40'],
];

export default {
  id: 'ch02',
  numero: 2,
  titre: 'L\'atome et les ions',
  detail: 'Les particules et les modèles de l\'atome · Le tableau périodique : Z, A, la notation · Les ions et les solutions ioniques',

  profilMerlin: 'Élève de 3e. Physique-chimie, chapitre « Réaction chimique », parties L\'atome, Le tableau périodique, les '
    + 'ions. L\'atome est la brique élémentaire de la matière ; 118 éléments (types d\'atomes), classés dans le tableau '
    + 'périodique (travaux de Mendeleïev, 1869). Particules : électrons (charge négative), protons (charge positive), '
    + 'neutrons (sans charge). Protons et neutrons = nucléons, ils forment le noyau, où se trouve presque toute la masse ; '
    + 'les électrons « orbitent » autour (modèle de Bohr). L\'atome est électriquement neutre : autant de protons que '
    + 'd\'électrons. Modèles : Démocrite (Antiquité, atomos = insécable, idée rejetée par Aristote), Dalton (1805), Thomson '
    + '(1897, découvre l\'électron), Rutherford (1910 : la charge positive est concentrée dans un tout petit noyau), Bohr. '
    + 'Un élément est défini par son numéro atomique Z, le nombre de protons (H : Z = 1, O : Z = 8) ; une case du tableau '
    + 'donne Z, le nombre de masse A (nombre de nucléons) et le symbole ; notation A en haut et Z en bas à gauche du symbole. '
    + 'Protons = Z, électrons = Z (atome neutre), neutrons = A − Z. Un même élément a toujours le même Z, mais A peut '
    + 'varier. Exemples du cours : ²⁴⁵₉₉Es (99 protons, 99 électrons, 146 neutrons), ²¹⁷₈₉Ac (89, 89, 128), ⁷¹₃₁Ga (31, 31, '
    + '40). Un ion est un atome ou une molécule qui a perdu ou gagné un ou plusieurs électrons ; charge en exposant ; ion '
    + 'positif = cation (Na⁺ a perdu un électron, Fe²⁺), ion négatif = anion (Cl⁻ a gagné un électron, OH⁻) ; le nombre de '
    + 'protons ne change pas. Cl⁻ (Z = 17, A = 35) : 17 protons, 18 électrons, 18 neutrons. Une solution ionique contient '
    + 'des ions et reste électriquement neutre : chlorure de sodium (Na⁺ + Cl⁻), chlorure de fer III (Fe³⁺ + 3 Cl⁻).',

  seances: [
    { numero: 1, partie: 'Le cours, I', titre: 'L\'atome' },
    { numero: 2, partie: 'Le cours, II', titre: 'Le tableau périodique' },
    { numero: 3, partie: 'Le cours, III', titre: 'Les ions' },
  ],

  etapes: [
    // ═══ Séance 1 — L'atome ════════════════════════════════════════════════

    {
      id: 'a1-particules',
      seance: 1,
      titre: 'Les particules de l\'atome',
      sousTitre: 'Électrons, protons, neutrons ; le noyau',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'L\'atome, le « Lego » de la matière',
          lignes: [
            'La matière est faite de briques élémentaires : les **atomes**. Il en existe **118 types**, les **éléments**.',
            'On a longtemps cru l\'atome insécable ; on sait depuis les XIXᵉ et XXᵉ siècles qu\'il est fait de **particules** plus petites.',
          ],
        },
        {
          type: 'tableau',
          titre: 'Les trois particules',
          colonnes: ['Particule', 'Charge', 'Où ?'],
          lignes: [
            ['**proton**', 'positive (+)', 'dans le **noyau**'],
            ['**neutron**', 'aucune', 'dans le **noyau**'],
            ['**électron**', 'négative (−)', 'autour du noyau'],
          ],
        },
        {
          type: 'regle',
          titre: 'À retenir',
          lignes: [
            'Protons et neutrons s\'appellent les **nucléons** ; ils forment le **noyau**, au centre, où se trouve **presque toute la masse** de l\'atome.',
            'Un atome est **électriquement neutre** : il a **autant de protons que d\'électrons**.',
          ],
        },
      ],
      items: [
        { id: 'at-t-atome', type: 'terme', definition: 'La brique élémentaire de la matière, son « Lego »', attendu: 'atome', accepte: ['l\'atome', 'un atome', 'atomes'] },
        { id: 'at-t-proton', type: 'terme', definition: 'La particule chargée positivement, dans le noyau', attendu: 'proton', accepte: ['protons'] },
        { id: 'at-t-neutron', type: 'terme', definition: 'La particule sans charge électrique, dans le noyau', attendu: 'neutron', accepte: ['neutrons'] },
        { id: 'at-t-electron', type: 'terme', definition: 'La particule chargée négativement, qui tourne autour du noyau', attendu: 'électron', accepte: ['électrons'] },
        { id: 'at-t-nucleons', type: 'terme', definition: 'Le nom commun des protons et des neutrons, qui forment le noyau', attendu: 'nucléons', accepte: ['nucléon'] },
        { id: 'at-t-noyau', type: 'terme', definition: 'Le centre de l\'atome, fait des protons et des neutrons', attendu: 'noyau', accepte: ['le noyau'] },
        {
          id: 'at-c-neutre', type: 'choix', consigne: BLOC, phrase: 'Pourquoi un atome est-il électriquement neutre ?',
          options: ['Il a autant de protons que d\'électrons', 'Il a autant de protons que de neutrons', 'Il n\'a aucune particule chargée'],
          attendu: 'Il a autant de protons que d\'électrons',
          explication: 'Chaque proton (+) compense un électron (−) : les charges s\'annulent.',
        },
        {
          id: 'at-c-masse', type: 'choix', consigne: BLOC, phrase: 'Où se trouve presque toute la masse d\'un atome ?',
          options: ['Dans le noyau', 'Dans les électrons', 'Partout, également répartie'], attendu: 'Dans le noyau',
          explication: 'Les nucléons sont bien plus lourds que les électrons : le noyau a plus de 99 % de la masse.',
        },
        {
          id: 'at-c-charges', type: 'choix', consigne: BLOC, phrase: 'Vrai ou faux : le noyau et les électrons sont tous chargés négativement.',
          options: ['Faux : le noyau est chargé positivement', 'Vrai', 'Faux : ils n\'ont aucune charge'],
          attendu: 'Faux : le noyau est chargé positivement',
          explication: 'Le noyau contient les protons (+) et les neutrons (sans charge) : il est positif. Les électrons sont négatifs.',
        },
        {
          id: 'at-c-118', type: 'choix', consigne: BLOC, phrase: 'Combien d\'éléments (de types d\'atomes) connaît-on ?',
          options: ['118', '18', 'Plus de 1 000'], attendu: '118',
          explication: '118 éléments, tous rangés dans le tableau périodique.',
        },
      ],
    },

    {
      id: 'a1-modeles',
      seance: 1,
      titre: 'Les modèles de l\'atome',
      sousTitre: 'De Démocrite à Bohr',
      duree: 4,
      fiche: [
        {
          type: 'tableau',
          titre: 'Une idée qui a évolué',
          colonnes: ['Qui, quand', 'Ce qu\'il apporte'],
          lignes: [
            ['**Démocrite**, Antiquité', 'l\'intuition des atomes (*atomos* = **insécable**) ; Aristote rejette l\'idée'],
            ['**John Dalton**, 1805', 'reprend l\'idée des atomes'],
            ['**J. J. Thomson**, 1897', 'prouve l\'existence des **électrons**'],
            ['**Ernest Rutherford**, 1910', 'la charge positive occupe un tout petit volume au centre : le **noyau**'],
            ['**Niels Bohr**, ensuite', 'les électrons « orbitent » autour du noyau (le **modèle de Bohr** de ton cours)'],
          ],
        },
        {
          type: 'regle',
          titre: 'Un modèle',
          lignes: ['Un **modèle**, c\'est une **représentation simplifiée de la réalité**. Chaque découverte a fait changer le modèle de l\'atome.'],
        },
      ],
      items: [
        { id: 'at-t-modele', type: 'terme', definition: 'Une représentation simplifiée de la réalité d\'un phénomène', attendu: 'modèle', accepte: ['un modèle'] },
        {
          id: 'at-c-democrite', type: 'choix', consigne: BLOC, phrase: 'Qui a eu, dès l\'Antiquité, l\'intuition de l\'existence des atomes ?',
          options: ['Démocrite', 'Aristote', 'Mendeleïev'], attendu: 'Démocrite',
          explication: 'Démocrite ; Aristote, lui, a rejeté cette idée.',
        },
        {
          id: 'at-c-atomos', type: 'choix', consigne: BLOC, phrase: 'Le mot grec *atomos* veut dire…',
          options: ['insécable', 'invisible', 'minuscule'], attendu: 'insécable',
          explication: 'Insécable : qu\'on ne peut pas couper. On sait aujourd\'hui que l\'atome est fait de particules plus petites.',
        },
        {
          id: 'at-c-thomson', type: 'choix', consigne: BLOC, phrase: 'Qu\'a prouvé Joseph John Thomson en 1897 ?',
          options: ['L\'existence des électrons', 'L\'existence du noyau', 'Le classement des éléments'], attendu: 'L\'existence des électrons',
          explication: 'Thomson a montré expérimentalement que les électrons existent.',
        },
        {
          id: 'at-c-rutherford', type: 'choix', consigne: BLOC, phrase: 'Qu\'a déduit Ernest Rutherford d\'une expérience, en 1910 ?',
          options: ['La charge positive est concentrée dans un tout petit noyau, au centre', 'Les électrons existent', 'Les éléments se rangent par numéro atomique'],
          attendu: 'La charge positive est concentrée dans un tout petit noyau, au centre',
          explication: 'Rutherford découvre le noyau.',
        },
        {
          id: 'at-c-bohr', type: 'choix', consigne: BLOC, phrase: 'Dans le modèle de Bohr, que font les électrons ?',
          options: ['Ils « orbitent » autour du noyau', 'Ils sont dans le noyau', 'Ils sont collés aux protons'], attendu: 'Ils « orbitent » autour du noyau',
          explication: 'Le modèle de Bohr place les électrons sur des orbites, autour du noyau.',
        },
        {
          id: 'at-o-modeles', type: 'ordre', consigne: 'Remets ces étapes de l\'histoire de l\'atome dans l\'ordre :',
          elements: [
            'Démocrite imagine les atomes (Antiquité).',
            'Dalton reprend l\'idée des atomes (1805).',
            'Thomson prouve l\'existence des électrons (1897).',
            'Rutherford découvre le noyau (1910).',
            'Bohr fait « orbiter » les électrons autour du noyau.',
          ],
        },
      ],
    },

    {
      id: 'a1-ecrire',
      seance: 1,
      titre: 'Rédiger : décrire un atome',
      sousTitre: 'Les particules, leur place, la neutralité',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Nomme les **trois particules** avec leur **charge**, dis **où** elles sont, puis explique **pourquoi** l\'atome est neutre.'],
        },
      ],
      items: [
        {
          id: 'at-w-atome', type: 'decrire', sujet: 'Décris un atome : de quelles particules est-il fait, où sont-elles, et pourquoi est-il électriquement neutre ?', emoji: '⚛️',
          indices: ['protons (+)', 'neutrons (sans charge)', 'électrons (−)', 'noyau', 'nucléons', 'autour du noyau', 'autant de protons que d\'électrons'],
          consigne: 'Rédige quelques lignes : les particules et leur charge, leur place, et la neutralité.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Un atome est fait de trois sortes de particules. Les protons, chargés positivement, et les neutrons, sans charge, forment le noyau, au centre : ce sont les nucléons. Les électrons, chargés négativement, « orbitent » autour du noyau. L\'atome est électriquement neutre parce qu\'il a autant de protons que d\'électrons : les charges positives et négatives s\'annulent.',
          criteres: [
            { id: 'particules', texte: 'Les trois particules et leur charge : protons (+), neutrons (sans charge), électrons (−)' },
            { id: 'place', texte: 'Leur place : protons et neutrons (les nucléons) dans le noyau, les électrons autour' },
            { id: 'neutre', texte: 'La neutralité : autant de protons que d\'électrons, les charges s\'annulent' },
          ],
        },
      ],
    },

    // ═══ Séance 2 — Le tableau périodique ══════════════════════════════════

    {
      id: 'a2-tableau',
      seance: 2,
      titre: 'Z, A et le tableau',
      sousTitre: 'Ce que dit une case',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Une case du tableau',
          lignes: [
            'Un **élément** (type d\'atome) est défini par le **nombre de protons** de son noyau : son **numéro atomique Z**. Hydrogène : Z = 1 ; oxygène : Z = 8.',
            'Une case donne **Z** (en haut à gauche), le **nombre de masse A** = le **nombre de nucléons** (en haut à droite), et le **symbole**.',
            'Le tableau, d\'après les travaux de **Mendeleïev** (1869), range les **118 éléments par Z croissant**.',
            'Un même élément a **toujours le même Z**, mais son **A peut varier** (un nombre de neutrons différent).',
            'Pour tout voir en schémas : la page « Le tableau périodique, en images », sur l\'accueil de l\'appli.',
          ],
        },
        {
          type: 'tableau',
          titre: 'Les trois premières lignes (ta feuille de révision)',
          colonnes: ['Z', 'Symbole', 'Élément', 'A'],
          lignes: LES_18,
        },
      ],
      items: [
        {
          id: 'at-t-z', type: 'terme', definition: 'Le nombre de protons du noyau, qui définit l\'élément (noté Z)', attendu: 'numéro atomique',
          accepte: ['le numéro atomique', 'nombre atomique', 'le nombre atomique'],
        },
        {
          id: 'at-t-a', type: 'terme', definition: 'Le nombre de nucléons d\'un atome, protons et neutrons (noté A)', attendu: 'nombre de masse',
          accepte: ['le nombre de masse'],
          pieges: [{ si: ['masse', 'la masse'], resultat: 'presque', message: 'Presque : c\'est le « nombre de masse », un nombre de nucléons, pas une masse en kg.' }],
        },
        { id: 'at-t-element', type: 'terme', definition: 'Un type d\'atome, défini par son nombre de protons', attendu: 'élément', accepte: ['un élément', 'élément chimique'] },
        {
          id: 'at-t-tableau', type: 'terme', definition: 'Le tableau qui range les 118 éléments par numéro atomique croissant', attendu: 'tableau périodique',
          accepte: ['le tableau périodique', 'tableau périodique des éléments', 'classification périodique', 'la classification périodique', 'tableau de Mendeleïev', 'tableau de Mendeleiev'],
        },
        {
          id: 'at-c-mendeleiev', type: 'choix', consigne: BLOC, phrase: 'Sur les travaux de quel chimiste russe repose le tableau périodique ?',
          options: ['Dimitri Mendeleïev', 'Ernest Rutherford', 'John Dalton'], attendu: 'Dimitri Mendeleïev',
          explication: 'Mendeleïev, en 1869.',
        },
        {
          id: 'at-c-range', type: 'choix', consigne: BLOC, phrase: 'Comment les éléments sont-ils rangés dans le tableau périodique ?',
          options: ['Par numéro atomique Z croissant', 'Par ordre alphabétique', 'Par nombre de masse A croissant'], attendu: 'Par numéro atomique Z croissant',
          explication: 'Chaque case a un proton de plus que la précédente.',
        },
        {
          id: 'at-c-case', type: 'choix', consigne: BLOC, phrase: 'Dans la case du sodium, on lit 11 en haut à gauche et 23 en haut à droite. Que veut dire 23 ?',
          options: ['A : le noyau a 23 nucléons', 'Z : le noyau a 23 protons', 'L\'atome a 23 électrons'], attendu: 'A : le noyau a 23 nucléons',
          explication: 'En haut à droite, A, le nombre de nucléons ; en haut à gauche, Z = 11 protons.',
        },
        {
          id: 'at-c-meme', type: 'choix', consigne: BLOC, phrase: 'Deux atomes du même élément ont toujours…',
          options: ['le même Z (le même nombre de protons)', 'le même A', 'le même nombre de neutrons'], attendu: 'le même Z (le même nombre de protons)',
          explication: 'Z définit l\'élément ; A, lui, peut changer d\'un atome à l\'autre (pas le même nombre de neutrons).',
        },
        {
          id: 'at-r-oxygene', type: 'reponse', question: 'Dans la case de l\'oxygène, on lit 8 en haut à gauche et 16 en haut à droite. Combien de protons a un atome d\'oxygène ?', attendu: '8',
          nombre: 8, ecart: 0, indice: 'Les protons, c\'est Z : en haut à gauche de la case.',
          pieges: [{ nombre: 16, message: '16, c\'est A, le nombre de nucléons. Les protons, c\'est Z = 8.' }],
          explication: 'Oxygène : Z = 8, donc 8 protons.',
        },
      ],
    },

    {
      id: 'a2-calculs',
      seance: 2,
      titre: 'Compter protons, neutrons, électrons',
      sousTitre: 'La notation A Z X',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'La notation et les trois formules',
          lignes: [
            'On écrit **A en haut à gauche** et **Z en bas à gauche** du symbole : ²³₁₁Na.',
            '**protons = Z** · **électrons = Z** (l\'atome est neutre) · **neutrons = A − Z** (car A = protons + neutrons).',
          ],
        },
        {
          type: 'tableau',
          titre: 'Les exemples du cours',
          colonnes: ['Atome', 'Protons', 'Électrons', 'Neutrons'],
          lignes: [
            ['²⁴⁵₉₉Es', '99', '99', '245 − 99 = **146**'],
            ['²¹⁷₈₉Ac', '89', '89', '217 − 89 = **128**'],
            ['⁷¹₃₁Ga', '31', '31', '71 − 31 = **40**'],
          ],
        },
        {
          type: 'piege',
          lignes: ['**A** compte les **nucléons** (protons + neutrons), pas les neutrons seuls : pour les neutrons, on **retire Z**.'],
        },
      ],
      items: [
        {
          id: 'at-r-es', type: 'reponse', question: `Combien de neutrons dans ${notation(245, 99, 'Es')} ?`, attendu: '146',
          nombre: 146, ecart: 0, indice: 'neutrons = A − Z',
          pieges: [
            { nombre: 245, message: '245, c\'est A : tous les nucléons. Les neutrons : 245 − 99 = 146.' },
            { nombre: 99, message: '99, c\'est Z : les protons. Les neutrons : 245 − 99 = 146.' },
            { nombre: 344, message: 'On retire Z, on ne l\'ajoute pas : 245 − 99 = 146.' },
          ],
          explication: 'neutrons = A − Z = 245 − 99 = 146.',
        },
        {
          id: 'at-r-ac', type: 'reponse', question: `Combien de neutrons dans ${notation(217, 89, 'Ac')} ?`, attendu: '128',
          nombre: 128, ecart: 0, indice: 'neutrons = A − Z',
          pieges: [
            { nombre: 217, message: '217, c\'est A. Les neutrons : 217 − 89 = 128.' },
            { nombre: 89, message: '89, c\'est Z, les protons. Les neutrons : 217 − 89 = 128.' },
            { nombre: 306, message: 'On retire Z : 217 − 89 = 128.' },
          ],
          explication: 'neutrons = A − Z = 217 − 89 = 128.',
        },
        {
          id: 'at-r-ga', type: 'reponse', question: `Combien d'électrons dans l'atome ${notation(71, 31, 'Ga')} ?`, attendu: '31',
          nombre: 31, ecart: 0, indice: 'Un atome est neutre : autant d\'électrons que de protons.',
          pieges: [
            { nombre: 71, message: '71, c\'est A, les nucléons du noyau. Les électrons : autant que de protons, Z = 31.' },
            { nombre: 40, message: '40, ce sont les neutrons (71 − 31). Les électrons : autant que de protons, 31.' },
          ],
          explication: 'Atome neutre : électrons = protons = Z = 31.',
        },
        {
          id: 'at-r-na', type: 'reponse', question: `Combien de neutrons dans ${notation(23, 11, 'Na')} ?`, attendu: '12',
          nombre: 12, ecart: 0, indice: 'neutrons = A − Z',
          pieges: [
            { nombre: 23, message: '23, c\'est A. Les neutrons : 23 − 11 = 12.' },
            { nombre: 11, message: '11, c\'est Z, les protons. Les neutrons : 23 − 11 = 12.' },
            { nombre: 34, message: 'On retire Z : 23 − 11 = 12.' },
          ],
          explication: 'neutrons = A − Z = 23 − 11 = 12.',
        },
        {
          id: 'at-r-al', type: 'reponse', question: `Combien de protons dans ${notation(27, 13, 'Al')} ?`, attendu: '13',
          nombre: 13, ecart: 0, indice: 'Les protons, c\'est Z.',
          pieges: [
            { nombre: 27, message: '27, c\'est A, les nucléons (protons + neutrons). Les protons : Z = 13.' },
            { nombre: 14, message: '14, ce sont les neutrons (27 − 13). Les protons : Z = 13.' },
          ],
          explication: 'protons = Z = 13.',
        },
        {
          id: 'at-r-cl', type: 'reponse', question: `Combien de neutrons dans ${notation(35, 17, 'Cl')} ?`, attendu: '18',
          nombre: 18, ecart: 0, indice: 'neutrons = A − Z',
          pieges: [
            { nombre: 35, message: '35, c\'est A. Les neutrons : 35 − 17 = 18.' },
            { nombre: 17, message: '17, c\'est Z, les protons. Les neutrons : 35 − 17 = 18.' },
            { nombre: 52, message: 'On retire Z : 35 − 17 = 18.' },
          ],
          explication: 'neutrons = A − Z = 35 − 17 = 18.',
        },
        {
          id: 'at-r-c', type: 'reponse', question: `Combien de nucléons dans ${notation(12, 6, 'C')} ?`, attendu: '12',
          nombre: 12, ecart: 0, indice: 'Les nucléons, c\'est A.',
          pieges: [{ nombre: 6, message: '6, ce sont les protons (Z) — ou les neutrons. Les nucléons, protons + neutrons : A = 12.' }],
          explication: 'Les nucléons : A = 12 (6 protons + 6 neutrons).',
        },
        {
          id: 'at-r-a', type: 'reponse', question: 'Un noyau contient 8 protons et 8 neutrons. Quel est son nombre de masse A ?', attendu: '16',
          nombre: 16, ecart: 0, indice: 'A = protons + neutrons.',
          pieges: [{ nombre: 8, message: '8, c\'est Z, les protons seuls. A = protons + neutrons = 8 + 8 = 16.' }],
          explication: 'A = 8 + 8 = 16 : c\'est l\'oxygène ¹⁶₈O.',
        },
      ],
    },

    {
      id: 'a2-ecrire',
      seance: 2,
      titre: 'Rédiger : lire une notation',
      sousTitre: '²³₁₁Na, pas à pas',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Dis ce que valent **Z** et **A**, donne la **composition**, et écris le **calcul** des neutrons.'],
        },
      ],
      items: [
        {
          id: 'at-w-notation', type: 'decrire', sujet: 'Que t\'apprend la notation ²³₁₁Na ? Donne la composition de l\'atome et explique comment tu la trouves.', emoji: '🔢',
          indices: ['Z = 11', 'A = 23', 'protons = Z', 'électrons = Z', 'neutrons = A − Z', '23 − 11 = 12', 'atome neutre'],
          consigne: 'Rédige quelques lignes : Z et A, la composition, et les calculs.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'Dans ²³₁₁Na, le numéro atomique est Z = 11 et le nombre de masse est A = 23. L\'atome de sodium a donc 11 protons (protons = Z) et, comme il est neutre, 11 électrons. Le noyau a 23 nucléons : les neutrons sont A − Z = 23 − 11 = 12.',
          criteres: [
            { id: 'za', texte: 'Ce que valent Z et A : Z = 11 (numéro atomique), A = 23 (nombre de masse)' },
            { id: 'composition', texte: 'La composition : 11 protons, 11 électrons, 12 neutrons' },
            { id: 'calcul', texte: 'Les raisons : protons = Z, électrons = Z car l\'atome est neutre, neutrons = A − Z = 23 − 11' },
          ],
        },
      ],
    },

    // ═══ Séance 3 — Les ions ═══════════════════════════════════════════════

    {
      id: 'a3-ions',
      seance: 3,
      titre: 'Cations et anions',
      sousTitre: 'Des électrons en plus ou en moins',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Les ions',
          lignes: [
            'Un **ion** est un atome (ou une molécule) qui a **perdu ou gagné un ou plusieurs électrons**. Il est chargé : on note sa **charge en exposant** (Fe²⁺, OH⁻, H₃O⁺).',
            'Ion **positif** = **cation** : il a **perdu** des électrons (Na⁺, Fe²⁺). Ion **négatif** = **anion** : il a **gagné** des électrons (Cl⁻, OH⁻).',
            'Le **nombre de protons ne change jamais** : c\'est toujours le même élément.',
          ],
        },
        {
          type: 'tableau',
          titre: 'Compter les charges',
          colonnes: ['', 'Na', 'Na⁺', 'Cl', 'Cl⁻'],
          lignes: [
            ['Protons (+)', '11', '11', '17', '17'],
            ['Électrons (−)', '11', '**10**', '17', '**18**'],
          ],
        },
        {
          type: 'piege',
          lignes: ['Le **+** veut dire un électron **en moins** (il reste plus de + que de −), le **−** un électron **en plus**.'],
        },
      ],
      items: [
        { id: 'at-t-ion', type: 'terme', definition: 'Un atome ou une molécule qui a perdu ou gagné un ou plusieurs électrons', attendu: 'ion', accepte: ['un ion', 'ions'] },
        {
          id: 'at-t-cation', type: 'terme', definition: 'Un ion positif', attendu: 'cation', accepte: ['un cation', 'cations'],
          pieges: [{ si: ['anion', 'un anion'], message: 'Un anion est négatif. L\'ion positif : un cation.' }],
        },
        {
          id: 'at-t-anion', type: 'terme', definition: 'Un ion négatif', attendu: 'anion', accepte: ['un anion', 'anions'],
          pieges: [{ si: ['cation', 'un cation'], message: 'Un cation est positif. L\'ion négatif : un anion.' }],
        },
        {
          id: 'at-c-na', type: 'choix', consigne: BLOC, phrase: 'L\'ion sodium Na⁺ a…',
          options: ['perdu un électron', 'gagné un électron', 'gagné un proton'], attendu: 'perdu un électron',
          explication: 'Il a toujours 11 protons, mais il n\'a plus que 10 électrons : il est positif.',
        },
        {
          id: 'at-c-cl', type: 'choix', consigne: BLOC, phrase: 'L\'ion chlorure Cl⁻ a…',
          options: ['gagné un électron', 'perdu un électron', 'perdu un proton'], attendu: 'gagné un électron',
          explication: 'Toujours 17 protons, mais 18 électrons : il est négatif.',
        },
        {
          id: 'at-c-fe', type: 'choix', consigne: BLOC, phrase: 'L\'ion Fe²⁺ est…',
          options: ['un cation', 'un anion', 'un atome neutre'], attendu: 'un cation',
          explication: 'Il est positif (2+) : il a perdu deux électrons.',
        },
        {
          id: 'at-c-oh', type: 'choix', consigne: BLOC, phrase: 'L\'ion OH⁻ est…',
          options: ['un anion', 'un cation', 'un atome neutre'], attendu: 'un anion',
          explication: 'Il est négatif : une molécule qui a gagné un électron.',
        },
        {
          id: 'at-c-protons', type: 'choix', consigne: BLOC, phrase: 'Quand un atome devient un ion, qu\'est-ce qui ne change pas ?',
          options: ['Le nombre de protons', 'Le nombre d\'électrons', 'La charge'], attendu: 'Le nombre de protons',
          explication: 'Seuls les électrons changent ; les protons, et donc l\'élément, restent les mêmes.',
        },
      ],
    },

    {
      id: 'a3-composition',
      seance: 3,
      titre: 'La composition d\'un ion',
      sousTitre: 'Protons, électrons, neutrons',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'Les électrons d\'un ion',
          lignes: [
            'Cation : **électrons = Z − la charge** (Na⁺ : 11 − 1 = 10 ; Mg²⁺ : 12 − 2 = 10 ; Al³⁺ : 13 − 3 = 10).',
            'Anion : **électrons = Z + la charge** (Cl⁻ : 17 + 1 = 18 ; O²⁻ : 8 + 2 = 10).',
            'Protons et neutrons ne bougent pas : **protons = Z**, **neutrons = A − Z**.',
          ],
        },
        {
          type: 'tableau',
          titre: 'L\'ion chlorure, sur ta feuille de révision',
          colonnes: ['³⁵₁₇Cl⁻', 'Nombre', 'Pourquoi'],
          lignes: [
            ['protons', '**17**', 'Z = 17'],
            ['électrons', '**18**', 'un de plus que de protons (charge −)'],
            ['neutrons', '**18**', 'A − Z = 35 − 17'],
          ],
        },
        {
          type: 'piege',
          lignes: ['L\'ion aluminium est **Al³⁺** : l\'aluminium perd **trois** électrons (ton manuel le montre).'],
        },
      ],
      items: [
        {
          id: 'at-c-categorie', type: 'choix', consigne: BLOC, phrase: 'À quelle catégorie d\'ions appartient l\'ion chlorure Cl⁻ ?',
          options: ['Aux anions : il est chargé négativement', 'Aux cations : il est chargé positivement', 'Ce n\'est pas un ion'],
          attendu: 'Aux anions : il est chargé négativement',
          explication: 'Le signe − : il a gagné un électron, c\'est un anion.',
        },
        {
          id: 'at-r-cl-e', type: 'reponse', question: 'Combien d\'électrons a l\'ion chlorure Cl⁻ (Z = 17) ?', attendu: '18',
          nombre: 18, ecart: 0, indice: 'Le signe − : un électron de plus que de protons.',
          pieges: [
            { nombre: 17, message: '17, c\'est l\'atome de chlore, neutre. L\'ion Cl⁻ a gagné un électron : 18.' },
            { nombre: 16, message: 'Le signe − veut dire un électron EN PLUS : 17 + 1 = 18.' },
          ],
          explication: 'Cl⁻ : 17 + 1 = 18 électrons.',
        },
        {
          id: 'at-r-cl-p', type: 'reponse', question: 'Combien de protons a l\'ion chlorure Cl⁻ (Z = 17) ?', attendu: '17',
          nombre: 17, ecart: 0, indice: 'Les protons ne changent jamais.',
          pieges: [{ nombre: 18, message: '18, ce sont ses électrons. Les protons ne changent pas : Z = 17.' }],
          explication: 'Toujours Z = 17 protons.',
        },
        {
          id: 'at-r-cl-n', type: 'reponse', question: 'Combien de neutrons a l\'ion chlorure ³⁵₁₇Cl⁻ (A = 35, Z = 17) ?', attendu: '18',
          nombre: 18, ecart: 0, indice: 'Les neutrons ne changent pas : A − Z.',
          pieges: [{ nombre: 35, message: '35, c\'est A. Les neutrons : 35 − 17 = 18.' }, { nombre: 17, message: '17, ce sont les protons. Les neutrons : 35 − 17 = 18.' }],
          explication: 'neutrons = A − Z = 35 − 17 = 18.',
        },
        {
          id: 'at-r-na-ion', type: 'reponse', question: 'Combien d\'électrons a l\'ion sodium Na⁺ (Z = 11) ?', attendu: '10',
          nombre: 10, ecart: 0, indice: 'Le signe + : un électron de moins que de protons.',
          pieges: [
            { nombre: 11, message: '11, c\'est l\'atome neutre. Na⁺ a perdu un électron : 10.' },
            { nombre: 12, message: 'Le signe + veut dire un électron EN MOINS : 11 − 1 = 10.' },
          ],
          explication: 'Na⁺ : 11 − 1 = 10 électrons.',
        },
        {
          id: 'at-r-mg-ion', type: 'reponse', question: 'Combien d\'électrons a l\'ion magnésium Mg²⁺ (Z = 12) ?', attendu: '10',
          nombre: 10, ecart: 0, indice: '2+ : deux électrons de moins que de protons.',
          pieges: [
            { nombre: 12, message: '12, c\'est l\'atome neutre. Mg²⁺ a perdu 2 électrons : 10.' },
            { nombre: 14, message: '2+ veut dire 2 électrons EN MOINS : 12 − 2 = 10.' },
          ],
          explication: 'Mg²⁺ : 12 − 2 = 10 électrons.',
        },
        {
          id: 'at-r-al-ion', type: 'reponse', question: 'Combien d\'électrons a l\'ion aluminium Al³⁺ (Z = 13) ?', attendu: '10',
          nombre: 10, ecart: 0, indice: '3+ : trois électrons de moins que de protons.',
          pieges: [
            { nombre: 13, message: '13, c\'est l\'atome neutre. Al³⁺ a perdu 3 électrons : 10.' },
            { nombre: 16, message: '3+ veut dire 3 électrons EN MOINS : 13 − 3 = 10.' },
            { nombre: 11, message: 'L\'ion aluminium est Al³⁺, pas Al²⁺ : il perd 3 électrons, 13 − 3 = 10.' },
          ],
          explication: 'Al³⁺ : 13 − 3 = 10 électrons.',
        },
        {
          id: 'at-r-o-ion', type: 'reponse', question: 'Combien d\'électrons a l\'ion oxyde O²⁻ (Z = 8) ?', attendu: '10',
          nombre: 10, ecart: 0, indice: '2− : deux électrons de plus que de protons.',
          pieges: [
            { nombre: 8, message: '8, c\'est l\'atome neutre. O²⁻ a gagné 2 électrons : 10.' },
            { nombre: 6, message: '2− veut dire 2 électrons EN PLUS : 8 + 2 = 10.' },
          ],
          explication: 'O²⁻ : 8 + 2 = 10 électrons.',
        },
      ],
    },

    {
      id: 'a3-solutions',
      seance: 3,
      titre: 'Les solutions ioniques',
      sousTitre: 'Toujours neutres',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Une solution ionique',
          lignes: [
            'Une **solution ionique** est un liquide qui contient des ions. Elle est **toujours électriquement neutre** : autant de charges + que de charges −.',
            'On la note (cation + anion) : chlorure de sodium **(Na⁺ + Cl⁻)**, autant d\'ions Cl⁻ que d\'ions Na⁺ ; chlorure de fer III **(Fe³⁺ + 3 Cl⁻)**, trois fois plus d\'ions Cl⁻.',
          ],
        },
      ],
      items: [
        { id: 'at-t-solution', type: 'terme', definition: 'Un liquide qui contient des ions', attendu: 'solution ionique', accepte: ['une solution ionique'] },
        {
          id: 'at-c-sol-neutre', type: 'choix', consigne: BLOC, phrase: 'Une solution ionique est…',
          options: ['toujours électriquement neutre', 'toujours chargée positivement', 'toujours chargée négativement'], attendu: 'toujours électriquement neutre',
          explication: 'Les charges des cations et des anions s\'annulent.',
        },
        {
          id: 'at-c-nacl', type: 'choix', consigne: BLOC, phrase: 'Dans une solution de chlorure de sodium (Na⁺ + Cl⁻), il y a…',
          options: ['autant d\'ions Cl⁻ que d\'ions Na⁺', 'deux fois plus d\'ions Cl⁻', 'deux fois plus d\'ions Na⁺'], attendu: 'autant d\'ions Cl⁻ que d\'ions Na⁺',
          explication: 'Une charge + pour une charge − : autant des deux.',
        },
        {
          id: 'at-c-fecl3', type: 'choix', consigne: BLOC, phrase: 'Pourquoi le chlorure de fer III s\'écrit-il (Fe³⁺ + 3 Cl⁻) ?',
          options: ['Pour que les charges s\'annulent : trois + et trois −', 'Parce que le fer est trois fois plus lourd', 'Parce qu\'il y a trois atomes de fer'],
          attendu: 'Pour que les charges s\'annulent : trois + et trois −',
          explication: 'Fe³⁺ porte trois charges + : il faut trois ions Cl⁻ pour la neutralité.',
        },
        {
          id: 'at-c-k2so4', type: 'choix', consigne: BLOC, phrase: 'L\'ion sulfate SO₄²⁻ porte deux charges −. Dans le sulfate de potassium, combien d\'ions potassium K⁺ pour un ion sulfate ?',
          options: ['2', '1', '4'], attendu: '2',
          explication: 'Deux charges − à compenser : deux ions K⁺ (2 K⁺ + SO₄²⁻).',
        },
      ],
    },

    {
      id: 'a3-ecrire',
      seance: 3,
      titre: 'Rédiger : l\'ion chlorure',
      sousTitre: 'Sa catégorie, sa composition',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour bien répondre',
          lignes: ['Dis à quelle **catégorie** appartient l\'ion, donne sa **composition**, et explique **d\'où viennent les 18 électrons**.'],
        },
      ],
      items: [
        {
          id: 'at-w-chlorure', type: 'decrire', sujet: 'L\'ion chlorure Cl⁻ (Z = 17, A = 35) : à quelle catégorie d\'ions appartient-il, quelle est sa composition, et pourquoi ?', emoji: '🧂',
          indices: ['anion', 'chargé négativement', '17 protons', '18 électrons', '18 neutrons', 'a gagné un électron', '35 − 17'],
          consigne: 'Rédige quelques lignes : la catégorie, la composition, et les raisons.',
          titreModele: 'Une réponse d\'exemple',
          modele: 'L\'ion chlorure Cl⁻ est chargé négativement : c\'est un anion. Il a 17 protons, comme l\'atome de chlore (Z = 17). Il a gagné un électron, donc il a 17 + 1 = 18 électrons. Ses neutrons ne changent pas : A − Z = 35 − 17 = 18 neutrons.',
          criteres: [
            { id: 'categorie', texte: 'La catégorie : un anion, chargé négativement' },
            { id: 'composition', texte: 'La composition : 17 protons, 18 électrons, 18 neutrons' },
            { id: 'pourquoi', texte: 'Les raisons : il a gagné un électron (17 + 1) ; les protons restent Z = 17 ; neutrons = 35 − 17' },
          ],
        },
      ],
    },
  ],

  interro: {
    duree: 10,
    tirage: [
      { etape: 'a1-particules', nombre: 3 },
      { etape: 'a1-modeles', nombre: 2 },
      { etape: 'a2-tableau', nombre: 3 },
      { etape: 'a2-calculs', nombre: 4 },
      { etape: 'a3-ions', nombre: 3 },
      { etape: 'a3-composition', nombre: 3 },
      { etape: 'a3-solutions', nombre: 2 },
    ],
  },
};
