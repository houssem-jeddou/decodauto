import configDuDepot from '../../config/indexnow.json' with { type: 'json' };
import { URL_SITE, lireLastmodDuPlanDuSite, lireUrlsDuPlanDuSite, planDuSiteBienForme } from './site.ts';

// IndexNow direct, demande de changement n° 48 (acceptée par Houssem le 01/12/2026 à 18 h 58) : après chaque mise en ligne,
// la CI envoie à IndexNow les adresses nouvelles, modifiées (lastmod changé) ou retirées du plan du site depuis le dernier
// envoi réussi (travaux/etape-12/demande-changement-48.md). La clé est publique par conception : elle est servie à la racine
// du site, dans un fichier écrit à la construction depuis config/indexnow.json, la seule source de vérité.
// Fonctions pures, sans dépendance : l'intégration de construction, les contrôles, la vérification de la production, le
// script d'envoi et les tests les partagent.

export const FICHIER_CONFIG_INDEXNOW = 'config/indexnow.json';
/** Format de la clé (documentation d'IndexNow) : 8 à 128 caractères, lettres, chiffres et tiret. */
export const MOTIF_CLE_INDEXNOW = /^[a-zA-Z0-9-]{8,128}$/;
/**
 * Empreinte SHA-256 de la clé du dépôt : la clé ne change que par une demande de changement (demande n° 48, §3.1), qui met
 * aussi à jour cette empreinte. Un test la compare à la clé de config/indexnow.json.
 */
export const EMPREINTE_CLE_INDEXNOW = '72071e88fbc1cb8595d8a2998124a5d3c3e6f155296e192e9b47fbcf006f38db';
/** Point d'accès commun aux moteurs participants (documentation d'IndexNow). */
export const ADRESSE_API_INDEXNOW = 'https://api.indexnow.org/indexnow';
/** Nombre maximal d'adresses par envoi (documentation d'IndexNow). */
export const ADRESSES_PAR_ENVOI_MAX = 10_000;

export interface ConfigIndexnow {
  cle: string;
}

/** Écarts de la configuration à son schéma (contrôle INDEXNOW-CONFIG). Liste vide : configuration valide. */
export function erreursConfigIndexnow(brut: unknown): string[] {
  if (typeof brut !== 'object' || brut === null || Array.isArray(brut)) return ['la configuration doit être un objet { "cle" }'];
  const o = brut as Record<string, unknown>;
  const erreurs: string[] = [];
  const cles = Object.keys(o);
  if (cles.length !== 1 || cles[0] !== 'cle') erreurs.push(`clé attendue : exactement « cle » (trouvées : ${cles.join(', ') || 'aucune'})`);
  const cle = o['cle'];
  if (!(typeof cle === 'string' && MOTIF_CLE_INDEXNOW.test(cle))) erreurs.push('« cle » : 8 à 128 caractères parmi a-z, A-Z, 0-9 et le tiret');
  return erreurs;
}

/** Configuration validée ; lève une erreur lisible sinon (la construction échoue). */
export function configIndexnow(brut: unknown = configDuDepot): ConfigIndexnow {
  const erreurs = erreursConfigIndexnow(brut);
  if (erreurs.length > 0) throw new Error(`${FICHIER_CONFIG_INDEXNOW} : ${erreurs.join(' ; ')}`);
  return { cle: (brut as { cle: string }).cle };
}

/** Adresse du fichier de clé, à la racine du site : « /<clé>.txt ». */
export const adresseFichierCle = (cle: string): string => `/${cle}.txt`;
/** Contenu exact du fichier de clé : la clé seule, en texte UTF-8. */
export const contenuFichierCle = (cle: string): string => cle;

/** Corps JSON de l'envoi groupé : hôte et emplacement de la clé tirés de URL_SITE, jamais écrits à la main. */
export function corpsEnvoi(cle: string, adresses: readonly string[]): { host: string; key: string; keyLocation: string; urlList: string[] } {
  if (adresses.length === 0) throw new Error('IndexNow : aucune adresse à envoyer');
  if (adresses.length > ADRESSES_PAR_ENVOI_MAX) throw new Error(`IndexNow : ${adresses.length} adresses, au plus ${ADRESSES_PAR_ENVOI_MAX} par envoi`);
  const hote = new URL(URL_SITE).host;
  // Chaque adresse est remise sous sa forme normalisée (URL.href : sans retour à la ligne ni caractère de contrôle), sur
  // le seul hôte du site, en https.
  const urlList = adresses.map((a) => {
    const u = new URL(a);
    if (u.host !== hote || u.protocol !== 'https:') throw new Error(`IndexNow : adresse hors de ${URL_SITE} : ${JSON.stringify(a)}`);
    return u.href;
  });
  return { host: hote, key: cle, keyLocation: `${URL_SITE}${adresseFichierCle(cle)}`, urlList };
}

/** Résultat du calcul des adresses à envoyer. */
export type ListeAEnvoyer =
  | { etat: 'liste'; adresses: string[]; nouvelles: number; modifiees: number; retirees: number }
  | { etat: 'sans-reference' }
  | { etat: 'plan-illisible'; quel: 'dernier envoi' | 'plan actuel' };

/**
 * Adresses à envoyer (demande n° 48, §3.2) : comparaison du plan du site actuel avec le dernier plan envoyé avec succès.
 * - nouvelle (absente du dernier plan envoyé) : envoyée ;
 * - présente des deux côtés avec un lastmod différent : envoyée (le lastmod ne bouge que pour une vraie modification,
 *   règle 14 de docs/03) ; l'accueil, sans lastmod, n'est envoyé que s'il est nouveau ;
 * - retirée du plan (elle redirige en 301 par la règle 14) : envoyée, comme le demande la FAQ d'IndexNow (D5) ;
 * - sans dernier envoi (undefined) : aucune liste, le lancement manuel « tout envoyer » prend le relais ;
 * - `toutEnvoyer` : toutes les adresses du plan actuel (premier envoi, D2).
 * L'ordre suit le plan actuel, puis les adresses retirées dans l'ordre du dernier plan envoyé.
 */
export function adressesAEnvoyer(dernierEnvoi: string | undefined, actuel: string, toutEnvoyer = false): ListeAEnvoyer {
  if (!planDuSiteBienForme(actuel)) return { etat: 'plan-illisible', quel: 'plan actuel' };
  const urlsActuelles = lireUrlsDuPlanDuSite(actuel);
  if (toutEnvoyer) return { etat: 'liste', adresses: urlsActuelles, nouvelles: urlsActuelles.length, modifiees: 0, retirees: 0 };
  if (dernierEnvoi === undefined) return { etat: 'sans-reference' };
  if (!planDuSiteBienForme(dernierEnvoi)) return { etat: 'plan-illisible', quel: 'dernier envoi' };
  const urlsEnvoyees = lireUrlsDuPlanDuSite(dernierEnvoi);
  const dejaEnvoyees = new Set(urlsEnvoyees);
  const presentes = new Set(urlsActuelles);
  const datesEnvoyees = lireLastmodDuPlanDuSite(dernierEnvoi);
  const datesActuelles = lireLastmodDuPlanDuSite(actuel);
  const nouvelles = urlsActuelles.filter((u) => !dejaEnvoyees.has(u));
  const modifiees = urlsActuelles.filter((u) => dejaEnvoyees.has(u) && datesActuelles.get(u) !== datesEnvoyees.get(u));
  const retirees = urlsEnvoyees.filter((u) => !presentes.has(u));
  const choisies = new Set([...nouvelles, ...modifiees]);
  const adresses = [...urlsActuelles.filter((u) => choisies.has(u)), ...retirees];
  return { etat: 'liste', adresses, nouvelles: nouvelles.length, modifiees: modifiees.length, retirees: retirees.length };
}

/** Lecture d'une réponse d'IndexNow (documentation et FAQ lues le 01/12/2026 par le chat de pilotage). */
export interface LectureReponse {
  /** Envoi accepté : le dernier envoi réussi est mis à jour. */
  accepte: boolean;
  /** Un seul nouvel essai, seulement sur une erreur réseau (jamais sur 429 : attendre au moins 10 minutes). */
  reessayer: boolean;
  sens: string;
}

export function lireReponse(statut: number): LectureReponse {
  switch (statut) {
    case 200:
      return { accepte: true, reessayer: false, sens: 'adresses reçues' };
    case 202:
      return { accepte: true, reessayer: false, sens: 'adresses reçues, validation de la clé en attente' };
    case 400:
      return { accepte: false, reessayer: false, sens: 'requête mal formée' };
    case 403:
      return { accepte: false, reessayer: false, sens: 'clé non valide (fichier de clé introuvable ou contenu différent)' };
    case 422:
      return { accepte: false, reessayer: false, sens: "adresse hors de l'hôte, ou clé qui ne correspond pas" };
    case 429:
      return { accepte: false, reessayer: false, sens: 'trop de requêtes : attendre au moins 10 minutes ; reprise au passage suivant' };
    case 0:
      return { accepte: false, reessayer: true, sens: 'erreur réseau' };
    default:
      return { accepte: false, reessayer: false, sens: 'réponse inattendue' };
  }
}
