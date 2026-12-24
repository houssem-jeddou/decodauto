// ---------------------------------------------------------------------------------------------
// Contrôles du format 3 (demande de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages ; src/lib/format3.ts,
// src/lib/accueil-format3.ts). Appelés par controlerPage et controlerHtml (controle.ts) à la place des contrôles des blocs que
// ce format remplace (encadré, repères, signature, ligne de transparence, tableau des notices, fiches). Le reste ne change pas :
// base voyants, citations, empreintes, coûts, title, H1, description, élément unique, étapes, « Sources », part citée, liens.
//
// Sur les données de la page (constatsTextesFormat3) :
//  - FORMAT3-PRUDENCE : une situation dont le niveau est « non » dit de s'arrêter ou de ne pas démarrer, dans la phrase affichée
//    en grand ; de même la réponse directe d'une page dont la première situation est à « non » ; le texte affiché d'une situation,
//    et la phrase d'un cas que la notice ne décrit pas, disent chaque geste que demande l'action validée (GESTES) ;
//  - FORMAT3-VOITURE : chaque voiture a une consigne par situation, dans l'ordre, avec le libellé de l'état du voyant (fixe,
//    clignotant, rouge, STOP) ; elle a un texte si et seulement si sa notice est citée pour cette situation ; une notice qui
//    impose l'arrêt immédiat le dit ; les pages annoncées sont celles des citations ; marque et modèle sont ceux de la notice,
//    dont le registre donne la génération ;
//  - FORMAT3-AUTRE : « Une autre voiture » a sa consigne pour chaque situation, voyant rouge et STOP compris, avec chaque geste que
//    demande l'action validée ;
//  - FORMAT3-PRIX : une panne affiche une fourchette relevée ou les mots prévus à sa place, jamais les deux, jamais un montant écrit
//    à la main ; la phrase sous le tableau date le relevé (mois du plus ancien).
// Sur la page construite (controlerFormat3) :
//  - FORMAT3-ORDRE : H1, puis la signature (mention IA), puis la première consigne, sans rien entre eux ; aucune publicité avant
//    la dernière situation (R9-PUB-AVANT-ENCADRE) ;
//  - FORMAT3-SIGNATURE : un seul texte, exact, et son lien vers la section « Méthode » ;
//  - FORMAT3-CAS : chaque situation est affichée une fois, avec son niveau, son nombre de notices et ses textes exacts ;
//  - FORMAT3-MASQUE : ni une situation, ni la signature, ni la réponse directe, ni la consigne sur autoroute n'est masquée ;
//  - FORMAT3-ROUTE : sur l'autoroute, la consigne de sécurité vient avant le tarif, aux textes de data/couts.json ;
//  - FORMAT3-VOITURE, FORMAT3-PRIX : consignes par voiture et tableau des pannes, au texte exact ; anciennes ancres gardées ;
//  - FORMAT3-REPONSE, FORMAT3-GESTES : réponse directe, gestes et temps d'attente, au texte exact ;
//  - FORMAT3-EXTRAITS : l'extrait de chaque notice, mot pour mot, avec sa page, dans une partie repliée ;
//  - FORMAT3-SOURCES : « Sources » repliée, son titre compte les sources par nature ;
//  - FORMAT3-SOMMAIRE : le sommaire mène à chaque titre du texte et rappelle que le texte est rédigé par une IA ;
//  - FORMAT3-VISUEL : une photo du registre ou une illustration du site, nommée, et une seule ;
//  - FORMAT2-METHODE et FORMAT2-PARAGRAPHES : mêmes règles qu'au format 2 sur le texte rédigé.
// « Rien n'est caché sans que ce soit dit » : les consignes par voiture s'affichent au choix du lecteur (feuille de style) ; la
// page le lui demande, et la consigne la plus prudente est affichée avant. Module testé par tests/format3.test.ts.
// ---------------------------------------------------------------------------------------------
import * as cheerio from 'cheerio';
import { normaliserTexte } from './empreinte.ts';
import { ancreNotices, nomCourtSource, sourcesDeLaLigne, type SourceDuRegistre } from './composants.ts';
import { constatsMethodeDuTexte, constatsParagraphes } from './controle-format2.ts';
import { FORMAT2, pageCourte } from './format2.ts';
import {
  FORMAT3,
  ID_VOITURES,
  MONTANT_AUTOROUTE,
  VOYANT_STOP,
  ancreCas,
  citationsStop,
  decompteDesSources,
  extraitsDeLaPage,
  generationDeLaNotice,
  noticesLues,
  prixDeLaCause,
  releveDeLaVoiture,
  signatureFormat3,
  textesAutoroute,
  voitureDeLaNotice,
  voituresDesRenvois,
} from './format3.ts';
import { TEXTES_FORMAT3 } from './charte.ts';
import { fourchetteAffichee, type DonneesCouts } from './cout.ts';
import type { LigneResolue } from './calcul.ts';
import type { Cas, Format3, Voiture } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';
import type { VoyantBase } from '../schemas/donnees.ts';
import { rangVerdict, type Verdict } from '../schemas/listes.ts';

export interface ConstatFormat3 {
  regle: string;
  gravite: 'erreur';
  message: string;
  fichier?: string | undefined;
}
const erreur = (regle: string, message: string, fichier?: string): ConstatFormat3 => ({ regle, gravite: 'erreur', message, fichier });

/** Données du site que lisent ces contrôles. */
export interface DonneesFormat3 {
  sources: ReadonlyMap<string, SourceDuRegistre>;
  voyants: ReadonlyMap<string, VoyantBase>;
  couts: DonneesCouts;
}

const n = normaliserTexte;
/** Mots qui disent de s'arrêter ou de ne pas démarrer (texte normalisé : sans accents ni ponctuation). */
const ARRET = /(?:^| )(?:arretez vous|ne demarrez pas|arret imperatif)(?: |$)/;
export const ditDeSArreter = (texte: string): boolean => ARRET.test(n(texte));
const interdit = (verdict: Verdict): boolean => verdict.startsWith('non');

/**
 * Gestes que peut demander l'action validée d'une situation, et les mots qui les disent au lecteur (textes normalisés). Un geste
 * demandé et tu rendrait la consigne affichée moins prudente que celle que Houssem a validée (charte éditoriale §2.1). « Ne
 * redémarrez pas » couvre les gestes de qui repart : on ne peut pas les appliquer sans redémarrer.
 */
export const GESTES: readonly { geste: string; demande: RegExp; dit: RegExp }[] = [
  { geste: 'arrêtez-vous', demande: /\barretez vous\b/, dit: /\b(?:arretez vous|arret imperatif)\b/ },
  { geste: 'levez le pied', demande: /\blevez le pied\b/, dit: /\b(?:levez le pied|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'coupez le moteur', demande: /\bcoupez le moteur\b/, dit: /\bcoupez le (?:moteur|contact)\b/ },
  { geste: 'ne démarrez pas', demande: /\bne demarrez pas\b/, dit: /\bne demarrez pas\b/ },
  { geste: 'ne redémarrez pas', demande: /\bne (?:le )?redemarrez pas\b/, dit: /\bne (?:le )?redemarrez pas\b/ },
  { geste: 'ne repartez pas', demande: /\bne repartez pas\b/, dit: /\bne repartez pas\b/ },
  { geste: 'ne repartez que si votre notice le permet', demande: /\bne repartez que si\b/, dit: /\b(?:ne repartez que si votre notice le permet|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'prudemment', demande: /\bprudemment\b/, dit: /\b(?:prudemment|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'à bas régime', demande: /\bregime moteur\b/, dit: /\b(?:bas regime|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'allez droit au garage', demande: /\bgarage le plus proche\b|\bjusqu au garage\b/, dit: /\b(?:garage le plus proche|droit au garage|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'appelez un garage ou l\'assistance', demande: /\bfaites appel\b/, dit: /\b(?:appelez|faites (?:imperativement )?appel)\b/ },
  { geste: 'vérifiez le niveau', demande: /\bverifiez (?:\S+ ){0,3}le niveau\b/, dit: /\b(?:verifiez|controlez) (?:\S+ ){0,3}le niveau\b/ },
  { geste: 'ajoutez de l\'huile', demande: /\b(?:completez|faites l appoint)\b/, dit: /\b(?:completez|ajoutez|faites l appoint)\b/ },
  { geste: 'par petites quantités', demande: /\bpar petites quantites\b/, dit: /\b(?:par petites quantites|peu a la fois)\b/ },
  { geste: 'relisez la jauge', demande: /\breverifiez\b/, dit: /\b(?:reverifiez|relisez)\b/ },
  { geste: 'faites vérifier la voiture', demande: /\bfaites (?:verifier|controler)\b/, dit: /\bfaites (?:la )?(?:verifier|controler|voir)\b/ },
];
/** Gestes de l'action validée que le texte affiché ne dit pas. */
export function gestesTus(action: string, affiche: string): string[] {
  const [demande, dit] = [n(action), n(affiche)];
  return GESTES.filter((g) => g.demande.test(demande) && !g.dit.test(dit)).map((g) => g.geste);
}
/** Montant en euros écrit à la main. */
const EUROS = /\d[\s\u00a0\u202f]*(?:€|euros?\b)/i;
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] as const;

/** Numéros de page d'un renvoi : « p. 15, « … » ; renvoi (3) p. 13 » : 15, 13 ; « p. 292-293 » : 292, 293. */
export function pagesDuRenvoi(emplacement: string): number[] {
  return [...emplacement.matchAll(/\bp\.\s*(\d+)(?:\s*-\s*(\d+))?/g)].flatMap((m) => etendue(Number(m[1]), m[2] === undefined ? undefined : Number(m[2])));
}
/** Pages annoncées sous le nom d'une voiture : « pages 9 à 11 (édition 01-20) » : 9, 10, 11 ; la parenthèse n'en donne pas. */
export function pagesDuReleve(releve: string): number[] {
  return [...releve.replace(/\([^)]*\)/g, ' ').matchAll(/(\d+)(?:\s*(?:à|-)\s*(\d+))?/g)].flatMap((m) => etendue(Number(m[1]), m[2] === undefined ? undefined : Number(m[2])));
}
const etendue = (de: number, a: number | undefined): number[] => (a === undefined || a < de ? [de] : Array.from({ length: a - de + 1 }, (_x, i) => de + i));

const nomVoiture = (v: Pick<Voiture, 'marque' | 'modele'>): string => `${v.marque} ${v.modele}`;

// ---- Données de la page --------------------------------------------------------------------------------------------------

export function constatsTextesFormat3(page: PageEditoriale, lignes: readonly LigneResolue[], donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  const { format3 } = page;
  if (format3 === undefined) return [erreur('FORMAT3-CAS', 'page au format 3 sans champ « format3 »', fichier)];
  return [
    ...constatsPrudence(page, format3, lignes, fichier),
    ...constatsVoitures(format3, lignes, donnees, fichier),
    ...constatsPrix(page, format3, donnees, fichier),
  ];
}

function constatsPrudence(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], fichier: string): ConstatFormat3[] {
  const constats: ConstatFormat3[] = [];
  const tus = (nom: string, action: string, affiche: string): void => {
    const gestes = gestesTus(action, affiche);
    if (gestes.length > 0) constats.push(erreur('FORMAT3-PRUDENCE', `${nom} : l'action validée demande aussi ${gestes.map((g) => `« ${g} »`).join(', ')} ; le texte affiché ne le dit pas : « ${affiche} »`, fichier));
  };
  lignes.forEach((ligne, i) => {
    const siens = format3.cas.filter((c) => c.ligne === i + 1);
    if (siens.length !== 1) constats.push(erreur('FORMAT3-CAS', `ligne ${i + 1} de l'encadré (« ${ligne.situation.slice(0, 60)} ») : un cas, et un seul, la donne (format3.cas) ; trouvé : ${siens.length}`, fichier));
    for (const cas of siens) {
      if (interdit(ligne.verdict) && !ditDeSArreter(cas.consigne)) {
        constats.push(erreur('FORMAT3-PRUDENCE', `cas « ${cas.titre} » : le niveau de sa ligne est « ${ligne.verdict} », sa consigne dit de s'arrêter ou de ne pas démarrer ; écrite : « ${cas.consigne} »`, fichier));
      }
      tus(`cas « ${cas.titre} »`, ligne.action, `${cas.consigne} ${cas.suite}`);
    }
    // Cas que la notice d'une voiture ne décrit pas : la phrase fixe donne la consigne la plus prudente, celle de cette situation.
    const nonDecrit = format3.voitures?.liste.filter((v) => v.consignes.some((k) => k.ligne === i + 1 && k.texte === undefined)) ?? [];
    if (nonDecrit.length > 0) tus(`phrase affichée quand la notice ne décrit pas la situation ${i + 1} (${nonDecrit.map(nomVoiture).join(', ')})`, ligne.action, TEXTES_FORMAT3.casNonDecrit);
  });
  const enTrop = format3.cas.filter((c) => c.ligne !== undefined && c.ligne > lignes.length);
  if (enTrop.length > 0) constats.push(erreur('FORMAT3-CAS', `cas sans ligne dans l'encadré : ${enTrop.map((c) => `« ${c.titre} » (ligne ${c.ligne})`).join(', ')}`, fichier));
  const premiere = lignes[0];
  if (page.reponse_directe !== undefined && premiere !== undefined && interdit(premiere.verdict) && !ditDeSArreter(page.reponse_directe)) {
    constats.push(erreur('FORMAT3-PRUDENCE', `la réponse directe dit de ne pas démarrer ou de s'arrêter : la première situation de la page est à « ${premiere.verdict} »`, fichier));
  }
  return constats;
}

/** Libellé de l'état du voyant qui convient à une ligne de la base. */
function libelleAdmis(libelle: string, voyant: VoyantBase | undefined, notice: string, voyants: ReadonlyMap<string, VoyantBase>): boolean {
  if (voyant === undefined) return false;
  if (libelle === 'Fixe') return /\bfixe\b/i.test(voyant.nom);
  if (libelle === 'Clignote') return /\bclignotant\b/i.test(voyant.nom);
  if (libelle === 'Rouge') return voyant.couleur === 'rouge';
  return voyant.couleur === 'rouge' && (voyants.get(VOYANT_STOP)?.citations ?? []).some((c) => c.source === notice);
}

/** Libellé de l'état du voyant, pour « Une autre voiture ». */
function libelleAutreAdmis(libelle: string, voyant: VoyantBase | undefined): boolean {
  if (voyant === undefined) return false;
  if (libelle === 'Fixe') return /\bfixe\b/i.test(voyant.nom);
  if (libelle === 'Clignote') return /\bclignotant\b/i.test(voyant.nom);
  return voyant.couleur === 'rouge';
}

function constatsVoitures(format3: Format3, lignes: readonly LigneResolue[], donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  const { voitures } = format3;
  if (voitures === undefined) return [];
  const constats: ConstatFormat3[] = [];
  const e = (v: Voiture, message: string): void => void constats.push(erreur('FORMAT3-VOITURE', `${nomVoiture(v)} : ${message}`, fichier));
  const stop = citationsStop(format3, donnees.voyants);
  for (const v of voitures.liste) {
    const source = donnees.sources.get(v.notice);
    if (source === undefined || source.categorie !== 'notice-constructeur') {
      e(v, `« ${v.notice} » n'est pas une notice de constructeur du registre des sources`);
      continue;
    }
    if (!`${n(nomCourtSource(source))} `.startsWith(`${n(nomVoiture(v))} `)) e(v, `la notice « ${v.notice} » est celle de « ${nomCourtSource(source)} »`);
    if (generationDeLaNotice(source) === '') e(v, `le registre des sources ne dit pas pour quelle génération ou quelles années vaut « ${v.notice} » (champ « modele ») : la page l'affiche`);
    const rangs = v.consignes.map((k) => k.ligne);
    if (rangs.join(',') !== lignes.map((_l, i) => i + 1).join(',')) e(v, `une consigne par situation de l'encadré, dans l'ordre (lignes 1 à ${lignes.length}) ; trouvé : ${rangs.join(', ')}`);
    const pagesCitees: number[] = [];
    const premieres: number[] = [];
    for (const k of v.consignes) {
      const ligne = lignes[k.ligne - 1];
      if (ligne === undefined) continue;
      const voyant = ligne.voyant !== undefined ? donnees.voyants.get(ligne.voyant) : undefined;
      if (!libelleAdmis(k.libelle, voyant, v.notice, donnees.voyants)) e(v, `« ${k.libelle} » ne convient pas à la situation ${k.ligne} (« ${voyant?.nom ?? ligne.situation} »)`);
      const citations = [
        ...ligne.citations.filter((c) => c.source === v.notice),
        ...stop.filter((s) => s.ligne === k.ligne && s.citation.source === v.notice).map((s) => ({ ...s.citation, verdict: donnees.voyants.get(VOYANT_STOP)?.verdict })),
      ];
      for (const c of citations) {
        const pages = pagesDuRenvoi(c.emplacement);
        pagesCitees.push(...pages);
        if (pages[0] !== undefined) premieres.push(pages[0]);
      }
      if (citations.length > 0 !== (k.texte !== undefined)) {
        e(v, citations.length > 0 ? `« ${k.libelle} » : sa notice décrit ce cas, la consigne est attendue` : `« ${k.libelle} » : sa notice n'est pas citée pour ce cas ; pas de consigne (la phrase « ${TEXTES_FORMAT3.casNonDecrit} » s'affiche)`);
      }
      const imposeLArret = citations.some((c) => c.verdict !== undefined && rangVerdict(c.verdict) >= rangVerdict('non, arrêt immédiat'));
      if (k.texte !== undefined && imposeLArret && !ditDeSArreter(k.texte)) e(v, `« ${k.libelle} » : sa notice impose l'arrêt immédiat, la consigne doit le dire ; écrite : « ${k.texte} »`);
    }
    const annoncees = pagesDuReleve(v.releve);
    const jamaisCitees = annoncees.filter((p) => !pagesCitees.includes(p));
    const oubliees = [...new Set(premieres)].filter((p) => !annoncees.includes(p));
    if (jamaisCitees.length > 0 || oubliees.length > 0) {
      e(v, `les pages annoncées (« ${v.releve} ») sont celles des citations de sa notice ; annoncées sans être citées : ${jamaisCitees.join(', ') || 'aucune'} ; citées sans être annoncées : ${oubliees.join(', ') || 'aucune'}`);
    }
  }
  const { autre } = voitures;
  const a = (message: string): void => void constats.push(erreur('FORMAT3-AUTRE', `« ${FORMAT3.autreVoiture} » : ${message}`, fichier));
  const rangsAutre = autre.consignes.map((k) => k.ligne);
  if (rangsAutre.join(',') !== lignes.map((_l, i) => i + 1).join(',')) a(`une consigne par situation de l'encadré, dans l'ordre (lignes 1 à ${lignes.length}) ; trouvé : ${rangsAutre.join(', ')}`);
  for (const k of autre.consignes) {
    const ligne = lignes[k.ligne - 1];
    if (ligne === undefined) continue;
    const voyant = ligne.voyant !== undefined ? donnees.voyants.get(ligne.voyant) : undefined;
    if (!libelleAutreAdmis(k.libelle, voyant)) a(`« ${k.libelle} » ne convient pas à la situation ${k.ligne} (« ${voyant?.nom ?? ligne.situation} »)`);
    if (interdit(ligne.verdict) && !ditDeSArreter(k.texte)) a(`« ${k.libelle} » : la consigne la plus prudente dit de s'arrêter ou de ne pas démarrer ; écrite : « ${k.texte} »`);
    const gestes = gestesTus(ligne.action, k.texte);
    if (gestes.length > 0) a(`« ${k.libelle} » : l'action validée demande aussi ${gestes.map((g) => `« ${g} »`).join(', ')} ; écrite : « ${k.texte} »`);
  }
  return constats;
}

function constatsPrix(page: PageEditoriale, format3: Format3, donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  const constats: ConstatFormat3[] = [];
  const causes = 'causes' in page ? (page.causes ?? []) : [];
  const releves: Date[] = [];
  for (const cause of causes) {
    const fourchette = fourchetteAffichee(cause.pieces, donnees.couts.pieces, page.id);
    if (fourchette !== undefined) releves.push(fourchette.releve_le);
    if (fourchette !== undefined && cause.prix !== undefined) constats.push(erreur('FORMAT3-PRIX', `panne « ${cause.cause} » : « ${cause.prix} » alors qu'une fourchette est relevée : retirer « prix »`, fichier));
    if (fourchette === undefined && cause.prix === undefined) constats.push(erreur('FORMAT3-PRIX', `panne « ${cause.cause} » : ni fourchette relevée chez deux éditeurs, ni mots prévus à la place d'un montant (« prix »)`, fichier));
  }
  const ecrits = [
    ...format3.cas.flatMap((c) => [c.titre, c.consigne, c.suite]),
    ...(format3.voitures?.liste ?? []).flatMap((v) => v.consignes.flatMap((k) => (k.texte !== undefined ? [k.texte] : []))),
    ...(format3.gestes?.liste ?? []).flatMap((g) => [g.titre, g.texte]),
    ...causes.flatMap((c) => [c.cause, c.explication ?? '']),
    ...(format3.voitures !== undefined ? [format3.voitures.introduction, format3.voitures.autre.introduction, ...format3.voitures.autre.consignes.map((k) => k.texte), format3.voitures.autre.fin] : []),
    format3.note_prix ?? '',
    page.reponse_directe ?? '',
  ].filter((t) => EUROS.test(t));
  for (const t of ecrits) constats.push(erreur('FORMAT3-PRIX', `montant en euros écrit à la main : « ${t} » (une fourchette vient de data/couts.json)`, fichier));
  if (releves.length > 0) {
    const ancien = new Date(Math.min(...releves.map((d) => d.getTime())));
    const mois = `${MOIS[ancien.getUTCMonth()] ?? ''} ${ancien.getUTCFullYear()}`;
    if (!n(format3.note_prix ?? '').includes(n(mois))) constats.push(erreur('FORMAT3-PRIX', `la phrase sous le tableau des pannes (« note_prix ») date le relevé : « ${mois} », le plus ancien des prix affichés`, fichier));
  }
  return constats;
}

// ---- Page construite -------------------------------------------------------------------------------------------------------

export interface AttendusFormat3 extends DonneesFormat3 {
  /** Montants affichés de la page (coût résolu) : la consigne sur autoroute en dépend. */
  montants: readonly string[];
  /** Adresse de la section « Méthode » (page « à propos ») : la signature y mène. */
  lienMethode?: string | undefined;
}

type Selection = ReturnType<ReturnType<typeof cheerio.load>>;

export function controlerFormat3(page: PageEditoriale, html: string, fichier: string, lignes: readonly LigneResolue[], attendus: AttendusFormat3): ConstatFormat3[] {
  const { format3 } = page;
  // Sans ce champ, la page ne se construit pas : déjà signalé (constatsTextesFormat3).
  if (format3 === undefined) return [];
  const constats: ConstatFormat3[] = [];
  const $ = cheerio.load(html);
  const e = (regle: string, message: string): void => void constats.push(erreur(regle, message, fichier));
  const texte = (el: Selection): string => n(el.text());
  const elements = (selecteur: string): Selection[] => $(selecteur).toArray().map((el) => $(el) as Selection);

  // Ordre du haut de la page (FORMAT3-ORDRE) : rien entre le titre et la signature, ni entre elle et la première consigne.
  const brut = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, '');
  const finH1 = /<\/h1\s*>/i.exec(brut);
  const debutSignature = brut.search(/<[a-z][a-z0-9-]*\b[^>]*\sdata-signature(?=[\s=/>])/i);
  if (finH1 !== null && debutSignature >= 0) {
    const entre = debutSignature < finH1.index ? undefined : brut.slice(finH1.index + finH1[0].length, debutSignature).replace(/<svg\b[^>]*\saria-hidden="true"[^>]*>[\s\S]*?<\/svg\s*>/gi, '');
    const vide = entre !== undefined && entre.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;|&#xa0;/gi, ' ').trim() === '' && !/<(img|svg|picture|video|audio|iframe|canvas|object|embed|ins)\b/i.test(entre);
    if (!vide) e('FORMAT3-ORDRE', 'la signature (mention IA) suit immédiatement le titre, avant toute consigne ; seul le dessin décoratif du voyant peut les séparer');
  }
  const premiere = page.reponse_directe !== undefined ? '[data-reponse-directe]' : '[data-encadre-decision]';
  const signatures = $('[data-signature]');
  if (signatures.length === 1 && !signatures.next().is(premiere)) {
    e('FORMAT3-ORDRE', `${page.reponse_directe !== undefined ? 'la réponse directe' : 'la première situation'} suit immédiatement la signature`);
  }
  const ordre = $('*').toArray();
  const derniereSituation = $('[data-encadre-ligne]').last();
  const finSituations = Math.max(-1, ...[...derniereSituation.toArray(), ...derniereSituation.find('*').toArray()].map((el) => ordre.indexOf(el)));
  if ($('[data-emplacement-pub], .adsbygoogle').toArray().some((el) => ordre.indexOf(el) <= finSituations)) e('R9-PUB-AVANT-ENCADRE', 'un emplacement publicitaire précède une situation de l\'encadré de décision');

  // Signature (FORMAT3-SIGNATURE).
  const attendue = cheerio.load(signatureFormat3(page, attendus.lienMethode ?? ''));
  const lienAttendu = attendue('a').attr('href');
  if (signatures.length !== 1 || texte(signatures) !== n(attendue('[data-signature]').text())) {
    e('FORMAT3-SIGNATURE', `la page affiche une signature : « ${attendue('[data-signature]').text()} » ; trouvé : ${signatures.length === 0 ? 'aucune' : `« ${signatures.text().trim()} »`}`);
  } else if (attendus.lienMethode !== undefined && (signatures.find('a').length !== 1 || signatures.find('a').attr('href') !== lienAttendu)) {
    e('FORMAT3-SIGNATURE', `le lien de la signature mène à la méthode (${lienAttendu ?? ''})`);
  }

  // Situations (FORMAT3-CAS) : une fois chacune, avec le niveau de la base ou de la page, et leurs textes, sans rien d'autre.
  if ($('[data-encadre-decision]').length !== 1) e('FORMAT3-CAS', `un seul bloc de situations principal (data-encadre-decision) ; trouvé : ${$('[data-encadre-decision]').length}`);
  const affichees = elements('[data-encadre-ligne]');
  if (affichees.length !== lignes.length) e('FORMAT3-CAS', `${lignes.length} situation(s) attendue(s) (data-encadre-ligne), ${affichees.length} affichée(s)`);
  const blocDuCas = (cas: Cas): Selection | undefined => {
    if (cas.ligne !== undefined) {
      const siens = affichees.filter((a) => a.attr('data-ligne') === String(cas.ligne));
      return siens.length === 1 ? siens[0] : undefined;
    }
    return elements('[data-encadre-decision] li').find((li) => li.attr('data-ligne') === undefined && texte(li.find('h3, h2').first() as Selection) === n(cas.titre));
  };
  for (const cas of format3.cas) {
    const bloc = blocDuCas(cas);
    const nom = `situation « ${cas.titre} »`;
    if (bloc === undefined) {
      e('FORMAT3-CAS', `${nom} : affichée une fois${cas.ligne !== undefined ? ` (data-ligne="${cas.ligne}")` : ''}`);
      continue;
    }
    const ligne = cas.ligne !== undefined ? lignes[cas.ligne - 1] : undefined;
    if (ligne !== undefined) {
      const { notices } = sourcesDeLaLigne(ligne.sources, attendus.sources);
      if (bloc.attr('data-verdict') !== ligne.verdict || bloc.attr('data-urgence') !== ligne.urgence) e('FORMAT3-CAS', `${nom} : data-verdict et data-urgence doivent valoir « ${ligne.verdict} » et « ${ligne.urgence} »`);
      if (bloc.attr('data-notices') !== String(notices.length)) e('FORMAT3-CAS', `${nom} : data-notices doit valoir ${notices.length} (notices de constructeurs citées)`);
      if (ligne.voyant !== undefined && bloc.attr('id') !== ancreCas(ligne.voyant)) e('FORMAT3-CAS', `${nom} : ancre « ${ancreCas(ligne.voyant)} » (l'accueil y mène)`);
    }
    const suite = `${cas.suite}${cas.lien !== undefined ? ` ${cas.lien.libelle}` : ''}`;
    // Dessin (jauge) mis à part : décoratif, la phrase à côté le dit en mots.
    const ecrit = bloc.find('h2, h3, p').toArray().map((el) => n($(el).text()));
    const hors = bloc.clone();
    hors.find('h2, h3, p, svg').remove();
    if (ecrit.join('|') !== [cas.titre, cas.consigne, suite].map(n).join('|') || hors.text().trim() !== '') {
      e('FORMAT3-CAS', `${nom} : affiche exactement son titre, sa consigne et sa suite (« ${cas.titre} », « ${cas.consigne} », « ${suite} »)`);
    }
    if (cas.lien !== undefined) {
      const { vers, libelle } = cas.lien;
      const ancre = vers === format3.voitures?.titre ? ID_VOITURES : elements('[data-corps] h2').find((h) => texte(h) === n(vers))?.attr('id');
      if (ancre === undefined || bloc.find('a').length !== 1 || bloc.find('a').attr('href') !== `#${ancre}`) e('FORMAT3-CAS', `${nom} : lien « ${libelle} » vers la partie « ${vers} »${ancre !== undefined ? ` (#${ancre})` : ', absente de la page'}`);
    }
  }

  // Une consigne de notice ne vaut que pour son modèle (FORMAT3-MODELE, charte éditoriale §2.5) : hors des extraits, des sources,
  // des légendes et du choix de la voiture, une marque dont une notice est au registre est suivie du modèle de cette notice. Le
  // réseau et les réparateurs d'une marque se nomment par elle seule. Textes comparés sans accents ni majuscules (n).
  const voituresLues = [...attendus.sources.values()].filter((s) => s.categorie === 'notice-constructeur').map((s) => n(voitureDeLaNotice(s)));
  const marquesLues = [...new Set(voituresLues.map((v) => v.split(' ')[0] ?? v))];
  const marque = new RegExp(`(?<!(?:reseau|reparateur) )(?<![\\p{L}\\d])(?:${marquesLues.join('|')})(?![\\p{L}\\d])`, 'gu');
  const seules = new Set<string>();
  for (const el of elements('main h2, main h3, main p, main li, main dt, main dd, main th, main td')) {
    if (marquesLues.length === 0 || el.closest('[data-extraits], [data-sources], [data-sommaire], figcaption, .choix').length > 0 || el.find('h2, h3, p, li, dl').length > 0) continue;
    const ecrit = texte(el);
    for (const m of ecrit.matchAll(marque)) {
      const suite = ecrit.slice(m.index);
      if (!voituresLues.some((v) => suite.startsWith(v) && !/^[\p{L}\d]/u.test(suite.slice(v.length)))) seules.add(ecrit.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30));
    }
  }
  for (const extrait of seules) e('FORMAT3-MODELE', `une consigne de notice nomme le modèle de la voiture, pas la marque seule ni un modèle sans notice : « …${extrait}… »`);

  // Rien de masqué (FORMAT3-MASQUE), dessins décoratifs mis à part.
  const styleMasque = (style: string | undefined): boolean => /display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?![.\d])|font-size\s*:\s*0(?![.\d])/i.test(style ?? '');
  const masque = (el: Selection): boolean => el.is('[hidden], [inert], details, dialog, template') || styleMasque(el.attr('style')) || (el.is('[aria-hidden="true"]') && el.closest('svg').length === 0 && el.text().trim() !== '');
  for (const [selecteur, nom] of [['[data-encadre-ligne]', 'une situation'], ['[data-signature]', 'la signature'], ['[data-reponse-directe]', 'la réponse directe'], ['[data-depannage]', 'la consigne sur autoroute'], ['[data-tutoriel-etapes]', 'une étape']] as const) {
    const cache = elements(selecteur).some((el) => [el, ...el.parents().toArray().map((p) => $(p) as Selection), ...el.find('*').toArray().map((p) => $(p) as Selection)].some(masque));
    if (cache) e('FORMAT3-MASQUE', `${nom} ou un bloc qui la contient est masqué (hidden, details, dialog, template, display:none, aria-hidden sur du texte)`);
  }

  // Sur l'autoroute (FORMAT3-ROUTE) : la sécurité, puis le tarif.
  const routes = elements('[data-depannage]');
  const montant = attendus.montants.includes(MONTANT_AUTOROUTE) ? attendus.couts.montants.get(MONTANT_AUTOROUTE) : undefined;
  if (routes.length !== (montant === undefined ? 0 : 1)) e('FORMAT3-ROUTE', montant === undefined ? 'consigne sur autoroute affichée alors que la page n\'affiche pas ce montant' : `consigne et tarif sur autoroute attendus une fois ; trouvé : ${routes.length}`);
  else if (montant !== undefined && routes[0] !== undefined) {
    const t = textesAutoroute(montant);
    const lus = routes[0].find('h2, h3, p').toArray().map((el) => ({ texte: n($(el).text()), consigne: $(el).is('[data-depannage-consigne]'), tarif: $(el).is('[data-depannage-tarif]') }));
    const juste = lus.length === 3 && lus[0]?.texte === n(t.titre) && lus[1]?.consigne === true && lus[1].texte === n(t.consigne) && lus[2]?.tarif === true && lus[2].texte === n(t.tarif);
    if (!juste) e('FORMAT3-ROUTE', `sur l'autoroute, dans cet ordre : « ${t.titre} », « ${t.consigne} », « ${t.tarif} » (textes de data/couts.json, la sécurité avant le tarif)`);
  }

  constats.push(...constatsVoituresAffichees(page, format3, lignes, $, attendus, fichier));

  // Réponse directe (FORMAT3-REPONSE).
  const reponses = $('[data-reponse-directe]');
  if (page.reponse_directe === undefined ? reponses.length > 0 : reponses.length !== 1 || texte(reponses) !== n(page.reponse_directe)) {
    e('FORMAT3-REPONSE', page.reponse_directe === undefined ? 'réponse directe affichée alors que la page n\'en déclare pas' : `la page affiche une réponse directe : « ${page.reponse_directe} »`);
  }

  // Gestes et temps d'attente (FORMAT3-GESTES).
  if (format3.gestes !== undefined) {
    const etapes = elements('ol[data-tutoriel-etapes] > li');
    const lus = etapes.map((li) => [texte(li.children('h3')), texte(li.children('p')), li.find('tr').toArray().map((tr) => n($(tr).text())).join('|')].join('¶'));
    const voulus = format3.gestes.liste.map((g) => [n(g.titre), n(g.texte), (g.attente ?? []).map((a) => n(`${voituresDesRenvois(a.renvois, attendus.sources)}${a.duree}`)).join('|')].join('¶'));
    if ($('ol[data-tutoriel-etapes]').length !== 1 || lus.join('¶¶') !== voulus.join('¶¶')) e('FORMAT3-GESTES', `les gestes sont une liste numérotée (data-tutoriel-etapes), au texte exact de la page, temps d'attente compris ; attendus : ${format3.gestes.liste.length}, trouvés : ${etapes.length}`);
    if (texte($('.materiel')) !== n(format3.gestes.materiel)) e('FORMAT3-GESTES', `le matériel est affiché avant les gestes : « ${format3.gestes.materiel} »`);
    const lues = noticesLues(format3.gestes, attendus.sources);
    if (texte($('[data-notices-lues]')) !== n(lues)) e('FORMAT3-GESTES', `sous les gestes, les voitures dont la notice est lue, avec leur génération : « ${lues} »`);
  }

  // Tableau des pannes (FORMAT3-PRIX).
  const causes = 'causes' in page ? (page.causes ?? []) : [];
  if (causes.length > 0) {
    const lus = elements('[data-causes] tbody tr').map((tr) => [texte(tr.children('th')), texte(tr.children('.prix')), texte(tr.children('.signe'))].join('¶'));
    const voulus = causes.map((c) => [n(c.cause), n(prixDeLaCause(c, attendus.couts.pieces, page.id) ?? ''), n(c.explication ?? '')].join('¶'));
    if ($('[data-causes]').length !== 1 || lus.join('¶¶') !== voulus.join('¶¶')) e('FORMAT3-PRIX', 'le tableau des pannes donne chaque cause de la page, dans l\'ordre, avec son prix (fourchette relevée, sinon les mots prévus) et son signe, au texte exact');
    if (texte($('[data-note-prix]')) !== n(format3.note_prix ?? '')) e('FORMAT3-PRIX', `sous le tableau : « ${format3.note_prix ?? ''} »`);
  }

  // Extraits des notices (FORMAT3-EXTRAITS) : mot pour mot, avec leur page, dans l'ordre des situations.
  const groupes = extraitsDeLaPage(page, format3, lignes, attendus.voyants);
  const partie = $('[data-extraits]');
  const vus = partie.children('h3').toArray().flatMap((h) => {
    const liste = $(h).next('ul');
    return liste.children('li').toArray().flatMap((li) => $(li).children('[data-source-id]').toArray().map((s) => [n($(h).text()), $(s).attr('data-source-id') ?? '', n($(s).text()), n($(li).children('.notices-citation').text())].join('¶')));
  });
  const nom = (id: string): string => {
    const source = attendus.sources.get(id);
    return source === undefined ? id : nomCourtSource(source);
  };
  const voulus = groupes.flatMap((g) => g.citations.map((c) => [n(g.titre), c.source, n(`${nom(c.source)}, ${pageCourte(c.emplacement)}`), n(c.extrait)].join('¶')));
  const manquants = voulus.filter((v) => !vus.includes(v));
  const enTrop = vus.filter((v) => !voulus.includes(v));
  if (partie.length !== (groupes.length > 0 ? 1 : 0) || manquants.length > 0 || enTrop.length > 0 || vus.length !== voulus.length) {
    e('FORMAT3-EXTRAITS', `« ${FORMAT3.extraits} » : chaque citation des situations, avec sa notice et sa page ; ${voulus.length} attendue(s), ${vus.length} affichée(s)${manquants[0] !== undefined ? ` ; manque : ${manquants[0].replace(/¶/g, ' · ').slice(0, 160)}` : ''}`);
  }
  if (partie.length === 1 && (!partie.is('details') || partie.is('[open]') || texte(partie.children('summary')) !== n(FORMAT3.extraits))) e('FORMAT3-EXTRAITS', `les extraits sont dans une partie repliée (details fermé), au titre « ${FORMAT3.extraits} »`);

  // « Sources » (FORMAT3-SOURCES) : repliée, son titre compte ce qu'elle contient. Leur présence, leur titre et leur date : SOURCES-ABSENTE.
  const sources = $('[data-sources]');
  if (sources.length === 1) {
    const ids = sources.find('[data-source-id]').toArray().map((el) => $(el).attr('data-source-id') ?? '');
    const titre = `${FORMAT3.sources} : ${decompteDesSources(ids, attendus.sources)}`;
    if (!sources.is('details') || sources.is('[open]') || texte(sources.children('summary')) !== n(titre)) e('FORMAT3-SOURCES', `« Sources » est repliée (details fermé), au titre « ${titre} »`);
    if (sources.find('a[data-signaler-erreur-sources][href^="mailto:"]').length !== 1) e('FORMAT3-SOURCES', `« ${FORMAT3.signalerSources} » termine les sources`);
  }

  // Sommaire (FORMAT3-SOMMAIRE).
  const titres = elements('[data-corps] h2');
  const sommaires = elements('[data-sommaire]');
  if (sommaires.length !== 2) e('FORMAT3-SOMMAIRE', `deux sommaires « ${FORMAT3.sommaire} », en tête du texte (téléphone) et à côté (ordinateur) ; trouvé : ${sommaires.length}`);
  for (const s of sommaires) {
    const cibles = s.find('a[href^="#"]').toArray().map((a) => ({ ancre: ($(a).attr('href') ?? '').slice(1), libelle: n($(a).text()) }));
    const perdues = cibles.filter((c) => $(`[id="${c.ancre.replace(/"/g, '\\"')}"]`).length !== 1).map((c) => c.ancre);
    const oublies = titres.filter((h) => !cibles.some((c) => c.ancre === h.attr('id'))).map((h) => h.text().trim());
    const inconnus = cibles.filter((c) => !format3.sommaire.some((x) => n(x.libelle) === c.libelle)).map((c) => c.libelle);
    if (perdues.length > 0 || oublies.length > 0 || inconnus.length > 0) {
      e('FORMAT3-SOMMAIRE', `le sommaire mène à chaque titre du texte, avec les libellés de la page ; ancres absentes : ${perdues.join(', ') || 'aucune'} ; titres oubliés : ${oublies.join(' ; ') || 'aucun'} ; libellés inconnus : ${inconnus.join(' ; ') || 'aucun'}`);
    }
    if (texte(s.children('.rappel') as Selection) !== n(`${TEXTES_FORMAT3.rappel} ${TEXTES_FORMAT3.lienRappel}`)) e('FORMAT3-SOMMAIRE', `le sommaire rappelle « ${TEXTES_FORMAT3.rappel} ${TEXTES_FORMAT3.lienRappel} » (on peut arriver par un lien qui saute la signature)`);
  }

  // Visuel (FORMAT3-VISUEL) : le contenu d'une photo est contrôlé par PHOTO-RENDU et PHOTO-CREDIT.
  const visuels = elements('figure[data-photo], figure[data-illustration]');
  if (visuels.length !== 1) e('FORMAT3-VISUEL', `une photo du registre ou une illustration du site, une seule ; trouvé : ${visuels.length}`);
  const dessin = visuels[0]?.is('[data-illustration]') === true ? visuels[0] : undefined;
  if (dessin !== undefined) {
    const svg = dessin.children('svg, img').first();
    const nomme = svg.is('svg') ? svg.attr('role') === 'img' && (svg.attr('aria-label') ?? '').trim() !== '' : (svg.attr('alt') ?? '').trim() !== '';
    if (!nomme || !dessin.find('figcaption').text().replace(/\s+/g, ' ').trim().endsWith(FORMAT2.credit)) e('FORMAT3-VISUEL', `l'illustration est nommée (texte alternatif) et sa légende se termine par « ${FORMAT2.credit} »`);
  }

  // « À lire ensuite » : les libellés de la page (la présence de chaque page liée : PAGES-LIEES-ABSENTES).
  const suite = elements('[data-pages-liees] a').map((a) => texte(a));
  if (suite.join('|') !== Object.values(format3.ensuite).map(n).join('|')) e('FORMAT3-ENSUITE', `« ${FORMAT3.ensuite} » : ${Object.values(format3.ensuite).join(' ; ')}`);

  constats.push(...constatsMethodeDuTexte(html, fichier), ...constatsParagraphes(html, fichier));
  return constats;
}

function constatsVoituresAffichees(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], $: ReturnType<typeof cheerio.load>, attendus: AttendusFormat3, fichier: string): ConstatFormat3[] {
  const constats: ConstatFormat3[] = [];
  const e = (message: string): void => void constats.push(erreur('FORMAT3-VOITURE', message, fichier));
  const bloc = $('[data-voitures]');
  const { voitures } = format3;
  if (voitures === undefined) {
    if (bloc.length > 0) e('choix de la voiture affiché alors que la page n\'en déclare pas');
    return constats;
  }
  if (bloc.length !== 1 || bloc.attr('id') !== ID_VOITURES) {
    e(`une partie « ${voitures.titre} » (data-voitures, #${ID_VOITURES}) ; trouvé : ${bloc.length}`);
    return constats;
  }
  const texte = (el: Selection): string => n(el.text());
  if (texte(bloc.find('h2')) !== n(voitures.titre) || !texte(bloc).includes(n(voitures.introduction))) e(`titre et introduction : « ${voitures.titre} », « ${voitures.introduction} »`);
  const consignesDe = (liste: readonly { libelle: string; texte?: string | undefined }[]): string[] => liste.map((k) => `${k.libelle} ${k.texte ?? TEXTES_FORMAT3.casNonDecrit}`);
  const voulues = [
    ...voitures.liste.map((v) => {
      // Notice absente du registre : déjà signalée sur les données de la page.
      const notice = attendus.sources.get(v.notice) ?? { titre: nomVoiture(v), categorie: 'notice-constructeur' };
      return { id: v.id, bouton: `${nomVoiture(v)} ${generationDeLaNotice(notice)}`, textes: [nomVoiture(v), releveDeLaVoiture(v, notice), ...consignesDe(v.consignes)] };
    }),
    {
      id: 'autre',
      bouton: `${FORMAT3.autreVoiture} ${FORMAT3.autreGeneration}`,
      textes: [FORMAT3.autreVoiture as string, voitures.autre.introduction, ...consignesDe(voitures.autre.consignes), voitures.autre.fin],
    },
  ];
  // La feuille de style affiche la consigne de même rang que le bouton choisi : mêmes voitures, même ordre, aucun choix imposé.
  const boutons = bloc.find('input[type="radio"]').toArray().map((el) => $(el));
  const libelles = boutons.map((b) => `${(b.attr('id') ?? '').replace(/^da-m-/, '')}:${n(bloc.find(`label[for="${b.attr('id') ?? ''}"]`).text())}`);
  if (libelles.join('|') !== voulues.map((v) => `${v.id}:${n(v.bouton)}`).join('|') || boutons.some((b) => b.is('[checked], [disabled]')) || new Set(boutons.map((b) => b.attr('name'))).size !== 1) {
    e(`un bouton par voiture, puis « ${FORMAT3.autreVoiture} », dans l'ordre de la page, aucun coché d'avance ; trouvé : ${libelles.join(', ') || 'aucun'}`);
  }
  const consignes = bloc.find('.consignes').children().toArray().map((el) => $(el));
  if (consignes.map((c) => c.attr('data-voiture') ?? '').join('|') !== voulues.map((v) => v.id).join('|')) {
    e(`une consigne par bouton, dans le même ordre ; trouvé : ${consignes.map((c) => c.attr('data-voiture') ?? '?').join(', ') || 'aucune'}`);
    return constats;
  }
  voulues.forEach((v, i) => {
    const consigne = consignes[i];
    if (consigne === undefined) return;
    const lus = consigne.find('h3, p, dl > div').toArray().map((el) => ($(el).is('div') ? n(`${$(el).children('dt').text()} ${$(el).children('dd').text()}`) : n($(el).text())));
    if (lus.join('¶') !== v.textes.map(n).join('¶')) e(`« ${v.bouton} » : affiche exactement ${v.textes.map((t) => `« ${t} »`).join(', ')}`);
    const notice = voitures.liste[i]?.notice;
    if (notice !== undefined && consigne.attr('data-notice') !== notice) e(`« ${v.bouton} » : data-notice doit valoir « ${notice} »`);
  });
  // Anciennes ancres du tableau des notices : les autres pages y mènent (« Votre marque »).
  const ancres = lignes.flatMap((l) => (l.voyant !== undefined && attendus.voyants.get(l.voyant)?.page === page.id ? [ancreNotices(l.voyant)] : []));
  const perdues = ancres.filter((a) => $(`[id="${a}"]`).length !== 1);
  if (perdues.length > 0) e(`ancres attendues par les liens des autres pages : ${perdues.join(', ')}`);
  return constats;
}
