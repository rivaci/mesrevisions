// Tests du fil d'Ariane, hors navigateur.
//
//     node commun/tester-fil.mjs
//
// Le fil se lit dans l'adresse : en local (/5eme/histoire/) comme sur le site
// (/mesrevisions/5eme/histoire/), il doit donner les mêmes étapes et des liens
// relatifs justes.

import { filHtml, nomMatiere, situer } from './fil.js';

let passes = 0;
const echecs = [];
const verifier = (nom, condition) => { if (condition) passes += 1; else echecs.push(nom); };

const textes = (html) => [...html.matchAll(/<li[^>]*>(?:<(?:a|button)[^>]*>)?(.*?)(?:<\/(?:a|button)>)?<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
const liens = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

verifier('une appli, en local et sur le site', JSON.stringify(situer('/5eme/histoire/')) === '{"classe":"5eme","matiere":"histoire"}'
  && JSON.stringify(situer('/mesrevisions/5eme/histoire/index.html')) === '{"classe":"5eme","matiere":"histoire"}');
verifier('la page d\'une classe', JSON.stringify(situer('/mesrevisions/3eme/')) === '{"classe":"3eme"}');
verifier('une page à côté d\'une appli : la même appli', JSON.stringify(situer('/mesrevisions/3eme/physique-chimie/tableau-periodique.html')) === '{"classe":"3eme","matiere":"physique-chimie"}'
  && liens(filHtml([{ texte: 'Le tableau périodique' }], { chemin: '/3eme/physique-chimie/tableau-periodique.html' })).join() === '../../,../,./');
verifier('ailleurs : rien', JSON.stringify(situer('/mesrevisions/commun/merlin.html')) === '{}' && JSON.stringify(situer('/mesrevisions/')) === '{}');

{
  const html = filHtml([], { chemin: '/mesrevisions/3eme/anglais/' });
  verifier('l\'accueil d\'une appli : site, classe, matière (en cours)', textes(html).join(' › ') === 'Mes révisions › 3e › Anglais'
    && liens(html).join() === '../../,../' && /aria-current="page">Anglais/.test(html));
}
{
  const html = filHtml([{ texte: 'Liste 3', action: 'chapitre', donnees: { chapitre: 'l03' } }, { texte: 'The farm at night' }],
    { appli: { action: 'accueil' }, chemin: '/3eme/anglais/' });
  verifier('dans l\'appli : ses écrans, des boutons à action, le dernier en cours',
    textes(html).join(' › ') === 'Mes révisions › 3e › Anglais › Liste 3 › The farm at night'
    && /<button type="button" class="fil-bouton" data-action="accueil">Anglais<\/button>/.test(html)
    && /data-action="chapitre" data-chapitre="l03">Liste 3</.test(html)
    && /aria-current="page">The farm at night</.test(html));
}
verifier('sans action d\'accueil, la matière mène à « ./ »', liens(filHtml([{ texte: 'Chapitre 2' }], { chemin: '/5eme/maths/' })).join() === '../../,../,./');
verifier('la page d\'une classe : la classe en cours', textes(filHtml([], { chemin: '/5eme/' })).join(' › ') === 'Mes révisions › 5e'
  && liens(filHtml([], { chemin: '/5eme/' })).join() === '../');
verifier('les textes sont échappés', /Tom &amp; Jerry &lt;b&gt;/.test(filHtml([{ texte: 'Tom & Jerry <b>' }], { chemin: '/3eme/svt/' })));
verifier('les noms : générique, ou précisé (histoire-géo et EMC en 3e)', nomMatiere('5eme', 'histoire-si') === 'Histoire SI'
  && nomMatiere('3eme', 'histoire-geo') === 'Histoire-géo et EMC' && nomMatiere('4eme', 'histoire-geo') === 'Histoire-géo');

if (echecs.length) {
  console.error(`✗ ${echecs.length} échec(s), ${passes} réussi(s) :`);
  for (const e of echecs) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${passes} tests réussis.`);
