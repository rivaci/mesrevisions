# Mes révisions

Applications de révision, une par matière, hébergées sur GitHub Pages.

| Application | Chemin | Description |
| --- | --- | --- |
| Histoire-géographie, vers la 3<sup>e</sup> | [`4eme/histoiregeo/`](4eme/histoiregeo/) | Cartes interactives, flashcards et quiz sur le programme de révision d'été |
| Français, vers la 5<sup>e</sup> | [`6eme/francais/`](6eme/francais/) | Le verbe et les accords, en difficulté croissante, avec explications personnalisées |
| Maths, vers la 3<sup>e</sup> — *prototype* | [`4eme/maths/`](4eme/maths/) | Le calcul littéral, et le réflexe de vérifier soi-même en remplaçant la lettre par un nombre |
| Français, en 3<sup>e</sup> | [`3eme/francais/`](3eme/francais/) | Chaque leçon reprise au fil des cours : les classes grammaticales, puis les cartes mentales de révision, avec Merlin pour expliquer chaque erreur |
| Espagnol LV2, en 5<sup>e</sup> | [`5eme/espagnol/`](5eme/espagnol/) | Chaque unité du livre reprise au fil des cours, en trente minutes de révision au plus |
| Histoire en section internationale, en 5<sup>e</sup> | [`5eme/histoire-si/`](5eme/histoire-si/) | Chaque chapitre du cours d'histoire en anglais, repris au fil des cours : les faits, les rois sans les confondre, les dates dans l'ordre, des écrits courts corrigés par Merlin, un contrôle blanc |
| Espagnol LV2, en 3<sup>e</sup> | [`3eme/espagnol/`](3eme/espagnol/) | Chaque unité du livre reprise au fil des cours, en une heure au plus : trois séances et un contrôle blanc |
| Histoire en section internationale, en 3<sup>e</sup> | [`3eme/histoire-si/`](3eme/histoire-si/) | Chaque chapitre du cours d'histoire en anglais, repris au fil des cours : les faits, les dates dans l'ordre, des paragraphes corrigés par Merlin, un contrôle blanc |
| Anglais, le vocabulaire, en 3<sup>e</sup> | [`3eme/anglais/`](3eme/anglais/) | Les listes de vocabulaire avant chaque contrôle : le mot d'après sa définition, le bon mot dans la phrase, des phrases corrigées par Merlin, un contrôle blanc |
| Géographie, en 3<sup>e</sup> |  [`3eme/geographie/`](3eme/geographie/) | Chaque chapitre repris au fil des cours : le vocabulaire, les documents d'une étude de cas, des textes construits corrigés par Merlin, un contrôle blanc |
| SVT, en 3<sup>e</sup> | [`3eme/svt/`](3eme/svt/) | Chaque chapitre repris au fil des cours : les définitions, les expériences, les tableaux, des réponses rédigées corrigées par Merlin, un contrôle blanc |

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
