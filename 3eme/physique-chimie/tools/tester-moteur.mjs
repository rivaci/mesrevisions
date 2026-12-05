// Tests du moteur, hors navigateur.
//
//     node tools/tester-moteur.mjs
//
// Ce qui se joue ici, c'est la justice de la correction : un « faux » donné à
// une réponse juste décourage, un « juste » donné à une erreur la fait
// apprendre. D'où des tests qui vérifient autant ce qui est REFUSÉ que ce qui
// est accepté — les résultats de calcul surtout, lus quelle que soit leur
// écriture (virgule, unité, calcul posé) mais jamais arrondis à la légère, et
// les confusions classiques du chapitre.

import { comparer, distance, indiceDe, nombreDe, normaliser } from '../js/comparer.js';
import { MAX_REPRISES, avancer, bilan, courant, enregistrer, estFini, note, nouveauTour, tirerInterro } from '../js/tour.js';
import { aRevoir, noterEssai, profilVierge } from '../js/progres.js';
import { CONSIGNES, evaluerEcrit, lireEvaluation, saisieSuspecte, verdict } from '../js/ecrit.js';
import { CHAPITRES, itemParId, itemsDe } from '../js/data/chapitres/index.js';

let passes = 0;
const echecs = [];

const verifier = (nom, condition) => {
  if (condition) passes += 1;
  else echecs.push(nom);
};

const c = CHAPITRES[0];
const item = (id) => itemParId(c, id);
const jugé = (saisie, id) => comparer(saisie, item(id));
const piege = (saisie, id) => jugé(saisie, id).raison === 'piege';

// ── Ce qui ne compte pas ────────────────────────────────────────────────────

verifier('l\'article ne compte pas (le solvant)', jugé('le solvant', 'so-t-solvant').resultat === 'juste');
verifier('la casse ne compte pas (FUSION)', jugé('FUSION', 'ma-t-fusion').resultat === 'juste');
verifier('le pluriel accepté (miscible, munitions…)', jugé('miscible', 'ma-t-miscible').resultat === 'juste');
verifier('« dissolution » est accepté pour dissoudre', jugé('la dissolution', 'so-t-dissoudre').resultat === 'juste');

// ── Presque : les accents, l'orthographe ───────────────────────────────────

verifier('« liquefaction » : presque, l\'accent', jugé('liquefaction', 'ma-t-liquefaction').raison === 'accent');
verifier('« vaporisasion » : presque, l\'orthographe', jugé('vaporisasion', 'ma-t-vaporisation').raison === 'orthographe');
verifier('un autre mot est faux (« sublimation » pour la fusion)', jugé('sublimation', 'ma-t-fusion').resultat === 'faux');

// ── Les calculs : lire le nombre, quelle que soit son écriture ─────────────

verifier('le nombre d\'une saisie : virgule, point, unité', nombreDe('18,57 g/cm3') === 18.57 && nombreDe('18.6') === 18.6 && nombreDe('0,8 kg/L') === 0.8);
verifier('le nombre après le dernier « = » : le calcul posé', nombreDe('ρ = 520 ÷ 28 = 18,6') === 18.6 && nombreDe('m = 0,8 × 0,25 = 200 g') === 200);
verifier('« soit » et « → » valent « = »', nombreDe('0,8 g/cm3 soit 800 kg/m3') === 800 && nombreDe('4 ÷ 5 → 0,8') === 0.8 && nombreDe('soixante') === null);
verifier('les espaces des milliers', nombreDe('18 571 kg') === 18571 && nombreDe('2 070 400') === 2070400 && nombreDe('1 000 L') === 1000);
verifier('l\'exposant d\'une unité n\'est pas lu (cm3, m³)', nombreDe('12 cm3') === 12 && nombreDe('800 kg/m3') === 800);
verifier('pas de nombre : null', nombreDe('je ne sais pas') === null);

verifier('ex. 1 : 18,6, 18,57 et le calcul posé sont justes', ['18,6', '18,57 g/cm3', '18.571', '520/28 = 18,6 g/cm³'].every((s) => jugé(s, 'mv-ex1').resultat === 'juste'));
verifier('ex. 1 : 18,5 et 18,63 sont faux (l\'écart ne couvre pas un arrondi raté)', jugé('18,5', 'mv-ex1').resultat === 'faux' && jugé('18,63', 'mv-ex1').resultat === 'faux');
verifier('ex. 1 : 19, arrondi à l\'unité, est presque', jugé('19', 'mv-ex1').resultat === 'presque');
verifier('ex. 1 : 1 857, c\'est le volume laissé en dL', piege('1857', 'mv-ex1') && /dL/.test(jugé('1857', 'mv-ex1').message));
verifier('ex. 1 : 1,857 (deux causes possibles) : un message sur les deux conversions', piege('1,857', 'mv-ex1') && /520 g/.test(jugé('1,857', 'mv-ex1').message) && /28 cm³/.test(jugé('1,857', 'mv-ex1').message));
verifier('ex. 1 : 0,054, c\'est la division à l\'envers', piege('0,054', 'mv-ex1'));
verifier('ex. 1, le cube : 18 571 et 18 600 kg sont justes, 18,57 est la masse d\'un litre', jugé('18 571 kg', 'mv-ex1-cube').resultat === 'juste'
  && jugé('18600', 'mv-ex1-cube').resultat === 'juste' && piege('18,57', 'mv-ex1-cube'));
verifier('ex. 2 : 200 g juste ; 0,2 kg presque ; 20, 312,5 et 3 200 sont des pièges', jugé('200 g', 'mv-ex2-petrole').resultat === 'juste'
  && jugé('0,2', 'mv-ex2-petrole').resultat === 'presque' && ['20', '312,5', '3200'].every((s) => piege(s, 'mv-ex2-petrole')));
verifier('ex. 4 : 800 juste ; 0,8 (en g/cm³) presque ; 8 000 (40 dg pris pour 40 g) piège', jugé('800 kg/m3', 'mv-ex4').resultat === 'juste'
  && jugé('0,8', 'mv-ex4').resultat === 'presque' && piege('8000', 'mv-ex4'));
verifier('« 0,8 g/cm³ soit 800 kg/m³ » : le dernier résultat est lu', jugé('0,8 g/cm3 soit 800 kg/m3', 'mv-ex4').resultat === 'juste');
verifier('dag et dg : les deux confusions sont reconnues', piege('5,2', 'mv-c-dag') && piege('400', 'mv-c-dg'));
verifier('un calcul sans nombre : faux, avec un message', jugé('beaucoup', 'mv-ex2').resultat === 'faux' && Boolean(jugé('beaucoup', 'mv-ex2').message));
verifier('un calcul vide : vide', jugé('  ', 'mv-ex2').resultat === 'vide');

// ── Les exercices de la feuille, recalculés à partir des données ───────────

{
  const ex1 = 520 / 28;
  verifier('ex. 1 : 52 dag ÷ 0,28 dL = 520 g ÷ 28 cm³', Math.abs(item('mv-ex1').nombre - ex1) < 0.001);
  verifier('ex. 1 : le cube de 1 m³ = 1 000 000 cm³', Math.abs(item('mv-ex1-cube').nombre - ex1 * 1e6 / 1000) < 1);
  verifier('ex. 1 : 18,6 × 1 000 reste dans l\'écart du cube', jugé(String(18.6 * 1000), 'mv-ex1-cube').resultat === 'juste');
  verifier('ex. 2 : 9,7 ÷ 10', Math.abs(item('mv-ex2').nombre - 0.97) < 1e-9);
  verifier('ex. 2 : le bois (0,97) est plus dense que le pétrole (0,8) : il coule', 0.97 > 0.8 && /coulera/.test(item('mv-ex2-flotte').attendu));
  verifier('ex. 2 : 25 cL de pétrole = 0,25 × 0,8 kg', Math.abs(item('mv-ex2-petrole').nombre - 0.25 * 0.8 * 1000) < 1e-9);
  verifier('ex. 3 : l\'hélium est moins dense que l\'air', 0.169 < 1.225 && /hélium monte/.test(item('mv-ex3').attendu));
  const ex4 = (40 / 10) / 5 * 1000;
  const tableau = c.etapes.find((e) => e.id === 'm1-exos').fiche.find((b) => b.type === 'tableau');
  const liquide = tableau.lignes.find(([, rho]) => Number(rho.replace(/\s/g, '').replace(',', '.')) === ex4)?.[0];
  verifier('ex. 4 : 40 dg ÷ 5 cm³ = 800 kg/m³, le pétrole du tableau', item('mv-ex4').nombre === ex4 && liquide === 'pétrole' && item('mv-ex4-liquide').attendu === 'Le pétrole');
  verifier('le TP : 81 ÷ 30 et 62 − 50', Math.abs(item('mv-tp-calcul').nombre - 81 / 30) < 1e-9 && item('mv-v2v1').nombre === 62 - 50);
  verifier('le TP de solubilité : 58 ÷ 40', Math.abs(item('so-mv').nombre - 58 / 40) < 1e-9);
}

{
  const tableau = c.etapes.find((e) => e.id === 'm1-tp').fiche.find((b) => b.type === 'tableau');
  const [masses, volumes] = [tableau.colonnes.slice(1), tableau.lignes[0].slice(1)].map((l) => l.map((x) => Number(x.replace(',', '.'))));
  const rapports = masses.map((m, k) => m / volumes[k]);
  verifier('le tableau de proportionnalité du cours : m ÷ V = 7,85 partout', rapports.every((r) => Math.abs(r - 7.85) < 1e-9));
  verifier('et 1 m³ de ce matériau pèse 7 850 kg', item('mv-1m3').nombre === 7.85 * 1000);
}

// ── Chapitre 2, chapitre 3, la feuille ECE : chaque résultat recalculé ─────

{
  const [, c2, c3, ece] = CHAPITRES;
  const de = (ch, id) => itemParId(ch, id);
  const juge = (ch, saisie, id) => comparer(saisie, de(ch, id));
  // Les compositions : neutrons = A − Z, électrons d'un ion = Z − charge.
  const compositions = [['at-r-es', 245 - 99], ['at-r-ac', 217 - 89], ['at-r-ga', 31], ['at-r-na', 23 - 11], ['at-r-al', 13],
    ['at-r-cl', 35 - 17], ['at-r-c', 12], ['at-r-a', 8 + 8], ['at-r-cl-e', 17 + 1], ['at-r-cl-p', 17], ['at-r-cl-n', 35 - 17],
    ['at-r-na-ion', 11 - 1], ['at-r-mg-ion', 12 - 2], ['at-r-al-ion', 13 - 3], ['at-r-o-ion', 8 + 2], ['at-r-oxygene', 8]];
  const fausses = compositions.filter(([id, n]) => de(c2, id).nombre !== n).map(([id]) => id);
  verifier(`ch. 2 : chaque composition recalculée${fausses.length ? ` (${fausses.join(', ')})` : ''}`, fausses.length === 0);
  verifier('ch. 2 : les exemples du cours dans la fiche (146, 128, 40)', JSON.stringify(c2.etapes.find((e) => e.id === 'a2-calculs').fiche[1].lignes.map((l) => l[3].match(/\*\*(\d+)\*\*/)[1])) === '["146","128","40"]');
  verifier('ch. 2 : A pour les neutrons, Z pour les neutrons : expliqués', juge(c2, '245', 'at-r-es').raison === 'piege' && juge(c2, '99', 'at-r-es').raison === 'piege');
  verifier('ch. 2 : Al²⁺ (11 électrons) est l\'erreur du cahier, expliquée', /Al³⁺/.test(juge(c2, '11', 'at-r-al-ion').message ?? ''));
  verifier('ch. 2 : « nombre atomique » (le cahier) et « classification périodique » (le manuel) acceptés',
    juge(c2, 'nombre atomique', 'at-t-z').resultat === 'juste' && juge(c2, 'classification périodique', 'at-t-tableau').resultat === 'juste');
  verifier('ch. 2 : cation pour anion, et l\'inverse : expliqués', juge(c2, 'anion', 'at-t-cation').raison === 'piege' && juge(c2, 'cation', 'at-t-anion').raison === 'piege');
  verifier('ch. 2 : l\'ordre des modèles est chronologique (Démocrite, 1805, 1897, 1910, Bohr)',
    /Démocrite/.test(de(c2, 'at-o-modeles').elements[0]) && /Bohr/.test(de(c2, 'at-o-modeles').elements[4]));

  verifier('ch. 3 : C₂H₅OH : 2 C, 5 + 1 = 6 H, 9 atomes', de(c3, 'id-r-ethanol-c').nombre === 2 && de(c3, 'id-r-ethanol-h').nombre === 5 + 1 && de(c3, 'id-r-ethanol-tout').nombre === 2 + 6 + 1);
  verifier('ch. 3 : la masse se conserve, 12 + 32 = 44', de(c3, 'id-r-masse').nombre === 12 + 32);
  // Les équations : mêmes atomes et même charge de chaque côté.
  const bilan = (cote) => {
    const total = {};
    let charge = 0;
    for (const [n, formule, q] of cote) {
      for (const [, el, k] of formule.matchAll(/([A-Z][a-z]?)(\d*)/g)) total[el] = (total[el] ?? 0) + n * (Number(k) || 1);
      charge += n * q;
    }
    return JSON.stringify([Object.entries(total).sort(), charge]);
  };
  verifier('ch. 3 : CH₄ + 2 O₂ → CO₂ + 2 H₂O est équilibrée, 4 oxygènes de chaque côté',
    bilan([[1, 'CH4', 0], [2, 'O2', 0]]) === bilan([[1, 'CO2', 0], [2, 'H2O', 0]]) && de(c3, 'id-r-oxygene').nombre === 2 * 2);
  verifier('ch. 3 : 2 H₂ + O₂ → 2 H₂O est équilibrée', bilan([[2, 'H2', 0], [1, 'O2', 0]]) === bilan([[de(c3, 'id-r-h2o').nombre, 'H2O', 0]]));
  verifier('ch. 3 : 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂ est la seule des trois équilibrée (atomes et charges)',
    bilan([[2, 'Al', 0], [6, 'H', 1]]) === bilan([[2, 'Al', 3], [3, 'H2', 0]])
    && bilan([[1, 'Al', 0], [1, 'H', 1]]) !== bilan([[1, 'Al', 3], [1, 'H2', 0]])
    && bilan([[1, 'Al', 0], [2, 'H', 1]]) !== bilan([[1, 'Al', 3], [1, 'H2', 0]])
    && de(c3, 'id-c-aluminium').attendu === '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂');
  // Les solutions du TP : ce que donnent les deux tests, d'après le tableau des tests.
  const soude = { cuivre: 'bleu', ferrique: 'rouille', 'fer II': 'vert', zinc: 'blanc' };
  const attendues = { 'id-c-cucl2': ['bleu', true], 'id-c-cuso4': ['bleu', false], 'id-c-fecl3': ['rouille', true], 'id-c-feso4': ['vert', false], 'id-c-zncl2': ['blanc', true], 'id-c-znso4': ['blanc', false] };
  const incoherentes = Object.entries(attendues).filter(([id, [couleur, chlorure]]) => {
    const i = de(c3, id);
    const cation = Object.keys(soude).find((k) => i.attendu.includes(k));
    return soude[cation] !== couleur || /chlorure/i.test(i.attendu) !== chlorure || !i.phrase.includes(couleur) || /blanc avec le nitrate/.test(i.phrase) !== chlorure;
  }).map(([id]) => id);
  verifier(`ch. 3 : les six solutions du TP suivent le tableau des tests${incoherentes.length ? ` (${incoherentes.join(', ')})` : ''}`, incoherentes.length === 0);

  const v = Math.PI * 2 ** 2 * 10;
  verifier('ECE : V = π × 2² × 10, et 125,6 (π ≈ 3,14) reste juste', Math.abs(de(ece, 'ec-r-volume').nombre - v) < 0.01 && juge(ece, '125,6', 'ec-r-volume').resultat === 'juste' && juge(ece, '126', 'ec-r-volume').resultat === 'juste');
  verifier('ECE : ρ = 60 000 ÷ V, et 477 comme 478 (avec V = 125,6) justes', Math.abs(de(ece, 'ec-r-rho').nombre - 60000 / v) < 0.05
    && juge(ece, '477', 'ec-r-rho').resultat === 'juste' && juge(ece, String(Math.round(60000 / 125.6)), 'ec-r-rho').resultat === 'juste');
  verifier('ECE : les tonnes gardées, le carré oublié, le diamètre : reconnus', juge(ece, '0,477', 'ec-r-rho').raison === 'piege'
    && juge(ece, String(Math.round(60000 / (Math.PI * 2 * 10))), 'ec-r-rho').raison === 'piege' && juge(ece, '119,4', 'ec-r-rho').raison === 'piege');
  const sel = c => ece.etapes.find((e) => e.id === 'e1-solubilite').fiche[0].lignes[0][c].replace(' g', '');
  verifier('ECE : les masses viennent du tableau (367 à 50 °C, 379 à 80 °C)', sel(0) === '367' && sel(3) === '379');
  verifier('ECE : 367 × 3,5 ; 379 × 0,75 ; 400 − 284,25', Math.abs(de(ece, 'ec-r-50').nombre - 367 * 3.5) < 1e-9
    && Math.abs(de(ece, 'ec-r-80').nombre - 379 * 0.75) < 1e-9 && Math.abs(de(ece, 'ec-r-reste').nombre - (400 - 379 * 0.75)) < 1e-9);
  verifier('ECE : 17 × 1,67 et 17 × 9,109 ; 154,9 arrondi juste ; 18 électrons (l\'ion) reconnu',
    Math.abs(de(ece, 'ec-r-mp').nombre - 17 * 1.67) < 1e-9 && Math.abs(de(ece, 'ec-r-me').nombre - 17 * 9.109) < 1e-9
    && juge(ece, '154,9', 'ec-r-me').resultat === 'juste' && juge(ece, String(18 * 9.109).replace('.', ','), 'ec-r-me').raison === 'piege');
  const part = (17 * 9.109e-31) / (35 * 1.67e-27 + 17 * 9.109e-31) * 100;
  verifier('ECE : les électrons font environ 0,03 % de l\'atome de chlore', part > 0.02 && part < 0.04 && /0,03 %/.test(de(ece, 'ec-c-part').attendu));
  verifier('ECE : 2,839 × 10⁻²⁶ et 1,549 × 10⁻²⁹ kg', Math.abs(28.39e-27 - 2.839e-26) < 1e-35 && Math.abs(17 * 9.109e-31 - 1.549e-29) < 1e-32
    && de(ece, 'ec-c-mp').attendu === '2,839 × 10⁻²⁶ kg' && de(ece, 'ec-c-me').attendu === '1,549 × 10⁻²⁹ kg');
  verifier('le module ECE n\'est pas un chapitre : son nom, son étoile', ece.surtitre === 'Révision ECE' && ece.badge === '★');
  // La relecture : les arrondis à l'unité qu'amène l'appli elle-même sont justes.
  verifier('ECE : 476 (60 000 ÷ 126, le volume arrondi) juste ; 125 (tronqué) faux',
    juge(ece, String(Math.round(60000 / 126)), 'ec-r-rho').resultat === 'juste' && juge(ece, '125', 'ec-r-volume').resultat === 'faux');
  verifier('ECE : 1 285, 284 et 116 (arrondis à l\'unité) justes', juge(ece, '1285', 'ec-r-50').resultat === 'juste'
    && juge(ece, '284', 'ec-r-80').resultat === 'juste' && juge(ece, '116', 'ec-r-reste').resultat === 'juste');
  verifier('ECE : 154,8 n\'est pas « arrondi au dixième » de 154,853', juge(ece, '154,8', 'ec-r-me').resultat === 'faux');
  verifier('ECE : chaque question de solubilité donne sa valeur du tableau (la fiche n\'est pas à l\'écran)',
    ['ec-r-50', 'ec-r-80', 'ec-r-reste', 'ec-c-melange', 'ec-c-evolution'].every((id) => /\b(367|379)\b/.test(de(ece, id).question ?? de(ece, id).phrase)));
  verifier('ch. 2 : la lettre écrite dans la définition n\'est pas une réponse (Z, A)', juge(c2, 'Z', 'at-t-z').resultat !== 'juste' && juge(c2, 'A', 'at-t-a').resultat !== 'juste');
}

// ── Les confusions prévues ──────────────────────────────────────────────────

verifier('« soluté » pour le solvant, et l\'inverse', piege('soluté', 'so-t-solvant') && piege('solvant', 'so-t-solute'));
verifier('« solute » sans accent reste la confusion, pas une faute d\'accent', piege('solute', 'so-t-solvant'));
verifier('« fondre » pour dissoudre : la confusion est expliquée', piege('fondre', 'so-t-dissoudre'));
verifier('« condensation » pour gaz → liquide : la confusion du cours', piege('condensation', 'ma-t-liquefaction'));
verifier('« fusion » et « solidification » : dans les deux sens', piege('solidification', 'ma-t-fusion') && piege('fusion', 'ma-t-solidification'));
verifier('« ébullition » pour la vaporisation : presque', jugé('ébullition', 'ma-t-vaporisation').resultat === 'presque');
verifier('« homogène » et « hétérogène » : dans les deux sens', piege('homogène', 'ma-t-heterogene') && piege('hétérogène', 'ma-t-homogene'));

// ── Les QCM ─────────────────────────────────────────────────────────────────

verifier('un QCM juste', comparer('ρ = m ÷ V', item('mv-formule')).resultat === 'juste');
verifier('un QCM faux', comparer('ρ = V ÷ m', item('mv-formule')).resultat === 'faux');

// ── Utilitaires ─────────────────────────────────────────────────────────────

verifier('la distance compte les lettres à changer', distance('vaporisation', 'vaporisasion') === 1 && distance('abc', 'abc') === 0);
verifier('l\'indice garde la première lettre de chaque mot', indiceDe(item('so-t-solubilite')) === `s${'·'.repeat(9)} m${'·'.repeat(7)}`);
verifier('un calcul donne son propre indice', indiceDe(item('mv-ex1')) === item('mv-ex1').indice);
verifier('normaliser ôte les articles', normaliser('La Fusion') === 'fusion');
verifier('un mot tapé n\'est pas un collage', !saisieSuspecte('Le ballon', 'Le ballon d'));
verifier('une réponse arrivée d\'un coup, si', saisieSuspecte('', 'Le ballon gonflé à l\'hélium va monter car il est moins dense.'));

// ── Le tour ─────────────────────────────────────────────────────────────────

{
  const t = nouveauTour([{ id: 'a' }, { id: 'b' }]);
  enregistrer(t, courant(t), 'faux');
  avancer(t);
  enregistrer(t, courant(t), 'juste');
  avancer(t);
  verifier('une question ratée repasse en fin de file', t.file.length === 3 && t.file[2].id === 'a');
  enregistrer(t, courant(t), 'juste');
  avancer(t);
  verifier('seul le premier essai compte', estFini(t) && bilan(t).faux === 1 && bilan(t).justes === 1);
}
{
  const t = nouveauTour([{ id: 'a' }]);
  for (let i = 0; i < 6 && !estFini(t); i += 1) { enregistrer(t, courant(t), 'faux'); avancer(t); }
  verifier(`une question ne revient pas plus de ${MAX_REPRISES} fois`, t.file.length === 1 + MAX_REPRISES);
}
{
  const t = nouveauTour([{ id: 'a' }, { id: 'b' }], { reprendre: false });
  enregistrer(t, courant(t), 'presque');
  avancer(t);
  enregistrer(t, courant(t), 'juste');
  verifier('le contrôle blanc ne reprend rien, et compte un demi-point pour presque', t.file.length === 2 && note(t).points === 1.5);
}

// ── Le contrôle blanc ───────────────────────────────────────────────────────

{
  let graine = 5;
  const alea = () => { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; };
  const attendu = c.interro.tirage.reduce((s, t) => s + t.nombre, 0);
  const etapeDe = (id) => c.etapes.find((e) => e.items.some((i) => i.id === id));
  let bon = true;
  let voisins = true;
  let aLEnversVus = 0;
  for (let essai = 0; essai < 40; essai += 1) {
    const questions = tirerInterro(c, alea);
    const ids = questions.map((q) => q.id);
    const aLEnvers = questions.filter((q) => q.mode === 'reconnaitre');
    aLEnversVus += aLEnvers.length;
    bon = bon && questions.length === attendu
      && new Set(ids).size === ids.length
      && ids.every((id) => itemParId(c, id) && itemParId(c, id).type !== 'decrire')
      && aLEnvers.every((q) => itemParId(c, q.id).type === 'terme' && q.options.length === 3
        && new Set(q.options).size === 3 && q.options.includes(itemParId(c, q.id).definition));
    for (const q of aLEnvers) {
      const e = etapeDe(q.id);
      const definitions = e.items.filter((i) => i.type === 'terme').map((i) => i.definition);
      if (definitions.length >= 3) voisins = voisins && q.options.every((o) => definitions.includes(o));
    }
  }
  verifier(`le contrôle blanc : ${attendu} questions distinctes, sans écrit, QCM à l'envers sur des définitions (40 tirages)`, bon && aLEnversVus > 0);
  verifier('les fausses définitions viennent de l\'étape quand elle en a assez (fusion, solidification…)', voisins);
}

// ── La progression ──────────────────────────────────────────────────────────

{
  let p = profilVierge();
  p = noterEssai(p, 'ma-courbe', 'faux');
  p = noterEssai(p, 'so-w-protocole', 'faux');
  verifier('un ordre raté va dans « À revoir », un écrit raté non', aRevoir(p, itemsDe(c)).map((i) => i.id).join() === 'ma-courbe');
}

// ── Merlin ──────────────────────────────────────────────────────────────────

{
  const ecrit = item('mv-w-ballons');
  const criteres = ecrit.criteres;
  const tous = (statut) => Object.fromEntries(criteres.map((x) => [x.id, statut]));
  verifier('tout présent : juste', verdict(tous('present'), criteres) === 'juste');
  verifier('une erreur : à reprendre', verdict({ ...tous('present'), valeurs: 'faux' }, criteres) === 'a-reprendre');
  verifier('les consignes parlent de physique-chimie, de justification et de protocole', /physique-chimie/.test(CONSIGNES) && /justification/.test(CONSIGNES) && /protocole/.test(CONSIGNES));
  verifier('les consignes demandent de suivre le cours de l\'élève', /Suis le cours/.test(CONSIGNES));

  const bonne = {
    elements: criteres.map((x) => ({ id: x.id, statut: 'present', commentaire: '' })),
    corrige: 'Le ballon d\'hélium monte.', message: 'Bien.',
  };
  verifier('une réponse complète de Merlin est lue', lireEvaluation(bonne, criteres)?.corrige === 'Le ballon d\'hélium monte.');
  let recu = null;
  const appeler = async (requete) => { recu = requete; return { disponible: true, donnees: bonne }; };
  const lue = await evaluerEcrit({ item: ecrit, texte: 'Le ballon d\'hélium monte.', profil: c.profilMerlin }, { appeler, appli: 'pc3e' });
  verifier('Merlin répond : verdict calculé par l\'appli', lue.parMerlin && lue.verdict === 'juste');
  verifier('le profil du chapitre part avec la requête, avec les valeurs de la feuille', /0,169/.test(recu?.profil ?? '') && /1,225/.test(recu?.profil ?? ''));
  verifier('le profil suit le cours : condensation = gaz → solide', /condensation \(gaz → solide/.test(c.profilMerlin));
  const plante = await evaluerEcrit({ item: ecrit, texte: 'x', profil: '' }, { appeler: async () => { throw new Error('réseau'); } });
  verifier('un appel qui lève ne casse rien', plante.aCorrigerSoiMeme);
}

// ── Bilan ───────────────────────────────────────────────────────────────────

if (echecs.length) {
  console.error(`✗ ${echecs.length} échec(s), ${passes} réussi(s) :`);
  for (const e of echecs) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${passes} tests réussis.`);
