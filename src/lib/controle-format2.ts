// ---------------------------------------------------------------------------------------------
// Contrôles du format 2 sur la page construite (demande de changement n° 30, règles 2a à 2m vérifiables par une machine ;
// lot F1, tâche F1.2 ; src/lib/format2.ts). Appelés par controlerHtml (controle.ts) pour toute page au format 2 :
//  - FORMAT2-ECART : une ligne de l'encadré dont les marques divergent affiche sa ligne d'écart courte (texte exact, 25 mots
//    au plus, lien « Votre marque » compris, règle 2b), qui renvoie au tableau des notices (renvoiNotices : sur la page, ou
//    sur la page du voyant que le plan lie à celle-ci ; sinon échec, avec la raison), et une ligne sans écart n'en affiche pas.
//    Ligne saisie, sans voyant de la base (décision du 16/11/2026) : le lien mène à la phrase des notices de cette ligne, dans
//    le bloc « Notices » (#da-notices-ligne-<n>), qui porte le texte exact de son groupe (numéros de ligne compris) et, dessous,
//    l'écart entre marques de la ligne en entier ; aucune ancre ni aucun écart de ce bloc pour une autre ligne ;
//  - FORMAT2-REPONSE : la réponse directe d'une page informative est en tête de l'encadré, au texte exact (règle 2c) ;
//  - FORMAT2-PROVENANCE : le bloc « Notices / Base du coût » suit la ligne de transparence et donne la phrase des sources de
//    chaque ligne (règle 2b) ;
//  - FORMAT2-ILLUSTRATION : une seule illustration, juste après ce bloc (règle 2i et précision du 15/11), dessin nommé
//    (role="img", texte alternatif) et légende terminée par « Illustration decodauto. » ;
//  - FORMAT2-REPERE : chaque repère du verdict suit immédiatement un H2 du texte rédigé et porte le verdict d'une ligne de
//    l'encadré (règle 2d) ;
//  - FORMAT2-REPLIE : chaque extrait cité du tableau des notices est dans une partie dépliable, au libellé unique sur la
//    page (règle 2f) ; « Sources » est repliée (details fermé) et son résumé donne leur nombre (règle 2g) ;
//  - FORMAT2-METHODE : ni « Verdict(s) retenu(s) », ni « consigne(s) retenue(s) », ni le mot « édition », ni une page écrite à la main (« p. 13 ») dans le texte
//    rédigé, hors citation (règle 2d) ;
//  - FORMAT2-ARBRE : dans chaque arbre de décision, chaque verdict cité est une pastille (forme, gravité et libellé d'une
//    ligne de l'encadré) qui termine une réponse,
//    jamais un libellé écrit hors pastille (F1.3c) ;
//  - FORMAT2-ARBRE-PLACE : sur une page panne, l'arbre de décision (ou les étapes d'un tutoriel) est dans la première ou
//    la deuxième partie du texte rédigé ; dans la deuxième, la première est un seul paragraphe (demande n° 32 ; F1.4) ;
//  - FORMAT2-PARAGRAPHES : un paragraphe du texte rédigé a trois phrases au plus (règle 2e ; F1.4), pages du socle comprises ;
//  - FORMAT2-SOMMAIRE : dès SOMMAIRE_MIN_H2 titres H2 dans le texte rédigé, un sommaire « Sur cette page » qui mène à
//    chacun d'eux, sans lien vers une ancre absente (règle 2h).
// Les mesures de hauteur (2a, 2i : premier écran, trois écrans) se font à la porte, avec un navigateur (conception, §5).
// Module sans dépendance à l'exécution autre que cheerio : testé sans installation (tests/format2.test.ts).
// ---------------------------------------------------------------------------------------------
import { DOSSIER_ILLUSTRATIONS_SERVIES } from './images-fichiers.ts';
import * as cheerio from 'cheerio';
import { normaliserTexte } from './empreinte.ts';
import { ECART_COURT_MAX_MOTS, FORMAT2, SOMMAIRE_MIN_H2, groupesNotices, motsDe, phraseNotices, type RenvoiNotices } from './format2.ts';
import type { LigneResolue } from './calcul.ts';
import { GRILLE_VERDICTS } from '../schemas/grille.ts';
import { ancreNoticesLigne, graviteDuVerdict } from './composants.ts';
import type { Verdict } from '../schemas/listes.ts';

export interface ConstatFormat2 {
  regle: string;
  gravite: 'erreur';
  message: string;
  fichier?: string | undefined;
}
const erreur = (regle: string, message: string, fichier?: string): ConstatFormat2 => ({ regle, gravite: 'erreur', message, fichier });

/** Phrases des sources de chaque ligne (composants.ts, phraseSources), dans l'ordre de l'encadré. */
/**
 * `renvois` : pour chaque ligne de l'encadré, le renvoi attendu de sa ligne d'écart (renvoiNotices, calculé depuis la base et
 * le plan) : au tableau des notices pour une ligne de la base, à sa phrase « Notices » pour une ligne saisie ; undefined pour
 * une ligne sans écart. Absent : le renvoi n'est pas vérifié (tests).
 */
export function controlerFormat2(
  html: string,
  fichier: string,
  lignes: readonly LigneResolue[],
  phrases: readonly string[],
  reponseDirecte?: string,
  renvois?: readonly (RenvoiNotices | undefined)[],
): ConstatFormat2[] {
  const constats: ConstatFormat2[] = [];
  const $ = cheerio.load(html);
  const n = normaliserTexte;
  const texte = (el: ReturnType<typeof $>): string => el.text().replace(/\s+/g, ' ').trim();

  // Ligne d'écart courte (2b).
  const affichees = $('[data-encadre-decision]').first().find('[data-encadre-ligne]').toArray();
  if (affichees.length === lignes.length) {
    lignes.forEach((ligne, i) => {
      const ecart = $(affichees[i]).find('[data-ecart-court]');
      if (ligne.ecart_marques === undefined) {
        if (ecart.length > 0) constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : ligne d'écart affichée alors que les marques ne divergent pas`, fichier));
        return;
      }
      if (ecart.length !== 1 || ligne.ecart_court === undefined) {
        constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré (« ${ligne.situation.slice(0, 60)} ») : les marques divergent, la ligne d'écart courte (ecart_court) est attendue`, fichier));
        return;
      }
      const vue = ecart.clone();
      vue.find('.vh').remove();
      const mots = motsDe(texte(vue));
      if (!n(texte(vue)).includes(n(ligne.ecart_court))) constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : la ligne d'écart affiche « ${ligne.ecart_court} »`, fichier));
      if (mots > ECART_COURT_MAX_MOTS) constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : ligne d'écart de ${mots} mots, lien compris ; ${ECART_COURT_MAX_MOTS} au plus (règle 2b)`, fichier));
      // Renvoi au tableau des notices (revue de F1.3b) : le lien « Votre marque », vers la partie du voyant.
      const renvoi = renvois?.[i];
      if (renvoi === undefined) return;
      const liens = ecart.find('a[data-lien-notices]');
      if ('absent' in renvoi) {
        constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : la ligne d'écart ne peut pas renvoyer au tableau des notices (« ${FORMAT2.lienVotreMarque} ») : ${renvoi.absent}`, fichier));
        return;
      }
      // Ligne rattachée à la page outil (le voyant STOP, demande n° 23) : pas de tableau, donc aucun lien.
      if ('aucun' in renvoi) {
        if (liens.length > 0) constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : lien « ${FORMAT2.lienVotreMarque} » affiché alors qu'aucun tableau ne peut le recevoir : ${renvoi.aucun}`, fichier));
        return;
      }
      if (liens.length !== 1 || liens.attr('href') !== renvoi.lien || n(texte(liens.first())) !== n(FORMAT2.lienVotreMarque)) {
        const vers = ligne.voyant === undefined ? 'à la phrase de ses notices, dans le bloc « Notices »,' : 'au tableau des notices';
        constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : la ligne d'écart renvoie ${vers} par un lien « ${FORMAT2.lienVotreMarque} » vers ${renvoi.lien}`, fichier));
        return;
      }
      const ancre = renvoi.lien.startsWith('#') ? renvoi.lien.slice(1) : undefined;
      if (ancre !== undefined && $(`[id="${ancre}"]`).length !== 1) {
        constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : le lien « ${FORMAT2.lienVotreMarque} » mène à #${ancre}, absent de la page`, fichier));
        return;
      }
      // Ligne saisie (décision du 16/11/2026) : l'ancre est dans le bloc « Notices », sur la phrase des notices du groupe de
      // cette ligne (texte exact, numéros de ligne compris), et l'écart entre marques de la ligne s'affiche en entier dessous,
      // dans le même élément.
      if (ancre === ancreNoticesLigne(i + 1)) {
        const cible = $(`[id="${ancre}"]`);
        const porteuse = cible.is('.provenance-ligne') ? cible : cible.closest('.provenance-ligne');
        const groupe = groupesNotices(phrases).find((g) => g.lignes.includes(i + 1));
        const phraseAffichee = porteuse.clone();
        phraseAffichee.find('.provenance-ecart').remove();
        if (cible.closest('[data-provenance]').length !== 1 || porteuse.length !== 1) {
          constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : l'ancre #${ancre} du lien « ${FORMAT2.lienVotreMarque} » n'est pas dans le bloc « Notices », sur une phrase des notices`, fichier));
          return;
        }
        if (groupe === undefined || n(texte(phraseAffichee)) !== n(groupe.texte)) {
          constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : l'ancre #${ancre} est sur « ${texte(phraseAffichee)} » au lieu de la phrase des notices de cette ligne (« ${groupe?.texte ?? ''} »)`, fichier));
        }
        const ecartAffiche = porteuse.find(`.provenance-ecart[data-ecart-ligne="${i + 1}"]`);
        if (ecartAffiche.length !== 1 || !n(texte(ecartAffiche)).includes(n(ligne.ecart_marques))) {
          constats.push(erreur('FORMAT2-ECART', `ligne ${i + 1} de l'encadré : sous sa phrase « Notices », l'écart entre marques de la ligne est attendu en entier (« ${ligne.ecart_marques} »)`, fichier));
        }
      }
    });
  }
  // Ancres et écarts du bloc « Notices » en trop (revue de la PR n° 73) : seulement pour une ligne saisie dont les marques
  // divergent ; jamais pour une ligne de la base, une ligne sans écart ou un rang absent de l'encadré.
  const saisieAvecEcart = (rang: number): boolean => {
    const l = lignes[rang - 1];
    return l !== undefined && l.voyant === undefined && l.ecart_marques !== undefined;
  };
  $('[id^="da-notices-ligne-"]').each((_, el) => {
    const rang = Number(/^da-notices-ligne-(\d+)$/.exec($(el).attr('id') ?? '')?.[1] ?? 'NaN');
    if (!saisieAvecEcart(rang)) constats.push(erreur('FORMAT2-ECART', `ancre #${$(el).attr('id')} en trop : seule une ligne saisie de l'encadré dont les marques divergent a une phrase « Notices » ciblée`, fichier));
  });
  $('[data-provenance] .provenance-ecart').each((_, el) => {
    const rang = Number($(el).attr('data-ecart-ligne') ?? 'NaN');
    if (!saisieAvecEcart(rang)) constats.push(erreur('FORMAT2-ECART', `écart entre marques du bloc « Notices » en trop (ligne ${$(el).attr('data-ecart-ligne') ?? '?'}) : seulement pour une ligne saisie dont les marques divergent`, fichier));
  });

  // Réponse directe d'une page informative (2c, F1.3b) : en tête de l'encadré, juste après la question et avant la première
  // situation, au texte exact du contenu ; aucune sur une page qui n'en déclare pas.
  const reponses = $('[data-reponse-directe]');
  if (reponseDirecte === undefined) {
    if (reponses.length > 0) constats.push(erreur('FORMAT2-REPONSE', 'réponse directe affichée alors que la page n\'en déclare pas (reponse_directe)', fichier));
  } else if (reponses.length !== 1) {
    constats.push(erreur('FORMAT2-REPONSE', `une réponse directe (data-reponse-directe) en tête de l'encadré ; trouvé : ${reponses.length}`, fichier));
  } else {
    const reponse = reponses.first();
    const place = reponse.parent().is('[data-encadre-decision]') && reponse.prev().is('h2') && reponse.next().find('[data-encadre-ligne]').length > 0;
    if (!place) constats.push(erreur('FORMAT2-REPONSE', 'la réponse directe est en tête de l\'encadré : juste après la question, avant la première situation (règle 2c)', fichier));
    if (n(texte(reponse)) !== n(reponseDirecte)) constats.push(erreur('FORMAT2-REPONSE', `la réponse directe affiche « ${reponseDirecte} »`, fichier));
  }

  // Bloc « Notices / Base du coût » (2b), juste après la ligne de transparence.
  const provenance = $('[data-provenance]');
  if (provenance.length !== 1) constats.push(erreur('FORMAT2-PROVENANCE', `un bloc « ${FORMAT2.notices} / ${FORMAT2.baseDuCout} » (data-provenance) sous l'encadré ; trouvé : ${provenance.length}`, fichier));
  else {
    if (!provenance.prev().is('[data-ligne-transparence]')) constats.push(erreur('FORMAT2-PROVENANCE', 'le bloc « Notices / Base du coût » suit immédiatement la ligne de transparence (charte graphique §4)', fichier));
    // La phrase « Notices » attribue chaque phrase des sources à ses lignes (« Lignes 1 et 2 : … ») : elle est comparée
    // en entier à celle que le modèle compose (format2.ts, phraseNotices), ce que R9-ENCADRE-SOURCES garantissait ligne par ligne.
    const attendue = phraseNotices(phrases);
    const notices = provenance.find('p').filter((_, p) => $(p).find('.provenance-libelle').first().text().trim() === FORMAT2.notices).first().clone();
    notices.find('.provenance-libelle, a, .provenance-ecart').remove();
    if (attendue !== '' && n(texte(notices)) !== n(attendue)) {
      constats.push(erreur('FORMAT2-PROVENANCE', `le bloc « Notices » affiche « ${texte(notices)} » au lieu de « ${attendue} » (phrase des sources de chaque ligne, avec ses numéros de ligne)`, fichier));
    }
  }

  // Illustration (2i), juste après le bloc « Notices / Base du coût ».
  const figures = $('figure[data-illustration]');
  if (figures.length !== 1) constats.push(erreur('FORMAT2-ILLUSTRATION', `une illustration (figure data-illustration) attendue au format 2 ; trouvé : ${figures.length}`, fichier));
  else {
    const figure = figures.first();
    const avant = provenance.length === 1 ? '[data-provenance]' : '[data-ligne-transparence]';
    // Page du registre des photos (demande de changement n° 42) : l'illustration ouvre le bloc du visuel (data-visuel), qui
    // suit le bloc « Notices / Base du coût » ; PHOTO-RENDU contrôle la photo qui la suit.
    const bloc = figure.parent().is('[data-visuel]') && figure.is(':first-child') ? figure.parent() : figure;
    if (!bloc.prev().is(avant)) constats.push(erreur('FORMAT2-ILLUSTRATION', "l'illustration suit immédiatement le bloc « Notices / Base du coût » (règle 2i, précision du 15/11)", fichier));
    // Dessin posé dans la page, nommé ; ou, sur une page du pilote des images en fichiers (demande de changement n° 43 ;
    // IMAGES-FICHIERS-RENDU dit quelles pages), image du fichier servi, nommée, largeur et hauteur posées.
    const dessin = figure.children('svg, img').first();
    const nomme = dessin.is('svg')
      ? dessin.attr('role') === 'img' && (dessin.attr('aria-label') ?? '').trim() !== ''
      : dessin.is('img') && (dessin.attr('alt') ?? '').trim() !== '' && (dessin.attr('src') ?? '').startsWith(DOSSIER_ILLUSTRATIONS_SERVIES) && /^\d+$/.test(dessin.attr('width') ?? '') && /^\d+$/.test(dessin.attr('height') ?? '');
    if (dessin.length !== 1 || figure.children('svg, img').length !== 1 || !nomme) constats.push(erreur('FORMAT2-ILLUSTRATION', "le dessin de l'illustration est un SVG nommé (role=\"img\", aria-label : texte alternatif), ou, sur une page du pilote, une image de /illustrations/ nommée (alt), largeur et hauteur posées", fichier));
    const legende = texte(figure.find('figcaption'));
    if (!legende.endsWith(FORMAT2.credit)) constats.push(erreur('FORMAT2-ILLUSTRATION', `la légende de l'illustration se termine par « ${FORMAT2.credit} »`, fichier));
  }

  // Repères (2d) : sous un H2 du texte rédigé, verdict d'une ligne de l'encadré.
  const verdicts = new Set(lignes.map((l) => l.verdict as string));
  $('[data-repere]').each((_, el) => {
    const repere = $(el);
    const ok = repere.prev().is('h2') && repere.closest('[data-corps]').length === 1 && verdicts.has(repere.attr('data-verdict') ?? '');
    if (!ok) constats.push(erreur('FORMAT2-REPERE', `repère « ${texte(repere)} » : il suit immédiatement un H2 du texte rédigé et porte le verdict d'une ligne de l'encadré (règle 2d)`, fichier));
  });

  // Parties repliées (2f, 2g).
  const libelles: string[] = [];
  $('[data-tableau-notices] .notices-citation').each((_, el) => {
    const details = $(el).closest('details');
    const libelle = texte(details.children('summary').first());
    if (details.length === 0 || libelle === '' || details.is('[open]')) constats.push(erreur('FORMAT2-REPLIE', "extrait cité du tableau des notices : dans une partie dépliable fermée, avec un libellé (règle 2f)", fichier));
    else libelles.push(libelle);
  });
  const doublons = [...new Set(libelles.filter((l, i) => libelles.indexOf(l) !== i))];
  if (doublons.length > 0) constats.push(erreur('FORMAT2-REPLIE', `libellés d'extrait répétés sur la page : ${doublons.join(' ; ')} (règle 2f : libellé unique)`, fichier));
  const sources = $('[data-sources]').first();
  if (sources.length === 1) {
    const nombre = sources.find('[data-source-id]').length;
    const resume = texte(sources.children('summary').first());
    if (!sources.is('details') || sources.is('[open]') || resume !== `${FORMAT2.sources} (${nombre})`) {
      constats.push(erreur('FORMAT2-REPLIE', `« Sources » est repliée (details fermé), avec le résumé « ${FORMAT2.sources} (${nombre}) » (règle 2g)`, fichier));
    }
  }

  constats.push(...constatsMethodeDuTexte(html, fichier));
  constats.push(...constatsParagraphes(html, fichier));

  // Arbre de décision (F1.3c et sa revue) : chaque verdict cité l'est en pastille (forme et libellé, jamais la couleur
  // seule), au libellé de la grille de son verdict, qui est celui d'une ligne de l'encadré ; sa gravité (data-gravite et
  // forme) est celle de ce verdict ; elle termine une réponse (dernier élément de son élément de liste, après la consigne) ;
  // aucun libellé de verdict écrit hors pastille. Chaque arbre de la page est lu.
  const libellesVerdicts = Object.entries(GRILLE_VERDICTS).map(([v, g]) => [v, g.libelle] as const);
  $('[data-element-unique="arbre-de-decision"]').each((_, a) => {
    const arbre = $(a);
    arbre.find('[data-verdict-cite]').each((_, el) => {
      const pastille = $(el);
      const verdict = pastille.attr('data-verdict') ?? '';
      const libelle = libellesVerdicts.find(([v]) => v === verdict)?.[1];
      const gravite = libelle !== undefined ? String(graviteDuVerdict(verdict as Verdict)) : '';
      if (libelle === undefined || n(texte(pastille)) !== n(libelle) || pastille.find('svg.forme').length !== 1 || !verdicts.has(verdict)) {
        constats.push(erreur('FORMAT2-ARBRE', `pastille de verdict de l'arbre « ${texte(pastille)} » : forme et libellé du verdict « ${verdict} », celui d'une ligne de l'encadré`, fichier));
        return;
      }
      if (pastille.attr('data-gravite') !== gravite || pastille.find('svg.forme').attr('data-icone-gravite') !== gravite) {
        constats.push(erreur('FORMAT2-ARBRE', `pastille « ${libelle} » : gravité ${gravite} attendue (data-gravite et forme), celle du verdict cité`, fichier));
      }
      // Dernier élément de la réponse : rien d'écrit après elle dans son élément de liste, qui est une réponse (liste à puces).
      const li = pastille.closest('li');
      const apres = (pastille[0] as { nextSibling?: unknown } | undefined)?.nextSibling;
      let suite = '';
      for (let noeud = apres as { type?: string; data?: string; nextSibling?: unknown } | null | undefined; noeud !== null && noeud !== undefined; noeud = noeud.nextSibling as typeof noeud) {
        suite += noeud.type === 'text' ? (noeud.data ?? '') : 'x';
      }
      if (!pastille.parent().is(li) || suite.trim() !== '' || !li.parent().is('ul')) {
        constats.push(erreur('FORMAT2-ARBRE', `pastille « ${libelle} » : elle termine une réponse de l'arbre, après la consigne (dernier élément de la réponse)`, fichier));
      }
    });
    const horsPastille = arbre.clone();
    horsPastille.find('[data-verdict-cite]').remove();
    const ecrits = libellesVerdicts.filter(([, l]) => n(texte(horsPastille)).includes(n(l))).map(([, l]) => l);
    if (ecrits.length > 0) constats.push(erreur('FORMAT2-ARBRE', `libellé de verdict écrit dans l'arbre hors pastille : ${ecrits.join(' ; ')} (au format 2, « {{verdict:…}} » s'affiche en pastille)`, fichier));
  });

  // Sommaire (2h).
  const titres = $('[data-corps] h2').toArray().map((h) => $(h));
  const sommaires = $('[data-sommaire]');
  if (titres.length >= SOMMAIRE_MIN_H2 && sommaires.length === 0) constats.push(erreur('FORMAT2-SOMMAIRE', `${titres.length} titres H2 dans le texte rédigé : un sommaire « ${FORMAT2.sommaire} » est attendu dès ${SOMMAIRE_MIN_H2} (règle 2h)`, fichier));
  sommaires.each((_, el) => {
    const cibles = $(el).find('a[href^="#"]').toArray().map((a) => ($(a).attr('href') ?? '').slice(1));
    const absentes = cibles.filter((c) => $(`[id="${c.replace(/"/g, '\\"')}"]`).length !== 1);
    const oublies = titres.filter((h) => !cibles.includes(h.attr('id') ?? '')).map((h) => texte(h));
    if (absentes.length > 0 || oublies.length > 0) {
      constats.push(erreur('FORMAT2-SOMMAIRE', `le sommaire mène à chaque H2 du texte rédigé, sans ancre absente ; ancres absentes : ${absentes.join(', ') || 'aucune'} ; titres oubliés : ${oublies.join(' ; ') || 'aucun'}`, fichier));
    }
  });
  return constats;
}

// ---- Méthode hors du texte rédigé (règle 2d) ---------------------------------------------------------------------------

/**
 * FORMAT2-METHODE : ni « Verdict retenu », ni le mot « édition », ni une page écrite à la main dans le texte rédigé (`[data-corps]`),
 * hors citation (texte entre guillemets « … », blockquote, q). Les « {{cite:…}} » n'y sont plus : leurs pages vont dans « Sources ».
 * Même règle au format 3 (controle-format3.ts).
 */
export function constatsMethodeDuTexte(html: string, fichier: string): ConstatFormat2[] {
  const $ = cheerio.load(html);
  const corps = $('[data-corps]').clone();
  corps.find('blockquote, q, .notices-citation').remove();
  const sansCitations = corps.text().replace(/\s+/g, ' ').trim().replace(/«[^»]*»/g, ' ');
  const methode = [
    // « Verdict retenu », « Verdicts retenus » (forme de la page FAP), « consigne(s) retenue(s) » (F1.4) : la méthode sort du texte.
    /verdicts?[\s\u00a0\u202f]+retenus?/i.test(sansCitations) ? '« Verdict retenu »' : '',
    /consignes?[\s\u00a0\u202f]+retenues?/i.test(sansCitations) ? '« consigne retenue »' : '',
    /(^|[^\p{L}])[ée]ditions?(?![\p{L}])/iu.test(sansCitations) ? '« édition »' : '',
    // Page écrite à la main (« p. 139 ») : une page citée s'écrit « {{cite:…}} » (rendue dans « Sources »).
    /(^|[^\p{L}])p\.[\s\u00a0\u202f]*\d/u.test(sansCitations) ? 'une page écrite à la main (« p. » suivi d\'un chiffre)' : '',
  ].filter((m) => m !== '');
  return methode.length === 0
    ? []
    : [erreur('FORMAT2-METHODE', `le texte rédigé contient ${methode.join(' et ')} hors citation : la méthode sort du texte, qui nomme la marque et le modèle ; les éditions et références vont dans « Sources » (règle 2d)`, fichier)];
}

// ---- Paragraphes de trois phrases au plus (règle 2e ; F1.4) ---------------------------------------------------------

/** Phrases d'un paragraphe au plus (règle 2e). */
export const PHRASES_MAX_PARAGRAPHE = 3;

/**
 * Nombre de phrases d'un texte : une fin de phrase (point, point d'exclamation ou d'interrogation, points de suspension,
 * suivis au besoin, espaces comprises, d'un guillemet ou d'une parenthèse fermants) suivie d'une majuscule. « p. 12 » ou « 0,3 bar. 2 » ne
 * coupent pas (chiffre) ; une abréviation suivie d'une majuscule (« M. Dupont ») compterait une phrase de trop : aucune
 * dans les textes du site.
 */
export function nombreDePhrases(texte: string): number {
  const t = texte.replace(/\s+/g, ' ').trim();
  if (t === '') return 0;
  return (t.match(/[.!?…](?:[\s\u00a0\u202f]*["»)\]])*[\s\u00a0\u202f]+(?=[«"(\[]?[\s\u00a0\u202f]*[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ])/g) ?? []).length + 1;
}

/**
 * FORMAT2-PARAGRAPHES : chaque paragraphe du texte rédigé (`[data-corps]`, hors citation, liste, tableau, figure et repère)
 * a au plus PHRASES_MAX_PARAGRAPHE phrases (règle 2e : « paragraphes de trois phrases au plus »).
 */
export function constatsParagraphes(html: string, fichier: string): ConstatFormat2[] {
  const $ = cheerio.load(html);
  const longs: string[] = [];
  $('[data-corps] p').each((_, el) => {
    const p = $(el);
    if (p.closest('blockquote, li, table, figure, .repere, [data-repere]').length > 0) return;
    const texte = p.text().replace(/\s+/g, ' ').trim();
    const n = nombreDePhrases(texte);
    if (n > PHRASES_MAX_PARAGRAPHE) longs.push(`${n} phrases : « ${texte.slice(0, 60)}… »`);
  });
  return longs.length === 0 ? [] : [erreur('FORMAT2-PARAGRAPHES', `${longs.length} paragraphe(s) de plus de ${PHRASES_MAX_PARAGRAPHE} phrases dans le texte rédigé (règle 2e) : ${longs.slice(0, 3).join(' ; ')}`, fichier)];
}

// ---- Place de l'arbre de décision sur la page panne (demande de changement n° 32 ; F1.4) ---------------------------

/**
 * FORMAT2-ARBRE-PLACE : le texte rédigé (blocs `data-corps`, dans l'ordre) se découpe en parties, chacune commençant à un H2 ;
 * le texte placé avant le premier H2, s'il y en a, compte comme une partie. L'arbre de décision (ou, sans arbre, les
 * étapes d'un tutoriel) est dans la première ou la deuxième partie ; s'il est dans la deuxième, la première est faite d'un
 * seul paragraphe (son titre et un repère du verdict mis à part). Une page sans arbre ni étapes n'est pas concernée.
 */
export function constatsArbrePlace(html: string, fichier: string): ConstatFormat2[] {
  const $ = cheerio.load(html);
  const enfants = $('[data-corps]').toArray().flatMap((bloc) => $(bloc).children().toArray());
  const parties: (typeof enfants)[] = [];
  let courante: typeof enfants = [];
  for (const el of enfants) {
    if (el.tagName === 'h2') {
      if (courante.length > 0) parties.push(courante);
      courante = [el];
    } else courante.push(el);
  }
  if (courante.length > 0) parties.push(courante);
  const contient = (partie: typeof enfants, selecteur: string): boolean => partie.some((el) => $(el).is(selecteur) || $(el).find(selecteur).length > 0);
  const arbre = '[data-element-unique="arbre-de-decision"]';
  const cible = parties.some((p) => contient(p, arbre)) ? arbre : 'ol[data-tutoriel-etapes]';
  const nom = cible === arbre ? "l'arbre de décision" : "les étapes du tutoriel";
  const rang = parties.findIndex((p) => contient(p, cible));
  if (rang < 0) return [];
  if (rang >= 2) return [erreur('FORMAT2-ARBRE-PLACE', `${nom} est dans la partie ${rang + 1} du texte : il va dans la première ou la deuxième (demande de changement n° 32)`, fichier)];
  if (rang === 1) {
    const premiere = (parties[0] ?? []).filter((el) => el.tagName !== 'h2' && !$(el).is('[data-repere]') && $(el).text().trim() !== '');
    if (premiere.length !== 1 || premiere[0]?.tagName !== 'p') {
      return [erreur('FORMAT2-ARBRE-PLACE', `${nom} est dans la deuxième partie du texte : la première partie est alors un seul paragraphe (trouvé : ${premiere.length} bloc(s)) (demande de changement n° 32)`, fichier)];
    }
  }
  return [];
}
