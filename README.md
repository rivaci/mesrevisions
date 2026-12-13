# Mes révisions

Applications de révision, hébergées sur GitHub Pages, rangées par classe puis
par matière : `3eme/maths/`, `5eme/histoire/`… L'accueil du site liste les
classes ; chaque dossier de classe a sa page (`3eme/index.html`…) qui liste
ses matières. Toutes ces pages partagent [`commun/accueil.css`](commun/accueil.css).

En haut de chaque page, un **fil d'Ariane** ([`commun/fil.js`](commun/fil.js)) :
« Mes révisions › 5e › Histoire › Chapter 1 › Key words ». Le site se lit
dans l'adresse ; chaque appli ajoute ses propres écrans (`filInterne()` dans
son `js/app.js`). Ses tests : `node commun/tester-fil.mjs`.

## 3<sup>e</sup>

| Application | Chemin | Description |
| --- | --- | --- |
| Français | [`3eme/francais/`](3eme/francais/) | Chaque leçon reprise au fil des cours : les classes grammaticales, puis les cartes mentales de révision, avec Merlin pour expliquer chaque erreur |
| Français, la littérature | [`3eme/litterature/`](3eme/litterature/) | Les cours de littérature à bachoter avant le contrôle, surtout des QCM |
| Mathématiques | [`3eme/maths/`](3eme/maths/) | Chaque chapitre repris au fil des cours, une épreuve blanche d'une heure notée sur 20, et « Entraîne-moi » avec Merlin |
| Histoire-géographie et EMC | [`3eme/histoire-geo/`](3eme/histoire-geo/) | Chaque chapitre d'histoire, de géographie et d'EMC repris au fil des cours : le vocabulaire, les documents, des textes construits corrigés par Merlin, un contrôle blanc |
| Histoire, section internationale | [`3eme/histoire-si/`](3eme/histoire-si/) | Chaque chapitre du cours d'histoire en anglais : les faits, les dates dans l'ordre, des paragraphes corrigés par Merlin, un contrôle blanc |
| Anglais, le vocabulaire | [`3eme/anglais/`](3eme/anglais/) | Les listes de vocabulaire avant chaque contrôle : le mot d'après sa définition, le bon mot dans la phrase, des phrases corrigées par Merlin, un contrôle blanc |
| Espagnol LV2 | [`3eme/espagnol/`](3eme/espagnol/) | Chaque unité du livre reprise au fil des cours, en une heure au plus : trois séances et un contrôle blanc |
| SVT | [`3eme/svt/`](3eme/svt/) | Chaque chapitre repris au fil des cours : les définitions, les expériences, les tableaux, des réponses rédigées corrigées par Merlin, un contrôle blanc |
| Physique-chimie | [`3eme/physique-chimie/`](3eme/physique-chimie/) | Chaque chapitre repris au fil des cours : les définitions, les calculs jugés à la virgule près, les TP, des réponses rédigées corrigées |
| Technologie | [`3eme/technologie/`](3eme/technologie/) | Les fiches du cours à réviser avant le contrôle, et des réponses rédigées corrigées |
| Éducation musicale | [`3eme/musique/`](3eme/musique/) | Les cours de musique et d'histoire des arts à bachoter avant l'interro, en QCM, vocabulaire et réponses rédigées corrigées par Merlin |

## 5<sup>e</sup>

| Application | Chemin | Description |
| --- | --- | --- |
| Français | [`5eme/francais/`](5eme/francais/) | Le verbe et les accords l'été avant la 5e, puis chaque leçon de 5e, avec explications personnalisées |
| Mathématiques | [`5eme/maths/`](5eme/maths/) | Chaque chapitre repris au fil des cours de l'année |
| Histoire | [`5eme/histoire/`](5eme/histoire/) | Chaque chapitre du cours d'histoire, en anglais comme le cahier : les mots, les dates, les documents à présenter, des écrits courts corrigés par Merlin, un contrôle blanc |
| Histoire, section internationale | [`5eme/histoire-si/`](5eme/histoire-si/) | Chaque chapitre du cours d'histoire de la section internationale : les faits, les rois sans les confondre, les dates dans l'ordre, des écrits courts corrigés par Merlin, un contrôle blanc |
| Espagnol LV2 | [`5eme/espagnol/`](5eme/espagnol/) | Chaque unité du livre reprise au fil des cours, en trente minutes de révision au plus |
| SVT | [`5eme/svt/`](5eme/svt/) | Chaque chapitre repris au fil des cours : les définitions, les schémas à remettre dans l'ordre, des réponses rédigées corrigées |
| Technologie | [`5eme/technologie/`](5eme/technologie/) | Chaque cours à réviser avant le contrôle, en QCM : le vocabulaire, les objets à classer, les frises à remettre dans l'ordre |

## 4<sup>e</sup> · l'été avant la 3<sup>e</sup>

| Application | Chemin | Description |
| --- | --- | --- |
| Mathématiques | [`4eme/maths/`](4eme/maths/) | Les 17 chapitres du programme : cours, méthode, exercices et problèmes |
| Histoire-géographie | [`4eme/histoire-geo/`](4eme/histoire-geo/) | Cartes interactives, flashcards et quiz sur le programme de révision d'été |

## 6<sup>e</sup> · l'été avant la 5<sup>e</sup>

| Application | Chemin | Description |
| --- | --- | --- |
| Français | [`5eme/francais/`](5eme/francais/) | Le verbe et les accords, en difficulté croissante : le début de l'appli de français de 5e |
| Mathématiques | [`6eme/maths/`](6eme/maths/) | Le programme de 6e : cours, méthode, exercices où l'on produit sa réponse, et problèmes |
| Histoire-géographie | [`6eme/histoire-geo/`](6eme/histoire-geo/) | Planisphère, monde méditerranéen, grandes périodes et chiffres romains |

Chaque application est autonome : site statique, sans étape de build, sans
compte ni serveur. Voir le README de chacune pour le détail.

La clé d'API de Merlin se règle une fois par appareil, pour toutes les
applis, sur [`commun/merlin.html`](commun/merlin.html) : un lien y mène
depuis l'accueil du site et depuis chaque appli qui n'a pas son propre écran
de réglages (les maths et le français ont le leur, qui écrit au même endroit).

L'appli de maths est une **séance unique**, à valider par un élève réel avant
d'écrire la suite. Elle est aussi la troisième du dépôt, donc le moment où les
mécaniques communes deviennent visibles : `js/srs.js` y est un doublon assumé
de celui du français, et c'est le premier candidat à remonter dans
[`commun/`](commun/).

## Les anciennes adresses

Le 5 décembre 2026, des dossiers ont pris un nom homogène :
`3eme/geographie/` → `3eme/histoire-geo/`, `4eme/histoiregeo/` et
`6eme/histoiregeo/` → `…/histoire-geo/`, et l'appli de français, commencée
l'été avant la 5e, est passée de `6eme/francais/` à `5eme/francais/`, puisqu'elle
sert surtout les leçons de 5e. Chaque ancien dossier ne garde
qu'une page qui renvoie vers la nouvelle adresse, pour les favoris et les
liens déjà partagés. La progression ne bouge pas : elle est rangée par appli,
pas par adresse.
