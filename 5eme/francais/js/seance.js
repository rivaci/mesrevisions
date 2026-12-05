// Déroulé d'une séance.
//
// Structure : on reprend d'abord ce qui résiste, puis un micro-rappel est suivi
// immédiatement de ses exercices. Jamais la leçon complète en tête de séance —
// elle serait défilée sans être lue.
//
// ── Le dialogue après une erreur ──────────────────────────────────────────
//
// Anto se trompe → on lui demande POURQUOI il a choisi ça, par options guidées.
// Chaque option correspond à une confusion réelle, donc l'appli sait exactement
// quoi corriger. La réponse préécrite s'affiche INSTANTANÉMENT, et si l'IA est
// joignable son explication vient la remplacer quelques secondes après. Pas de
// roue qui tourne, pas de temps mort, et l'exercice reste jouable hors ligne.
//
// Puis reprise sur une phrase NEUVE portant le même piège — jamais la même,
// sinon on testerait sa mémoire de la correction et non la règle.

import { PIEGES } from './data/pieges.js';
import { exercicesDuPiege, seanceParNumero } from './data/seances/index.js';
import { enonceLisible, reponseAttendue } from './exercice.js';
import { profilPourIA } from './memoire.js';
import { monterChat } from './chat.js';
import { animerPhrase, meilleureVoixFr } from './animation.js';
import { rendreMarkdown, enrichir, echapperHtml } from './rendu.js';
import { optionsRaisonnement } from './raisonnement.js';
import { sauvegarderMaintenant } from '../../../commun/sauvegarde.js';
import * as store from './store.js';
import * as ia from './ia.js';

const MAX_REMEDIATION = 4;

/**
 * Plafond de reprises par séance.
 *
 * Sans lui, une séance ne se termine jamais : chaque reprise ratée en insère
 * une nouvelle, qui ratée en insère une autre. C'est justement l'élève en
 * difficulté — celui pour qui l'appli est faite — qui se retrouverait enfermé.
 * Passé ce plafond, la notion revient en début de séance suivante plutôt que
 * de s'acharner tout de suite.
 */
const MAX_REPRISES = 5;

/**
 * `surEtape(nom)` reçoit le nom de chaque étape à son affichage — le titre de
 * la leçon, « Exercice 3 », « Bilan » — pour le fil d'Ariane de l'écran : seule
 * la séance sait où elle en est.
 */
export function lancerSeance({ seance, conteneur, surFin, surEtape = () => {} }) {
  const suivi = store.demarrerSeance(seance.numero);
  const etapes = construireEtapes(seance);
  const profilTexte = profilPourIA(store.profil(), store.tousLesPieges(), suivi.numero);

  let index = 0;
  const dejaJoues = new Set();

  // L'exercice se nomme par son rang dans la séance, reprises comprises — le
  // même décompte que la jauge de l'en-tête.
  const nomEtape = (etape) => {
    if (etape.type === 'rappel') return etape.rappel.titre;
    if (etape.type === 'transition') return 'Révision';
    return `Exercice ${etapes.slice(0, index + 1).filter((e) => e.type === 'exercice').length}`;
  };

  conteneur.innerHTML = '';
  const entete = document.createElement('header');
  entete.className = 'seance-entete';
  const zone = document.createElement('div');
  zone.className = 'seance-zone';
  conteneur.append(entete, zone);

  const majEntete = () => {
    const total = etapes.filter((e) => e.type === 'exercice').length;
    const faits = etapes.slice(0, index).filter((e) => e.type === 'exercice').length;
    entete.innerHTML = `
      <button class="bouton-retour" type="button" aria-label="Quitter">←</button>
      <div class="jauge"><div class="jauge-remplie" style="width:${total ? (faits / total) * 100 : 0}%"></div></div>
      <span class="compteur">${faits}/${total}</span>`;
    entete.querySelector('.bouton-retour').addEventListener('click', () => {
      // Quitter n'est pas terminer : sinon la séance se cochait comme faite.
      store.abandonnerSeance();
      surFin(null);
    });
  };

  const suivante = () => {
    if (index >= etapes.length) return terminer();
    majEntete();
    const etape = etapes[index];
    surEtape(nomEtape(etape));
    zone.innerHTML = '';
    zone.scrollIntoView({ block: 'start' });

    if (etape.type === 'rappel') return afficherRappel(etape, avancer);
    if (etape.type === 'transition') return afficherTransition(etape, avancer);
    return afficherExercice(etape.exercice, avancer, Boolean(etape.reprise));
  };

  const avancer = () => { index += 1; suivante(); };

  let reprisesFaites = 0;

  /**
   * Insère une phrase neuve portant le même piège, juste après l'exercice raté.
   * Renvoie l'exercice inséré, ou null si on n'en propose pas.
   *
   * Deux refus possibles, et les deux comptent : on ne rebondit jamais sur une
   * reprise (sinon la boucle est infinie), et on s'arrête au plafond de la
   * séance.
   */
  const proposerReprise = (exercice, estDejaUneReprise) => {
    if (estDejaUneReprise || reprisesFaites >= MAX_REPRISES) return null;
    const reprise = choisirReprise(exercice, dejaJoues, seance.numero);
    if (!reprise) return null;
    reprisesFaites += 1;
    etapes.splice(index + 1, 0, { type: 'exercice', exercice: reprise, reprise: true });
    return reprise;
  };

  function afficherRappel(etape, ensuite) {
    const { rappel } = etape;
    const bloc = document.createElement('section');
    bloc.className = 'rappel';
    bloc.innerHTML = `
      <p class="rappel-etiquette">${etape.reprise ? 'On reprend' : 'À retenir'}</p>
      <h2>${rappel.titre}</h2>
      <div class="anim-hote"></div>
      <div class="rappel-texte"></div>
      ${(rappel.exemples ?? []).map((ex) => `
        <div class="exemple">
          <p class="exemple-phrase">${enrichir(ex.phrase)}</p>
          <p class="exemple-note">${enrichir(ex.note)}</p>
        </div>`).join('')}
      <button class="bouton bouton--principal bouton-suite" type="button">J'ai compris</button>`;
    // Le texte de la leçon passe par le rendu markdown : c'est lui qui sait
    // faire des LISTES. Sans ça, une énumération de quatre règles écrite sur
    // quatre lignes s'affichait en un seul pavé — les simples retours à la
    // ligne étaient ignorés, et les *italiques* montraient leurs astérisques.
    bloc.querySelector('.rappel-texte').append(rendreMarkdown(rappel.texte));
    zone.append(bloc);

    // Le bouton est désigné par SA classe, jamais par « le premier bouton du
    // bloc » : le lecteur d'animation pose ses propres commandes — ⏮ ⏯ ⏭ 🔊 —
    // au-dessus de lui. Tant que deux leçons sur quarante-deux étaient animées,
    // « J'ai compris » ne répondait plus que sur ces deux-là ; depuis qu'elles
    // le sont toutes, il ne répondait plus nulle part.
    const suite = bloc.querySelector('.bouton-suite');

    // L'animation MONTRE ce que le texte décrit — elle le complète, elle ne le
    // remplace pas : le texte reste là pour la relecture, et l'appli reste
    // entière si l'animation ne se joue pas.
    let animation = null;
    if (rappel.animation) {
      animation = animerPhrase(bloc.querySelector('.anim-hote'), rappel.animation);
    }
    suite.addEventListener('click', () => {
      animation?.arreter();
      ensuite();
    });
  }

  function afficherTransition(etape, ensuite) {
    const bloc = document.createElement('section');
    bloc.className = 'transition';
    bloc.innerHTML = `<p>${etape.texte}</p>
      <button class="bouton bouton--principal" type="button">C'est parti</button>`;
    zone.append(bloc);
    bloc.querySelector('button').addEventListener('click', ensuite);
  }

  function afficherExercice(exercice, ensuite, estUneReprise) {
    dejaJoues.add(exercice.id);
    const bloc = document.createElement('section');
    bloc.className = 'exercice';
    // Une phrase venue d'une séance antérieure porte sa provenance. Sans ça,
    // une séance sur l'imparfait s'ouvrait sur des questions au présent, et
    // rien ne disait à l'élève que c'était de la révision : il croyait que la
    // leçon du jour avait changé de sujet.
    const dAilleurs = exercice.seance && exercice.seance !== seance.numero
      ? `<p class="exercice-provenance">Révision — séance ${exercice.seance}${
        seanceParNumero(exercice.seance)?.titre ? ` · ${seanceParNumero(exercice.seance).titre}` : ''}</p>`
      : '';
    bloc.innerHTML = `${dAilleurs}<p class="consigne">${exercice.consigne}</p>`;
    zone.append(bloc);

    const correction = document.createElement('div');
    correction.className = 'correction';

    // La dictée a son propre déroulé : elle diagnostique par point de contrôle
    // et affiche les mots à revoir, sans passer par le dialogue « pourquoi
    // as-tu répondu ça ? » qui n'a de sens que pour un piège unique.
    if (exercice.type === 'dictee') {
      rendreDictee(bloc, exercice, correction, ensuite, profilTexte);
      bloc.append(correction);
      return;
    }

    const surReponse = (reponseDonnee, correct) => {
      store.enregistrerReponse({
        piegeId: exercice.piege,
        exerciceId: exercice.id,
        correct,
        palier: exercice.palier ?? 1,
        reponseDonnee,
      });
      if (correct) return afficherReussite(correction, exercice, ensuite);
      return ouvrirDialogue({
        exercice, reponseDonnee, correction, ensuite, profilTexte,
        proposerReprise: () => proposerReprise(exercice, estUneReprise),
      });
    };

    if (exercice.type === 'completer') rendreCompleter(bloc, exercice, surReponse);
    else if (exercice.type === 'toucher') rendreToucher(bloc, exercice, surReponse);
    else if (exercice.type === 'corriger') rendreCorriger(bloc, exercice, surReponse);
    else rendreQcm(bloc, exercice, surReponse);

    bloc.append(correction);
  }

  async function terminer() {
    const resume = store.terminerSeance();
    entete.innerHTML = '';
    if (resume) surEtape('Bilan');
    afficherResume(zone, resume, surFin);
    // Les écritures sont déjà sauvegardées au fil de l'eau ; la fin de séance
    // est un jalon, on n'attend pas le regroupement.
    sauvegarderMaintenant().catch(() => {});
    // La mémoire n'est réécrite qu'ici, une fois par séance : c'est ce qui
    // permet de la garder dans la partie mise en cache du prompt.
    if (resume && ia.disponible()) {
      const r = await ia.consoliderMemoire({
        profilTexte,
        resume,
        ratesDetail: resume.ratesDetail ?? [],
      });
      if (r.disponible) store.consoliderMemoire(r.donnees);
    }
  }

  suivante();
}

// --- Construction du parcours de la séance ----------------------------------

function construireEtapes(seance) {
  const etapes = [];

  const remediation = choisirRemediation(seance.numero);
  if (remediation.length) {
    // Un piège peut revenir sans avoir jamais été raté : la répétition espacée
    // repasse aussi ce qui est réussi mais pas encore acquis. Annoncer « ce qui
    // a résisté » dans ce cas-là accuse l'élève d'une erreur qu'il n'a pas faite.
    const aResiste = remediation.some((ex) => store.etatPiege(ex.piege).echecs > 0);
    // Nommer ce qu'on révise. « Deux ou trois choses déjà vues » ne dit rien, et
    // l'élève qui ouvre « L'imparfait et le futur » sur des phrases au présent
    // croit que la leçon s'est trompée de sujet.
    const notions = [...new Set(remediation.map((ex) => PIEGES[ex.piege]?.nom).filter(Boolean))];
    const liste = notions.length
      ? ` ${notions.length > 1 ? 'Au programme' : 'Au programme'} : ${notions.join(', ')}.`
      : '';
    etapes.push({
      type: 'transition',
      texte: (aResiste
        ? (remediation.length > 1
          ? 'On commence par reprendre ce qui a résisté la dernière fois.'
          : 'On commence par reprendre le point qui a résisté la dernière fois.')
        : "On commence par une courte révision de ce qu'on a déjà vu, avant la leçon du jour.")
        + liste,
    });
    // Sans `reprise: true` : un exercice de remédiation raté doit pouvoir, lui
    // aussi, déclencher une phrase neuve. Ce drapeau sert à empêcher une reprise
    // d'en engendrer une autre — une remédiation n'est pas une reprise.
    for (const exercice of remediation) etapes.push({ type: 'exercice', exercice });
  }

  for (const rappel of seance.rappels) {
    etapes.push({ type: 'rappel', rappel });
    // Les exercices de RÉSERVE ne sont pas joués dans le parcours : ils sont
    // gardés intacts pour la remédiation et les reprises. Sans eux, une séance
    // consommait tous ses exercices et il ne restait jamais rien de neuf à
    // reproposer — la reprise en début de séance ne se déclenchait donc jamais.
    //
    // Tri par palier, et non ordre du fichier : une séance se joue du facile au
    // difficile, et un exercice ajouté à la fin du tableau se retrouvait sinon
    // joué après des exercices plus durs que lui. Le tri de JavaScript est
    // stable, donc l'ordre d'écriture est conservé à palier égal.
    const duRappel = seance.exercices
      .filter((e) => e.rappel === rappel.id && !e.reserve)
      .sort((a, b) => (a.palier ?? 0) - (b.palier ?? 0));
    for (const exercice of duRappel) {
      etapes.push({ type: 'exercice', exercice });
    }
  }

  // Exercices sans rappel rattaché (dictées notamment).
  const orphelins = seance.exercices.filter((e) => !e.rappel && !e.reserve);
  for (const exercice of orphelins) etapes.push({ type: 'exercice', exercice });

  return etapes;
}

/** Les exercices de reprise : pièges dus et non acquis, sur des phrases jamais vues. */
export function choisirRemediation(numeroSeanceParcours) {
  const etat = store.lireEtat();
  const choisis = [];

  for (const { id } of store.piegesARevoir()) {
    if (choisis.length >= MAX_REMEDIATION) break;
    const { reussites, echecs } = store.etatPiege(id);
    const dejaTravaille = reussites + echecs > 0;
    const candidats = exercicesDuPiege(id)
      // Une phrase d'une séance déjà faite, ou une phrase de réserve — jamais
      // une phrase du parcours qu'il n'a pas encore atteinte, sinon on la lui
      // dévoile et on la retire de la séance où elle devait servir.
      // La réserve de la séance du jour, elle, ne sert qu'à REPRENDRE un piège
      // déjà travaillé : sur un piège jamais vu, elle interrogerait l'élève sur
      // la leçon qu'on ne lui a pas encore montrée.
      .filter((ex) => (ex.reserve
        ? ex.seance < numeroSeanceParcours || (ex.seance === numeroSeanceParcours && dejaTravaille)
        : ex.seance < numeroSeanceParcours))
      .filter((ex) => etat.exercicesVus[ex.id] === undefined);
    if (candidats.length) choisis.push(candidats[Math.floor(Math.random() * candidats.length)]);
  }
  return choisis;
}

// --- Rendu des exercices ----------------------------------------------------

const normaliser = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');

const estJuste = (donnee, exercice) =>
  [exercice.attendu, ...(exercice.variantes ?? [])].some(
    (a) => normaliser(a) === normaliser(donnee),
  );

function rendreCompleter(bloc, exercice, surReponse) {
  const phrase = document.createElement('p');
  phrase.className = 'phrase';
  phrase.innerHTML = `<span>${exercice.avant ?? ''}</span>`;

  const champ = document.createElement('input');
  champ.type = 'text';
  champ.className = 'saisie';
  champ.autocapitalize = 'off';
  champ.autocomplete = 'off';
  champ.spellcheck = false;
  champ.setAttribute('aria-label', 'Ta réponse');
  phrase.append(champ);

  if (exercice.verbe) {
    const indice = document.createElement('span');
    indice.className = 'verbe';
    indice.textContent = ` (${exercice.verbe})`;
    phrase.append(indice);
  }
  phrase.insertAdjacentHTML('beforeend', `<span>${exercice.apres ?? ''}</span>`);

  const valider = document.createElement('button');
  valider.type = 'button';
  valider.className = 'bouton bouton--principal';
  valider.textContent = 'Valider';

  let repondu = false;
  const envoyer = () => {
    if (repondu || !champ.value.trim()) return;
    repondu = true;
    const juste = estJuste(champ.value, exercice);
    champ.classList.add(juste ? 'est-juste' : 'est-faux');
    champ.disabled = true;
    valider.remove();
    surReponse(champ.value.trim(), juste);
  };

  valider.addEventListener('click', envoyer);
  champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') envoyer(); });

  bloc.append(phrase, valider);
  champ.focus();
}

// Exporté pour le Défi de fin de bloc : il rejoue les mêmes exercices, au
// chronomètre. Les redessiner ailleurs, c'est se condamner à corriger deux fois
// le jour où le rendu d'un type change.
export function rendreToucher(bloc, exercice, surReponse) {
  const phrase = document.createElement('p');
  phrase.className = 'phrase phrase--mots';

  // Combien de mots l'élève doit désigner. Certains exercices en demandent deux
  // (« Touche les deux sujets ») : au premier clic, l'ancien code figeait déjà
  // la phrase et comptait juste — impossible d'en toucher un second.
  const cible = exercice.attendus.length;
  const attendus = new Set(exercice.attendus);
  const choisis = new Set();
  let repondu = false;

  const jetons = exercice.mots.map((mot, i) => {
    const jeton = document.createElement('button');
    jeton.type = 'button';
    jeton.className = 'mot';
    jeton.textContent = mot;
    jeton.addEventListener('click', () => {
      if (repondu) return;
      if (cible === 1) return conclure([i]);
      // Plusieurs mots à désigner : on sélectionne, et l'on ne tranche qu'une
      // fois le bon nombre atteint. Tant qu'on n'y est pas, un clic bascule.
      if (choisis.has(i)) { choisis.delete(i); jeton.classList.remove('est-choisi'); }
      else { choisis.add(i); jeton.classList.add('est-choisi'); }
      if (choisis.size === cible) conclure([...choisis]);
    });
    phrase.append(jeton);
    return jeton;
  });

  function conclure(indices) {
    repondu = true;
    const juste = indices.length === attendus.size && indices.every((i) => attendus.has(i));
    for (const i of indices) jetons[i].classList.remove('est-choisi');
    for (const i of indices) jetons[i].classList.add(juste ? 'est-juste' : 'est-faux');
    if (!juste) for (const bon of attendus) jetons[bon].classList.add('est-attendu');
    phrase.classList.add('est-fige');
    surReponse(indices.map((i) => exercice.mots[i]).join(' '), juste);
  }

  if (cible > 1) {
    const aide = document.createElement('p');
    aide.className = 'toucher-aide';
    aide.textContent = `Touche les ${cible} mots.`;
    bloc.append(aide);
  }
  bloc.append(phrase);
}

/**
 * Repérer les fautes d'un texte où RIEN n'est signalé.
 *
 * Tous les autres exercices mettent l'élève en position de choisir la bonne
 * forme parmi des options désignées. Celui-ci le met en position de relecture :
 * balayer, décider seul où regarder. C'est ce qu'on lui demandera en dictée.
 *
 * D'où la différence avec « toucher » : le nombre de fautes n'est PAS annoncé,
 * donc rien ne se conclut tout seul — c'est l'élève qui dit quand il a fini.
 *
 * Exporté pour être vérifiable seul : atteindre cet exercice en pilotant une
 * séance entière demande de répondre juste à quinze questions d'affilée.
 */
export function rendreCorriger(bloc, exercice, surReponse) {
  const fautes = new Map((exercice.fautes ?? []).map((f) => [f.mot, f.juste]));
  const choisis = new Set();
  let repondu = false;

  const phrase = document.createElement('p');
  phrase.className = 'phrase phrase--mots';
  const jetons = exercice.mots.map((mot, i) => {
    const jeton = document.createElement('button');
    jeton.type = 'button';
    jeton.className = 'mot';
    jeton.textContent = mot;
    jeton.addEventListener('click', () => {
      if (repondu) return;
      if (choisis.has(i)) { choisis.delete(i); jeton.classList.remove('est-choisi'); }
      else { choisis.add(i); jeton.classList.add('est-choisi'); }
    });
    phrase.append(jeton);
    return jeton;
  });

  const valider = document.createElement('button');
  valider.type = 'button';
  valider.className = 'bouton bouton--principal';
  valider.textContent = "J'ai fini";
  valider.addEventListener('click', () => {
    if (repondu) return;
    repondu = true;
    const juste = choisis.size === fautes.size && [...choisis].every((i) => fautes.has(i));

    for (const i of choisis) {
      jetons[i].classList.remove('est-choisi');
      jetons[i].classList.add(fautes.has(i) ? 'est-juste' : 'est-faux');
    }
    // Les fautes non repérées se signalent : c'est là que la relecture a manqué.
    for (const [i, forme] of fautes) {
      if (!choisis.has(i)) jetons[i].classList.add('est-attendu');
      jetons[i].title = forme;
    }
    phrase.classList.add('est-fige');
    valider.remove();
    surReponse([...choisis].map((i) => exercice.mots[i]).join(' ') || 'aucune faute repérée', juste);
  });

  bloc.append(phrase, valider);
}

export function rendreQcm(bloc, exercice, surReponse) {
  // Le qcm reprend le cadre de phrase du completer — `avant` / `apres` — avec
  // un trou à la place de la saisie. Sans ça, l'élève ne verrait que les
  // boutons : « serai / serais » ne veut rien dire hors de sa phrase.
  if (exercice.avant !== undefined || exercice.apres !== undefined) {
    bloc.insertAdjacentHTML('beforeend',
      `<p class="phrase"><span>${exercice.avant ?? ''}</span>`
      + `<span class="trou">…</span>`
      + `<span>${exercice.apres ?? ''}</span></p>`);
  } else if (exercice.phrase) {
    bloc.insertAdjacentHTML('beforeend', `<p class="phrase">${enrichir(exercice.phrase)}</p>`);
  }
  const liste = document.createElement('div');
  liste.className = 'choix';

  let repondu = false;
  for (const choix of exercice.choix) {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'choix-bouton';
    bouton.textContent = choix;
    bouton.addEventListener('click', () => {
      if (repondu) return;
      repondu = true;
      const juste = normaliser(choix) === normaliser(exercice.attendu);
      bouton.classList.add(juste ? 'est-juste' : 'est-faux');
      if (!juste) {
        [...liste.children]
          .find((b) => normaliser(b.textContent) === normaliser(exercice.attendu))
          ?.classList.add('est-attendu');
      }
      liste.classList.add('est-fige');
      surReponse(choix, juste);
    });
    liste.append(bouton);
  }
  bloc.append(liste);
}

function rendreDictee(bloc, exercice, correction, ensuite, profilTexte) {
  const commandes = document.createElement('div');
  commandes.className = 'dictee-commandes';
  commandes.innerHTML = `
    <button class="bouton bouton--ecouter" type="button">🔊 Écouter</button>
    <button class="bouton bouton--lent" type="button">🐢 Plus lentement</button>`;

  const [ecouter, lent] = commandes.querySelectorAll('button');
  ecouter.addEventListener('click', () => lire(exercice.texte, 0.9));
  lent.addEventListener('click', () => lire(exercice.texte, 0.6));

  const champ = document.createElement('textarea');
  champ.className = 'saisie saisie--dictee';
  champ.rows = 3;
  champ.setAttribute('aria-label', 'Écris la phrase');

  const valider = document.createElement('button');
  valider.type = 'button';
  valider.className = 'bouton bouton--principal';
  valider.textContent = 'Valider';

  let repondu = false;
  valider.addEventListener('click', () => {
    if (repondu || !champ.value.trim()) return;
    repondu = true;
    champ.disabled = true;
    valider.remove();

    const rates = pointsRates(champ.value, exercice);
    const juste = rates.length === 0;
    champ.classList.add(juste ? 'est-juste' : 'est-faux');

    // Chaque point de contrôle raté fait reculer SON piège : une dictée n'est
    // pas une note globale, c'est un diagnostic par difficulté. Mais il ne
    // compte pas comme une réponse de plus dans le score de la séance, sinon
    // six phrases dictées s'afficheraient « sur 34 ».
    for (const point of rates) {
      store.enregistrerReponse({
        piegeId: point.piege,
        exerciceId: `${exercice.id}:${point.mot}`,
        correct: false,
        palier: exercice.palier ?? 3,
        reponseDonnee: point.ecrit ?? '(manquant)',
        horsScore: true,
      });
    }

    // La dictée elle-même compte pour une réponse dans le score, sans piège :
    // c'est la garde de enregistrerReponse qui empêche la clé « undefined ».
    store.enregistrerReponse({
      piegeId: exercice.piege, // volontairement absent sur les dictées
      exerciceId: exercice.id,
      correct: juste,
      palier: exercice.palier ?? 3,
      reponseDonnee: champ.value.trim(),
    });

    // La correction va dans le bloc prévu, à sa place — avant, elle était
    // insérée après le verdict et le bouton « Continuer », donc au-dessus.
    correction.className = `correction est-visible ${juste ? 'est-juste' : 'est-faux'}`;

    if (juste) {
      correction.innerHTML = `
        <p class="dictee-attendu">${echapperHtml(exercice.texte)}</p>
        <p class="dictee-bilan est-juste">Aucune erreur sur les points difficiles.</p>
        <button class="bouton bouton--principal" type="button">Continuer</button>`;
      const bouton = correction.querySelector('button');
      bouton.addEventListener('click', ensuite);
      bouton.focus();
      return;
    }

    corrigerDictee({ exercice, rates, saisie: champ.value.trim(), correction, ensuite, profilTexte });
  });

  ecouter.addEventListener('click', () => champ.focus(), { once: true });
  bloc.append(commandes, champ, valider);
}

/**
 * Compare la dictée mot à mot et renvoie les points de contrôle manqués.
 *
 * Exporté pour être testé sans navigateur : c'est un comparateur subtil, et une
 * dictée est le seul exercice où l'appli juge du texte libre.
 */
/**
 * La correction d'une dictée ratée.
 *
 * C'est ici que l'explication compte le plus — l'élève connaît ses règles et
 * n'arrive pas à les appliquer en dictée, c'est tout le diagnostic de l'appli —
 * et c'est justement là qu'il n'y en avait aucune : la dictée affichait les mots
 * à revoir puis « Continuer », sans un mot d'explication, avec ou sans Merlin.
 *
 * Pas de « pourquoi as-tu répondu ça ? » : le poser pour six mots d'affilée
 * serait un interrogatoire. Une seule explication pour l'ensemble.
 */
function corrigerDictee({ exercice, rates, saisie, correction, ensuite, profilTexte }) {
  const avecMerlin = ia.disponible();

  // Sans Merlin, la règle de chaque piège touché — dédupliquée : trois mots
  // ratés sur le même accord ne méritent pas trois fois la même phrase.
  const piegesTouches = [...new Set(rates.map((r) => r.piege))].map((id) => PIEGES[id]).filter(Boolean);
  const preecrite = piegesTouches.map((p) => `**${p.nom}** — ${p.regle}`).join('\n\n');

  correction.innerHTML = `
    <p class="dictee-attendu">${echapperHtml(exercice.texte)}</p>
    <p class="dictee-bilan">${rates.length} mot${rates.length > 1 ? 's' : ''} à revoir</p>
    <ul class="dictee-details">
      ${rates.map((r) => `
        <li>
          <span class="dictee-faux">${echapperHtml(r.ecrit || '(rien)')}</span>
          <span class="dictee-fleche">→</span>
          <span class="dictee-juste">${echapperHtml(r.mot)}</span>
          ${PIEGES[r.piege] ? `<span class="dictee-piege">${echapperHtml(PIEGES[r.piege].nom)}</span>` : ''}
        </li>`).join('')}
    </ul>
    <div class="explication">${avecMerlin ? indicateurMerlin() : enrichir(preecrite)}</div>
    <p class="geste">${avecMerlin ? '' : (piegesTouches[0]?.geste ?? '')}</p>
    <button class="bouton bouton--principal" type="button" ${avecMerlin ? 'hidden' : ''}>Continuer</button>`;

  const bouton = correction.querySelector('button');
  const revelerBouton = () => {
    bouton.hidden = false;
    bouton.addEventListener('click', ensuite);
    bouton.focus();
  };
  if (!avecMerlin) return revelerBouton();

  // Le « déjà dit » est indexé par piège : on prend celui du premier mot raté,
  // faute de mieux — une dictée n'a pas de piège unique à interroger.
  return ia.expliquerDictee({
    profilTexte,
    phrase: exercice.texte,
    ecrit: saisie,
    rates,
    dejaDit: store.echangesRecents(rates[0]?.piege),
  }).then((r) => {
    if (!correction.isConnected) return;
    const zone = correction.querySelector('.explication');
    const geste = correction.querySelector('.geste');

    if (r.disponible) {
      zone.innerHTML = enrichir(r.donnees.explication);
      if (r.donnees.animation) {
        const hote = document.createElement('div');
        zone.append(hote);
        animerPhrase(hote, r.donnees.animation);
      }
      geste.textContent = r.donnees.geste || piegesTouches[0]?.geste || '';
      store.memoriserEchange({
        piegeId: rates[0]?.piege,
        question: exercice.texte,
        explication: r.donnees.explication,
      });
      ajouterLanceurChat(correction, {
        consigne: 'Dictée : écouter la phrase et l\'écrire en entier.',
        phrase: exercice.texte,
        attendu: rates.map((x) => x.mot).join(', '),
        donnee: rates.map((x) => x.ecrit || '(rien)').join(', '),
        piege: piegesTouches.map((p) => p.nom).join(', '),
        regle: piegesTouches.map((p) => p.regle).join(' '),
      }, profilTexte, r.donnees.explication);
    } else {
      zone.innerHTML = enrichir(preecrite);
      geste.textContent = piegesTouches[0]?.geste ?? '';
    }
    revelerBouton();
  });
}

export function pointsRates(saisie, exercice) {
  const decouper = (s) => normaliser(s).replace(/[.,;:!?«»"'’]/g, ' ').split(/\s+/).filter(Boolean);
  const modele = decouper(exercice.texte);
  const ecrits = decouper(saisie);
  const alignable = modele.length === ecrits.length;

  let curseur = 0;
  return (exercice.pointsControle ?? [])
    .map((point) => {
      const cible = normaliser(point.mot);
      const pos = modele.indexOf(cible, curseur);
      if (pos !== -1) curseur = pos + 1;

      // Quand l'élève a écrit le bon nombre de mots, on compare CHAQUE mot à sa
      // place. « son » et « sont » deviennent distincts : les intervertir est une
      // vraie erreur, même si les deux figurent dans la phrase. C'est aussi ce qui
      // permet de montrer le mot exact écrit à la place, fût-il d'une lettre
      // (« à » pour « a »), là où l'ancien repêchage renvoyait « (manquant) ».
      if (alignable && pos !== -1) {
        return ecrits[pos] === cible ? null : { ...point, ecrit: ecrits[pos] };
      }

      // Longueur différente (un mot ajouté ou oublié décale tout) : l'alignement
      // par position n'est plus sûr. On retombe sur « le mot est-il présent ? »
      // pour ne pas signaler à tort un mot correct qui a simplement glissé.
      if (ecrits.includes(cible)) return null;
      const proche = ecrits.find((m) => m !== cible && m.slice(0, 3) === cible.slice(0, 3));
      return { ...point, ecrit: proche };
    })
    .filter(Boolean);
}

const lire = (texte, vitesse) => {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const message = new SpeechSynthesisUtterance(texte);
  message.lang = 'fr-FR';
  message.rate = vitesse;
  // La même sélection que les animations : la meilleure voix française
  // disponible, pas la première venue — pour une dictée, ça compte double.
  const voixFr = meilleureVoixFr();
  if (voixFr) message.voice = voixFr;
  speechSynthesis.speak(message);
};

// --- Correction et dialogue -------------------------------------------------

function afficherReussite(correction, exercice, ensuite) {
  correction.className = 'correction est-visible est-juste';
  correction.innerHTML = `
    <p class="verdict">✓ Bonne réponse</p>
    <button class="bouton bouton--principal" type="button">Continuer</button>`;
  const bouton = correction.querySelector('button');
  bouton.addEventListener('click', ensuite);
  bouton.focus();
}

function ouvrirDialogue({ exercice, reponseDonnee, correction, ensuite, proposerReprise, profilTexte }) {
  const piege = PIEGES[exercice.piege];
  correction.className = 'correction est-visible est-faux';

  if (!piege) {
    correction.innerHTML = `
      <p class="verdict">✗ La réponse était : <strong>${reponseAttendue(exercice)}</strong></p>
      <button class="bouton bouton--principal" type="button">Continuer</button>`;
    correction.querySelector('button').addEventListener('click', ensuite);
    return;
  }

  // Les options ne viennent plus du seul piège : une option impossible sur cette
  // tâche-là serait quand même cochée, et partirait fausser le journal, le bilan
  // parents et ce que Merlin croit savoir de lui.
  const options = optionsRaisonnement({
    piege, exercice, reponseDonnee, avecMerlin: ia.disponible(),
  });

  correction.innerHTML = `
    <p class="verdict">✗ La réponse était : <strong>${reponseAttendue(exercice)}</strong></p>
    <p class="question-raisonnement">Pourquoi as-tu choisi ça&nbsp;?</p>
    <div class="raisonnements">
      ${options.map((r) => `
        <button class="raisonnement" type="button" data-id="${r.id}">${echapperHtml(r.texte)}</button>`).join('')}
    </div>`;

  correction.querySelector('.raisonnements').addEventListener('click', (evenement) => {
    const bouton = evenement.target.closest('[data-id]');
    if (!bouton) return;
    const raisonnement = options.find((r) => r.id === bouton.dataset.id);
    if (raisonnement.id === 'libre') {
      demanderSaFormulation({
        exercice, piege, reponseDonnee, correction, ensuite, proposerReprise, profilTexte,
      });
      return;
    }
    repondreAuRaisonnement({
      exercice, piege, raisonnement, reponseDonnee, correction, ensuite,
      proposerReprise, profilTexte,
    });
  });
}

/**
 * « Aucune de ces réponses — je t'explique. » L'échappatoire honnête : aucune
 * liste de quatre options ne couvre ce qu'un enfant avait vraiment en tête.
 *
 * Elle n'est proposée que si Merlin est branché — un champ de texte que
 * personne ne lit serait une promesse en l'air. Ce qu'il écrit devient son
 * raisonnement : journalisé tel quel, lisible par les parents, et c'est à
 * CETTE phrase-là que Merlin répond.
 */
function demanderSaFormulation({ exercice, piege, reponseDonnee, correction, ensuite, proposerReprise, profilTexte }) {
  correction.innerHTML = `
    <p class="verdict">✗ La réponse était : <strong>${reponseAttendue(exercice)}</strong></p>
    <p class="question-raisonnement">Dis-le avec tes mots&nbsp;: à quoi tu as pensé&nbsp;?</p>
    <div class="formulation-libre">
      <textarea class="champ-libre" rows="3" placeholder="Je croyais que…"></textarea>
      <button class="bouton bouton--principal" type="button">Envoyer à Merlin</button>
    </div>`;

  const champ = correction.querySelector('.champ-libre');
  const bouton = correction.querySelector('button');
  const envoyer = () => {
    const texte = champ.value.trim();
    if (!texte) return champ.focus();
    return repondreAuRaisonnement({
      exercice, piege, correction, ensuite, reponseDonnee, proposerReprise, profilTexte,
      raisonnement: { id: 'libre', texte, reponse: '' },
    });
  };
  bouton.addEventListener('click', envoyer);
  champ.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) envoyer();
  });
  champ.focus();
}

function repondreAuRaisonnement({ exercice, piege, raisonnement, reponseDonnee, correction, ensuite, proposerReprise, profilTexte }) {
  // Le raisonnement est journalisé SANS recompter l'erreur : elle l'a déjà été
  // au moment de la réponse. C'est le signal le plus utile du résumé parents —
  // « au hasard », un enfant le coche mais ne l'écrirait jamais.
  //
  // Quand il a écrit sa propre explication, c'est ELLE qu'on garde : l'identité
  // « libre » ne dirait rien à personne, ni aux parents ni à la consolidation.
  store.enregistrerRaisonnement(raisonnement.id, raisonnement.id === 'libre' ? raisonnement.texte : '');

  const reprise = proposerReprise();
  const libelle = reprise ? 'On réessaie sur une autre phrase' : 'Continuer';

  // Quand Merlin est branché, on n'affiche PAS l'explication préécrite : elle
  // clignoterait une seconde avant d'être remplacée. On montre qu'il réfléchit,
  // et le bouton n'apparaît qu'une fois sa réponse (ou son échec) arrivée.
  //
  // Sauf pour la faute de frappe : il n'y a rien à expliquer. Faire réfléchir
  // Merlin trois secondes, et payer les tokens, pour lui apprendre une règle
  // qu'il connaissait, ce serait le punir de s'être relu honnêtement.
  const avecMerlin = ia.disponible() && raisonnement.id !== 'frappe';

  // Certains exercices portent leur propre explication, quand l'explication
  // générique du piège ne suffit pas — ainsi ses/ces, que le test de
  // remplacement ne tranche pas : les deux donnent une phrase correcte.
  const preecrite = exercice.explication ?? raisonnement.reponse;

  correction.innerHTML = `
    <p class="verdict">✗ La réponse était : <strong>${reponseAttendue(exercice)}</strong></p>
    <p class="raisonnement-choisi">Tu as répondu : « ${echapperHtml(raisonnement.texte)} »</p>
    <div class="explication">${avecMerlin ? indicateurMerlin() : enrichir(preecrite)}</div>
    <p class="geste">${avecMerlin ? '' : piege.geste}</p>
    <button class="bouton bouton--principal" type="button" ${avecMerlin ? 'hidden' : ''}>${libelle}</button>`;

  const bouton = correction.querySelector('button');
  const revelerBouton = () => {
    bouton.hidden = false;
    bouton.addEventListener('click', ensuite);
    bouton.focus();
  };

  if (!avecMerlin) return revelerBouton();

  ia.expliquerErreur({
    profilTexte,
    exercice: {
      consigne: exercice.consigne,
      enonce: enonceLisible(exercice),
      attendu: reponseAttendue(exercice),
      objectif: exercice.explication,
    },
    piege,
    reponseDonnee,
    raisonnement,
    dejaDit: store.echangesRecents(exercice.piege),
  }).then((r) => {
    if (!correction.isConnected) return;
    const zone = correction.querySelector('.explication');
    const geste = correction.querySelector('.geste');

    if (r.disponible) {
      zone.innerHTML = enrichir(r.donnees.explication);
      // Merlin peut joindre une animation de la phrase ratée : le geste montré
      // sur SA phrase, pas sur un exemple générique. Elle se joue sous le texte.
      if (r.donnees.animation) {
        const hote = document.createElement('div');
        zone.append(hote);
        animerPhrase(hote, r.donnees.animation);
      }
      geste.textContent = r.donnees.geste || piege.geste;
      store.memoriserEchange({
        piegeId: exercice.piege,
        question: enonceLisible(exercice),
        explication: r.donnees.explication,
      });
      // Une fois l'explication là, l'élève peut relancer Merlin sur CET exercice.
      // On lui passe ce que Merlin vient de dire : c'est le début de la
      // conversation, pour lui comme pour le récapitulatif des parents.
      ajouterLanceurChat(
        correction,
        contexteExercice(exercice, piege, reponseDonnee),
        profilTexte,
        r.donnees.explication,
      );
    } else {
      // Merlin n'a pas répondu (pas de réseau, quota, délai dépassé) : on
      // retombe sur l'explication préécrite plutôt que de laisser un vide.
      zone.innerHTML = enrichir(preecrite);
      geste.textContent = piege.geste;
    }
    revelerBouton();
  });
}

/**
 * Ce que Merlin doit savoir de l'exercice pour répondre à une relance.
 *
 * Objet et non chaîne : il sert AUSSI à l'écran parents, qui doit pouvoir
 * afficher la phrase et l'erreur en clair plutôt qu'un bloc de texte destiné
 * au modèle.
 */
const contexteExercice = (exercice, piege, reponseDonnee) => ({
  consigne: exercice.consigne,
  phrase: enonceLisible(exercice),
  attendu: reponseAttendue(exercice),
  donnee: reponseDonnee,
  piege: piege.nom,
  regle: piege.regle,
});

/** Un discret « Une question à Merlin ? » qui déplie le chat, ancré à l'exercice. */
function ajouterLanceurChat(correction, contexte, profilTexte, amorce) {
  if (correction.querySelector('.chat')) return;
  const lanceur = document.createElement('button');
  lanceur.type = 'button';
  lanceur.className = 'lien-discret chat-lanceur';
  lanceur.textContent = 'Une question à Merlin ?';
  const principal = correction.querySelector('.bouton--principal');
  correction.insertBefore(lanceur, principal);
  lanceur.addEventListener('click', () => {
    const panneau = document.createElement('div');
    lanceur.replaceWith(panneau);
    monterChat({ conteneur: panneau, contexte, profilTexte, amorce });
  });
}

/** L'attente pendant que le modèle répond. Le nom donne un visage à l'aide. */
const indicateurMerlin = () => `
  <span class="reflexion">
    <span class="reflexion-chapeau" aria-hidden="true">🎩</span>
    <span>Merlin réfléchit<span class="points"><span>.</span><span>.</span><span>.</span></span></span>
  </span>`;

/**
 * Une phrase neuve portant le même piège — jamais celle qu'il vient de rater,
 * et jamais tirée d'une séance qu'il n'a pas encore atteinte : sinon la reprise
 * lui montre une notion pas encore vue, la marque comme rencontrée, et la retire
 * de la file de remédiation.
 *
 * Et DANS LE REGISTRE DE LA PHRASE RATÉE, d'abord. Un même piège traverse le
 * parcours : « sujet-colle » se travaille au présent en séance 1, à l'imparfait
 * en séance 4. En tirant au hasard parmi toutes les séances déjà vues, la
 * seconde chance d'une séance sur l'imparfait tombait sur une phrase au présent
 * quatre fois sur cinq — l'élève changeait de temps au milieu de sa leçon.
 *
 * On s'aligne sur la séance de l'exercice RATÉ, pas sur celle du jour : un
 * exercice de révision venu de la séance 2 doit être repris au présent, comme
 * lui, même si la leçon du jour est à l'imparfait.
 */
export function choisirReprise(exercice, dejaJoues, seanceMax) {
  const utilisables = exercicesDuPiege(exercice.piege).filter(
    (ex) => !dejaJoues.has(ex.id) && !ex.neutre && ex.seance <= seanceMax
      // Un exercice du parcours de la séance en cours est encore à venir : le
      // prendre en reprise le ferait jouer deux fois, la seconde juste après sa
      // correction. De la séance du jour, seule la réserve peut servir.
      && (ex.reserve || ex.seance < seanceMax),
  );
  const memeRegistre = utilisables.filter((ex) => ex.seance === exercice.seance);
  const candidats = memeRegistre.length ? memeRegistre : utilisables;
  return candidats.length ? candidats[Math.floor(Math.random() * candidats.length)] : null;
}


// --- Fin de séance ----------------------------------------------------------

function afficherResume(zone, resume, surFin) {
  if (!resume) return surFin(null);
  const total = resume.reussites + resume.echecs;
  const hasard = resume.raisonnements?.hasard ?? 0;

  zone.innerHTML = `
    <div class="resume">
      <p class="resume-emoji">${resume.echecs === 0 ? '🎯' : '💪'}</p>
      <h2>Séance terminée</h2>
      <p class="resume-score">${resume.reussites} bonne${resume.reussites > 1 ? 's' : ''} réponse${resume.reussites > 1 ? 's' : ''} sur ${total}</p>
      ${resume.typeDominant ? `
        <p class="resume-type">Ce qui a le plus coincé : <strong>${resume.typeDominant.nom}</strong></p>` : ''}
      ${hasard ? `<p class="resume-note">Tu as répondu au hasard ${hasard} fois — la prochaine fois, essaie le geste avant de valider.</p>` : ''}
      ${resume.aRevoir.length ? `
        <p class="resume-suite">Ce qui t'a piégé aujourd'hui, on le refait au début de la prochaine séance :
        ${resume.aRevoir.join(', ')}.</p>` : ''}
      ${!resume.aRevoir.length && resume.echecs === 0 ? `
        <p class="resume-suite">Rien à reprendre : la prochaine séance ira de l'avant.</p>` : ''}
      <button class="bouton bouton--principal" type="button">Retour</button>
    </div>`;
  zone.querySelector('button').addEventListener('click', () => surFin(resume));
}

