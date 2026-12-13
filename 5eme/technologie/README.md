# Technologie 5<sup>e</sup> — les cours, à réviser avant le contrôle

Antonin révise ses cours de technologie avant chaque contrôle : une
**séance** par partie du cours, à faire d'affilée ou une par jour, puis un
**contrôle blanc**. Le contrôle est un QCM : surtout des QCM, le vocabulaire
à retrouver, une frise à remettre dans l'ordre, aucune réponse rédigée.

C'est le moteur de l'éducation musicale d'Evan
([`3eme/musique/`](../../3eme/musique/)), lui-même repris de sa littérature,
de sa technologie, de sa physique-chimie et de sa SVT. L'extraction du moteur
dans [`commun/`](../../commun/) est due, mais elle touche toutes ces applis.
Elle se fera hors d'une période de contrôles.

## Le chapitre 1 : les objets et systèmes techniques (OST)

D'après la fiche de cours d'une page transmise par Denis, « Les OST ».

| Séance | Étapes | Durée |
|---|---|---|
| 1 · *Qu'est-ce qu'un OST ?* | Objet ou système technique : le marteau, le vélo · Classer des objets | ~7 min |
| 2 · *Fonctions et principes techniques* | Des objets naturels aux objets techniques · La fonction d'usage · Les fonctions techniques · Les principes techniques | ~12 min |
| 3 · *Familles et lignées d'objets* | Les familles · Les lignées · La lignée des automobiles, la frise du cours | ~11 min |
| Contrôle blanc | 15 questions, sans indice | ~7 min |

La frise du cours nomme la première voiture « Daimler Benzomemwagen
(1895) » : ce modèle n'existe pas. C'est un mélange de Daimler et du
[Benz Patent-Motorwagen](https://group.mercedes-benz.com/company/tradition/company-history/1885-1886.html)
de 1886. Daimler construit bien des automobiles en 1895, la
[voiture à courroie](https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/Daimler-belt-driven-car-1895---1899.xhtml?oid=5929)
(« Riemenwagen »). L'appli garde donc la date et la marque, « la Daimler »,
sans le nom. Les autres dates sont celles du cours.

La fiche résume en notes, sans recopier le cours. Les exemples ajoutés pour
les questions de classement ne prêtent pas à discussion (la cuillère, la
voiture, l'ordinateur, la bougie et la lampe de poche, le moteur électrique).

## Ce que le moteur juge

- Les articles, la casse et les accents ne comptent pas (un accent manquant
  vaut « presque ») ; le pluriel, le possessif et les formes longues sont
  acceptés (*fonctions techniques*, *sa fonction d'usage*, *famille d'objets*,
  *frise*) ; « OST » pour le marteau vaut « presque », avec l'explication.
- Les notions qui se confondent sont reconnues et expliquées : objet et
  système technique, objet naturel et objet technique, fonction d'usage,
  fonction technique et principe technique, famille et lignée.
  La famille se distingue du système : des objets qui répondent **chacun**
  au même besoin, contre des objets qui fonctionnent **ensemble**.
- Les tests vérifient que chaque QCM dit la même chose que sa fiche : les
  objets classés, les fonctions du vélo, les trois questions, la frise et ses
  années.

La progression est rangée sous `techno5e.progres.v1` ; les identifiants
d'items ne se renumérotent jamais.

## Ajouter un chapitre

1. Écrire `js/data/chapitres/chNN-titre.js` sur le modèle du chapitre 1, et
   l'ajouter à `CHAPITRES` dans `js/data/chapitres/index.js`.
2. Vérifier :

```
node tools/verifier-contenu.mjs
node tools/tester-moteur.mjs
```
