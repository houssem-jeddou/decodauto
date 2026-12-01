// Envoi IndexNow après une mise en ligne (demande de changement n° 48, §3.2 et §3.3). Fonctions pures : la lecture du plan
// du site en ligne, l'envoi à IndexNow et l'attente sont injectés, ce qui permet de tester chaque cas sans réseau.
// Le job « indexnow » de la CI l'appelle par scripts/envoyer-indexnow.ts ; il ne fait jamais échouer la CI : un échec
// laisse un avertissement, et les adresses en attente repartent au passage suivant (le dernier envoi réussi ne bouge pas).
import { ADRESSES_PAR_ENVOI_MAX, adressesAEnvoyer, corpsEnvoi, lireReponse } from '../../src/lib/indexnow.ts';

export interface OptionsEnvoi {
  /** Mode d'indexation du dépôt (double clé : variable SITE_INDEXABLE et drapeau versionné). */
  indexable: boolean;
  /** Lancement manuel « tout envoyer » (premier envoi, D2). */
  toutEnvoyer: boolean;
  cle: string;
  /** Plan du site du dossier déployé (dist/sitemap.xml). */
  planDeploye: string;
  /** Dernier plan du site envoyé avec succès (artefact « indexnow-dernier-envoi »), ou undefined s'il n'y en a aucun. */
  dernierEnvoi: string | undefined;
  /** La liste des artefacts n'a pas pu être lue (API de GitHub) : ce n'est pas l'absence de dernier envoi. */
  referenceIllisible?: boolean;
  /** Lit le plan du site en ligne ; undefined si la lecture échoue. */
  lirePlanEnLigne: () => Promise<string | undefined>;
  /** Envoie le corps JSON à IndexNow ; statut 0 sur une erreur réseau. */
  poster: (corps: string) => Promise<{ statut: number; corps: string }>;
  attendre: (ms: number) => Promise<void>;
  journal: (message: string) => void;
  /** Lectures du plan du site en ligne avant de renoncer (propagation de Cloudflare) et attente entre deux lectures. */
  lectures?: number;
  attenteLectureMs?: number;
  /** Attente avant le seul nouvel essai, sur une erreur réseau. */
  attenteNouvelEssaiMs?: number;
}

export interface ResultatEnvoi {
  /** Envoi fait et accepté (200 ou 202). */
  envoye: boolean;
  /** Plan à garder comme dernier envoi réussi : le plan en ligne quand il est accepté, ou quand il n'y avait rien à envoyer. */
  planAGarder?: string;
  /** Avertissements (INDEXNOW-ENVOI) : rien n'est cassé, les adresses restent en attente. */
  avertissements: string[];
  /** Adresses envoyées et accueillies, pour le journal et le résumé du job. */
  adresses: string[];
  bilan: string;
}

const normaliser = (xml: string): string => xml.replace(/\r\n/g, '\n').trim();

export async function envoyerIndexnow(o: OptionsEnvoi): Promise<ResultatEnvoi> {
  const avertir = (message: string, bilan: string): ResultatEnvoi => ({ envoye: false, avertissements: [message], adresses: [], bilan });
  if (!o.indexable) return { envoye: false, avertissements: [], adresses: [], bilan: 'IndexNow : mode non indexable, rien envoyé.' };

  // Propagation de Cloudflare : attendre que le plan du site en ligne soit celui du dossier déployé.
  const lectures = o.lectures ?? 4;
  let enLigne: string | undefined;
  for (let i = 1; i <= lectures; i++) {
    enLigne = await o.lirePlanEnLigne();
    if (enLigne !== undefined && normaliser(enLigne) === normaliser(o.planDeploye)) break;
    o.journal(`Plan du site en ligne ${enLigne === undefined ? 'illisible' : 'différent de celui du site déployé'} (lecture ${i} sur ${lectures}).`);
    enLigne = undefined;
    if (i < lectures) await o.attendre(o.attenteLectureMs ?? 60_000);
  }
  if (enLigne === undefined) {
    return avertir("le plan du site en ligne n'est pas celui du site déployé : rien envoyé, les adresses restent en attente du passage suivant", 'IndexNow : rien envoyé (plan du site en ligne pas à jour).');
  }

  const liste = adressesAEnvoyer(o.dernierEnvoi, enLigne, o.toutEnvoyer);
  if (liste.etat === 'sans-reference' && o.referenceIllisible === true) {
    return avertir("liste des artefacts illisible (API de GitHub) : rien envoyé ; relancer le workflow à la main sans « envoyer_tout », les adresses restent en attente", 'IndexNow : rien envoyé (dernier envoi illisible).');
  }
  if (liste.etat === 'sans-reference') {
    return avertir('aucun dernier envoi réussi retrouvé (premier passage, ou artefact expiré) : lancer le workflow à la main avec « envoyer_tout »', 'IndexNow : rien envoyé (pas de dernier envoi de référence).');
  }
  if (liste.etat === 'plan-illisible') return avertir(`${liste.quel} : plan du site illisible, rien envoyé`, 'IndexNow : rien envoyé (plan du site illisible).');
  if (liste.adresses.length === 0) {
    return { envoye: false, planAGarder: enLigne, avertissements: [], adresses: [], bilan: 'IndexNow : aucune adresse nouvelle, modifiée ou retirée depuis le dernier envoi.' };
  }

  if (liste.adresses.length > ADRESSES_PAR_ENVOI_MAX) {
    return avertir(`${liste.adresses.length} adresses à envoyer, au plus ${ADRESSES_PAR_ENVOI_MAX} par envoi : rien envoyé`, 'IndexNow : rien envoyé (liste trop longue).');
  }
  let corps: string;
  try {
    corps = JSON.stringify(corpsEnvoi(o.cle, liste.adresses));
  } catch (e) {
    return avertir(`liste refusée (${e instanceof Error ? e.message : String(e)}) : rien envoyé`, 'IndexNow : rien envoyé (liste refusée).');
  }
  let reponse = await o.poster(corps);
  let lecture = lireReponse(reponse.statut);
  if (lecture.reessayer) {
    o.journal(`IndexNow : ${lecture.sens}, nouvel essai dans ${Math.round((o.attenteNouvelEssaiMs ?? 30_000) / 1000)} s.`);
    await o.attendre(o.attenteNouvelEssaiMs ?? 30_000);
    reponse = await o.poster(corps);
    lecture = lireReponse(reponse.statut);
  }
  const detail = `${liste.adresses.length} adresse(s) : ${liste.nouvelles} nouvelle(s), ${liste.modifiees} modifiée(s), ${liste.retirees} retirée(s)`;
  if (!lecture.accepte) {
    return avertir(`réponse ${reponse.statut} (${lecture.sens}) pour ${detail} : rien n'est cassé, les adresses repartent au passage suivant`, `IndexNow : envoi refusé, réponse ${reponse.statut}.`);
  }
  return { envoye: true, planAGarder: enLigne, avertissements: [], adresses: (JSON.parse(corps) as { urlList: string[] }).urlList, bilan: `IndexNow : ${detail} envoyée(s), réponse ${reponse.statut} (${lecture.sens}).` };
}

/** Artefact d'un passage précédent, tel que l'API de GitHub le décrit (liste des artefacts du dépôt). */
export interface Artefact {
  name: string;
  expired: boolean;
  created_at: string;
  workflow_run?: { id?: number; head_branch?: string; repository_id?: number; head_repository_id?: number } | null;
}

/**
 * Dernier artefact « indexnow-dernier-envoi » encore disponible, produit sur la branche main **du dépôt lui-même** :
 * identifiant de son passage, ou undefined. Dépôt public : une pull request venue de la branche « main » d'un fork fait
 * tourner son propre workflow et peut téléverser un artefact du même nom, avec head_branch « main » ; seul l'identifiant du
 * dépôt de tête (head_repository_id = repository_id) l'écarte (revue de l'application de la demande n° 48).
 */
export function passageDuDernierEnvoi(artefacts: readonly Artefact[], nom = 'indexnow-dernier-envoi'): number | undefined {
  const candidats = artefacts
    .filter(
      (a) =>
        a.name === nom &&
        !a.expired &&
        a.workflow_run?.head_branch === 'main' &&
        typeof a.workflow_run.id === 'number' &&
        typeof a.workflow_run.repository_id === 'number' &&
        a.workflow_run.head_repository_id === a.workflow_run.repository_id,
    )
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  return candidats[0]?.workflow_run?.id ?? undefined;
}
