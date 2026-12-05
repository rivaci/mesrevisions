// Le tableau périodique, en images — les schémas de la page de cours.
//
// Tout part d'un élément choisi : sa case (Z, A, symbole), son atome dessiné
// (le noyau, les électrons qui tournent sur leurs couches, comme dans le
// modèle de Bohr du cours), et le calcul protons / neutrons / électrons. Le
// même code couleur partout : Z et les protons en rouge, A en bleu, les
// neutrons en gris, les électrons en bleu clair.
//
// Les données : les 18 premiers éléments avec le A de la feuille de révision
// d'Evan (« Les trois premières lignes du tableau périodique »), les exemples
// de son cahier (²⁴⁵₉₉Es, ²¹⁷₈₉Ac, ⁷¹₃₁Ga), et les 118 symboles pour le grand
// tableau, sans A : il n'y a pas un seul A par élément.

import { filHtml } from '../../../commun/fil.js';

// ── Les données ──────────────────────────────────────────────────────────────

const ELEMENTS = [
  [1, 'H', 'Hydrogène', 1], [2, 'He', 'Hélium', 4], [3, 'Li', 'Lithium', 7], [4, 'Be', 'Béryllium', 9],
  [5, 'B', 'Bore', 11], [6, 'C', 'Carbone', 12], [7, 'N', 'Azote', 14], [8, 'O', 'Oxygène', 16],
  [9, 'F', 'Fluor', 19], [10, 'Ne', 'Néon', 20], [11, 'Na', 'Sodium', 23], [12, 'Mg', 'Magnésium', 24],
  [13, 'Al', 'Aluminium', 27], [14, 'Si', 'Silicium', 28], [15, 'P', 'Phosphore', 31], [16, 'S', 'Soufre', 32],
  [17, 'Cl', 'Chlore', 35], [18, 'Ar', 'Argon', 40],
].map(([z, s, nom, a]) => ({ z, s, nom, a }));
const parZ = (z) => ELEMENTS.find((e) => e.z === z);

// Les exemples du cahier d'Evan, hors des trois premières lignes.
const EXEMPLES = [
  { z: 99, s: 'Es', nom: 'Einsteinium', a: 245 },
  { z: 89, s: 'Ac', nom: 'Actinium', a: 217 },
  { z: 31, s: 'Ga', nom: 'Gallium', a: 71 },
];

const SYMBOLES = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr '
  + 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W '
  + 'Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg '
  + 'Cn Nh Fl Mc Lv Ts Og').split(' ');

// Les éléments que cite le cours d'Evan au-delà des trois premières lignes.
const DU_COURS = {
  19: 'potassium (l\'ion K⁺)', 26: 'fer (les ions Fe²⁺ et Fe³⁺)', 29: 'cuivre (l\'ion Cu²⁺)', 30: 'zinc (l\'ion Zn²⁺)',
  31: 'gallium (⁷¹₃₁Ga, un exemple du cours)', 47: 'argent (le nitrate d\'argent)', 89: 'actinium (²¹⁷₈₉Ac)',
  99: 'einsteinium (²⁴⁵₉₉Es)',
};

// ── Petits outils ────────────────────────────────────────────────────────────

const $ = (selecteur) => document.querySelector(selecteur);
const HAUT = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const exposant = (n) => String(n).split('').map((c) => HAUT[c]).join('');
/** La charge d'un ion, en exposant : +1 → ⁺, −2 → ²⁻. */
const charge = (c) => (c === 0 ? '' : `${Math.abs(c) === 1 ? '' : exposant(Math.abs(c))}${c > 0 ? '⁺' : '⁻'}`);

/** Les électrons sur leurs couches, comme le tableau de la feuille : K (2), L (8), M (8). */
function couches(electrons) {
  const res = [];
  let reste = electrons;
  for (const max of [2, 8, 8, 18]) {
    if (reste <= 0) break;
    res.push(Math.min(max, reste));
    reste -= max;
  }
  return res;
}

/** Les nucléons en tournesol : protons et neutrons mêlés, du centre vers le bord. */
function nucleons(z, a, rayonMax) {
  const r = Math.min(7, rayonMax / (Math.sqrt(a) * 1.05 + 1));
  const pas = r * 1.06;
  const billes = [];
  for (let i = 0; i < a; i += 1) {
    const angle = i * 2.39996; // l'angle d'or
    const d = pas * Math.sqrt(i);
    const proton = Math.floor(((i + 1) * z) / a) > Math.floor((i * z) / a);
    billes.push({ x: d * Math.cos(angle), y: d * Math.sin(angle), r, proton });
  }
  return billes;
}

function noyauSvg(z, a, cx, cy, rayonMax, signes = true) {
  return nucleons(z, a, rayonMax).reverse().map((b) => `
    <circle class="${b.proton ? 'proton' : 'neutron'}" cx="${(cx + b.x).toFixed(1)}" cy="${(cy + b.y).toFixed(1)}" r="${b.r.toFixed(1)}"/>
    ${b.proton && signes && b.r > 4.5 ? `<text class="signe" x="${(cx + b.x).toFixed(1)}" y="${(cy + b.y).toFixed(1)}">+</text>` : ''}`).join('');
}

const RAYONS = [62, 92, 122];
const DUREES = [9, 15, 22];
const NOMS_COUCHES = ['K', 'L', 'M'];

// La rotation des couches : une animation SVG native, qui tourne exactement
// autour du noyau (une rotation CSS dépend de la boîte de référence, et les
// navigateurs ne s'accordent pas). Rien ne tourne si le téléphone demande
// moins d'animations.
const BOUGER = typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches;
const tourner = (cx, cy, duree, sens = 1) => (BOUGER
  ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${360 * sens} ${cx} ${cy}" dur="${duree}s" repeatCount="indefinite"/>`
  : '');

/** Un atome dessiné : le noyau et ses couches d'électrons, qui tournent. */
function atomeSvg({ z, a, electrons = z, nom = '' }) {
  const parCouche = couches(electrons);
  const orbites = RAYONS.slice(0, Math.max(parCouche.length, 1)).map((r, k) => `
    <circle class="orbite" cx="150" cy="150" r="${r}"/>
    <text class="couche-nom" x="${150 + r * 0.72 + 4}" y="${150 - r * 0.72 - 2}">${NOMS_COUCHES[k]}</text>`).join('');
  const electronsSvg = parCouche.map((n, k) => {
    const r = RAYONS[k];
    const depart = k * 0.6;
    const points = Array.from({ length: n }, (_, i) => {
      const t = depart + (i * 2 * Math.PI) / n;
      const x = (150 + r * Math.cos(t)).toFixed(1);
      const y = (150 + r * Math.sin(t)).toFixed(1);
      // Le « − » tourne en sens inverse sur lui-même : il reste droit pendant que la couche tourne.
      return `<circle class="electron" cx="${x}" cy="${y}" r="7"/><text class="signe" x="${x}" y="${y}">−${tourner(x, y, DUREES[k], -1)}</text>`;
    }).join('');
    return `<g class="couche">${points}${tourner(150, 150, DUREES[k])}</g>`;
  }).join('');
  return `<svg class="atome-svg" viewBox="0 0 300 300" role="img"
    aria-label="${electrons === z ? 'Atome' : 'Ion'} ${nom} : ${z} protons et ${a - z} neutrons dans le noyau, ${electrons} électrons autour">
    ${orbites}${noyauSvg(z, a, 150, 150, 46)}${electronsSvg}</svg>`;
}

/** La notation ᴬ_Z X, en grand. */
const notationHtml = (a, z, s, c = 0) => `
  <span class="notation-ecrite" aria-label="${s}, A = ${a}, Z = ${z}${c ? `, charge ${c}` : ''}">
    <span class="hautbas"><span class="a">${a}</span><span class="z">${z}</span></span><span class="sym">${s}</span>${c ? `<span class="charge">${charge(c)}</span>` : ''}
  </span>`;

// ── 0. Le fil d'Ariane ─────────────────────────────────────────────────────────

const nav = $('[data-fil]');
if (nav) nav.outerHTML = filHtml([{ texte: 'Le tableau périodique' }]);

// ── 1. Le zoom : de la matière aux atomes ────────────────────────────────────

$('[data-zoom]').innerHTML = `
  <svg viewBox="0 0 600 190" role="img" aria-label="Un clou de fer ; en zoomant, des atomes de fer empilés ; en zoomant encore, un atome : un noyau et des électrons autour">
    <g>
      <rect x="40" y="88" width="120" height="14" rx="3" fill="#9aa1ad"/>
      <rect x="28" y="80" width="14" height="30" rx="3" fill="#7d8492"/>
      <path d="M160 88 L182 95 L160 102 Z" fill="#9aa1ad"/>
      <circle cx="110" cy="95" r="26" fill="none" stroke="#5d3f9e" stroke-width="2.5"/>
      <text x="100" y="158" text-anchor="middle" font-size="15" fill="#5c6579">un clou de fer</text>
    </g>
    <line x1="134" y1="80" x2="240" y2="30" stroke="#5d3f9e" stroke-dasharray="5 5"/>
    <line x1="134" y1="110" x2="240" y2="160" stroke="#5d3f9e" stroke-dasharray="5 5"/>
    <g>
      <circle cx="300" cy="95" r="70" fill="#fff" stroke="#5d3f9e" stroke-width="2.5"/>
      <clipPath id="loupe"><circle cx="300" cy="95" r="68"/></clipPath>
      <g clip-path="url(#loupe)">
        ${Array.from({ length: 64 }, (_, i) => {
          const col = i % 8; const lig = Math.floor(i / 8);
          return `<circle cx="${236 + col * 18 + (lig % 2) * 9}" cy="${32 + lig * 18}" r="8" fill="#b9a6e3" stroke="#7d64be"/>`;
        }).join('')}
      </g>
      <circle cx="318" cy="104" r="11" fill="none" stroke="#b86a12" stroke-width="2.5"/>
      <text x="300" y="185" text-anchor="middle" font-size="15" fill="#5c6579">des atomes, empilés</text>
    </g>
    <line x1="328" y1="96" x2="450" y2="40" stroke="#b86a12" stroke-dasharray="5 5"/>
    <line x1="328" y1="112" x2="450" y2="150" stroke="#b86a12" stroke-dasharray="5 5"/>
    <g>
      <circle cx="510" cy="95" r="62" fill="none" stroke="#cfd5e2" stroke-dasharray="3 4"/>
      <circle cx="510" cy="95" r="36" fill="none" stroke="#cfd5e2" stroke-dasharray="3 4"/>
      <circle cx="505" cy="91" r="6" fill="#e0484d"/><circle cx="515" cy="99" r="6" fill="#e0484d"/>
      <circle cx="515" cy="90" r="6" fill="#a3abbb"/><circle cx="505" cy="100" r="6" fill="#a3abbb"/>
      <circle cx="546" cy="95" r="6" fill="#3f8ef0"/><circle cx="474" cy="95" r="6" fill="#3f8ef0"/>
      <text x="510" y="185" text-anchor="middle" font-size="15" fill="#5c6579">un atome</text>
    </g>
  </svg>`;

// ── 2. Une case, un atome ──────────────────────────────────────────────────────

let courant = parZ(11);
let montrer = null;

function dessinerCase() {
  const e = courant;
  $('[data-case]').innerHTML = `
    <div class="case-grande">
      <button type="button" class="case-z${montrer === 'z' ? ' actif' : ''}" data-montrer="z" aria-label="Z = ${e.z} : montrer les protons">${e.z}</button>
      <button type="button" class="case-a${montrer === 'a' ? ' actif' : ''}" data-montrer="a" aria-label="A = ${e.a} : montrer les nucléons">${e.a}</button>
      <div><div class="case-symbole">${e.s}</div><div class="case-nom">${e.nom}</div></div>
    </div>`;
  $('[data-atome]').innerHTML = atomeSvg({ ...e });
  $('[data-atome] svg').classList.toggle(`montre-${montrer}`, Boolean(montrer));
  $('[data-compte]').innerHTML = `
    <div class="c-proton"><strong>${e.z}</strong><span>protons</span><small>= Z</small></div>
    <div class="c-neutron"><strong>${e.a - e.z}</strong><span>neutrons</span><small>= A − Z = ${e.a} − ${e.z}</small></div>
    <div class="c-electron"><strong>${e.z}</strong><span>électrons</span><small>= Z (neutre)</small></div>`;
  $('[data-couches]').textContent = `Les électrons sur les couches, comme sur ta feuille : ${couches(e.z).map((n, k) => `${NOMS_COUCHES[k]} ${n}`).join(' · ')}.`;
  for (const b of document.querySelectorAll('#case .boutons-montrer button')) b.setAttribute('aria-pressed', String(b.dataset.montrer === montrer));
  for (const b of document.querySelectorAll('[data-choix-element] button')) b.setAttribute('aria-pressed', String(Number(b.dataset.z) === e.z));
}

$('[data-choix-element]').innerHTML = ELEMENTS.map((e) => `<button type="button" data-z="${e.z}" aria-label="${e.nom}">${e.s}</button>`).join('');
$('[data-choix-element]').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-z]');
  if (b) choisir(Number(b.dataset.z));
});
$('#case').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-montrer]');
  if (!b) return;
  montrer = montrer === b.dataset.montrer ? null : b.dataset.montrer;
  dessinerCase();
});

// ── 3. La notation ─────────────────────────────────────────────────────────────

let exemple = null; // un exemple du cours, sinon l'élément choisi

function dessinerNotation() {
  const e = exemple ?? courant;
  $('[data-notation]').innerHTML = `
    ${notationHtml(e.a, e.z, e.s)}
    <div class="notation-calcul">
      <p><strong>${e.nom}</strong></p>
      <p>protons = <span class="z">Z</span> = <span class="egal">${e.z}</span></p>
      <p>électrons = <span class="z">Z</span> = <span class="egal">${e.z}</span></p>
      <p>neutrons = <span class="a">A</span> − <span class="z">Z</span> = ${e.a} − ${e.z} = <span class="egal">${e.a - e.z}</span></p>
    </div>`;
  for (const b of document.querySelectorAll('[data-exemples] button')) b.setAttribute('aria-pressed', String((exemple?.z ?? 0) === Number(b.dataset.z)));
}

$('[data-exemples]').innerHTML = [...EXEMPLES.map((e) => ({ ...e, cours: true }))].map((e) => `
  <button type="button" data-z="${e.z}">${notationTexte(e)}</button>`).join('')
  + '<button type="button" data-z="0">l\'élément choisi en 2</button>';
function notationTexte(e) { return `${exposant(e.a)}${e.s} (Z = ${e.z})`; }
$('[data-exemples]').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-z]');
  if (!b) return;
  const z = Number(b.dataset.z);
  exemple = EXEMPLES.find((e) => e.z === z) ?? null;
  dessinerNotation();
});

// ── 4. Les tableaux ────────────────────────────────────────────────────────────

/** La colonne d'un des 18 premiers éléments, dans le petit tableau (1, 2, …, 13 à 18). */
function colonneMini(z) {
  if (z === 1) return 1;
  if (z === 2) return 18;
  const rang = z <= 10 ? z - 2 : z - 10; // 1 à 8 dans la ligne
  return rang <= 2 ? rang : rang + 10;
}
const placeMini = (col) => (col <= 2 ? col : col - 9); // colonnes de la grille : 1, 2, (3 : …), 4 à 9

function dessinerMiniTableau() {
  const cases = [];
  for (let ligne = 1; ligne <= 3; ligne += 1) {
    cases.push(`<span class="points" style="grid-row:${ligne};grid-column:3">${ligne === 1 ? '' : '…'}</span>`);
  }
  for (const e of ELEMENTS) {
    const ligne = e.z <= 2 ? 1 : e.z <= 10 ? 2 : 3;
    const col = placeMini(colonneMini(e.z));
    cases.push(`<button type="button" class="mini-case" data-z="${e.z}" style="grid-row:${ligne};grid-column:${col}"
      aria-label="${e.nom} : Z = ${e.z}, A = ${e.a}" aria-pressed="${e.z === courant.z}">
      <span class="mz">${e.z}</span><span class="ma">${e.a}</span><span class="ms">${e.s}</span><span class="mn">${e.nom}</span></button>`);
  }
  $('[data-mini-tableau]').innerHTML = cases.join('');
}
$('[data-mini-tableau]').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-z]');
  if (!b) return;
  choisir(Number(b.dataset.z));
  const e = courant;
  $('[data-mini-info]').innerHTML = `<strong>${e.nom}</strong> : <span class="z">Z = ${e.z}</span> → ${e.z} protons ;
    <span class="a">A = ${e.a}</span> → ${e.a} − ${e.z} = ${e.a - e.z} neutrons. Le schéma de la partie 2 le montre.`;
});

function positionGrande(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [1, 18];
  if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
  if (z <= 18) return [3, z <= 12 ? z - 10 : z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  if (z <= 71) return [9, z - 54]; // la ligne à part : 57 → colonne 3, 71 → colonne 17
  if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 86];
  return [7, z - 100];
}

function dessinerGrandTableau() {
  const cases = SYMBOLES.map((s, i) => {
    const z = i + 1;
    const [ligne, col] = positionGrande(z);
    const classe = z <= 18 ? ' debut' : DU_COURS[z] ? ' cours' : '';
    return `<button type="button" class="gc${classe}" data-z="${z}" style="grid-row:${ligne};grid-column:${col}" aria-label="Z = ${z}, ${s}"><span>${z}</span><b>${s}</b></button>`;
  });
  cases.push('<span class="gc renvoi" style="grid-row:6;grid-column:3">57-71</span>');
  cases.push('<span class="gc renvoi" style="grid-row:7;grid-column:3">89-103</span>');
  cases.push('<span class="espace" style="grid-row:8"></span>');
  $('[data-grand-tableau]').innerHTML = `<div class="rangement">${cases.join('')}</div>`;
}
$('[data-grand-tableau]').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-z]');
  if (!b) return;
  const z = Number(b.dataset.z);
  const e = parZ(z);
  const nom = e ? e.nom.toLowerCase() : DU_COURS[z];
  $('[data-grand-info]').innerHTML = `<span class="z">Z = ${z}</span> : ${SYMBOLES[z - 1]}${nom ? `, ${nom}` : ''} — <strong>${z} protons</strong> dans le noyau.`;
});
$('[data-ranger]').addEventListener('click', () => {
  const cases = [...document.querySelectorAll('.rangement .gc[data-z]')].sort((x, y) => x.dataset.z - y.dataset.z);
  cases.forEach((c, k) => {
    c.classList.remove('allume');
    setTimeout(() => {
      c.classList.add('allume');
      $('[data-grand-info]').innerHTML = `<span class="z">Z = ${c.dataset.z}</span> : ${SYMBOLES[c.dataset.z - 1]}, puis le suivant a un proton de plus…`;
    }, k * 30);
  });
  setTimeout(() => { $('[data-grand-info]').innerHTML = 'Rangés <strong>par Z croissant</strong> : chaque case a <strong>un proton de plus</strong> que la précédente. 118 éléments.'; }, cases.length * 30 + 400);
});

// ── 5. Même Z, A différent ─────────────────────────────────────────────────────

const PAIRES = [
  { s: 'C', nom: 'carbone', z: 6, a: [12, 14] },
  { s: 'Cl', nom: 'chlore', z: 17, a: [35, 37] },
];
$('[data-isotopes]').innerHTML = PAIRES.map((p) => `
  <div class="paire">
    ${p.a.map((a) => `
      <figure>
        <svg viewBox="0 0 120 120" role="img" aria-label="Noyau de ${p.nom} ${a} : ${p.z} protons, ${a - p.z} neutrons">${noyauSvg(p.z, a, 60, 60, 50)}</svg>
        <figcaption>${notationHtml(a, p.z, p.s).replace('notation-ecrite', 'notation-ecrite petite')}<br>
          <strong class="z">${p.z}</strong> protons · <strong>${a - p.z}</strong> neutrons</figcaption>
      </figure>`).join('')}
    <p class="difference">Le même élément (${p.nom}, <span class="z">Z = ${p.z}</span>) : seuls les neutrons changent,
      ${p.a[0] - p.z} ou ${p.a[1] - p.z}, donc A aussi (${p.a[0]} ou ${p.a[1]}).</p>
  </div>`).join('');

// ── 6. Les ions ─────────────────────────────────────────────────────────────────

const IONS = [
  { z: 11, nomIon: 'l\'ion sodium', courant: 1 },
  { z: 12, nomIon: 'l\'ion magnésium', courant: 2 },
  { z: 13, nomIon: 'l\'ion aluminium', courant: 3 },
  { z: 8, nomIon: 'l\'ion oxyde', courant: -2 },
  { z: 9, nomIon: 'l\'ion fluorure', courant: -1 },
  { z: 17, nomIon: 'l\'ion chlorure', courant: -1 },
];
let ion = { ...IONS[0], electrons: 11 };

function dessinerIon() {
  const e = parZ(ion.z);
  const c = e.z - ion.electrons;
  $('[data-atome-ion]').innerHTML = atomeSvg({ z: e.z, a: e.a, electrons: ion.electrons, nom: e.nom });
  $('[data-ion-symbole]').innerHTML = `${e.s}<sup>${charge(c)}</sup>`;
  const nature = c === 0 ? 'un atome neutre' : c > 0 ? 'un ion positif : un cation' : 'un ion négatif : un anion';
  const leBon = c === ion.courant ? ` — c'est ${ion.nomIon}, celui qu'on rencontre`
    : c !== 0 ? ` — mais cet ion n'existe pas en vrai : ${e.s} donne ${e.s}${charge(ion.courant)}` : '';
  const nomEl = $('[data-ion-nom]');
  nomEl.textContent = `${nature}${leBon}`;
  nomEl.className = `ion-nom${c > 0 ? ' cation' : c < 0 ? ' anion' : ''}`;
  $('[data-ion-calcul]').innerHTML = `${e.z} protons (+) et ${ion.electrons} électrons (−)<br>charge : ${e.z} − ${ion.electrons} = <strong>${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c)}</strong>`;
  for (const b of document.querySelectorAll('[data-choix-ion] button')) b.setAttribute('aria-pressed', String(Number(b.dataset.z) === ion.z));
  $('[data-electron="-1"]').disabled = ion.electrons <= Math.max(0, e.z - 3);
  $('[data-electron="1"]').disabled = ion.electrons >= Math.min(18, e.z + 3);
}
$('[data-choix-ion]').innerHTML = IONS.map((i) => `<button type="button" data-z="${i.z}" aria-label="${parZ(i.z).nom}">${parZ(i.z).s}</button>`).join('');
$('[data-choix-ion]').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-z]');
  if (!b) return;
  const choisi = IONS.find((i) => i.z === Number(b.dataset.z));
  ion = { ...choisi, electrons: choisi.z };
  dessinerIon();
});
$('#ions .ion-boutons').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-electron]');
  if (!b || b.disabled) return;
  ion.electrons += Number(b.dataset.electron);
  dessinerIon();
});

// ── 7. À toi ────────────────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    a: 23, z: 11, s: 'Na', c: 0, question: 'Combien de neutrons ?', reponse: 12,
    pieges: { 23: '23, c\'est A : tous les nucléons. Les neutrons : A − Z = 23 − 11 = 12.', 11: '11, c\'est Z : les protons. Les neutrons : A − Z = 23 − 11 = 12.', 34: 'On ne fait pas A + Z : on retire les protons. 23 − 11 = 12.' },
    explication: 'neutrons = A − Z = 23 − 11 = 12.',
  },
  {
    a: 27, z: 13, s: 'Al', c: 0, question: 'Combien d\'électrons ?', reponse: 13,
    pieges: { 27: '27, c\'est A, les nucléons du noyau. Dans un atome neutre, électrons = protons = Z = 13.', 14: '14, ce sont les neutrons (27 − 13). Les électrons : autant que de protons, 13.' },
    explication: 'Atome neutre : autant d\'électrons que de protons, Z = 13.',
  },
  {
    a: 16, z: 8, s: 'O', c: -2, question: 'Combien d\'électrons dans cet ion ?', reponse: 10,
    pieges: { 8: '8, c\'est l\'atome d\'oxygène, neutre (ou ses neutrons). O²⁻ a gagné 2 électrons : 8 + 2 = 10.', 6: 'Le signe − veut dire des électrons EN PLUS : 8 + 2 = 10.', 16: '16, c\'est A, les nucléons. Les électrons de O²⁻ : 8 + 2 = 10.' },
    explication: 'O²⁻ : deux électrons de plus que de protons, 8 + 2 = 10.',
  },
  {
    a: 16, z: 8, s: 'O', c: 0, question: 'Combien de nucléons ?', reponse: 16,
    pieges: { 8: '8, ce sont les protons (Z) — ou les neutrons. Les nucléons, protons + neutrons, c\'est A = 16.' },
    explication: 'Les nucléons : A = 16 (8 protons + 8 neutrons).',
  },
  {
    a: 245, z: 99, s: 'Es', c: 0, question: 'Combien de neutrons ?', reponse: 146,
    pieges: { 245: '245, c\'est A. Les neutrons : 245 − 99 = 146.', 99: '99, c\'est Z, les protons. Les neutrons : 245 − 99 = 146.', 344: 'On retire Z, on ne l\'ajoute pas : 245 − 99 = 146.' },
    explication: 'neutrons = A − Z = 245 − 99 = 146.',
  },
  {
    a: 24, z: 12, s: 'Mg', c: 2, question: 'Combien d\'électrons dans cet ion ?', reponse: 10,
    pieges: { 12: '12, c\'est l\'atome neutre. Mg²⁺ a perdu 2 électrons : 12 − 2 = 10.', 14: '2+ veut dire 2 électrons EN MOINS (plus de + que de −) : 12 − 2 = 10.' },
    explication: 'Mg²⁺ : deux électrons de moins que de protons, 12 − 2 = 10.',
  },
];

$('[data-quiz]').innerHTML = QUESTIONS.map((q, i) => `
  <div class="question" data-question="${i}">
    <p class="enonce">
      <span class="mini-notation"><span class="hautbas"><span class="a">${q.a}</span><span class="z">${q.z}</span></span>${q.s}${q.c ? `<span class="charge">${Math.abs(q.c) === 1 ? '' : Math.abs(q.c)}${q.c > 0 ? '+' : '−'}</span>` : ''}</span>
      <span>${q.question}</span>
    </p>
    <form><input inputmode="numeric" autocomplete="off" aria-label="${q.question}" placeholder="?"><button type="submit" class="principal">Vérifier</button></form>
    <p class="verdict" hidden></p>
  </div>`).join('');
$('[data-quiz]').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const bloc = ev.target.closest('[data-question]');
  const q = QUESTIONS[Number(bloc.dataset.question)];
  const saisie = String(bloc.querySelector('input').value).replace(',', '.').trim();
  const verdict = bloc.querySelector('.verdict');
  verdict.hidden = false;
  if (saisie === '' || Number.isNaN(Number(saisie))) {
    verdict.className = 'verdict';
    verdict.textContent = 'Tape un nombre.';
    return;
  }
  const lu = Number(saisie);
  if (lu === q.reponse) {
    verdict.className = 'verdict juste';
    verdict.textContent = `✓ Juste : ${q.explication}`;
  } else {
    verdict.className = 'verdict faux';
    verdict.textContent = `✗ ${q.pieges[lu] ?? `Pas tout à fait. ${q.explication}`}`;
  }
});

// ── Le choix d'un élément, partout ──────────────────────────────────────────────

function choisir(z) {
  courant = parZ(z);
  exemple = null;
  dessinerCase();
  dessinerNotation();
  for (const b of document.querySelectorAll('.mini-case')) b.setAttribute('aria-pressed', String(Number(b.dataset.z) === z));
}

dessinerMiniTableau();
dessinerGrandTableau();
choisir(11);
dessinerIon();
