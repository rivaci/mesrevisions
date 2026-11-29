// Les listes de vocabulaire d'anglais d'Evan, dans l'ordre où elles arrivent.
// Une liste s'ajoute ici avant chaque contrôle.

import l01 from './l01-animal-farm.js';
import l02 from './l02-glossaire.js';
import l03 from './l03-chapitres-1-2.js';
import l04 from './l04-chapitre-3.js';
import l05 from './l05-chapitre-4.js';

export const CHAPITRES = [l01, l02, l03, l04, l05];

export const chapitreParId = (id) => CHAPITRES.find((c) => c.id === id);

/** Tous les items d'un chapitre, étape par étape. */
export const itemsDe = (chapitre) => chapitre.etapes.flatMap((e) => e.items);

export const itemParId = (chapitre, id) => itemsDe(chapitre).find((i) => i.id === id);
