// Les chapitres de physique-chimie, dans l'ordre où Evan les voit en classe.
// Un chapitre s'ajoute ici quand il vient d'être fait.

import ch01 from './ch01-matiere.js';
import ch02 from './ch02-atome-ions.js';
import ch03 from './ch03-ions-reactions.js';
// La feuille « Révision ECE » : pas un chapitre du cours, un module de révision
// qui reprend ses exercices (affiché « Révision ECE »).
import ece from './ece-revision.js';

export const CHAPITRES = [ch01, ch02, ch03, ece];

export const chapitreParId = (id) => CHAPITRES.find((c) => c.id === id);

/** Tous les items d'un chapitre, étape par étape. */
export const itemsDe = (chapitre) => chapitre.etapes.flatMap((e) => e.items);

export const itemParId = (chapitre, id) => itemsDe(chapitre).find((i) => i.id === id);
