// Le fil d'Ariane, en haut de chaque page du site :
//
//     Mes révisions › 5e › Histoire › Chapter 1 › Key words
//
// La partie « site » (l'accueil, la classe, la matière) se lit dans l'adresse :
// …/<classe>/<matière>/. La suite, les écrans de l'appli, c'est l'appli qui la
// donne, parce qu'elle seule sait où en est l'élève.
//
// Une étape de l'appli est soit un lien (`href`), soit un bouton portant une
// action (`action`, et ses `donnees` en data-*). Le fil est rendu DANS la page
// de l'appli, au début de ce qu'elle dessine : son propre gestionnaire de
// clics reconnaît ces boutons comme les siens, sans rien brancher de plus.
//
// La dernière étape est la page où l'on est : elle n'est pas cliquable.

const CLASSES = { '3eme': '3<sup>e</sup>', '4eme': '4<sup>e</sup>', '5eme': '5<sup>e</sup>', '6eme': '6<sup>e</sup>' };

const MATIERES = {
  francais: 'Français',
  litterature: 'Littérature',
  maths: 'Mathématiques',
  histoire: 'Histoire',
  'histoire-geo': 'Histoire-géo',
  'histoire-si': 'Histoire SI',
  anglais: 'Anglais',
  espagnol: 'Espagnol',
  svt: 'SVT',
  'physique-chimie': 'Physique-chimie',
  technologie: 'Technologie',
  musique: 'Éducation musicale',
};

// Quand le nom générique ne dit pas tout.
const NOMS = { '3eme/histoire-geo': 'Histoire-géo et EMC' };

const echapper = (texte) => String(texte ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

/**
 * Où l'on est dans le site, d'après l'adresse.
 *   { classe: '5eme' }                      la page d'une classe ;
 *   { classe: '5eme', matiere: 'histoire' } une appli ;
 *   {}                                      ailleurs (l'accueil, commun/…).
 */
export function situer(chemin = (typeof location !== 'undefined' ? location.pathname : '/')) {
  // L'appli elle-même (…/maths/), ou une page à côté d'elle (…/physique-chimie/tableau-periodique.html) :
  // les liens relatifs du fil sont les mêmes.
  const appli = chemin.match(/\/(\d+eme)\/([a-z-]+)\/(?:[\w-]+\.html)?$/);
  if (appli && CLASSES[appli[1]]) return { classe: appli[1], matiere: appli[2] };
  const classe = chemin.match(/\/(\d+eme)\/(?:index\.html)?$/);
  if (classe && CLASSES[classe[1]]) return { classe: classe[1] };
  return {};
}

export const nomMatiere = (classe, matiere) => NOMS[`${classe}/${matiere}`] ?? MATIERES[matiere] ?? matiere;

function etapeHtml(e, derniere) {
  if (derniere) return `<li aria-current="page">${e.html ?? echapper(e.texte)}</li>`;
  const contenu = e.html ?? echapper(e.texte);
  if (e.href) return `<li><a href="${echapper(e.href)}">${contenu}</a></li>`;
  const donnees = Object.entries(e.donnees ?? {}).map(([k, v]) => ` data-${k}="${echapper(v)}"`).join('');
  return `<li><button type="button" class="fil-bouton" data-action="${echapper(e.action)}"${donnees}>${contenu}</button></li>`;
}

/**
 * Le fil, en HTML.
 *
 *   interne : les écrans de l'appli après son nom, du plus haut au plus bas :
 *             [{ texte, action, donnees }, …, { texte }] ;
 *   appli   : comment revenir à l'accueil de l'appli — un bouton à action
 *             ({ action: 'accueil' }) si l'appli en a un, sinon le lien « ./ ».
 */
export function filHtml(interne = [], { appli = null, chemin } = {}) {
  const { classe, matiere } = situer(chemin);
  const etapes = [];
  if (matiere) {
    etapes.push({ texte: 'Mes révisions', href: '../../' });
    etapes.push({ html: CLASSES[classe], href: '../' });
    etapes.push({ texte: nomMatiere(classe, matiere), ...(appli ?? { href: './' }) });
  } else if (classe) {
    etapes.push({ texte: 'Mes révisions', href: '../' });
    etapes.push({ html: CLASSES[classe] });
  } else {
    etapes.push({ texte: 'Mes révisions', href: '../' });
  }
  etapes.push(...interne.filter(Boolean));
  return `<nav class="fil" aria-label="Fil d'Ariane"><ol>${etapes.map((e, k) => etapeHtml(e, k === etapes.length - 1)).join('')}</ol></nav>`;
}

// Le style, posé une fois : le fil reprend la couleur et la police de la page
// qui l'accueille, en plus discret.
const STYLE = `
.fil { margin: 0 0 1rem; font-size: 0.85rem; line-height: 1.4; }
.fil ol { display: flex; flex-wrap: wrap; align-items: center; gap: 0.2rem 0.45rem; margin: 0; padding: 0; list-style: none; }
.fil li { display: inline-flex; align-items: center; gap: 0.45rem; margin: 0; padding: 0; }
.fil li + li::before { content: "›"; opacity: 0.5; }
.fil a, .fil .fil-bouton {
  margin: 0; padding: 0; border: 0; background: none; box-shadow: none; min-height: 0; width: auto;
  color: inherit; font: inherit; opacity: 0.7; text-decoration: none; cursor: pointer;
}
.fil a:hover, .fil .fil-bouton:hover, .fil a:focus-visible, .fil .fil-bouton:focus-visible { opacity: 1; text-decoration: underline; }
.fil [aria-current="page"] { font-weight: 600; }
.fil sup { line-height: 0; }
`;

if (typeof document !== 'undefined' && !document.getElementById('fil-style')) {
  const style = document.createElement('style');
  style.id = 'fil-style';
  style.textContent = STYLE;
  document.head.append(style);
}
