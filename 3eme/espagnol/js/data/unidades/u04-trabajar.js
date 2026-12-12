// Unidad 4 — « Trabajar ayer, hoy y mañana » (eje 2) : les études et les métiers.
//
// D'après les pages du manuel d'Evan photographiées par Denis : la lección 2,
// « ¿Qué te gustaría ser? » (p. 64), le « Banco de recursos » « Yo no sirvo
// para estudiar » (p. 65, un extrait de roman d'Emili Teixidor) et « Mi
// gramática » (p. 68-69). Le périmètre est la liste d'objectifs du cours,
// relevée sur Pronote : parler des études et des métiers ; ya, todavía no,
// cuando + subjonctif présent ; le futur ; le conditionnel ; les équivalents
// de « devenir » ; les études ; lire la trame d'un récit ; réagir, présenter
// un projet, expliquer. La traduction de « on » (p. 69, E) n'est pas dans la
// liste : elle n'est pas reprise.
//
// Le futur n'a pas sa page dans les photos : ses terminaisons sont celles de
// la grammaire, et ses radicaux irréguliers ceux du conditionnel, comme le
// dit la page 68. Le rappel du subjonctif présent, utile après cuando, vient
// lui aussi de la grammaire.
//
// L'extrait de roman n'est pas recopié (dépôt public, texte protégé) : la
// fiche le résume, les questions le font comprendre. Les phrases des
// exercices sont écrites pour l'appli.
//
// Les identifiants ne se renumérotent jamais : la progression y est rangée.

const YA = 'Complète avec ya ou todavía no :';
const ORDRE = 'Remets les mots dans l\'ordre :';
const LECTURA = 'Yo no sirvo para estudiar (p. 65)';
const DIRE = 'Comment dire… ?';

// Un métier aux deux genres : « la peluquera », « el peluquero, la
// peluquera », « el peluquero/la peluquera », « el peluquero(a) » ou
// « el/la peluquero/a » sont justes ; « el, la periodista » aussi.
const metier = (item, fem) => {
  const nom = item.es.replace(/^el /, '');
  const nomFem = fem.replace(/^la /, '');
  const formes = [fem, `${item.es}, ${fem}`];
  if (nomFem === `${nom.replace(/o$/, '')}a`) formes.push(`${item.es}(a)`, `el/la ${nom}/a`);
  if (nomFem === nom) formes.push(`el, la ${nom}`);
  return { ...item, accepte: [...formes, ...(item.accepte ?? [])] };
};

export default {
  id: 'u04',
  numero: 4,
  titre: 'Trabajar ayer, hoy y mañana',
  detail: '¿Qué te gustaría ser? · Yo no sirvo para estudiar · El futuro y el condicional',

  // Ce que Merlin sait de l'unité quand il corrige un écrit.
  profilMerlin: 'Élève de 3e, troisième année d\'espagnol (LV2). Unité en cours : « Trabajar ayer, hoy y mañana » — parler '
    + 'des études et des métiers (el peluquero, el periodista, el mecánico, el médico, el abogado… ; la ESO, el bachillerato, '
    + 'la universidad, la formación profesional, la carrera, sacar buenas o malas notas). Lecture « Yo no sirvo para '
    + 'estudiar » : Hugo a de très mauvaises notes, son père se fâche, sa mère est conciliante, Hugo pense qu\'il n\'est pas '
    + 'fait pour les études et veut être mécanicien ; on lui répond qu\'il devra étudier un peu pour devenir un bon '
    + 'mécanicien. Grammaire de l\'unité : ya et todavía no, alguna vez ; cuando + subjonctif présent pour l\'avenir, avec le '
    + 'futur dans la principale (cuando sea mayor, seré…) ; le futur et le conditionnel, qui ont les mêmes radicaux '
    + 'irréguliers (dir-, har-, podr-, pondr-, querr-, sabr-, vendr-, habr-, tendr-, saldr-) ; si fuera + conditionnel ; '
    + 'llegar a ser et convertirse en pour « devenir ». Le passé composé (ha hecho) est compris, mais n\'est pas exigé.',

  seances: [
    { numero: 1, lecon: 'Lección 2 · p. 64', titre: '¿Qué te gustaría ser?' },
    { numero: 2, lecon: 'Banco de recursos · p. 65', titre: 'Yo no sirvo para estudiar' },
    { numero: 3, lecon: 'Mi gramática · p. 68-69', titre: 'El futuro y el condicional' },
  ],

  etapes: [
    // ═══ Séance 1 — Lección 2 : ¿qué te gustaría ser? ═══════════════════════

    {
      id: 'u04-profesiones',
      seance: 1,
      titre: 'Las profesiones',
      sousTitre: 'Les métiers de la page 64',
      duree: 5,
      fiche: [
        {
          type: 'vocabulaire',
          titre: '¡Ayuda!',
          mots: [
            { es: 'el peluquero, la peluquera', fr: 'le coiffeur, la coiffeuse', emoji: '💇' },
            { es: 'el carpintero, la carpintera', fr: 'le charpentier, la charpentière' },
            { es: 'el monitor, la monitora de buceo', fr: 'le moniteur, la monitrice de plongée', emoji: '🤿' },
            { es: 'el médico, la médica', fr: 'le médecin', emoji: '🩺' },
            { es: 'el abogado, la abogada', fr: 'l\'avocat, l\'avocate', emoji: '⚖️' },
            { es: 'el periodista, la periodista', fr: 'le, la journaliste', emoji: '📰' },
            { es: 'el fontanero, la fontanera', fr: 'le plombier, la plombière', emoji: '🔧' },
          ],
        },
        {
          type: 'vocabulaire',
          titre: 'Y también',
          mots: [
            { es: 'el fotógrafo, la fotógrafa', fr: 'le, la photographe', emoji: '📷' },
            { es: 'el técnico, la técnica de sonido', fr: 'le technicien, la technicienne du son', emoji: '🎚️' },
            { es: 'el mecánico, la mecánica', fr: 'le mécanicien, la mécanicienne', emoji: '🔩' },
            { es: 'el policía, la policía', fr: 'le policier, la policière', emoji: '👮' },
            { es: 'el enfermero, la enfermera', fr: 'l\'infirmier, l\'infirmière' },
            { es: 'el administrativo, la administrativa', fr: 'l\'employé, l\'employée de bureau' },
            { es: 'el cocinero, la cocinera', fr: 'le cuisinier, la cuisinière', emoji: '🧑‍🍳' },
            { es: 'el maquillador, la maquilladora', fr: 'le maquilleur, la maquilleuse', emoji: '💄' },
            { es: 'el ingeniero, la ingeniera', fr: 'l\'ingénieur, l\'ingénieure' },
            { es: 'el psicólogo, la psicóloga', fr: 'le, la psychologue' },
            { es: 'el arquitecto, la arquitecta', fr: 'l\'architecte', emoji: '📐' },
          ],
        },
        {
          type: 'piege',
          lignes: [
            'Les métiers en **-ista** ne changent pas : **el** periodista, **la** periodista.',
            '**El policía, la policía** : le policier, la policière ; mais *la policía*, c\'est aussi **la police**.',
            '**El abogado** est l\'avocat (le métier) ; l\'avocat qui se mange, c\'est *el aguacate*.',
          ],
        },
      ],
      items: [
        metier({ id: 'pro-peluquero', type: 'mot', fr: 'le coiffeur, la coiffeuse', emoji: '💇', es: 'el peluquero', accepte: ['la peluquera', 'el peluquero, la peluquera'] }, 'la peluquera'),
        metier({ id: 'pro-carpintero', type: 'mot', fr: 'le charpentier, la charpentière', es: 'el carpintero', accepte: ['la carpintera', 'el carpintero, la carpintera'] }, 'la carpintera'),
        metier({ id: 'pro-buceo', type: 'mot', fr: 'le moniteur, la monitrice de plongée', emoji: '🤿', es: 'el monitor de buceo', accepte: ['la monitora de buceo', 'el monitor, la monitora de buceo'] }, 'la monitora de buceo'),
        metier({ id: 'pro-medico', type: 'mot', fr: 'le médecin', emoji: '🩺', es: 'el médico', accepte: ['la médica', 'el médico, la médica'] }, 'la médica'),
        metier({
          id: 'pro-abogado', type: 'mot', fr: 'l\'avocat, l\'avocate', emoji: '⚖️', es: 'el abogado', accepte: ['la abogada', 'el abogado, la abogada'],
          pieges: [{ si: 'el aguacate', message: 'El aguacate, c\'est l\'avocat… qui se mange ! Le métier : el abogado.' }],
        }, 'la abogada'),
        metier({
          id: 'pro-periodista', type: 'mot', fr: 'le, la journaliste', emoji: '📰', es: 'el periodista', accepte: ['la periodista', 'el periodista, la periodista', 'el, la periodista'],
          pieges: [{ si: 'el periodisto', message: 'Les métiers en -ista ne changent pas : el periodista, la periodista.' }],
        }, 'la periodista'),
        metier({ id: 'pro-fontanero', type: 'mot', fr: 'le plombier, la plombière', emoji: '🔧', es: 'el fontanero', accepte: ['la fontanera', 'el fontanero, la fontanera'] }, 'la fontanera'),
        metier({ id: 'pro-fotografo', type: 'mot', fr: 'le, la photographe', emoji: '📷', es: 'el fotógrafo', accepte: ['la fotógrafa', 'el fotógrafo, la fotógrafa'] }, 'la fotógrafa'),
        metier({ id: 'pro-sonido', type: 'mot', fr: 'le technicien, la technicienne du son', emoji: '🎚️', es: 'el técnico de sonido', accepte: ['la técnica de sonido', 'el técnico, la técnica de sonido'] }, 'la técnica de sonido'),
        metier({ id: 'pro-mecanico', type: 'mot', fr: 'le mécanicien, la mécanicienne', emoji: '🔩', es: 'el mecánico', accepte: ['la mecánica', 'el mecánico, la mecánica'] }, 'la mecánica'),
        metier({ id: 'pro-policia', type: 'mot', fr: 'le policier, la policière', emoji: '👮', es: 'el policía', accepte: ['la policía', 'el policía, la policía', 'el, la policía'] }, 'la policía'),
        metier({ id: 'pro-enfermero', type: 'mot', fr: 'l\'infirmier, l\'infirmière', es: 'el enfermero', accepte: ['la enfermera', 'el enfermero, la enfermera'] }, 'la enfermera'),
        metier({ id: 'pro-administrativo', type: 'mot', fr: 'l\'employé, l\'employée de bureau', es: 'el administrativo', accepte: ['la administrativa', 'el administrativo, la administrativa'] }, 'la administrativa'),
        metier({
          id: 'pro-cocinero', type: 'mot', fr: 'le cuisinier, la cuisinière', emoji: '🧑‍🍳', es: 'el cocinero', accepte: ['la cocinera', 'el cocinero, la cocinera'],
          pieges: [{ si: 'la cocina', message: 'La cocina, c\'est la cuisine (la pièce, ou l\'art de cuisiner). Le métier : el cocinero, la cocinera.' }],
        }, 'la cocinera'),
        metier({ id: 'pro-maquillador', type: 'mot', fr: 'le maquilleur, la maquilleuse', emoji: '💄', es: 'el maquillador', accepte: ['la maquilladora', 'el maquillador, la maquilladora'] }, 'la maquilladora'),
        metier({ id: 'pro-ingeniero', type: 'mot', fr: 'l\'ingénieur, l\'ingénieure', es: 'el ingeniero', accepte: ['la ingeniera', 'el ingeniero, la ingeniera'] }, 'la ingeniera'),
        metier({ id: 'pro-psicologo', type: 'mot', fr: 'le, la psychologue', es: 'el psicólogo', accepte: ['la psicóloga', 'el psicólogo, la psicóloga'] }, 'la psicóloga'),
        metier({ id: 'pro-arquitecto', type: 'mot', fr: 'l\'architecte', emoji: '📐', es: 'el arquitecto', accepte: ['la arquitecta', 'el arquitecto, la arquitecta'] }, 'la arquitecta'),
      ],
    },

    {
      id: 'u04-estudios',
      seance: 1,
      titre: 'Los estudios',
      sousTitre: 'En España, después de la ESO',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: '¿Somos diferentes?',
          lignes: [
            'En Espagne, après la **ESO** (*Educación Secundaria Obligatoria*), deux chemins :',
            '**dos años de bachillerato**, puis **la universidad** ;',
            'ou **un ciclo de formación profesional** (**la FP**), pour apprendre un métier.',
            'L\'affiche *Diseña tu futuro* (ministère espagnol de l\'Éducation, 2012) fait connaître la **FP** aux jeunes.',
          ],
        },
        {
          type: 'vocabulaire',
          titre: 'Para hablar de los estudios',
          mots: [
            { es: 'el bachillerato', fr: 'les deux années avant l\'université (≈ le lycée)' },
            { es: 'la universidad', fr: 'l\'université', emoji: '🎓' },
            { es: 'la formación profesional (la FP)', fr: 'la formation professionnelle' },
            { es: 'la carrera', fr: 'les études (supérieures)' },
            { es: 'la asignatura', fr: 'la matière' },
            { es: 'el boletín de notas', fr: 'le bulletin de notes', emoji: '📋' },
            { es: 'sacar buenas / malas notas', fr: 'avoir de bonnes / mauvaises notes' },
            { es: 'el orientador, la orientadora', fr: 'le conseiller, la conseillère d\'orientation' },
            { es: 'aconsejar', fr: 'conseiller' },
            { es: 'las ciencias me cuestan un poco', fr: 'je trouve les sciences difficiles' },
          ],
        },
        {
          type: 'regle',
          titre: 'La fiche d\'Adrián (p. 64)',
          lignes: [
            '*Gustos* : ce qu\'il aime · *Asignaturas que le van mejor* : ses meilleures matières · *Carácter* : son caractère · *Cómo se imagina el futuro* : l\'avenir qu\'il imagine.',
          ],
        },
      ],
      items: [
        {
          id: 'est-eso', type: 'choix', consigne: '¿Somos diferentes?', phrase: '¿Qué es la ESO?',
          options: ['la Educación Secundaria Obligatoria', 'un examen al final del bachillerato', 'una escuela de formación profesional'],
          es: 'la Educación Secundaria Obligatoria', explication: 'La ESO : l\'enseignement secondaire obligatoire, en Espagne.',
        },
        {
          id: 'est-despues', type: 'choix', consigne: '¿Somos diferentes?', phrase: 'En España, después de la ESO, se puede…',
          options: ['hacer el bachillerato y luego ir a la universidad, o hacer un ciclo de FP', 'hacer el bachillerato, pero nunca un ciclo de formación profesional', 'ir directamente a la universidad, sin bachillerato ni FP'],
          es: 'hacer el bachillerato y luego ir a la universidad, o hacer un ciclo de FP',
          explication: 'Deux chemins : le bachillerato puis l\'université, ou un cycle de formation professionnelle.',
        },
        {
          id: 'est-campana', type: 'choix', consigne: 'L\'affiche de la page 64', phrase: '« Diseña tu futuro »: ¿cuál es el objetivo de la campaña?',
          options: ['animar a los jóvenes a hacer una formación profesional', 'vender ropa de trabajo', 'pedir a los jóvenes que dejen de estudiar'],
          es: 'animar a los jóvenes a hacer una formación profesional', explication: 'Les initiales FP : la campagne fait connaître la formation professionnelle.',
        },
        { id: 'est-fp', type: 'mot', fr: 'la formation professionnelle', es: 'la formación profesional', accepte: ['la FP'] },
        { id: 'est-universidad', type: 'mot', fr: 'l\'université', emoji: '🎓', es: 'la universidad' },
        {
          id: 'est-carrera', type: 'trou', consigne: 'Complète avec le mot du texte de Hugo pour « les études » :',
          phrase: 'Quiere ir a la universidad y hacer una ___ de medicina.', es: 'carrera',
          explication: 'Hacer una carrera : faire des études (supérieures).',
        },
        { id: 'est-asignatura', type: 'mot', fr: 'la matière (scolaire)', es: 'la asignatura', accepte: ['la materia'] },
        { id: 'est-boletin', type: 'mot', fr: 'le bulletin de notes', emoji: '📋', es: 'el boletín de notas', accepte: ['el boletín'] },
        {
          id: 'est-buenas', type: 'mot', fr: 'avoir de bonnes notes', es: 'sacar buenas notas',
          pieges: [{ si: 'tener buenas notas', resultat: 'presque', message: 'Tener buenas notas se dit aussi ; l\'expression du livre : sacar buenas notas.' }],
        },
        {
          id: 'est-malas', type: 'mot', fr: 'avoir de mauvaises notes', es: 'sacar malas notas',
          pieges: [{ si: 'tener malas notas', resultat: 'presque', message: 'Tener malas notas se dit aussi ; l\'expression du livre : sacar malas notas.' }],
        },
        metier({ id: 'est-orientador', type: 'mot', fr: 'le conseiller, la conseillère d\'orientation', es: 'el orientador', accepte: ['la orientadora', 'el orientador, la orientadora'] }, 'la orientadora'),
        { id: 'est-aconsejar', type: 'mot', fr: 'conseiller (donner un conseil)', es: 'aconsejar' },
        {
          id: 'est-cuestan', type: 'trou', verbe: 'costar', phrase: 'Las ciencias me ___ un poco: prefiero las lenguas.', es: 'cuestan',
          explication: 'Me cuestan : je les trouve difficiles. Costar diphtongue : o → ue.',
          pieges: [
            { si: 'costan', message: 'Costar diphtongue : o → ue. Las ciencias me cuestan.' },
            { si: 'cuesta', message: 'Las ciencias est un pluriel : me cuestan.' },
          ],
        },
        {
          id: 'est-adrian', type: 'choix', consigne: 'La fiche d\'Adrián (p. 64)',
          phrase: 'A Adrián le gusta leer, escribir y hablar de la actualidad; es abierto y quiere viajar. ¿Qué profesión le aconsejas?',
          options: ['periodista', 'fontanero', 'maquillador'], es: 'periodista',
          explication: 'Lire, écrire, l\'actualité, les langues, rencontrer des gens, voyager : journaliste.',
        },
      ],
    },

    {
      id: 'u04-ya',
      seance: 1,
      titre: 'Ya, todavía no',
      sousTitre: 'Déjà, pas encore',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Ya / todavía no (p. 64 et 69)',
          lignes: [
            '**ya** = déjà : l\'action attendue a eu lieu. *Ya sé lo que voy a estudiar.*',
            '**todavía no** = pas encore : elle n\'a pas encore eu lieu. *Todavía no sé lo que voy a estudiar.*',
            'Pour en parler : *¿Ya has elegido? — Todavía no, no tengo ni idea.*',
            'Avec le passé composé : *Germán ya ha desayunado, pero todavía no ha salido de casa.*',
          ],
        },
        {
          type: 'regle',
          titre: 'Déjà, une fois dans sa vie : alguna vez',
          lignes: ['*¿Has estado alguna vez en Madrid?* : Tu es déjà allé à Madrid ?'],
        },
        {
          type: 'piege',
          lignes: ['**ya no** = ne… plus (*ya no estudia* : il n\'étudie plus). Pas encore : **todavía no**.'],
        },
      ],
      items: [
        {
          id: 'ya-sabes', type: 'trou', consigne: YA, phrase: '— ¿___ sabes qué vas a estudiar? — Sí: enfermería.', es: 'ya',
          explication: 'Elle le sait déjà : ¿ya sabes…?',
        },
        {
          id: 'ya-idea', type: 'trou', consigne: YA, phrase: '— ¿Sabes qué quieres estudiar? — ___, no tengo ni idea.', es: 'todavía no',
          explication: 'Pas encore : todavía no.',
          pieges: [{ si: 'ya no', message: 'Ya no = ne… plus. Pas encore : todavía no.' }],
        },
        {
          id: 'ya-desayuno', type: 'trou', consigne: YA, phrase: 'Germán ___ ha desayunado: ¡qué rico estaba el chocolate!', es: 'ya',
          explication: 'Le petit-déjeuner a eu lieu : ya ha desayunado.',
        },
        {
          id: 'ya-estudiado', type: 'trou', consigne: YA, phrase: 'Mañana tengo examen y ___ he estudiado: ¡qué desastre!', es: 'todavía no',
          explication: 'Il n\'a pas encore étudié : todavía no.',
          pieges: [{ si: 'ya no', message: 'Ya no = ne… plus. Pas encore : todavía no.' }],
        },
        {
          id: 'ya-instituto', type: 'trou', consigne: YA, phrase: 'Germán ya ha salido de casa, pero ___ ha llegado al instituto.', es: 'todavía no',
          explication: 'Déjà parti, pas encore arrivé : ya…, pero todavía no.',
          pieges: [{ si: 'ya no', message: 'Ya no = ne… plus. Pas encore : todavía no.' }],
        },
        {
          id: 'ya-alguna', type: 'trou', consigne: 'Complète (« déjà », une fois dans sa vie) :', phrase: '¿Has estado ___ vez en Madrid?', es: 'alguna',
          explication: 'Alguna vez : déjà, au moins une fois.',
        },
        {
          id: 'ya-sens', type: 'choix', consigne: 'Que veut dire… ?', phrase: 'Todavía no he decidido mi futuro.',
          options: ['Je n\'ai pas encore décidé de mon avenir.', 'Je ne décide plus de mon avenir.', 'J\'ai déjà décidé de mon avenir.'],
          es: 'Je n\'ai pas encore décidé de mon avenir.', explication: 'Todavía no : pas encore.',
        },
        {
          id: 'ya-churros', type: 'choix', consigne: DIRE, phrase: '« Tu as déjà mangé des churros ? »',
          options: ['¿Has comido churros alguna vez?', '¿Todavía no has comido churros?', '¿Ya no comes churros?'],
          es: '¿Has comido churros alguna vez?', explication: 'Déjà, une fois dans ta vie : alguna vez.',
        },
        {
          id: 'ya-ordre', type: 'ordre', consigne: ORDRE, fr: 'Moi, je ne sais pas encore ce que je veux devenir.',
          mots: ['yo', 'todavía', 'no', 'sé', 'qué', 'quiero', 'ser'], es: 'Yo todavía no sé qué quiero ser.',
          accepte: ['Yo no sé todavía qué quiero ser.'],
        },
        {
          id: 'ya-trans', type: 'transformer', consigne: 'Réponds « pas encore » par une phrase complète, avec todavía no :', de: '¿Ya has elegido tu profesión?',
          es: 'Todavía no he elegido mi profesión.',
          accepte: ['No, todavía no he elegido mi profesión.', 'Todavía no la he elegido.', 'No, todavía no la he elegido.', 'No he elegido todavía mi profesión.', 'No, no he elegido todavía mi profesión.'],
          explication: 'Todavía no + le verbe : todavía no he elegido.',
        },
      ],
    },

    // ═══ Séance 2 — Banco de recursos : yo no sirvo para estudiar ══════════

    {
      id: 'u04-hugo',
      seance: 2,
      titre: 'Yo no sirvo para estudiar',
      sousTitre: 'Lire : l\'histoire de Hugo (p. 65)',
      duree: 5,
      fiche: [
        {
          type: 'regle',
          titre: 'L\'histoire, en cinq temps',
          lignes: [
            'Celui qui raconte : **un frère ou une sœur** de Hugo, qui l\'appelle *mi hermano*. Un extrait du roman d\'Emili Teixidor *Un aire que mata* (1991) : relis-le dans ton livre.',
            '1. Le **boletín de notas** de Hugo : un **zéro en langue**, un **deux en maths**. Le **père** est hors de lui (*lo saca de quicio*).',
            '2. La **mère**, **conciliante** : *a lo mejor*, Hugo ne veut pas faire d\'études longues (*una carrera*) ; tout le monde n\'a pas à être médecin ou avocat.',
            '3. Hugo, **triste**, réfléchit : il n\'est **pas fait pour les études** (*no sirvo para estudiar*).',
            '4. Ce qu\'il aimerait faire : **mécanicien**.',
            '5. La réponse : il faudra **quand même étudier un peu** pour **devenir un bon mécanicien** (*llegar a ser*).',
          ],
        },
        {
          type: 'vocabulaire',
          titre: '¡Ayuda!',
          mots: [
            { es: 'a lo mejor', fr: 'peut-être' },
            { es: 'la carrera', fr: '(ici) les études' },
            { es: 'llevar', fr: 'porter, apporter (le bulletin à la maison)' },
            { es: 'antes de / después de', fr: 'avant de / après' },
            { es: 'sacar de quicio', fr: 'mettre hors de soi' },
            { es: 'a propósito', fr: 'exprès' },
            { es: '¡Qué desastre!', fr: 'Quel désastre !' },
            { es: 'conciliador, conciliadora', fr: 'conciliant, conciliante' },
            { es: 'servir para', fr: 'être fait pour' },
          ],
        },
      ],
      items: [
        {
          id: 'hug-narrador', type: 'choix', consigne: LECTURA, phrase: '¿Quién cuenta la historia?',
          options: ['un hermano o una hermana de Hugo', 'Hugo', 'la madre de Hugo'], es: 'un hermano o una hermana de Hugo',
          explication: 'Le narrateur appelle Hugo « mi hermano » : c\'est son frère ou sa sœur, le texte ne dit pas lequel.',
        },
        {
          id: 'hug-notas', type: 'choix', consigne: LECTURA, phrase: '¿Qué notas saca Hugo?',
          options: ['un cero en lengua y un dos en matemáticas', 'un diez en lengua y un dos en matemáticas', 'buenas notas en todas las asignaturas'],
          es: 'un cero en lengua y un dos en matemáticas', explication: 'Un zéro en langue, un deux en maths.',
        },
        {
          id: 'hug-padre', type: 'choix', consigne: LECTURA, phrase: '¿Cómo reacciona el padre?',
          options: ['se enfada: las notas lo sacan de quicio', 'lo felicita', 'no dice nada'], es: 'se enfada: las notas lo sacan de quicio',
          explication: 'Le bulletin le met hors de lui.',
        },
        {
          id: 'hug-madre', type: 'choix', consigne: LECTURA, phrase: '¿Qué dice la madre?',
          options: ['que quizás a Hugo no le interesan los estudios largos', 'que Hugo tiene que ser médico', 'que Hugo no sirve para nada'],
          es: 'que quizás a Hugo no le interesan los estudios largos',
          explication: 'Elle est conciliante : tout le monde n\'a pas à être médecin ou avocat.',
        },
        {
          id: 'hug-hugo', type: 'choix', consigne: LECTURA, phrase: '¿Qué piensa Hugo?',
          options: ['que no sirve para estudiar', 'que es el mejor de la clase', 'que quiere ser abogado'], es: 'que no sirve para estudiar',
          explication: 'Triste, il pense qu\'il n\'est pas fait pour les études.',
        },
        {
          id: 'hug-oficio', type: 'choix', consigne: LECTURA, phrase: '¿Qué le gustaría ser a Hugo?',
          options: ['mecánico', 'médico', 'abogado'], es: 'mecánico', explication: 'Mecánico : mécanicien.',
        },
        {
          id: 'hug-final', type: 'choix', consigne: LECTURA, phrase: '¿Qué le contestan al final?',
          options: ['que tendrá que estudiar un poco para llegar a ser un buen mecánico', 'que no necesita estudiar para ser mecánico', 'que tiene que ser médico'],
          es: 'que tendrá que estudiar un poco para llegar a ser un buen mecánico', explication: 'Même pour être mécanicien, il faudra étudier un peu.',
        },
        {
          id: 'hug-orden', type: 'ordre', consigne: 'Remets l\'histoire de Hugo dans l\'ordre :',
          mots: ['El padre ve las notas y se enfada.', 'La madre defiende a Hugo.', 'Hugo dice que no sirve para estudiar.', 'Quiere ser mecánico, pero tendrá que estudiar un poco.'],
          es: 'El padre ve las notas y se enfada. La madre defiende a Hugo. Hugo dice que no sirve para estudiar. Quiere ser mecánico, pero tendrá que estudiar un poco.',
        },
        {
          id: 'hug-sirvo', type: 'trou', verbe: 'servir', phrase: 'Hugo piensa: «(Yo) no ___ para estudiar».', es: 'sirvo',
          explication: 'No sirvo para estudiar : je ne suis pas fait pour les études.',
          pieges: [
            { si: 'servo', message: 'Servir change de voyelle : sirvo, sirves, sirve…' },
            { si: 'sirve', message: 'C\'est Hugo qui parle de lui : yo sirvo.' },
          ],
        },
        { id: 'hug-alomejor', type: 'mot', fr: 'peut-être', es: 'a lo mejor', accepte: ['quizás', 'quizá', 'tal vez'] },
        { id: 'hug-quicio', type: 'mot', fr: 'mettre hors de soi', es: 'sacar de quicio' },
        { id: 'hug-proposito', type: 'mot', fr: 'exprès', es: 'a propósito' },
        { id: 'hug-conciliador', type: 'adjectif', fr: 'conciliant', es: 'conciliador', fem: 'conciliadora' },
      ],
    },

    {
      id: 'u04-devenir',
      seance: 2,
      titre: 'Llegar a ser',
      sousTitre: 'Les équivalents de « devenir »',
      duree: 3,
      fiche: [
        {
          type: 'regle',
          titre: 'Devenir (p. 65 et 69)',
          lignes: [
            '**llegar a ser** + nom : *Hugo quiere llegar a ser mecánico.*',
            '**convertirse en** + nom : *Su afición se ha convertido en su profesión.*',
            '**Convertirse** diphtongue (e → ie) : *me convierto, te conviertes, se convierte…*',
          ],
        },
        {
          type: 'piege',
          lignes: ['N\'oublie pas les petits mots : llegar **a** ser, convertirse **en**.'],
        },
      ],
      items: [
        {
          id: 'dev-a', type: 'trou', consigne: 'Complète avec le petit mot qui manque :', phrase: 'Mi hermana estudia mucho: quiere llegar ___ ser ingeniera.', es: 'a',
          explication: 'Llegar a ser.',
        },
        {
          id: 'dev-en', type: 'trou', consigne: 'Complète avec le petit mot qui manque :', phrase: 'Con los años, su afición a la cocina se ha convertido ___ una profesión.', es: 'en',
          explication: 'Convertirse en.',
        },
        {
          id: 'dev-convierte', type: 'trou', verbe: 'convertirse', consigne: 'Complète avec convertirse au présent :', phrase: 'Poco a poco, el pequeño taller se ___ en una gran empresa.', es: 'convierte',
          explication: 'Convertirse diphtongue : se convierte.',
          pieges: [{ si: 'converte', message: 'Convertirse diphtongue : e → ie. Se convierte.' }],
        },
        {
          id: 'dev-medico', type: 'ordre', consigne: ORDRE, fr: 'J\'aimerais devenir un bon médecin.',
          mots: ['me', 'gustaría', 'llegar', 'a', 'ser', 'un', 'buen', 'médico'], es: 'Me gustaría llegar a ser un buen médico.',
        },
        {
          id: 'dev-periodista', type: 'ordre', consigne: ORDRE, fr: 'Elle est devenue une grande journaliste.',
          mots: ['se', 'ha', 'convertido', 'en', 'una', 'gran', 'periodista'], es: 'Se ha convertido en una gran periodista.',
        },
        {
          id: 'dev-choix', type: 'choix', consigne: 'Choisis :', phrase: 'Mi prima quiere ___ arquitecta.',
          options: ['llegar a ser', 'llegar ser', 'convertir'], es: 'llegar a ser', explication: 'Llegar a ser, avec le petit a.',
        },
      ],
    },

    {
      id: 'u04-escribir-hugo',
      seance: 2,
      titre: 'Hugo y sus padres',
      sousTitre: 'Écrire : raconter, puis réagir',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour raconter et réagir',
          lignes: [
            '**Raconter**, au présent : *Hugo saca malas notas. Su padre se enfada…*',
            '**Donner ton avis** : *Creo que… · Me parece que… · Para mí, …*',
            '**Imaginer la suite** : *A lo mejor sus padres lo dejarán ser mecánico.*',
          ],
        },
      ],
      items: [
        {
          id: 'esc-hugo', type: 'decrire', sujet: 'Hugo y sus padres', emoji: '📋',
          indices: ['el boletín de notas', 'saca malas notas', 'su padre se enfada', 'su madre es conciliadora', 'no sirve para estudiar', 'quiere ser mecánico', 'Creo que…', 'Me parece que…', 'a lo mejor', 'llegar a ser'],
          consigne: 'Raconte en espagnol ce qui arrive à Hugo (trois ou quatre phrases), puis donne ton avis sur la réaction de ses parents. ¿Crees que lo dejarán ser mecánico?',
          titreModele: 'Un exemple',
          modele: 'Hugo saca muy malas notas: un cero en lengua y un dos en matemáticas. Su padre se enfada mucho, pero su madre es conciliadora: dice que no todos tienen que ser médicos o abogados. Hugo está triste, piensa que no sirve para estudiar y dice que quiere ser mecánico. Me parece que el padre es un poco duro. Creo que sus padres lo dejarán ser mecánico, pero tendrá que estudiar un poco para llegar a ser un buen mecánico.',
          criteres: [
            { id: 'historia', texte: 'L\'histoire dans l\'ordre : les mauvaises notes, la colère du père, la mère conciliante, Hugo qui veut être mécanicien' },
            { id: 'opinion', texte: 'Un avis sur la réaction des parents, avec Creo que…, Me parece que… ou Para mí…' },
            { id: 'futuro', texte: 'Une réponse à « ¿Crees que lo dejarán ser mecánico? », avec un futur (lo dejarán, tendrá que…) ou a lo mejor' },
          ],
        },
      ],
    },

    // ═══ Séance 3 — Mi gramática : el futuro y el condicional ══════════════

    {
      id: 'u04-futuro',
      seance: 3,
      titre: 'El futuro',
      sousTitre: 'Ce qui arrivera',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Le futur',
          lignes: [
            'L\'**infinitif** + **é, ás, á, emos, éis, án**, pour tous les verbes :',
            '*trabajaré, trabajarás, trabajará, trabajaremos, trabajaréis, trabajarán* · *comeré* · *viviré*',
            'Toutes les terminaisons ont un accent, sauf *-emos*.',
          ],
        },
        {
          type: 'regle',
          titre: 'Les irréguliers : le radical change (le même qu\'au conditionnel)',
          lignes: [
            '**decir** → dir- · **hacer** → har- · **poder** → podr- · **poner** → pondr- · **querer** → querr-',
            '**saber** → sabr- · **venir** → vendr- · **haber** → habr- · **tener** → tendr- · **salir** → saldr-',
            '*Haré un ciclo de FP. · Tendrás tu propio dinero.*',
          ],
        },
      ],
      items: [
        { id: 'fut-trabajar', type: 'trou', verbe: 'trabajar', consigne: 'Complète avec trabajar au futur :', phrase: 'El año que viene, mi hermano ___ en un taller.', es: 'trabajará', explication: 'Trabajar + á : trabajará.' },
        { id: 'fut-ser', type: 'trou', verbe: 'ser', consigne: 'Complète avec ser au futur :', phrase: 'De mayor, (yo) ___ cocinero.', es: 'seré', explication: 'Ser + é : seré.' },
        { id: 'fut-vivir', type: 'trou', verbe: 'vivir', consigne: 'Complète avec vivir au futur :', phrase: 'En el futuro, (nosotros) ___ en España.', es: 'viviremos', explication: 'Vivir + emos : viviremos.' },
        {
          id: 'fut-hacer', type: 'trou', verbe: 'hacer', consigne: 'Complète avec hacer au futur :', phrase: 'Después del collège, (yo) ___ un ciclo de formación profesional.', es: 'haré',
          explication: 'Hacer → har- : haré.', pieges: [{ si: 'haceré', message: 'Hacer est irrégulier au futur : har-. Haré.' }],
        },
        {
          id: 'fut-tener', type: 'trou', verbe: 'tener', consigne: 'Complète avec tener au futur :', phrase: 'Con este trabajo, (tú) ___ tu propio dinero.', es: 'tendrás',
          explication: 'Tener → tendr- : tendrás.', pieges: [{ si: 'tenerás', message: 'Tener est irrégulier au futur : tendr-. Tendrás.' }],
        },
        {
          id: 'fut-poder', type: 'trou', verbe: 'poder', consigne: 'Complète avec poder au futur :', phrase: 'Con un buen diploma, (vosotros) ___ trabajar en el extranjero.', es: 'podréis',
          explication: 'Poder → podr- : podréis.', pieges: [{ si: 'poderéis', message: 'Poder est irrégulier au futur : podr-. Podréis.' }],
        },
        {
          id: 'fut-salir', type: 'trou', verbe: 'salir', consigne: 'Complète avec salir au futur :', phrase: 'Mañana (nosotros) ___ de casa a las ocho.', es: 'saldremos',
          explication: 'Salir → saldr- : saldremos.', pieges: [{ si: 'saliremos', message: 'Salir est irrégulier au futur : saldr-. Saldremos.' }],
        },
        {
          id: 'fut-decir', type: 'trou', verbe: 'decir', consigne: 'Complète avec decir au futur :', phrase: 'Esta noche, Hugo les ___ la verdad a sus padres.', es: 'dirá',
          explication: 'Decir → dir- : dirá.', pieges: [{ si: 'decirá', message: 'Decir est irrégulier au futur : dir-. Dirá.' }],
        },
        {
          id: 'fut-venir', type: 'trou', verbe: 'venir', consigne: 'Complète avec venir au futur :', phrase: 'El verano que viene, mis primos ___ a vernos.', es: 'vendrán',
          explication: 'Venir → vendr- : vendrán.', pieges: [{ si: 'venirán', message: 'Venir est irrégulier au futur : vendr-. Vendrán.' }],
        },
        {
          id: 'fut-saber', type: 'trou', verbe: 'saber', consigne: 'Complète avec saber au futur :', phrase: 'Pronto (tú) ___ lo que quieres hacer.', es: 'sabrás',
          explication: 'Saber → sabr- : sabrás.', pieges: [{ si: 'saberás', message: 'Saber est irrégulier au futur : sabr-. Sabrás.' }],
        },
      ],
    },

    {
      id: 'u04-cuando',
      seance: 3,
      titre: 'Cuando sea mayor…',
      sousTitre: 'Cuando + subjonctif, pour l\'avenir',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Cuando + subjonctif (p. 68)',
          lignes: [
            'Pour parler de l\'**avenir** : **cuando** + **subjonctif présent** ; le verbe principal est au **futur**.',
            '*Cuando sea mayor, seré fotógrafo.* : Quand je serai grand, je serai photographe.',
          ],
        },
        {
          type: 'piege',
          lignes: ['En français : **quand + futur**. En espagnol : **cuando + subjonctif**, jamais cuando + futur.'],
        },
        {
          type: 'regle',
          titre: 'Rappel : le subjonctif présent',
          lignes: [
            '**-ar** → e : *termine, termines, termine…* · **-er, -ir** → a : *coma, comas… · viva, vivas…*',
            'Le radical vient du « yo » du présent : *tener* (tengo) → **tenga** · *hacer* (hago) → **haga** · *salir* (salgo) → **salga**.',
            'Irréguliers : **ser** → sea · **ir** → vaya.',
            'Orthographe : **llegar** → llegue ; devant **e**, le **g** devient **gu** pour garder le son [g].',
          ],
        },
      ],
      items: [
        {
          id: 'cua-sea', type: 'trou', verbe: 'ser', phrase: 'Cuando (yo) ___ mayor, seré médico.', es: 'sea',
          explication: 'Cuando + subjonctif : cuando sea mayor.',
          pieges: [
            { si: 'seré', message: 'Après cuando, pour l\'avenir : le subjonctif, pas le futur. Cuando sea…' },
            { si: 'soy', message: 'Soy, c\'est le présent. Pour l\'avenir : cuando sea.' },
          ],
        },
        {
          id: 'cua-termine', type: 'trou', verbe: 'terminar', phrase: 'Cuando (yo) ___ el collège, haré un ciclo de FP.', es: 'termine',
          explication: 'Terminar → termine.', pieges: [{ si: 'terminaré', message: 'Pas de futur après cuando : le subjonctif, termine.' }],
        },
        {
          id: 'cua-tenga', type: 'trou', verbe: 'tener', phrase: 'Cuando (yo) ___ dieciocho años, iré a la universidad.', es: 'tenga',
          explication: 'Tengo → tenga.', pieges: [{ si: 'tendré', message: 'Pas de futur après cuando : le subjonctif, tenga (de tengo).' }],
        },
        {
          id: 'cua-lleguen', type: 'trou', verbe: 'llegar', phrase: 'Cuando ___ los abuelos, comeremos juntos.', es: 'lleguen',
          explication: 'Llegar → lleguen : le u garde le son [g].',
          pieges: [
            { si: 'llegen', message: 'Devant e, il faut gu pour garder le son [g] : lleguen.' },
            { si: 'llegarán', message: 'Pas de futur après cuando : le subjonctif, lleguen.' },
          ],
        },
        {
          id: 'cua-trabajes', type: 'trou', verbe: 'trabajar', phrase: 'Cuando (tú) ___, tendrás tu propio dinero.', es: 'trabajes',
          explication: 'Trabajar → trabajes.', pieges: [{ si: 'trabajarás', message: 'Pas de futur après cuando : le subjonctif, trabajes.' }],
        },
        {
          id: 'cua-haga', type: 'trou', verbe: 'hacer', phrase: 'Cuando mi hermana ___ el bachillerato, vivirá en Madrid.', es: 'haga',
          explication: 'Hago → haga.', pieges: [{ si: 'hará', message: 'Pas de futur après cuando : le subjonctif, haga (de hago).' }],
        },
        {
          id: 'cua-futur', type: 'trou', verbe: 'trabajar', phrase: 'Cuando sea mayor, (yo) ___ en un hospital.', es: 'trabajaré',
          explication: 'Dans la principale : le futur.',
          pieges: [{ si: 'trabaje', message: 'Le subjonctif, c\'est après cuando. Dans la principale : le futur, trabajaré.' }],
        },
        {
          id: 'cua-salga', type: 'transformer', consigne: 'Relie les deux phrases avec cuando :', de: 'Saldré del instituto. Llamaré a mis padres.',
          es: 'Cuando salga del instituto, llamaré a mis padres.', accepte: ['Llamaré a mis padres cuando salga del instituto.'],
          explication: 'Saldré devient salga (de salgo) après cuando ; llamaré reste au futur.',
        },
        {
          id: 'cua-diploma', type: 'choix', consigne: DIRE, phrase: '« Quand j\'aurai mon diplôme, je chercherai du travail. »',
          options: ['Cuando tenga mi diploma, buscaré trabajo.', 'Cuando tendré mi diploma, buscaré trabajo.', 'Cuando tengo mi diploma, buscaré trabajo.'],
          es: 'Cuando tenga mi diploma, buscaré trabajo.', explication: 'Cuando + subjonctif (tenga), puis le futur (buscaré).',
        },
      ],
    },

    {
      id: 'u04-condicional',
      seance: 3,
      titre: 'El condicional',
      sousTitre: 'Imaginer, conseiller, demander',
      duree: 6,
      fiche: [
        {
          type: 'regle',
          titre: 'Le conditionnel (p. 68)',
          lignes: [
            'L\'**infinitif** + **ía, ías, ía, íamos, íais, ían** : *ayudaría, comerías, iría, viviríamos…*',
            'Les irréguliers ont **le même radical qu\'au futur** : *diría, haría, podría, pondría, querría, sabría, vendría, habría, tendría, saldría*.',
          ],
        },
        {
          type: 'regle',
          titre: 'À quoi il sert',
          lignes: [
            '**Imaginer** : *De mayor, me gustaría ser fotógrafo.*',
            '**Conseiller** : *Yo, en tu lugar, hablaría con la orientadora.*',
            '**Demander poliment** : *¿Podrías ayudarme?*',
            '**Nuancer** : *Yo diría que es una buena idea.*',
            '**Si fuera** + conditionnel, pour une situation imaginaire : *Si fuera fotógrafo, viajaría mucho.*',
            '**Réagir à un conseil** : *Me parece una buena idea porque… · No me parece una buena idea porque…*',
          ],
        },
        {
          type: 'piege',
          lignes: [
            'Futur : trabajar**é** (je travaillerai). Conditionnel : trabajar**ía** (je travaillerais).',
            'Jamais *si* + conditionnel : **si fuera**, pas *si sería*.',
          ],
        },
      ],
      items: [
        {
          id: 'cond-gustar', type: 'trou', verbe: 'gustar', consigne: 'Complète avec gustar au conditionnel :', phrase: 'De mayor, me ___ ser periodista.', es: 'gustaría',
          explication: 'Un souhait : me gustaría.', pieges: [{ si: 'gustará', message: 'Gustará, c\'est le futur. Pour un souhait : me gustaría.' }],
        },
        {
          id: 'cond-estudiar', type: 'trou', verbe: 'estudiar', consigne: 'Complète avec estudiar au conditionnel :', phrase: 'Yo, en tu lugar, ___ un poco más.', es: 'estudiaría',
          explication: 'Un conseil : le conditionnel.', pieges: [{ si: 'estudiaré', message: 'C\'est le futur. Pour conseiller : le conditionnel, estudiaría.' }],
        },
        {
          id: 'cond-hacer', type: 'trou', verbe: 'hacer', consigne: 'Complète avec hacer au conditionnel :', phrase: 'Yo, en tu lugar, ___ un ciclo de formación profesional.', es: 'haría',
          explication: 'Hacer → har- : haría.', pieges: [{ si: 'hacería', message: 'Hacer est irrégulier : har-. Haría.' }],
        },
        {
          id: 'cond-poder', type: 'trou', verbe: 'poder', consigne: 'Complète avec poder au conditionnel :', phrase: '¿___ (tú) ayudarme con los deberes, por favor?', es: 'podrías',
          explication: 'Demander poliment : ¿podrías…?', pieges: [{ si: 'poderías', message: 'Poder est irrégulier : podr-. Podrías.' }],
        },
        {
          id: 'cond-decir', type: 'trou', verbe: 'decir', consigne: 'Complète avec decir au conditionnel :', phrase: 'Yo ___ que es una buena idea.', es: 'diría',
          explication: 'Decir → dir- : diría.', pieges: [{ si: 'deciría', message: 'Decir est irrégulier : dir-. Diría.' }],
        },
        {
          id: 'cond-tener', type: 'trou', verbe: 'tener', consigne: 'Complète avec tener au conditionnel :', phrase: 'Con más tiempo, (nosotros) ___ mejores notas.', es: 'tendríamos',
          explication: 'Tener → tendr- : tendríamos.', pieges: [{ si: 'teneríamos', message: 'Tener est irrégulier : tendr-. Tendríamos.' }],
        },
        {
          id: 'cond-querer', type: 'trou', verbe: 'querer', consigne: 'Complète avec querer au conditionnel :', phrase: '(Yo) ___ ir a tu fiesta, pero tengo un examen.', es: 'querría',
          explication: 'Querer → querr- : querría, avec deux r.',
          pieges: [{ si: 'quería', resultat: 'presque', message: 'Quería (l\'imparfait) se dit aussi, mais on demande le conditionnel : querría, avec deux r.' }],
        },
        {
          id: 'cond-salir', type: 'trou', verbe: 'salir', consigne: 'Complète avec salir au conditionnel :', phrase: 'Con este frío, yo no ___ de casa.', es: 'saldría',
          explication: 'Salir → saldr- : saldría.', pieges: [{ si: 'saliría', message: 'Salir est irrégulier : saldr-. Saldría.' }],
        },
        {
          id: 'cond-si', type: 'trou', verbe: 'trabajar', consigne: 'Complète avec trabajar au conditionnel :', phrase: 'Si fuera fotógrafo, ___ para una revista.', es: 'trabajaría',
          explication: 'Si fuera…, puis le conditionnel.', pieges: [{ si: 'trabajaré', message: 'Après si fuera : le conditionnel, trabajaría.' }],
        },
        {
          id: 'cond-fuera', type: 'choix', consigne: 'Choisis :', phrase: 'Si ___ arquitecta, construiría casas ecológicas.',
          options: ['fuera', 'sería', 'soy'], es: 'fuera', explication: 'Si + fuera, puis le conditionnel : jamais si + conditionnel.',
        },
        {
          id: 'cond-sens', type: 'choix', consigne: 'À quoi sert le conditionnel ici ?', phrase: 'Yo, en tu lugar, hablaría con la orientadora.',
          options: ['à donner un conseil', 'à raconter le passé', 'à donner un ordre'], es: 'à donner un conseil',
          explication: 'Yo, en tu lugar… : un conseil.',
        },
        {
          id: 'cond-trad', type: 'choix', consigne: DIRE, phrase: '« Je travaillerais »',
          options: ['trabajaría', 'trabajaré', 'trabajaba'], es: 'trabajaría', explication: 'Trabajaré : je travaillerai. Trabajaba : je travaillais.',
        },
        {
          id: 'cond-ordre', type: 'ordre', consigne: ORDRE, fr: 'Après le collège, tu pourrais être cuisinier.',
          mots: ['después', 'del', 'collège', 'podrías', 'ser', 'cocinero'], es: 'Después del collège, podrías ser cocinero.',
          accepte: ['Podrías ser cocinero después del collège.'],
        },
        {
          id: 'cond-reaccion', type: 'ordre', consigne: ORDRE, fr: 'Ça me paraît une bonne idée, parce que j\'aime cuisiner.',
          mots: ['me', 'parece', 'una', 'buena', 'idea', 'porque', 'me', 'gusta', 'cocinar'], es: 'Me parece una buena idea porque me gusta cocinar.',
        },
      ],
    },

    {
      id: 'u04-escribir-proyecto',
      seance: 3,
      titre: 'Mi proyecto',
      sousTitre: 'Écrire : présenter son projet',
      duree: 4,
      fiche: [
        {
          type: 'regle',
          titre: 'Pour présenter ton projet',
          lignes: [
            '**Où tu en es** : *Yo ya lo sé. · Yo todavía no lo sé.*',
            '**Ce que tu feras** : *Cuando termine el collège, iré al lycée / haré…*',
            '**Ce que tu aimerais** : *Me gustaría ser… porque me gusta…*',
            '**Devenir** : *Quiero llegar a ser un buen…*',
          ],
        },
      ],
      items: [
        {
          id: 'esc-proyecto', type: 'decrire', sujet: '¿Qué te gustaría hacer después del collège?', emoji: '🎓',
          indices: ['Yo ya lo sé / Yo todavía no lo sé', 'Cuando termine el collège, …', 'Cuando sea mayor, …', 'iré, haré, estudiaré', 'me gustaría ser…', 'porque me gusta…', 'llegar a ser'],
          consigne: 'Présente ton projet en quatre ou cinq phrases : dis si tu sais déjà ce que tu veux faire (ya, todavía no), ce que tu feras après le collège (cuando + subjonctif, puis le futur), et le métier que tu aimerais faire, avec une raison (me gustaría, llegar a ser).',
          titreModele: 'Un exemple',
          modele: 'Yo ya lo sé: me gustaría ser periodista, porque me gusta escribir, leer y hablar de la actualidad. Cuando termine el collège, iré al lycée y después estudiaré en la universidad. Las lenguas me van bien, y cuando sea mayor, viajaré por todo el mundo para escribir artículos. Es una carrera larga, pero quiero llegar a ser un buen periodista.',
          criteres: [
            { id: 'yatodavia', texte: 'Où il en est, avec ya ou todavía no : Yo ya lo sé, Todavía no lo sé…' },
            { id: 'cuando', texte: 'Cuando + subjonctif, suivi d\'un futur (iré, haré…) ou d\'un conditionnel (me gustaría…) : Cuando termine el collège, iré…' },
            { id: 'condicional', texte: 'Le métier souhaité au conditionnel (me gustaría ser…), avec une raison (porque…)' },
            { id: 'devenir', texte: 'Llegar a ser ou convertirse en' },
          ],
        },
      ],
    },
  ],

  // ── Le contrôle blanc ───────────────────────────────────────────────────
  interro: {
    duree: 8,
    tirage: [
      { etape: 'u04-profesiones', nombre: 3 },
      { etape: 'u04-estudios', nombre: 2 },
      { etape: 'u04-ya', nombre: 2 },
      { etape: 'u04-hugo', nombre: 2 },
      { etape: 'u04-devenir', nombre: 1 },
      { etape: 'u04-futuro', nombre: 2 },
      { etape: 'u04-cuando', nombre: 2 },
      { etape: 'u04-condicional', nombre: 2 },
    ],
  },
};
