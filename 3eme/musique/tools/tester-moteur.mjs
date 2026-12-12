// Tests du moteur, hors navigateur.
//
//     node tools/tester-moteur.mjs
//
// Ce qui se joue ici, c'est la justice de la correction : un « faux » donné à
// une réponse juste décourage, un « juste » donné à une erreur la fait
// apprendre. D'où des tests qui vérifient autant ce qui est REFUSÉ que ce qui
// est accepté — les procédés qui se confondent (l'ostinato et la mélodie de
// la parole, la musique mixte et la musique électronique) — et que chaque
// question dit la même chose que sa fiche.

import { comparer, distance, indiceDe, normaliser } from '../js/comparer.js';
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

const [dt] = CHAPITRES;
const item = (id) => itemParId(dt, id);
const jugé = (saisie, id) => comparer(saisie, item(id));
const piege = (saisie, id) => jugé(saisie, id).raison === 'piege';
const ficheTexte = (etape) => JSON.stringify(dt.etapes.find((e) => e.id === etape).fiche).replace(/\*/g, '');

// ── Ce qui ne compte pas ────────────────────────────────────────────────────

verifier('l\'article ne compte pas (un ostinato, la Shoah)', jugé('un ostinato', 'dt-t-ostinato').resultat === 'juste' && jugé('la Shoah', 'dt-t-shoah').resultat === 'juste');
verifier('la casse ne compte pas (shoah, QUATUOR À CORDES)', jugé('shoah', 'dt-t-shoah').resultat === 'juste' && jugé('QUATUOR À CORDES', 'dt-t-quatuor').resultat === 'juste');
verifier('le mot anglais du cours est accepté (sampling, speech melody)', jugé('sampling', 'dt-t-echantillonnage').resultat === 'juste' && jugé('speech melody', 'dt-t-parole').resultat === 'juste');
verifier('« minimaliste et répétitive » comme « musique minimaliste »', jugé('minimaliste et répétitive', 'dt-t-minimaliste').resultat === 'juste');

// ── Presque : les accents, l'orthographe ───────────────────────────────────

verifier('« echantillonnage » sans accent : presque', jugé('echantillonnage', 'dt-t-echantillonnage').resultat === 'presque');
verifier('« ostinatto » : presque, une lettre', jugé('ostinatto', 'dt-t-ostinato').resultat === 'presque');
verifier('un autre mot est faux (« pulsation » pour l\'ostinato)', jugé('pulsation', 'dt-t-ostinato').resultat === 'faux');

// ── Les confusions prévues ──────────────────────────────────────────────────

verifier('ostinato et mélodie de la parole : dans les deux sens, expliqué', piege('mélodie de la parole', 'dt-t-ostinato') && piege('ostinato', 'dt-t-parole'));
verifier('musique électronique pour musique mixte : presque, expliqué', jugé('musique électronique', 'dt-t-mixte').resultat === 'presque' && piege('musique électronique', 'dt-t-mixte'));
verifier('ostinato pour répétition : presque, expliqué', jugé('ostinato', 'dt-t-repetition').resultat === 'presque');

// ── Chaque question dit la même chose que sa fiche ─────────────────────────

{
  const oeuvre = ficheTexte('d1-oeuvre');
  verifier('la carte d\'identité : Reich, 1936, New York, 1988, Londres, 2 novembre, Kronos Quartet',
    ['Reich', '1936', 'New York', '1988', 'Londres', '2 novembre 1988', 'Kronos Quartet'].every((x) => oeuvre.includes(x))
    && item('dt-c-date').attendu === '1988' && item('dt-c-ville').attendu === 'Londres' && /Kronos/.test(item('dt-c-creation').attendu));
  verifier('les trois mouvements, dans l\'ordre de la fiche', JSON.stringify(item('dt-o-mouvements').elements)
    === JSON.stringify(['America – Before the War', 'Europe – During the War', 'After the War'])
    && item('dt-o-mouvements').elements.every((m) => oeuvre.includes(m)));
  const contexte = ficheTexte('d1-contexte');
  verifier('le contexte : 1939 à 1942, New York et Los Angeles, six millions, Rachella, Paul et Rachel',
    ['1939 à 1942', 'New York et Los Angeles', 'six millions', 'Rachella, Paul et Rachel'].every((x) => contexte.includes(x))
    && /six millions/i.test(item('dt-c-victimes').attendu) && /Rachella, Paul et Rachel/.test(item('dt-c-voix').attendu));
  const materiel = ficheTexte('d2-materiel');
  verifier('le matériel : deux violons, un alto, un violoncelle ; trois autres quatuors ; seize parties',
    ['deux violons, un alto, un violoncelle', 'trois autres quatuors', 'seize parties'].every((x) => materiel.includes(x))
    && item('dt-c-instruments').attendu === 'Deux violons, un alto, un violoncelle' && 4 * 4 === 16 && /seize/.test(item('dt-c-seize').attendu));
  verifier('le déroulement : la fiche et l\'ordre disent guerre et exclusion, déportation, flammes et fumée',
    ['exclusion', 'déportation', 'flammes'].every((x, k) => item('dt-o-extrait').elements[k].includes(x)));
  verifier('les sept mots à retenir sont tous des termes du chapitre', ['témoignage', 'musique mixte', 'ostinato', 'répétition', 'échantillonnage', 'mélodie de la parole', 'devoir de mémoire']
    .every((m) => itemsDe(dt).some((i) => i.type === 'terme' && i.attendu === m)));
}

// ── Le temps ────────────────────────────────────────────────────────────────

{
  const total = dt.etapes.reduce((s, e) => s + e.duree, 0) + dt.interro.duree;
  verifier('45 minutes au plus, contrôle blanc compris', total <= 45);
}

// ── Utilitaires ─────────────────────────────────────────────────────────────

verifier('la distance compte les lettres à changer', distance('ostinato', 'ostinatto') === 1 && distance('abc', 'abc') === 0);
verifier('l\'indice garde la première lettre de chaque mot', indiceDe(item('dt-t-quatuor')) === `q${'·'.repeat(6)} à c${'·'.repeat(5)}`);
verifier('normaliser ôte les articles et les guillemets', normaliser('La « mélodie » de la parole') === 'mélodie de parole');
verifier('un mot tapé n\'est pas un collage', !saisieSuspecte('Le train', 'Le train a'));
verifier('une réponse arrivée d\'un coup, si', saisieSuspecte('', 'Reich fait entendre les voix de survivants, Rachella, Paul et Rachel.'));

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

// ── Le contrôle blanc ──────────────────────────────────────────────────────

for (const c of CHAPITRES) {
  let graine = 5;
  const alea = () => { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; };
  const attendu = c.interro.tirage.reduce((s, t) => s + t.nombre, 0);
  let bon = true;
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
  }
  verifier(`chapitre ${c.numero} : ${attendu} questions distinctes, QCM à l'envers sur des définitions (40 tirages)`, bon && aLEnversVus > 0);
}

// ── La progression ──────────────────────────────────────────────────────────

{
  let p = profilVierge();
  p = noterEssai(p, 'dt-o-mouvements', 'faux');
  p = noterEssai(p, 'dt-c-date', 'juste');
  verifier('un ordre raté va dans « À revoir », un QCM réussi non', aRevoir(p, itemsDe(dt)).map((i) => i.id).join() === 'dt-o-mouvements');
}

// ── Merlin ──────────────────────────────────────────────────────────────────

{
  const ecrit = item('dt-w-problematique');
  const criteres = ecrit.criteres;
  const tous = (statut) => Object.fromEntries(criteres.map((x) => [x.id, statut]));
  verifier('deux écrits, trois critères chacun', itemsDe(dt).filter((i) => i.type === 'decrire').length === 2 && criteres.length === 3);
  verifier('tout présent : juste', verdict(tous('present'), criteres) === 'juste');
  verifier('une erreur : à reprendre', verdict({ ...tous('present'), musique: 'faux' }, criteres) === 'a-reprendre');
  verifier('les consignes parlent d\'éducation musicale, d\'histoire des arts et des confusions du cours',
    /éducation musicale/.test(CONSIGNES) && /histoire des arts/.test(CONSIGNES) && /l'ostinato et la mélodie de la parole/.test(CONSIGNES) && !/littérature/.test(CONSIGNES));
  verifier('les consignes demandent de suivre le cours de l\'élève', /Suis le cours/.test(CONSIGNES));

  const bonne = {
    elements: criteres.map((x) => ({ id: x.id, statut: 'present', commentaire: '' })),
    corrige: 'Reich fait entendre des survivants.', message: 'Bien.',
  };
  verifier('une réponse complète de Merlin est lue', lireEvaluation(bonne, criteres)?.corrige === 'Reich fait entendre des survivants.');
  let recu = null;
  const appeler = async (requete) => { recu = requete; return { disponible: true, donnees: bonne }; };
  const lue = await evaluerEcrit({ item: ecrit, texte: 'Reich fait entendre des survivants.', profil: dt.profilMerlin }, { appeler, appli: 'musique3e' });
  verifier('Merlin répond : verdict calculé par l\'appli', lue.parMerlin && lue.verdict === 'juste');
  verifier('le profil du chapitre part avec la requête, avec le cours', /Rachella/.test(recu?.profil ?? '') && /Kronos/.test(recu?.profil ?? '') && recu?.appli === 'musique3e');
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
