// Tests du moteur, hors navigateur.
//
//     node tools/tester-moteur.mjs
//
// Ce qui se joue ici, c'est la justice de la correction : un « faux » donné à
// une réponse juste décourage, un « juste » donné à une erreur la fait
// apprendre. D'où des tests qui vérifient autant ce qui est REFUSÉ que ce qui
// est accepté — en particulier les dates, qu'aucune tolérance ne doit toucher.
//
// Le moteur est celui de l'histoire SI (5eme/histoire-si), dont les tests
// portent sur ses chapitres ; ceux-ci portent sur les chapitres d'ici.

import { comparer, distance, indiceDe, normaliser } from '../js/comparer.js';
import { MAX_REPRISES, avancer, bilan, courant, datesDuQuiz, enregistrer, estFini, note, nouveauTour, tirerDates, tirerInterro } from '../js/tour.js';
import { aRevoir, noterEssai, profilVierge, reprendre } from '../js/progres.js';
import { CONSIGNES, evaluerEcrit, lireEvaluation, saisieSuspecte, verdict } from '../js/ecrit.js';
import { CHAPITRES, itemParId, itemsDe } from '../js/data/chapitres/index.js';

let passes = 0;
const echecs = [];

const verifier = (nom, condition) => {
  if (condition) passes += 1;
  else echecs.push(nom);
};

const c = CHAPITRES.find((x) => x.id === 'ch04');
const item = (id) => itemParId(c, id);
const juge = (saisie, id) => comparer(saisie, item(id));

// ── Le chapitre « Heirs of the Roman Empire » ──────────────────────────────

verifier('le chapitre est le premier de l\'appli, son identifiant inchangé', CHAPITRES[0] === c && c.numero === 1);

// Le cours dit 750 pour la fin des Mérovingiens (751 chez les historiens) :
// 750 est juste, 751 « presque », expliqué. Les dates proches ne se confondent
// jamais sans message.
verifier('750 juste ; 751 presque, expliqué ; 800 faux, expliqué', juge('750', 'h4-750').resultat === 'juste'
  && juge('751', 'h4-750').resultat === 'presque' && juge('751', 'h4-750').raison === 'piege'
  && juge('800', 'h4-750').resultat === 'faux' && juge('800', 'h4-750').raison === 'piege');
verifier('330 et 395 se confondent, expliqué dans les deux sens', juge('330', 'h4-395').raison === 'piege' && juge('395', 'h4-330').raison === 'piege');
verifier('800 et 814 se confondent, expliqué', juge('814', 'h4-800').raison === 'piege' && juge('800', 'h4-qd-814').raison === 'piege');
verifier('Leo III, Leo 3rd, Pope Leo justes ; Leo II faux', juge('Leo III', 'h4-leo').resultat === 'juste'
  && juge('Leo 3rd', 'h4-leo').resultat === 'juste' && juge('Pope Leo', 'h4-leo').resultat === 'juste' && juge('Leo II', 'h4-leo').resultat === 'faux');
verifier('Clovis juste ; Charlemagne et Pippin expliqués', juge('Clovis', 'h4-clovis').resultat === 'juste'
  && juge('Charlemagne', 'h4-clovis').raison === 'piege' && juge('Pippin', 'h4-clovis').raison === 'piege');
verifier('Istanbul faux, expliqué ; Rome juste pour le lieu du couronnement ; Constantinople expliqué',
  juge('Istanbul', 'h4-renamed').resultat === 'faux' && juge('Istanbul', 'h4-renamed').raison === 'piege'
  && juge('in Rome', 'h4-d-where').resultat === 'juste' && juge('Constantinople', 'h4-d-where').raison === 'piege');
verifier('« 800 AD », « in 750 AD », « Christmas Day 800 » justes', juge('800 AD', 'h4-qd-800').resultat === 'juste'
  && juge('in 750 AD', 'h4-750').resultat === 'juste' && juge('Christmas Day 800', 'h4-800').resultat === 'juste' && juge('413 AD', 'h4-c-413').resultat === 'juste');
verifier('« St Peter\'s Basilica, Rome » juste ; « basilique Saint-Pierre » presque, en français', juge('St Peter\'s Basilica, Rome', 'h4-d-where').resultat === 'juste'
  && juge('basilique Saint-Pierre', 'h4-d-where').resultat === 'presque');
verifier('les fautes d\'orthographe sont « presque », pas acceptées (dinasty, basilius)', juge('dinasty', 'h4-t-dynasty').resultat === 'presque'
  && juge('basilius', 'h4-basileus').resultat === 'presque');
verifier('chaque question se comprend seule (ni « him » ni « this situation » en tête)',
  ['h4-leo', 'h4-r-authority', 'h4-l-fragmentation', 'h4-l-why', 'h4-d-when'].every((id) => !/\b(him|he|them|this situation)\b/.test(item(id).question ?? item(id).phrase)));
verifier('theocracy et despotic se confondent, expliqué dans les deux sens', juge('despotic', 'h4-theocracy').raison === 'piege' && juge('theocracy', 'h4-despotic').raison === 'piege');

const chrono = item('h4-chrono').evenements.map((e) => Number(e.date));
verifier('la chronologie est dans l\'ordre des dates', chrono.every((d, k) => k === 0 || d > chrono[k - 1]));
const lignesDates = c.etapes.find((e) => e.id === 'ch04-chrono').fiche[0].lignes.map((l) => l.match(/\*\*(\d+)\*\*/)[1]);
verifier('la fiche des dates et la chronologie disent les mêmes dates', lignesDates.join() === chrono.join());
const groupes = new Set(c.quizDates.items.map((i) => i.groupe));
verifier('le quiz des dates pose chaque date de la chronologie', chrono.every((d) => groupes.has(String(d))) && groupes.size === chrono.length);
verifier('Merlin connaît les écarts du cours (750, Verdun)', /750/.test(c.profilMerlin) && /751/.test(c.profilMerlin) && /Verdun/.test(c.profilMerlin));

// ── Ce qui ne compte pas, ce qui compte ────────────────────────────────────

verifier('la casse et les accents ne comptent pas', juge('clovis', 'h4-clovis').resultat === 'juste' && normaliser('Théodose') === 'theodose');
verifier('une date n\'a aucune tolérance (801 pour 800 : faux)', juge('801', 'h4-800').resultat === 'faux');
verifier('les chiffres romains comptent comme des chiffres (Leo 3 juste, Leo 4 faux)', juge('Leo 3', 'h4-leo').resultat === 'juste' && juge('Leo 4', 'h4-leo').resultat === 'faux');
verifier('la distance compte les lettres à changer', distance('dynasty', 'dinasty') === 1 && distance('abc', 'abc') === 0);
verifier('l\'indice d\'une année à trois chiffres n\'en donne que le premier', indiceDe(item('h4-750')) === '7··');
verifier('un mot tapé n\'est pas un collage', !saisieSuspecte('Charlemagne was', 'Charlemagne was crowned'));
verifier('un paragraphe arrivé d\'un coup, si', saisieSuspecte('', 'In 800, Pope Leo III crowned Charlemagne emperor in Rome, on Christmas Day.'));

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
  let bon = true;
  for (let essai = 0; essai < 25; essai += 1) {
    const questions = tirerInterro(c, alea);
    const ids = questions.map((q) => q.id);
    const aLEnvers = questions.filter((q) => q.mode === 'reconnaitre');
    bon = bon && questions.length === attendu
      && new Set(ids).size === ids.length
      && ids.every((id) => itemParId(c, id) && itemParId(c, id).type !== 'decrire')
      && aLEnvers.every((q) => itemParId(c, q.id).type === 'terme' && q.options.length === 3
        && new Set(q.options).size === 3 && q.options.includes(itemParId(c, q.id).fr));
  }
  verifier(`le contrôle blanc : ${attendu} questions distinctes, sans écrit, QCM à l'envers sur des termes (25 tirages)`, bon);
}

// ── Le quiz des dates ───────────────────────────────────────────────────────

{
  let graine = 11;
  const alea = () => { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; };
  const toutes = datesDuQuiz(c);
  let bon = true;
  const premieres = new Set();
  for (let essai = 0; essai < 40; essai += 1) {
    const questions = tirerDates(c, alea);
    const items = questions.map((q) => itemParId(c, q.id));
    const g = items.map((i) => i?.groupe);
    premieres.add(g[0]);
    bon = bon && questions.length === toutes.length && items.every((i) => i && c.quizDates.items.includes(i))
      && toutes.every((x) => g.includes(x));
  }
  verifier(`le quiz des dates : les ${toutes.length} dates à chaque fois, une seule question par date (40 tirages)`, bon);
  verifier('le quiz des dates change d\'ordre d\'un tirage à l\'autre', premieres.size > 2);
  verifier('une date ratée au quiz va dans « À revoir »', aRevoir(noterEssai(profilVierge(), 'h4-qd-800', 'faux'), itemsDe(c)).some((i) => i.id === 'h4-qd-800'));
}

// ── La progression reprise de l'histoire SI ────────────────────────────────

{
  const ancien = {
    items: { 'h4-750': { vus: 2, justes: 1, dernier: 'juste', aRevoir: false }, 'qd-1381': { vus: 1, justes: 0, dernier: 'faux', aRevoir: true } },
    etapes: { 'ch04-chrono': { faite: true }, 'ch02-wars': { faite: true } },
    interros: [{ uniteId: 'ch04', points: 15, sur: 20 }, { uniteId: 'ch02', points: 12, sur: 19 }],
  };
  const p = reprendre(ancien);
  verifier('ce qui avait été fait sur le chapitre dans l\'histoire SI est repris, rien d\'autre',
    Object.keys(p.items).join() === 'h4-750' && Object.keys(p.etapes).join() === 'ch04-chrono'
    && p.interros.length === 1 && p.interros[0].uniteId === 'ch04');
  const vide = reprendre(null);
  verifier('sans histoire SI, un profil vierge', Object.keys(vide.items).length === 0 && vide.interros.length === 0);
}

// ── Merlin ──────────────────────────────────────────────────────────────────

{
  const ecrit = item('h4-w-doc2');
  const criteres = ecrit.criteres;
  const tous = (statut) => Object.fromEntries(criteres.map((x) => [x.id, statut]));
  verifier('tout présent : juste', verdict(tous('present'), criteres) === 'juste');
  verifier('une erreur : à reprendre', verdict({ ...tous('present'), faits: 'faux' }, criteres) === 'a-reprendre');
  verifier('les consignes demandent de suivre le cours de l\'élève, un élève de 5e', /Suis le cours/.test(CONSIGNES) && /élève de 5e/.test(CONSIGNES));

  const bonne = {
    elements: criteres.map((x) => ({ id: x.id, statut: 'present', commentaire: '' })),
    corrige: 'In 800, Pope Leo III crowned Charlemagne.', message: 'Bien.',
  };
  verifier('une réponse complète de Merlin est lue', lireEvaluation(bonne, criteres)?.corrige === 'In 800, Pope Leo III crowned Charlemagne.');
  let recu = null;
  const appeler = async (requete) => { recu = requete; return { disponible: true, donnees: bonne }; };
  const lue = await evaluerEcrit({ item: ecrit, texte: 'In 800, Pope Leo III crowned Charlemagne.', profil: c.profilMerlin }, { appeler, appli: 'histoire5e' });
  verifier('Merlin répond : verdict calculé par l\'appli', lue.parMerlin && lue.verdict === 'juste');
  verifier('le profil du chapitre part avec la requête, avec les écarts du cours', /Verdun/.test(recu?.profil ?? '') && recu?.appli === 'histoire5e');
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
