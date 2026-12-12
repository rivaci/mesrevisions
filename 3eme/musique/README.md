# Éducation musicale 3<sup>e</sup> — les cours, à bachoter avant l'interro

Evan révise ses cours de musique et d'histoire des arts avant chaque
interro : une **séance** par partie du cours, à faire d'affilée ou une par
jour, puis un **contrôle blanc**. Surtout des QCM et du vocabulaire, des
ordres à rétablir, et quelques réponses rédigées corrigées par Merlin.

C'est le moteur de sa littérature ([`3eme/litterature/`](../litterature/)),
lui-même repris de sa technologie, de sa physique-chimie et de sa SVT.
L'extraction du moteur dans [`commun/`](../../commun/) est due, mais elle
touche toutes ces applis. Elle se fera hors d'une période de contrôles.

## Le chapitre 1 : *Different Trains*, de Steve Reich

D'après le cours de deux pages transmis par Denis (histoire des arts,
« Musique et devoir de mémoire »), sur le deuxième mouvement,
*Europe – During the War*. Le nom du professeur n'est pas repris : le dépôt
est public.

| Séance | Étapes | Durée |
|---|---|---|
| 1 · *L'œuvre et son contexte* | Steve Reich et la carte d'identité de l'œuvre · Deux sortes de trains : l'enfance de Reich, la Shoah, les témoignages | ~9 min |
| 2 · *Le langage musical* | Le matériel sonore (quatuor, bande, musique mixte, échantillonnage) · L'ostinato, la mélodie de la parole, la superposition · Rédiger : *le train et la voix* | ~12 min |
| 3 · *L'extrait, et la mémoire* | Le déroulement de l'extrait · Une œuvre de mémoire · Rédiger : *la problématique* | ~11 min |
| Contrôle blanc | 19 questions, sans indice | ~8 min |

La carte d'identité est vérifiée sur la
[notice de l'éditeur](https://www.boosey.com/pages/cr/catalogue/cat_detail?musicid=2699)
que cite le cours : création le 2 novembre 1988 au Queen Elizabeth Hall de
Londres par le Kronos Quartet ; un quatuor à cordes et une bande ; les
témoignages de Rachella, Paul et Rachel ; trois mouvements enchaînés.
L'accueil renvoie à l'écoute que donne le cours, sur le site
[Music and the Holocaust](https://holocaustmusic.ort.org/memory/memorials/europe-during-war/).

Le sujet est la Shoah : les questions restent sobres, et aucune option n'en
plaisante. La fiche résume en notes, sans recopier le cours.

## Ce que le moteur juge

- Les articles, la casse et les accents ne comptent pas (un accent manquant
  vaut « presque ») ; les mots anglais du cours sont acceptés (*sampling*,
  *speech melody*).
- Les procédés qui se confondent sont reconnus et expliqués : l'**ostinato**
  (le train) et la **mélodie de la parole** (la voix), la musique **mixte** et
  la musique électronique.
- Les tests vérifient que chaque QCM dit la même chose que sa fiche (dates,
  lieux, instruments, déroulement).

La progression est rangée sous `musique3e.progres.v1` ; les identifiants
d'items ne se renumérotent jamais.

## Ajouter un chapitre

1. Écrire `js/data/chapitres/chNN-titre.js` sur le modèle du chapitre 1, et
   l'ajouter à `CHAPITRES` dans `js/data/chapitres/index.js`.
2. Vérifier :

```
node tools/verifier-contenu.mjs
node tools/tester-moteur.mjs
```
