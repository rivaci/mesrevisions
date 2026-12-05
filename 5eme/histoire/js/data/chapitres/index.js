// Les chapitres du cours d'histoire d'Antonin (le cours ordinaire, pas la
// section internationale), dans l'ordre où il les voit en classe. Un chapitre
// s'ajoute ici quand il vient d'être fait.

import ch01 from './ch01-heirs-of-rome.js';

export const CHAPITRES = [ch01];

export const chapitreParId = (id) => CHAPITRES.find((c) => c.id === id);

/** Tous les items d'un chapitre, étape par étape, puis ceux du quiz des dates. */
export const itemsDe = (chapitre) => [...chapitre.etapes.flatMap((e) => e.items), ...(chapitre.quizDates?.items ?? [])];

export const itemParId = (chapitre, id) => itemsDe(chapitre).find((i) => i.id === id);
