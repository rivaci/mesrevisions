# Histoire 5<sup>e</sup> — chaque chapitre au fil des cours

Antonin reprend chaque chapitre de son **cours d'histoire** (le cours
ordinaire, au programme français ; son histoire de section internationale a
son appli, [`5eme/histoire-si/`](../histoire-si/)). Son cahier est en anglais :
l'appli aussi. Chaque chapitre tient en **une heure au plus** : une **séance**
par partie du cours, à faire d'affilée ou une par jour, puis un **contrôle
blanc**, et un quiz des dates hors séances.

C'est une copie de l'histoire SI de 5e, moteur compris (les chiffres romains
et les ordinaux y comptent comme des nombres : *Leo II* n'est pas *Leo III*).
L'extraction du moteur dans [`commun/`](../../commun/) est due, mais elle
touche toutes ces applis à la fois. Elle se fera hors d'une période de
contrôles.

## Le chapitre 1 : « Heirs of the Roman Empire »

*The Carolingian and the Byzantine Empires* (au programme français : Byzance
et l'Europe carolingienne), d'après les quatre pages du cahier d'Antonin : le
cours, la fiche d'exercices (Doc 1, la carte de Constantinople ; Doc 2, le
récit du couronnement de Charlemagne) et la méthode pour présenter un
document. Il n'y a pas d'autre carte ni d'autre étude de cas. La liste de
révision du professeur demande de présenter un document, d'expliquer avec le
vocabulaire et des exemples, de lire une carte et de connaître les
définitions : chaque document a son étape, et chaque séance son écrit.

Publié le 29 novembre 2026 comme chapitre 4 de l'histoire SI, il a rejoint
cette appli le 5 décembre 2026. Ses identifiants n'ont pas changé : tant que
cette appli n'a rien enregistré, elle reprend ce qu'Antonin avait fait sur ce
chapitre dans l'histoire SI.

| Séance | Étapes | Durée |
|---|---|---|
| 1 · *The Byzantine Empire* | Key words · From Rome to Constantinople · The political power (*theocracy*, *despotic*, *basileus*) · Doc 1 : la carte · Write: *Constantinople* | ~19 min |
| 2 · *From the Franks to Charlemagne* | Key words · The Merovingians and Charlemagne · Doc 2 : présenter un document · Write: *present Doc 2* | ~16 min |
| 3 · *The Carolingian Renaissance, and after* | Key words · The Carolingian Renaissance and the local powers · Chronology · Write: *Charlemagne's empire* | ~13 min |
| Contrôle blanc | 20 questions, sans indice | ~8 min |

Le quiz des dates : 330, 395, 476, 750, 800, 814.

Deux écarts du cours, suivis (*according to your course*) :

- la dynastie mérovingienne s'arrête en **750** ; les historiens disent
  [751](https://www.britannica.com/biography/Pippin-III), qui vaut « presque »
  avec l'explication ;
- l'empire est partagé entre les petits-fils « après la mort de Charlemagne » ;
  c'est en fait après celle de son fils Louis le Pieux, au
  [traité de Verdun (843)](https://www.britannica.com/event/Treaty-of-Verdun).
  La fiche le dit, aucune question n'en dépend.

Trois raccourcis du cours, que les historiens nuanceraient, sont gardés avec
*according to your course* : le trône d'Occident « à Rome » en 395 (la cour
est alors à Milan, puis à Ravenne), la renaissance carolingienne qui s'arrête
en 814, et le *slave labour* à la base de la féodalité (on parle plutôt de
serfs, ce que la fiche signale).

La carte et le texte du couronnement sont décrits, pas reproduits.

## Merlin

Les écrits sont courts : trois ou quatre phrases, trois critères. Merlin
corrige comme pour un élève de 5e ; c'est l'histoire qui est évaluée, et un
fait juste absent du cours n'est jamais faux. Le **copier-coller est
refusé**. Sans clé, l'écrit se corrige avec l'exemple ; la clé se règle sur la
page commune [`commun/merlin.html`](../../commun/merlin.html), ouverte par le
lien « 🎩 Merlin et clé d'API » en bas de l'accueil.

La progression est rangée sous `histoire5e.progres.v1` ; les identifiants
d'items ne se renumérotent jamais.

## Ajouter un chapitre

1. Écrire `js/data/chapitres/chNN-titre.js` sur le modèle du chapitre 1 : un
   profil pour Merlin, avec les écarts du cours, des séances, des étapes
   (fiche + items), un contrôle blanc, une heure au plus. La fiche **résume**
   le cours en notes, sans le recopier : le dépôt est public.
2. L'ajouter à `CHAPITRES` dans `js/data/chapitres/index.js`.
3. Vérifier :

```
node tools/verifier-contenu.mjs
node tools/tester-moteur.mjs
```
