// Tests du moteur, hors navigateur.
//
//     node tools/tester-moteur.mjs
//
// Ce qui se joue ici, c'est la justice de la correction : un « faux » donné à
// une réponse juste décourage, un « juste » donné à une erreur la fait
// apprendre. D'où des tests qui vérifient autant ce qui est REFUSÉ que ce qui
// est accepté — les mots qui se confondent (shrill et hoarse, goad et lash,
// shirk et shirker) et les erreurs recopiées sur la feuille d'Evan — et que
// la liste est bien celle de la feuille, sans rien dévoiler d'Animal Farm
// au-delà du chapitre 4.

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

const [liste] = CHAPITRES;
const item = (id) => itemParId(liste, id);
const jugé = (saisie, id) => comparer(saisie, item(id));
const piege = (saisie, id) => jugé(saisie, id).raison === 'piege';
const termes = itemsDe(liste).filter((i) => i.type === 'terme');

// ── La liste est celle de la feuille ───────────────────────────────────────
//
// Les 50 mots de « Revision Vocabulary — English », doublons fondus, avec les
// mots mal recopiés remis d'aplomb (Cavern → tavern, Believe → deceive,
// Luncheon → knacker, Blotched → blotted, le mot du glossaire). Rater,
// Mole-begotten et Razor ne sont ni dans les textes ni dans le glossaire.

const FEUILLE = [
  'count on', 'goad', 'bellowed', 'perceived', 'tractable', 'stale', 'peevish', 'foreman', 'tavern', 'shirker', 'begrimed',
  'complacent', 'idle', 'vigour', 'malice', 'burden', 'shrill', 'hoarse', 'shrewd', 'meddle', 'incredulously', 'sombre', 'stern',
  'sheer', 'shudder', 'lash', 'dismal', 'belligerent', 'hasten', 'commiseration', 'perplexed', 'languidly', 'blotted',
  'apprehension', 'wretched', 'thrall', 'naught', 'linger', 'deceive', 'knacker', 'prejudice', 'reap', 'paddock', 'enmity',
  'treacherous', 'overgrown', 'condescending', 'harvest', 'harness', 'shirk',
];
{
  const mots = termes.map((i) => i.attendu);
  verifier('les 50 mots de la feuille, chacun une fois', FEUILLE.length === 50 && mots.length === 50
    && FEUILLE.every((m) => mots.filter((x) => x === m).length === 1));
  verifier('rien d\'autre que la feuille : chaque mot à trouver en vient', mots.every((m) => FEUILLE.includes(m)));
  verifier('les mots inconnus de la feuille ne sont pas inventés', ['rater', 'razor', 'mole-begotten'].every((m) => !mots.includes(m)));
  verifier('chaque mot a son sens en français pour la fiche', termes.every((i) => i.fr));
}

// ── La liste 2 est le glossaire, moins ce que la liste 1 a déjà ────────────
//
// Les mots du glossaire imprimé qui ne sont pas sur la feuille : 45, perch et
// perched comptés pour un. Aucun n'est dans les deux listes.

const GLOSSAIRE = [
  'atmosphere', 'benevolent', 'brood', 'condemnation', 'confinements', 'cynical', 'disgorge', 'drain someone\'s blood',
  'drive a hard bargain', 'duly', 'ensconced', 'falter', 'fluttering', 'foal', 'gladness', 'hens', 'idly', 'illumining',
  'languish', 'leisure', 'lurched', 'mare', 'nestled', 'orchard', 'pellets', 'perch', 'plundered', 'radiating', 'rafters',
  'respite', 'restitution', 'scores', 'seldom', 'snort', 'sows', 'spur', 'staid', 'stiff', 'stout', 'suburb', 'toil', 'trodden',
  'tusks', 'wearisome', 'whir',
];
const [, liste2] = CHAPITRES;
const termes2 = itemsDe(liste2).filter((i) => i.type === 'terme');
const item2 = (id) => itemParId(liste2, id);
const jugé2 = (saisie, id) => comparer(saisie, item2(id));
{
  const mots = termes2.map((i) => i.attendu);
  verifier('liste 2 : les 45 mots du glossaire, chacun une fois', GLOSSAIRE.length === 45 && mots.length === 45
    && GLOSSAIRE.every((m) => mots.filter((x) => x === m).length === 1));
  verifier('liste 2 : aucun mot déjà dans la liste 1', GLOSSAIRE.every((m) => !FEUILLE.includes(m)));
  verifier('liste 2 : chaque mot a son sens en français', termes2.every((i) => i.fr));
  verifier('liste 2 : weirsome, comme dans le glossaire, presque ; wearisome juste', jugé2('weirsome', 'gl-t-wearisome').resultat === 'presque' && jugé2('wearisome', 'gl-t-wearisome').resultat === 'juste');
  verifier('liste 2 : tushes, le mot d\'Orwell, juste pour tusks', jugé2('tushes', 'gl-t-tusks').resultat === 'juste');
  verifier('liste 2 : idle pour idly, et idly pour idle : presque, expliqué', jugé2('idle', 'gl-t-idly').resultat === 'presque' && jugé('idly', 'tr-t-idle').resultat === 'presque');
  verifier('liste 2 : ensconced et nestled, respite et leisure : presque dans les deux sens', ['ensconced:gl-t-nestled', 'nestled:gl-t-ensconced', 'respite:gl-t-leisure', 'leisure:gl-t-respite']
    .every((x) => { const [m, id] = x.split(':'); return jugé2(m, id).resultat === 'presque' && jugé2(m, id).raison === 'piege'; }));
  verifier('liste 2 : « drive a hard bargain », « driving hard bargains » justes', jugé2('drive a hard bargain', 'gl-t-bargain').resultat === 'juste' && jugé2('driving hard bargains', 'gl-t-bargain').resultat === 'juste');
  verifier('liste 1 : blotted, le mot du glossaire, et blotted out justes', jugé('blotted', 'so-t-blotted-out').resultat === 'juste' && jugé('blotted out', 'so-t-blotted-out').resultat === 'juste');
  verifier('liste 1 : tractible, l\'orthographe du glossaire, presque', jugé('tractible', 'ca-t-tractable').resultat === 'presque');
}

// ── Les listes 3 à 5 : la liste complète, moins les listes 1 et 2 ──────────
//
// Les mots de la liste complète d'Animal Farm qui ne sont ni sur la feuille ni
// dans le glossaire, rangés par chapitre (vérifié dans le texte). threshed est
// fondu dans threshing ; lurches, shirked, toiled, enmity… sont déjà vus ;
// knocker n'est pas dans le livre (c'est le knacker de la liste 1).

const LISTE3 = [
  'pop-holes', 'scullery', 'window-sills', 'stall', 'cud', 'foreleg', 'abundance', 'prosperity', 'tyranny', 'astray', 'dung',
  'sturdy', 'tune', 'stirring', 'preliminary', 'tremendous', 'whine', 'pre-eminent', 'nimble', 'vivacious', 'persuasive',
  'counteract', 'lounge', 'disheartened', 'thrashing', 'butted', 'triumph', 'five-barred', 'tarred', 'unanimously', 'gambolled',
  'knoll', 'pastures', 'hedges', 'trooped',
];
const LISTE4 = [
  'drawback', 'implements', 'hind', 'cutter', 'horse-rake', 'bits', 'reins', 'sweated', 'mowing', 'raking', 'wisps', 'fro',
  'wastage', 'chaff', 'threshing', 'bushels', 'stray grains', 'doled', 'grudging', 'cockerels', 'motto', 'obstinate', 'cryptic',
  'grumbled', 'forelock', 'twig', 'hoisting', 'flagstaff', 'committees', 'indefatigable', 'treat', 'propulsion', 'mischief',
  'whelped', 'weaned', 'loft', 'seclusion', 'littered with windfalls',
];
const LISTE5 = [
  'taproom', 'property', 'adjoined', 'woodland', 'perpetually', 'bargains', 'fortnight', 'mingle', 'scorn', 'pail', 'contemptible',
  'flogging', 'irrepressible', 'cooed', 'elms', 'din', 'whirling', 'alighted', 'recapture', 'hobnailed', 'skirmishing', 'manoeuvre',
  'disorder', 'cowshed', 'sprung', 'prodded', 'rear', 'stallion', 'gored', 'stable-lad', 'pawing', 'sentimentality', 'ignominious',
  'manger', 'impromptu', 'recounting', 'conferred', 'posthumously', 'hawthorn', 'artillery', 'cartridges',
];
const [, , liste3, liste4, liste5] = CHAPITRES;
const SUITE = [[liste3, LISTE3, 35], [liste4, LISTE4, 38], [liste5, LISTE5, 41]];
const parId = (id) => CHAPITRES.map((c) => itemParId(c, id)).find(Boolean);
const juge = (saisie, id) => comparer(saisie, parId(id));
const presquePiege = (saisie, id) => juge(saisie, id).resultat === 'presque' && juge(saisie, id).raison === 'piege';
const fauxPiege = (saisie, id) => juge(saisie, id).resultat === 'faux' && juge(saisie, id).raison === 'piege';
for (const [c, MOTS, n] of SUITE) {
  const termesC = itemsDe(c).filter((i) => i.type === 'terme');
  const mots = termesC.map((i) => i.attendu);
  verifier(`liste ${c.numero} : ses ${n} mots, chacun une fois`, MOTS.length === n && mots.length === n
    && MOTS.every((m) => mots.filter((x) => x === m).length === 1));
  verifier(`liste ${c.numero} : chaque mot a son sens en français et sa source dans Animal Farm`, termesC.every((i) => i.fr && /^Animal Farm, ch\. [1-4]/.test(i.src)));
  // Ni le mot, ni un morceau : « leg » souffle foreleg, « bars » five-barred.
  // Les « … » d'une expression à compléter ne comptent pas.
  const VIDES = new Set(['and', 'the', 'for', 'with', 'that', 'out', 'one', 'off', 'not', 'are', 'its', 'his', 'her', 'who', 'all']);
  const fuites = termesC.filter((i) => {
    const parts = normaliser(i.attendu).split(' ').filter((p) => p.length >= 3 && !VIDES.has(p));
    const mots = normaliser(i.definition.replace(/"[^"]*…[^"]*"/g, '')).split(' ').map((w) => w.replace(/[^a-z]/g, ''))
      .filter((w) => w.length >= 3 && !VIDES.has(w));
    return mots.some((w) => parts.some((p) => p.includes(w) || w.includes(p) || (w.length >= 5 && w.slice(0, 5) === p.slice(0, 5))));
  }).map((i) => i.attendu);
  verifier(`liste ${c.numero} : aucune définition ne contient le mot à trouver, ni un morceau${fuites.length ? ` (${fuites.join(', ')})` : ''}`, fuites.length === 0);
}
{
  const avant = [...FEUILLE, ...GLOSSAIRE];
  const suite = [...LISTE3, ...LISTE4, ...LISTE5];
  verifier('listes 3 à 5 : aucun mot déjà vu, aucun mot en double', suite.every((m) => !avant.includes(m)) && new Set(suite).size === suite.length);
  verifier('listes 3 à 5 : ni knocker, ni la biche, ni threshed à part', !suite.includes('knocker') && !suite.includes('threshed')
    && !/female deer/.test(parId('c3-t-hind').definition));
  verifier('knocker pour knacker : faux, expliqué (le heurtoir d\'une porte)', fauxPiege('knocker', 'fe-t-knacker'));
  verifier('whine et whir : dans les deux sens, expliqué', fauxPiege('whine', 'gl-t-whir') && fauxPiege('whir', 'c12-t-whine'));
  verifier('whirl et whir : dans les deux sens, expliqué', fauxPiege('whirling', 'gl-t-whir') && fauxPiege('whir', 'c4-t-whirling'));
  verifier('thrashing et threshing : presque dans les deux sens, expliqué', presquePiege('threshing', 'c12-t-thrashing') && presquePiege('thrashing', 'c3-t-threshing'));
  verifier('threshed, le mot de la liste, juste pour threshing', juge('threshed', 'c3-t-threshing').resultat === 'juste');
  verifier('stall et stale, scorn et scores, foreleg et forelock, whelped et weaned : expliqués',
    fauxPiege('stale', 'c12-t-stall') && fauxPiege('stall', 'so-t-stale') && fauxPiege('scorn', 'gl-t-scores')
    && fauxPiege('forelock', 'c12-t-foreleg') && fauxPiege('foreleg', 'c3-t-forelock')
    && fauxPiege('weaned', 'c3-t-whelped') && fauxPiege('whelped', 'c3-t-weaned'));
  verifier('implemented, le mot de la liste, juste pour implements', juge('implemented', 'c3-t-implements').resultat === 'juste');
  verifier('sprang, spring, sprung justes', ['sprang', 'spring', 'sprung'].every((m) => juge(m, 'c4-t-sprung').resultat === 'juste'));
  verifier('« to and fro » et « fro » justes', juge('to and fro', 'c3-t-fro').resultat === 'juste' && juge('fro', 'c3-t-fro').resultat === 'juste');
  verifier('les mots à tiret avec ou sans (pop holes, popholes, preeminent, stablelad)', juge('pop holes', 'c12-t-pop-holes').resultat === 'juste'
    && juge('popholes', 'c12-t-pop-holes').resultat === 'juste' && juge('preeminent', 'c12-t-pre-eminent').resultat === 'juste'
    && juge('stablelad', 'c4-t-stable-lad').resultat === 'juste');
  verifier('l\'adjectif pour l\'adverbe ou le nom (unanimous, posthumous, abundant) : presque',
    presquePiege('unanimous', 'c12-t-unanimously') && presquePiege('posthumous', 'c4-t-posthumously') && presquePiege('abundant', 'c12-t-abundance'));
  verifier('maneuver, l\'orthographe américaine, juste', juge('maneuver', 'c4-t-manoeuvre').resultat === 'juste');
}

// ── Ce qui ne compte pas ────────────────────────────────────────────────────

verifier('l\'article ne compte pas (the harvest, a shirker)', jugé('the harvest', 'fe-t-harvest').resultat === 'juste' && jugé('a shirker', 'tr-t-shirker').resultat === 'juste');
verifier('le « to » de l\'infinitif ne compte pas (to hasten, to count on)', jugé('to hasten', 'tr-t-hasten').resultat === 'juste' && jugé('to count on', 'co-t-count-on').resultat === 'juste');
verifier('la casse ne compte pas (Paddock, KNACKER)', jugé('Paddock', 'fe-t-paddock').resultat === 'juste' && jugé('KNACKER', 'fe-t-knacker').resultat === 'juste');
verifier('les orthographes américaines de Mother acceptées (somber, vigor)', jugé('somber', 'so-t-sombre').resultat === 'juste' && jugé('vigor', 'tr-t-vigour').resultat === 'juste');
verifier('« in thrall », « nought », « blot out » acceptés', jugé('in thrall', 'es-t-thrall').resultat === 'juste'
  && jugé('nought', 'tr-t-naught').resultat === 'juste' && jugé('blot out', 'so-t-blotted-out').resultat === 'juste');
verifier('le verbe à la forme de base ou au passé (bellow, perceive, shuddered)', jugé('bellow', 'vo-t-bellowed').resultat === 'juste'
  && jugé('perceive', 'es-t-perceived').resultat === 'juste' && jugé('shuddered', 'vo-t-shudder').resultat === 'juste');

// ── Presque : l'orthographe ────────────────────────────────────────────────

verifier('« commisseration », comme sur la feuille : presque, un seul s', jugé('commisseration', 'co-t-commiseration').resultat === 'presque' && piege('commisseration', 'co-t-commiseration'));
verifier('« decieve », « percieved » : presque, « ei » après c', jugé('decieve', 'co-t-deceive').resultat === 'presque' && jugé('percieved', 'es-t-perceived').resultat === 'presque');
verifier('« begrimmed », « belligerant » : presque, une lettre', jugé('begrimmed', 'so-t-begrimed').raison === 'orthographe' && jugé('belligerant', 'ca-t-belligerent').raison === 'orthographe');
verifier('« horse » pour hoarse : presque, expliqué', jugé('horse', 'vo-t-hoarse').resultat === 'presque' && piege('horse', 'vo-t-hoarse'));
verifier('« idol » pour idle : presque, expliqué (un mot de quatre lettres n\'a pas de tolérance)', jugé('idol', 'tr-t-idle').resultat === 'presque' && piege('idol', 'tr-t-idle'));
verifier('l\'adjectif pour l\'adverbe (incredulous, languid) : presque', jugé('incredulous', 'es-t-incredulously').resultat === 'presque' && jugé('languid', 'tr-t-languidly').resultat === 'presque');
verifier('shirk et shirker : presque dans les deux sens, expliqué', piege('shirker', 'tr-t-shirk') && piege('shirk', 'tr-t-shirker')
  && jugé('shirker', 'tr-t-shirk').resultat === 'presque' && jugé('shirk', 'tr-t-shirker').resultat === 'presque');
verifier('« harvest » pour reap : presque (le verbe existe aussi) ; « reap » pour harvest : faux', jugé('harvest', 'fe-t-reap').resultat === 'presque' && jugé('reap', 'fe-t-harvest').resultat === 'faux');

// ── Les erreurs de la feuille, reconnues et expliquées ─────────────────────

verifier('« sheer », « shirker » pour ready to fight : faux, expliqué', piege('sheer', 'ca-t-belligerent') && piege('shirker', 'ca-t-belligerent') && jugé('sheer', 'ca-t-belligerent').resultat === 'faux');
verifier('« shudder » pour overgrown : faux, expliqué', piege('shudder', 'so-t-overgrown') && jugé('shudder', 'so-t-overgrown').resultat === 'faux');
verifier('« perplexed » pour peevish, et l\'inverse : expliqué', piege('perplexed', 'ca-t-peevish') && piege('peevish', 'es-t-perplexed'));
verifier('« believe » pour deceive : faux, expliqué', piege('believe', 'co-t-deceive') && jugé('believe', 'co-t-deceive').resultat === 'faux');
verifier('« luncheon » pour knacker : faux, expliqué', piege('luncheon', 'fe-t-knacker') && jugé('luncheon', 'fe-t-knacker').resultat === 'faux');
verifier('« cavern » pour tavern : faux, expliqué — pas « presque » pour une lettre', piege('cavern', 'fe-t-tavern') && jugé('cavern', 'fe-t-tavern').resultat === 'faux');
verifier('« blotched » pour blotted out : faux, expliqué — un autre mot, comme cavern', piege('blotched', 'so-t-blotted-out') && jugé('blotched', 'so-t-blotted-out').resultat === 'faux');
verifier('« delude », le mot de L\'Internationale, est juste pour deceive', jugé('delude', 'co-t-deceive').resultat === 'juste' && jugé('deluded', 'co-t-deceive').resultat === 'juste');
verifier('les formes en -s et -ing (meddling, lingers, shirking, counts on)', ['meddling:co-t-meddle', 'lingers:tr-t-linger', 'shirking:tr-t-shirk', 'counts on:co-t-count-on', 'reaps:fe-t-reap']
  .every((x) => { const [m, id] = x.split(':'); return jugé(m, id).resultat === 'juste'; }));
verifier('sombre et dismal : presque dans les deux sens, expliqué', piege('dismal', 'so-t-sombre') && piege('sombre', 'so-t-dismal') && jugé('somber', 'so-t-dismal').resultat === 'presque');
verifier('les QCM corrigent la feuille (shrewd, perplexed, shirker, linger, sheer)',
  item('ca-c-shrewd').attendu === 'clever and hard to fool' && item('es-c-perplexed').attendu === 'confused'
  && item('tr-c-shirker').attendu === 'avoids work' && item('tr-c-linger').attendu === 'stayed for a long time'
  && /pure luck/.test(item('es-c-sheer').attendu));

// ── Les mots qui se confondent ─────────────────────────────────────────────

verifier('shrill et hoarse : dans les deux sens', piege('hoarse', 'vo-t-shrill') && piege('shrill', 'vo-t-hoarse'));
verifier('goad et lash : dans les deux sens', piege('lash', 'fe-t-goad') && piege('goad', 'fe-t-lash'));
verifier('enmity et malice : dans les deux sens', piege('malice', 'co-t-enmity') && piege('enmity', 'co-t-malice'));
verifier('tractable et thrall : dans les deux sens', piege('thrall', 'ca-t-tractable') && piege('tractable', 'es-t-thrall'));
verifier('« bellowed » pour belligerent, « belligerent » pour bellowed : expliqué', piege('bellowed', 'ca-t-belligerent') && piege('belligerent', 'vo-t-bellowed'));
{
  // Un autre mot de la liste n'est jamais « presque » par hasard, pour une
  // lettre de différence : s'il l'est, c'est une confusion prévue et expliquée.
  const mauvais = [];
  const tous = CHAPITRES.flatMap((c) => itemsDe(c)).filter((i) => i.type === 'terme');
  for (const i of tous) {
    for (const j of tous) {
      if (i === j) continue;
      const r = comparer(j.attendu, i);
      if (r.resultat === 'juste' || (r.resultat === 'presque' && r.raison !== 'piege')) mauvais.push(`${j.attendu} → ${i.attendu}`);
    }
  }
  verifier(`aucun mot de la liste n'est accepté pour un autre${mauvais.length ? ` (${mauvais.join(', ')})` : ''}`, mauvais.length === 0);
}
verifier('un autre mot est faux (« stern » pour shrewd)', jugé('stern', 'ca-t-shrewd').resultat === 'faux');

// ── Les QCM ─────────────────────────────────────────────────────────────────

verifier('un QCM juste', comparer('knacker', item('fe-c-knacker')).resultat === 'juste');
verifier('un QCM faux', comparer('foreman', item('fe-c-knacker')).resultat === 'faux');
{
  // Les mots proposés dans « Choisis le mot qui convient » sont des mots des
  // listes, ou une forme acceptée de l'un d'eux.
  const formes = new Set([...FEUILLE, ...GLOSSAIRE, ...LISTE3, ...LISTE4, ...LISTE5, 'shirks', 'hastens', 'reaps', 'cavern', 'nestle', 'nestles',
    'lurch', 'lurches', 'perches', 'perched', 'disgorged', 'languished', 'sow', 'hen', 'sweat', 'coo']);
  const aMots = CHAPITRES.flatMap((c) => itemsDe(c)).filter((i) => i.type === 'choix' && i.consigne === 'Choisis le mot qui convient :');
  const intrus = aMots.flatMap((i) => i.options).filter((o) => !formes.has(o));
  verifier(`les mots proposés sont ceux de la liste, et « cavern », l'erreur de la feuille${intrus.length ? ` (${intrus.join(', ')})` : ''}`,
    aMots.length > 30 && intrus.length === 0);
}

// ── Pas de suite d'Animal Farm ─────────────────────────────────────────────

{
  const textes = CHAPITRES.flatMap((c) => itemsDe(c).flatMap((i) => [i.phrase, i.definition, i.explication, i.modele, i.src, ...(i.indices ?? []), ...(i.options ?? [])])
    .concat(c.etapes.flatMap((e) => e.fiche.flatMap((b) => (b.lignes ?? []).flat())))
    .concat([c.profilMerlin]))
    .filter(Boolean).join(' \n ');
  const chapitres = [...textes.matchAll(/(?:chapter|ch\.|chapitres?) (\d+)/gi)].map((m) => Number(m[1]));
  verifier('aucun chapitre d\'Animal Farm au-delà du 4e', chapitres.length > 10 && chapitres.every((n) => n <= 4));
  verifier('rien de la suite : ni moulin, ni Whymper, ni exécutions, ni cochons debout', !/windmill|moulin|Whymper|execut|two legs|deux pattes|Minimus/i.test(textes));
  verifier('Merlin a la consigne de ne rien dévoiler après le chapitre 4', /au-delà du chapitre 4/.test(CONSIGNES));
}

// ── Le temps ────────────────────────────────────────────────────────────────

{
  const total = liste.etapes.reduce((s, e) => s + e.duree, 0) + liste.interro.duree;
  verifier('liste 1 : 50 minutes, contrôle blanc compris', total === 50);
  const total2 = liste2.etapes.reduce((s, e) => s + e.duree, 0) + liste2.interro.duree;
  verifier('liste 2 : 45 minutes au plus, contrôle blanc compris', total2 <= 45);
  for (const [c] of SUITE) {
    const t = c.etapes.reduce((s, e) => s + e.duree, 0) + c.interro.duree;
    verifier(`liste ${c.numero} : 45 minutes au plus, contrôle blanc compris`, t <= 45);
  }
}

// ── Utilitaires ─────────────────────────────────────────────────────────────

verifier('la distance compte les lettres à changer', distance('shirk', 'shirker') === 2 && distance('abc', 'abc') === 0);
verifier('l\'indice garde la première lettre de chaque mot', indiceDe(item('co-t-count-on')) === `c${'·'.repeat(4)} o·`);
verifier('normaliser ôte les articles, le « to » et les guillemets', normaliser('To « count on » the foreman') === 'count on foreman');
verifier('un mot tapé n\'est pas un collage', !saisieSuspecte('Mollie is', 'Mollie is a'));
verifier('une réponse arrivée d\'un coup, si', saisieSuspecte('', 'Mollie is a shirker: she leaves work early with an excuse.'));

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
  verifier(`liste ${c.numero} : ${attendu} questions distinctes, QCM à l'envers sur des définitions (40 tirages)`, bon && aLEnversVus > 0);
  verifier(`liste ${c.numero} : les fausses définitions viennent de l'étape quand elle en a assez`, voisins);
}

// ── La progression ──────────────────────────────────────────────────────────

{
  let p = profilVierge();
  p = noterEssai(p, 'ca-t-shrewd', 'faux');
  p = noterEssai(p, 'fe-c-knacker', 'juste');
  verifier('un mot raté va dans « À revoir », un QCM réussi non', aRevoir(p, itemsDe(liste)).map((i) => i.id).join() === 'ca-t-shrewd');
}

// ── Merlin ──────────────────────────────────────────────────────────────────

{
  const ecrits = itemsDe(liste).filter((i) => i.type === 'decrire');
  const ecrit = item('l1-w-phrases');
  const criteres = ecrit.criteres;
  const tous = (statut) => Object.fromEntries(criteres.map((x) => [x.id, statut]));
  verifier('trois écrits, un par séance, trois mots chacun', ecrits.length === 3 && ecrits.every((i) => i.criteres.length === 3)
    && new Set(ecrits.map((i) => liste.etapes.find((e) => e.items.includes(i)).seance)).size === 3);
  verifier('chaque mot d\'un écrit est un mot de la liste, et dans son modèle', ecrits.every((i) => i.criteres.every((c) => FEUILLE.includes(c.id) && i.modele.includes(c.id))));
  const ecrits2 = itemsDe(liste2).filter((i) => i.type === 'decrire');
  verifier('liste 2 : trois écrits, trois mots du glossaire chacun, dans leur modèle', ecrits2.length === 3
    && ecrits2.every((i) => i.criteres.length === 3 && i.criteres.every((c) => GLOSSAIRE.includes(c.id) && i.modele.includes(c.id))));
  for (const [c, MOTS] of SUITE) {
    const e = itemsDe(c).filter((i) => i.type === 'decrire');
    verifier(`liste ${c.numero} : trois écrits, un par séance, trois mots de la liste chacun, dans leur modèle`, e.length === 3
      && new Set(e.map((i) => c.etapes.find((x) => x.items.includes(i)).seance)).size === 3
      && e.every((i) => i.criteres.length === 3 && i.criteres.every((k) => MOTS.includes(k.id) && i.modele.includes(k.id))));
  }
  verifier('tout présent : juste', verdict(tous('present'), criteres) === 'juste');
  verifier('un mot qui manque : presque', verdict({ ...tous('present'), enmity: 'absent' }, criteres) === 'presque');
  verifier('un mot employé de travers : à reprendre', verdict({ ...tous('present'), shrewd: 'faux' }, criteres) === 'a-reprendre');
  verifier('les consignes parlent d\'anglais, de vocabulaire et des erreurs de la feuille',
    /anglais/.test(CONSIGNES) && /vocabulaire/.test(CONSIGNES) && /shudder pour « couvert de plantes »/.test(CONSIGNES) && !/littérature/.test(CONSIGNES));

  const bonne = {
    elements: criteres.map((x) => ({ id: x.id, statut: 'present', commentaire: '' })),
    corrige: 'Frederick is shrewd: nobody can trick him.', message: 'Bien.',
  };
  verifier('une réponse complète de Merlin est lue', lireEvaluation(bonne, criteres)?.corrige === 'Frederick is shrewd: nobody can trick him.');
  let recu = null;
  const appeler = async (requete) => { recu = requete; return { disponible: true, donnees: bonne }; };
  const lue = await evaluerEcrit({ item: ecrit, texte: 'Frederick is shrewd: nobody can trick him.', profil: liste.profilMerlin }, { appeler, appli: 'anglais3e' });
  verifier('Merlin répond : verdict calculé par l\'appli', lue.parMerlin && lue.verdict === 'juste');
  verifier('le profil de la liste part avec la requête, avec les sens attendus et les erreurs de la feuille',
    /shrewd \(clever, hard to fool\)/.test(recu?.profil ?? '') && /ready to fight/.test(recu?.profil ?? '') && recu?.appli === 'anglais3e');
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
