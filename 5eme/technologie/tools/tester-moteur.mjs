// Tests du moteur, hors navigateur.
//
//     node tools/tester-moteur.mjs
//
// Ce qui se joue ici, c'est la justice de la correction : un « faux » donné à
// une réponse juste décourage, un « juste » donné à une erreur la fait
// apprendre. D'où des tests qui vérifient autant ce qui est REFUSÉ que ce qui
// est accepté — les notions qui se confondent (objet et système technique,
// fonction d'usage, fonction technique et principe technique, famille et
// lignée) — et que chaque question dit la même chose que sa fiche : un QCM
// qui contredirait la fiche apprendrait une erreur à Antonin la veille du
// contrôle.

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

const [ost] = CHAPITRES;
const item = (id) => itemParId(ost, id);
const jugé = (saisie, id) => comparer(saisie, item(id));
const piege = (saisie, id) => jugé(saisie, id).raison === 'piege';
const ficheTexte = (etape) => JSON.stringify(ost.etapes.find((e) => e.id === etape).fiche).replace(/\*/g, '');
const choix = (id) => item(id).attendu;

// ── Ce qui ne compte pas ────────────────────────────────────────────────────

verifier('l\'article ne compte pas (un objet technique, la lignée, une frise chronologique)', jugé('un objet technique', 'ost-t-objet').resultat === 'juste'
  && jugé('la lignée', 'lig-t-lignee').resultat === 'juste' && jugé('une frise chronologique', 'lig-t-frise').resultat === 'juste');
verifier('la casse ne compte pas (SYSTÈME TECHNIQUE, Fonction d\'usage)', jugé('SYSTÈME TECHNIQUE', 'ost-t-systeme').resultat === 'juste'
  && jugé('Fonction d\'usage', 'usa-t-usage').resultat === 'juste');
verifier('l\'apostrophe ne compte pas (fonction d usage, fonction d’usage)', jugé('fonction d usage', 'usa-t-usage').resultat === 'juste'
  && jugé('fonction d’usage', 'usa-t-usage').resultat === 'juste');
verifier('le pluriel du cours est accepté (fonctions techniques, principes techniques)', jugé('fonctions techniques', 'fon-t-technique').resultat === 'juste'
  && jugé('principes techniques', 'pri-t-principe').resultat === 'juste');
verifier('le possessif du cours est accepté (sa fonction d\'usage, ses fonctions techniques, son principe technique)',
  jugé('sa fonction d\'usage', 'usa-t-usage').resultat === 'juste' && jugé('ses fonctions techniques', 'fon-t-technique').resultat === 'juste'
  && jugé('sa fonction technique', 'fon-t-technique').resultat === 'juste' && jugé('son principe technique', 'pri-t-principe').resultat === 'juste');
verifier('le pluriel est accepté partout (objets techniques, systèmes techniques, objets naturels)', jugé('objets techniques', 'ost-t-objet').resultat === 'juste'
  && jugé('systèmes techniques', 'ost-t-systeme').resultat === 'juste' && jugé('objets naturels', 'nat-t-naturel').resultat === 'juste');
verifier('les formes longues sont acceptées (famille d\'objets, lignée d\'objets, frise)', jugé('une famille d\'objets', 'fam-t-famille').resultat === 'juste'
  && jugé('lignée d\'objets techniques', 'lig-t-lignee').resultat === 'juste' && jugé('frise', 'lig-t-frise').resultat === 'juste');

// ── Presque : les accents, l'orthographe ───────────────────────────────────

verifier('« systeme technique » sans accent : presque', jugé('systeme technique', 'ost-t-systeme').resultat === 'presque');
verifier('« lignee » sans accent : presque', jugé('lignee', 'lig-t-lignee').resultat === 'presque');
verifier('« principe tecnique » : presque, une lettre', jugé('principe tecnique', 'pri-t-principe').resultat === 'presque');
verifier('un autre mot est faux (« outil » pour l\'objet technique)', jugé('outil', 'ost-t-objet').resultat === 'faux');

// ── Les confusions prévues ──────────────────────────────────────────────────

verifier('objet et système technique : dans les deux sens, expliqué', piege('système technique', 'ost-t-objet') && piege('objet technique', 'ost-t-systeme'));
verifier('objet naturel et objet technique : dans les deux sens, expliqué', piege('objet naturel', 'ost-t-objet') && piege('objet technique', 'nat-t-naturel'));
verifier('fonction d\'usage, fonction technique, principe technique : chacune reconnue pour les deux autres',
  piege('fonction technique', 'usa-t-usage') && piege('principe technique', 'usa-t-usage')
  && piege('fonction d\'usage', 'fon-t-technique') && piege('principe technique', 'fon-t-technique')
  && piege('fonction technique', 'pri-t-principe') && piege('fonction d\'usage', 'pri-t-principe'));
verifier('famille et lignée : dans les deux sens, expliqué', piege('lignée', 'fam-t-famille') && piege('famille', 'lig-t-lignee')
  && piege('la même lignée', 'fam-t-famille') && piege('la même famille', 'lig-t-lignee'));
verifier('« OST » pour le marteau ou le vélo : presque, expliqué', jugé('OST', 'ost-t-objet').resultat === 'presque' && piege('OST', 'ost-t-objet')
  && jugé('objet ou système technique', 'ost-t-systeme').resultat === 'presque');
verifier('« besoin » pour la fonction d\'usage : expliqué', piege('besoin', 'usa-t-usage'));
verifier('une confusion est fausse, avec son message', jugé('système technique', 'ost-t-objet').resultat === 'faux' && /vélo/.test(jugé('système technique', 'ost-t-objet').message));

// ── Chaque question dit la même chose que sa fiche ─────────────────────────

{
  const def = ficheTexte('t1-ost');
  verifier('le marteau est un objet technique, le vélo un système technique, comme dans la fiche',
    /Objet technique.*marteau/.test(def) && /Système technique.*vélo/.test(def)
    && choix('ost-marteau') === 'un objet technique' && choix('ost-velo') === 'un système technique'
    && /marteau/.test(item('ost-t-objet').definition) && /vélo/.test(item('ost-t-systeme').definition));
  const classer = ost.etapes.find((e) => e.id === 't1-classer').fiche.find((b) => b.type === 'tableau');
  const objets = classer.lignes.map((l) => l[0].replace(/\*/g, ''));
  const systemes = classer.lignes.map((l) => l[1].replace(/\*/g, ''));
  verifier('les objets à classer sont rangés comme dans le tableau de la fiche',
    objets.some((o) => o.includes('cuillère')) && choix('cla-cuillere') === 'un objet technique'
    && systemes.some((o) => o.includes('voiture')) && choix('cla-voiture') === 'un système technique' && choix('cla-systeme') === 'une voiture'
    && systemes.some((o) => o.includes('ordinateur')) && choix('cla-ordinateur') === 'un système technique'
    && objets.some((o) => o.includes('marteau')) && choix('cla-objet') === 'un marteau');
  verifier('la fonction d\'usage du vélo et du marteau, comme dans la fiche', /vélo.*se déplacer/.test(ficheTexte('t2-usage'))
    && /marteau.*enfoncer des clous/.test(ficheTexte('t2-usage'))
    && choix('usa-velo') === 'Permettre à une personne de se déplacer' && choix('usa-marteau') === 'Enfoncer des clous');
  verifier('« se diriger » et « freiner » sont des fonctions techniques, jamais la fonction d\'usage',
    /se diriger.*freiner/.test(ficheTexte('t2-fonctions')) && choix('fon-freiner') === 'une fonction technique' && choix('fon-diriger') === 'une fonction technique'
    && item('usa-velo').options.includes('Freiner') && item('usa-velo').options.includes('Se diriger'));
  verifier('les trois questions du tableau répondent comme les QCM', /À quoi sert l'objet \?.*fonction d'usage/.test(ficheTexte('t2-principes'))
    && /Comment fonctionne-t-il \?.*principe technique/.test(ficheTexte('t2-principes'))
    && choix('usa-question') === 'À quoi sert-il ?' && choix('pri-question') === 'Comment fonctionne-t-il ?');
  verifier('une même fonction, différents principes : la fiche et le QCM', /différents principes techniques/.test(ficheTexte('t2-principes'))
    && choix('pri-plusieurs') === 'il existe différents principes techniques' && /moteur électrique/.test(ficheTexte('t2-principes')));
  verifier('famille : même besoin ; lignée : même besoin et même principe', /même besoin.*même famille/.test(ficheTexte('t3-famille'))
    && /même besoin.*même principe technique/.test(ficheTexte('t3-lignee'))
    && choix('lig-difference') === 'La lignée demande en plus le même principe technique'
    && choix('lig-electrique') === 'de la même famille, mais pas de la même lignée' && choix('fam-eclairer') === 'de la même famille, mais pas de la même lignée');
  verifier('la frise se lit du plus ancien au plus récent', /du plus ancien au plus récent/.test(ficheTexte('t3-lignee')) && choix('lig-sens') === 'du plus ancien au plus récent');

  // La frise : l'ordre à rétablir, les années des QCM et le tableau de la fiche disent la même chose.
  const frise = ost.etapes.find((e) => e.id === 't3-autos').fiche.find((b) => b.type === 'tableau').lignes
    .map(([annee, auto]) => ({ annee: Number(annee.replace(/\*/g, '')), auto: auto.replace(/\*/g, '') }));
  const anneeDe = (nom) => frise.find((f) => f.auto.includes(nom))?.annee;
  verifier('la frise de la fiche est rangée du plus ancien au plus récent', frise.every((f, k) => k === 0 || f.annee > frise[k - 1].annee));
  verifier('l\'ordre à rétablir suit la frise de la fiche', item('aut-o-frise').elements.length === frise.length
    && item('aut-o-frise').elements.every((e, k) => frise[k].auto.includes(e.replace(/^la /, ''))));
  verifier('les années : 1895, 1908, 1949, 1972, 2010', frise.map((f) => f.annee).join() === '1895,1908,1949,1972,2010');
  verifier('les QCM d\'années répondent comme la fiche', Number(choix('aut-ford')) === anneeDe('Ford T') && Number(choix('aut-2cv')) === anneeDe('Citroën 2CV')
    && anneeDe(choix('aut-1972').replace(/^la /, '')) === 1972
    && choix('aut-ancienne').includes(String(frise[0].annee)) && choix('aut-ancienne').includes('Daimler')
    && choix('aut-recente').includes(String(frise.at(-1).annee)) && choix('aut-recente').includes('Auris'));
  verifier('1895 et 2010 sont interrogées seules', Number(choix('aut-daimler')) === anneeDe('Daimler') && anneeDe(choix('aut-2010').replace(/^la /, '')) === 2010);
  verifier('chaque QCM d\'année ne propose que des années de la frise', ['aut-ford', 'aut-2cv', 'aut-daimler'].every((id) => item(id).options.every((o) => frise.some((f) => String(f.annee) === o))));
  verifier('famille et système ne se confondent pas : la famille, c\'est « chacun »', /chacun/.test(item('fam-t-famille').definition)
    && /ensemble/.test(item('ost-t-systeme').definition) && !/famille/.test(JSON.stringify([item('ost-velo').options, item('cla-ordinateur').options, item('cla-ensemble').options])));
  verifier('la question « même famille, pas même lignée » vient après la leçon sur la lignée', ost.etapes.find((e) => e.id === 't3-lignee').items.some((i) => i.id === 'fam-eclairer'));
  verifier('aucune définition ne contient le mot d\'un autre terme qu\'elle trahirait (lignée dans la frise)', !/lignée/.test(item('lig-t-frise').definition));
  verifier('le modèle inventé de la frise du cours n\'est jamais repris', !/Benzomemwagen/.test(JSON.stringify(ost.etapes)));
}

// ── Le temps ────────────────────────────────────────────────────────────────

{
  const total = ost.etapes.reduce((s, e) => s + e.duree, 0) + ost.interro.duree;
  verifier('40 minutes au plus, contrôle blanc compris', total <= 40);
  verifier('surtout des QCM : au moins trois questions sur quatre', itemsDe(ost).filter((i) => i.type === 'choix').length * 4 >= itemsDe(ost).length * 3);
  verifier('aucune réponse rédigée : c\'est un QCM', !itemsDe(ost).some((i) => i.type === 'decrire'));
}

// ── Utilitaires ─────────────────────────────────────────────────────────────

verifier('la distance compte les lettres à changer', distance('lignée', 'lignéee') === 1 && distance('abc', 'abc') === 0);
verifier('l\'indice garde la première lettre de chaque mot', indiceDe(item('ost-t-systeme')) === `s${'·'.repeat(6)} t${'·'.repeat(8)}`);
verifier('normaliser ôte les articles et les guillemets', normaliser('La « fonction » d\'usage') === 'fonction d usage');
verifier('un mot tapé n\'est pas un collage', !saisieSuspecte('Le vélo', 'Le vélo e'));
verifier('une réponse arrivée d\'un coup, si', saisieSuspecte('', 'Le vélo est un système technique : ses objets fonctionnent ensemble.'));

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
  p = noterEssai(p, 'aut-o-frise', 'faux');
  p = noterEssai(p, 'aut-ford', 'juste');
  verifier('un ordre raté va dans « À revoir », un QCM réussi non', aRevoir(p, itemsDe(ost)).map((i) => i.id).join() === 'aut-o-frise');
}

// ── Merlin ──────────────────────────────────────────────────────────────────
//
// Aucune réponse rédigée dans ce chapitre ; le moteur sait pourtant les
// corriger, et doit continuer à savoir le jour où une étape d'écriture
// s'ajoute. Un écrit de démonstration suffit.

{
  const ecrit = {
    id: 'demo', type: 'decrire', sujet: 'Famille et lignée', emoji: '🚗', indices: ['même besoin', 'même principe technique'],
    consigne: 'Explique la différence entre une famille et une lignée d\'objets.', titreModele: 'Exemple',
    modele: 'Une famille regroupe des objets qui répondent au même besoin ; une lignée, des objets qui répondent au même besoin avec le même principe technique.',
    criteres: [{ id: 'famille', texte: 'la famille : le même besoin' }, { id: 'lignee', texte: 'la lignée : le même besoin et le même principe technique' }],
  };
  const criteres = ecrit.criteres;
  const tous = (statut) => Object.fromEntries(criteres.map((x) => [x.id, statut]));
  verifier('tout présent : juste', verdict(tous('present'), criteres) === 'juste');
  verifier('une erreur : à reprendre', verdict({ ...tous('present'), lignee: 'faux' }, criteres) === 'a-reprendre');
  verifier('les consignes parlent de technologie, d\'un élève de 5e et des confusions du cours',
    /technologie/.test(CONSIGNES) && /élève de 5e/.test(CONSIGNES) && /famille et lignée/.test(CONSIGNES) && !/musique|littérature/.test(CONSIGNES));
  verifier('les consignes demandent de suivre le cours de l\'élève', /Suis le cours/.test(CONSIGNES));

  const bonne = {
    elements: criteres.map((x) => ({ id: x.id, statut: 'present', commentaire: '' })),
    corrige: 'Une lignée a le même principe technique.', message: 'Bien.',
  };
  verifier('une réponse complète de Merlin est lue', lireEvaluation(bonne, criteres)?.corrige === 'Une lignée a le même principe technique.');
  let recu = null;
  const appeler = async (requete) => { recu = requete; return { disponible: true, donnees: bonne }; };
  const lue = await evaluerEcrit({ item: ecrit, texte: 'Une lignée a le même principe technique.', profil: ost.profilMerlin }, { appeler, appli: 'techno5e' });
  verifier('Merlin répond : verdict calculé par l\'appli', lue.parMerlin && lue.verdict === 'juste');
  verifier('le profil du chapitre part avec la requête, avec le cours', /Élève de 5e/.test(recu?.profil ?? '') && /Ford T 1908/.test(recu?.profil ?? '') && recu?.appli === 'techno5e');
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
