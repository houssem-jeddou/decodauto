// ---------------------------------------------------------------------------------------------
// Contrôles du format 3 (demandes de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages, et n° 51, son
// extension ; src/lib/format3.ts, src/lib/accueil-format3.ts). Appelés par controlerPage et controlerHtml (controle.ts) à la place des contrôles des blocs que
// ce format remplace (encadré, repères, signature, ligne de transparence, tableau des notices, fiches). Le reste ne change pas :
// base voyants, citations, empreintes, coûts, title, H1, description, élément unique, étapes, « Sources », part citée, liens.
//
// Sur les données de la page (constatsTextesFormat3) :
//  - FORMAT3-PRUDENCE : une situation dont le niveau est « non » dit de s'arrêter ou de ne pas démarrer, dans la phrase affichée
//    en grand ; de même la réponse directe d'une page dont la première situation est à « non » ; le texte affiché d'une situation
//    dit chaque geste que demande l'action validée (GESTES), et d'agir sans attendre quand l'urgence validée est immédiate ;
//  - FORMAT3-NORME : un grade ou une norme (5W30, ACEA C3, DOT 4…) affiché par une situation ou par la réponse directe est écrit dans
//    les données validées de la page ;
//  - FORMAT3-LAMPE : un des voyants dessinés à côté d'une situation a la couleur de sa ligne ; une situation saisie dit les siens ;
//  - FORMAT3-VOITURE : chaque voiture a une consigne par situation, dans l'ordre, avec le libellé de l'état du voyant (fixe,
//    clignotant, rouge, STOP…) ; elle a un texte si et seulement si sa notice est citée pour cette situation ; une notice qui
//    impose l'arrêt immédiat le dit ; les pages annoncées sont celles des citations ; marque et modèle sont ceux de la notice,
//    dont le registre donne la génération ;
//  - FORMAT3-AUTRE : « Une autre voiture » a sa consigne pour chaque situation, voyant rouge et STOP compris, avec chaque geste que
//    demande l'action validée ; elle suit aussi « Ce cas n'est pas décrit… » d'une voiture dont la notice ne dit rien ;
//  - FORMAT3-PRIX : une panne affiche une fourchette relevée ou les mots prévus à sa place, jamais les deux, jamais un montant écrit
//    à la main ; « gratuit », « rien à payer » et « le prix du bidon » seulement pour ce qui ne passe pas par le garage ; la phrase
//    sous le tableau date le relevé (mois du plus ancien).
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
//  - FORMAT3-VISUEL : une photo du registre ou une illustration du site, nommée, et une seule ; avec une photo, l'illustration de la
//    page peut s'y ajouter une fois, dans le texte ;
//  - FORMAT2-METHODE et FORMAT2-PARAGRAPHES : mêmes règles qu'au format 2 sur le texte rédigé.
// Page de tous les voyants (outil) : FORMAT3-TOUS-VOYANTS et FORMAT3-DESSINS, dans controle-outil-format3.ts. Page d'un code, tutoriel et
// dossier : FORMAT3-CODE, FORMAT3-TUTORIEL et FORMAT3-HISTORIQUE, dans controle-types-format3.ts.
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
  adresseDuVoyant,
  ancreCas,
  citationsStop,
  decompteDesSources,
  extraitsDeLaPage,
  generationDeLaNotice,
  informative,
  noticesLues,
  prixDeLaCause,
  releveDeLaVoiture,
  sansArticleRepete,
  signatureFormat3,
  texteDeLaConsigne,
  textesAutoroute,
  titreDesExtraits,
  voitureDeLaNotice,
  voituresDesRenvois,
  voyantsDuCas,
} from './format3.ts';
import { constatsDeLaListe, constatsListeAffichee, rangeesDeLaListe } from './controle-outil-format3.ts';
import { constatsBlocsDuType, constatsEnClair } from './controle-types-format3.ts';
import type { DonneesDeLaListe } from './outil-format3.ts';
import { TEXTES_FORMAT3 } from './charte.ts';
import { pagesDuReleve, pagesDuRenvoi } from './pages-citees.ts';
import { fourchetteAffichee, montantDate, type DonneesCouts } from './cout.ts';
import type { LigneResolue } from './calcul.ts';
import { PRIX_SANS_GARAGE, type Cas, type Format3, type LibelleAutre, type LibelleConsigne, type Voiture } from '../schemas/format3.ts';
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
  /** Page de tous les voyants : plan du site, libellé de chaque page construite, consigne de chaque voyant sur sa page. */
  liste?: Omit<DonneesDeLaListe, 'voyants'> | undefined;
}
const donneesDeLaListe = (donnees: DonneesFormat3): DonneesDeLaListe => ({ voyants: donnees.voyants, plan: donnees.liste?.plan ?? new Map(), libelles: donnees.liste?.libelles ?? new Map(), casDesVoyants: donnees.liste?.casDesVoyants });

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
  { geste: 'levez le pied', demande: /\b(?:levez le pied|ralentissez)\b/, dit: /\b(?:levez le pied|ralentissez|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'coupez le moteur', demande: /\bcoupez le (?:moteur|contact)\b/, dit: /\bcoupez le (?:moteur|contact)\b/ },
  { geste: 'sans couper le moteur', demande: /\bsans couper le moteur\b/, dit: /\b(?:sans couper|ne coupez pas) le moteur\b/ },
  { geste: 'contact coupé', demande: /\bcontact coupe\b/, dit: /\bcontact coupe\b/ },
  { geste: 'ne démarrez pas', demande: /\bne demarrez pas\b/, dit: /\bne demarrez pas\b/ },
  { geste: 'ne redémarrez pas', demande: /\bne (?:le )?redemarrez pas\b/, dit: /\bne (?:le )?redemarrez pas\b/ },
  { geste: 'ne repartez pas', demande: /\bne repartez pas\b(?! (?:si|avant)\b)/, dit: /\bne repartez pas\b/ },
  { geste: 'ne repartez pas si votre notice l\'interdit', demande: /\bne repartez pas si\b/, dit: /\b(?:ne repartez pas|ne repartez que si votre notice le permet|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'ne repartez pas avant l\'appoint', demande: /\bne repartez pas avant\b/, dit: /\b(?:ne repartez pas|avant de repartir)\b/ },
  { geste: 'ne repartez que si votre notice le permet', demande: /\bne repartez que si\b/, dit: /\b(?:ne repartez que si votre notice le permet|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'ne roulez pas sur un pneu à plat', demande: /\bne roulez pas avec\b/, dit: /\bne (?:roulez|repartez) pas\b/ },
  { geste: 'prudemment', demande: /\b(?:prudemment|avec menagement)\b/, dit: /\b(?:prudemment|avec menagement|doucement|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'à allure modérée', demande: /\ballure moderee\b/, dit: /\b(?:allure moderee|doucement|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'adaptez votre vitesse', demande: /\badaptez (?:\S+ ){0,3}votre vitesse\b/, dit: /\b(?:adaptez (?:\S+ ){0,3}votre vitesse|roulez moins vite)\b/ },
  { geste: 'sans manœuvre brusque', demande: /\bmanoeuvres brusques\b/, dit: /\b(?:brusques?|sans a coups?)\b/ },
  { geste: 'en freinant progressivement', demande: /\bfreinant progressivement\b/, dit: /\bfrein(?:ant|ez) (?:progressivement|doucement)\b/ },
  { geste: 'tenez fermement le volant', demande: /\btenez fermement le volant\b/, dit: /\btenez (?:bien|fermement) le volant\b/ },
  { geste: 'desserrez le frein', demande: /\bdesserrez\b/, dit: /\bdesserrez\b/ },
  { geste: 'à bas régime', demande: /\breduisant le regime moteur\b/, dit: /\b(?:bas regime|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'une vingtaine de minutes', demande: /\bvingtaine de minutes\b/, dit: /\b(?:vingtaine de|vingt|20) minutes\b/ },
  { geste: 'jusqu\'à ce que le voyant s\'éteigne', demande: /\bjusqu a l extinction\b/, dit: /\bjusqu a (?:l extinction|ce qu il s eteigne|ce que le voyant s eteigne)\b/ },
  { geste: 'attendez que le voyant s\'éteigne', demande: /\battendez que le voyant s eteigne\b/, dit: /\battendez (?:que le voyant|qu il) s eteigne\b/ },
  { geste: 'allez droit au garage', demande: /\bgarage le plus proche\b|\bjusqu au garage\b/, dit: /\b(?:garage le plus proche|droit au garage|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'allez au garage', demande: /\ballez (?:\S+ ){0,3}(?:au|dans un) garage\b/, dit: /\b(?:garage|atelier|reparateur|reseau)\b/ },
  { geste: 'appelez un garage ou l\'assistance', demande: /\bfaites appel\b/, dit: /\b(?:appelez|faites (?:imperativement )?appel)\b/ },
  { geste: 'vérifiez le niveau', demande: /\bverifiez (?:\S+ ){0,3}le niveau\b/, dit: /\b(?:verifiez|controlez) (?:\S+ ){0,3}le niveau\b/ },
  { geste: 'faites l\'appoint', demande: /\b(?:completez|faites l appoint|fait l appoint)\b/, dit: /\b(?:completez|ajoutez|faites l appoint)\b/ },
  { geste: 'au moins la quantité indiquée par la notice', demande: /\bquantite minimale\b/, dit: /\b(?:quantite (?:minimale|indiquee)|au moins \d+ (?:l|litres))\b/ },
  { geste: 'avant zéro kilomètre', demande: /\bavant la fin (?:de l autonomie|des kilometres)\b/, dit: /\b(?:avant (?:la fin|zero|0 km)|a (?:zero|0 km))\b/ },
  { geste: 'dites que de l\'AdBlue vient d\'être ajouté', demande: /\bsignalez le\b/, dit: /\b(?:signalez|dites) le\b/ },
  { geste: 'par petites quantités', demande: /\bpar petites quantites\b/, dit: /\b(?:par petites quantites|peu a la fois)\b/ },
  { geste: 'relisez la jauge', demande: /\breverifiez\b/, dit: /\b(?:reverifiez|relisez)\b/ },
  { geste: 'vérifiez la pression', demande: /\bverifiez (?:\S+ ){0,3}la pression\b/, dit: /\b(?:verifiez|controlez) (?:\S+ ){0,3}la pression\b/ },
  { geste: 'changez la roue ou utilisez le kit', demande: /\bchangez la roue\b/, dit: /\b(?:changez la roue|roue de secours|kit)\b/ },
  { geste: 'regonflez', demande: /\bregonflez\b/, dit: /\bregonflez\b/ },
  { geste: 'réinitialisez le système', demande: /\breinitialisez\b/, dit: /\breinitialisez\b/ },
  { geste: 'faites la révision', demande: /\bfaites faire la (?:revision|vidange)\b/, dit: /\b(?:revision|vidange)\b/ },
  { geste: 'remettez l\'indicateur à zéro', demande: /\bremettre l indicateur a zero\b/, dit: /\bremett(?:re|ez) (?:\S+ ){0,3}a zero\b/ },
  { geste: 'éteignez les équipements électriques', demande: /\beteignez les equipements\b/, dit: /\b(?:eteignez|ne (?:le )?redemarrez pas)\b/ },
  { geste: 'pas de siège enfant à l\'avant', demande: /\bn installez pas de siege enfant\b/, dit: /\bpas de siege enfant\b/ },
  { geste: 'réactivez l\'airbag', demande: /\breactivez l airbag\b/, dit: /\b(?:reactivez|remettez) (?:l airbag|le)\b/ },
  { geste: 'faites vérifier la voiture', demande: /\b(?:faites|faire) (?:ensuite )?(?:verifier|controler)\b/, dit: /\b(?:faites|faire|passez) (?:ensuite )?(?:la |les )?(?:verifier|controler|voir)\b/ },
  { geste: 'faites remplacer les plaquettes usées', demande: /\bremplacer celles qui sont usees\b/, dit: /\bremplacer\b/ },
  { geste: 'régime pas trop bas', demande: /\bregime moteur pas trop bas\b/, dit: /\b(?:regime (?:moteur )?pas trop bas|moteur tourner trop (?:bas|lentement)|sous regime)\b/ },
  { geste: 'suivez la consigne de l\'autre voyant, plus prudente', demande: /\bc est sa consigne plus prudente\b/, dit: /\b(?:arretez vous|consigne (?:d apres )?plus prudente)\b/ },
  // Situations sans voyant des pages panne, des tutoriels et du dossier (demande de changement n° 51, lot 2).
  { geste: 'dans un endroit sûr', demande: /\bdans un endroit sur\b/, dit: /\bdans un endroit sur\b/ },
  { geste: 'avant de reprendre la route', demande: /\bavant de reprendre la route\b/, dit: /\bavant de (?:reprendre la route|repartir)\b/ },
  { geste: 'éloignez-vous de la voiture', demande: /\beloignez vous de la voiture\b/, dit: /\beloignez vous de la voiture\b/ },
  { geste: 'si un voyant s\'allume, suivez sa consigne', demande: /\bsi un voyant s allume\b/, dit: /\bsuivez sa consigne\b/ },
  { geste: 'si elle perd aussi de la puissance, arrêtez-vous', demande: /\bsuivez la ligne moteur essence plus prudente\b/, dit: /\barretez vous dans un endroit sur\b/ },
  { geste: 'suivez votre notice', demande: /\ben suivant (?:votre notice|la notice de votre voiture)\b|\bsuivez la procedure de votre notice\b/, dit: /\bsuivez (?:d abord )?(?:votre notice|la procedure de votre notice)\b/ },
  { geste: 'n\'insistez pas', demande: /\bn insistez pas\b/, dit: /\b(?:n insistez pas|apres quelques essais arretez vous)\b/ },
  { geste: 'attendez entre deux essais', demande: /\battendez quelques instants\b/, dit: /\battendez quelques instants\b/ },
  { geste: 'après plusieurs essais, n\'insistez pas et appelez un garage', demande: /\bvoyez la ligne precedente\b/, dit: /\bn insistez pas appelez un garage\b/ },
  { geste: 'au moins 5 litres', demande: /\bau moins 5 litres\b/, dit: /\bau moins 5 litres\b/ },
  { geste: 'ouvrez les vitres', demande: /\bouvrez les vitres\b/, dit: /\bouvrez les vitres\b/ },
  { geste: 'vitres ouvertes jusqu\'au garage', demande: /\bvitres ouvertes\b/, dit: /\bvitres ouvertes\b/ },
  { geste: 'baissez le régime', demande: /\breduisez le regime\b/, dit: /\b(?:baissez|reduisez) le regime\b/ },
  { geste: 'accélérez en douceur', demande: /\bevitez les accelerations brutales\b/, dit: /\baccelerez en douceur\b/ },
  { geste: 'à régime moyen, sans forcer', demande: /\ba regime moyen\b/, dit: /\ba regime moyen sans forcer\b/ },
  { geste: 'rajoutez le carburant que conseille la notice', demande: /\brajoutez des que possible le carburant\b/, dit: /\brajoutez des que possible (?:l essence|le carburant)\b/ },
  { geste: 'faites faire l\'appoint par un atelier', demande: /\bfaites faire l appoint\b/, dit: /\bfaites faire l appoint\b/ },
  { geste: 'arrêtez le moteur', demande: /\barretez le moteur\b/, dit: /\b(?:arretez|coupez) le moteur\b/ },
  // Pages informatives : niveaux et fluides, pneus et obligations (demande de changement n° 51, lot 3).
  { geste: 'évitez de démarrer', demande: /\bevitez de demarrer\b/, dit: /\b(?:evitez de demarrer|ne demarrez pas)\b/ },
  { geste: 'ne poursuivez pas votre trajet', demande: /\bne (?:poursuivez|continuez) pas\b/, dit: /\b(?:ne (?:poursuivez|continuez|roulez|demarrez|repartez) pas|n entrez pas)\b/ },
  { geste: 'ne roulez plus avec la voiture', demande: /\bne roulez (?:plus|pas) avec la voiture\b/, dit: /\bne (?:roulez|demarrez|repartez) (?:plus|pas)\b/ },
  { geste: 'n\'en versez pas', demande: /\bne versez pas\b/, dit: /\b(?:n en|ne) (?:versez|mettez) pas\b/ },
  { geste: 'en cas de doute, demandez au réseau', demande: /\bdemandez (?:au|l avis du) reseau\b/, dit: /\b(?:reseau|concessionnaire|garage de la marque)\b/ },
  { geste: 'à 80 km/h et 300 km au plus', demande: /\b80 km h au plus\b/, dit: /\b80 km h\b.*\b300 km\b|\b300 km\b.*\b80 km h\b/ },
  { geste: 'faites changer l\'huile', demande: /\bfaites changer l huile\b/, dit: /\bfaites (?:la )?changer(?: l huile| la)?\b/ },
  { geste: 'moteur froid', demande: /\bmoteur froid\b/, dit: /\bmoteur froid\b/ },
  { geste: 'sans dépasser le maxi', demande: /\bsans le depasser\b/, dit: /\b(?:sans (?:jamais )?le depasser|ne depassez (?:pas|jamais) le maxi?)\b/ },
  { geste: 'n\'ouvrez jamais le bouchon à chaud', demande: /\bn ouvrez jamais le bouchon\b/, dit: /\bn ouvrez jamais (?:\S+ ){0,2}bouchon (?:a chaud|(?:quand le )?moteur (?:est )?chaud)\b/ },
  { geste: 'surveillez le niveau', demande: /\bsurveillant le niveau\b/, dit: /\bsurveillez (?:le niveau|le)\b/ },
  { geste: 'faites-le remplacer', demande: /\bfaites l(?:e|es) remplacer\b|\bfaites remplacer le pneu\b/, dit: /\bfaites (?:l(?:e|a|es) )?(?:remplacer|changer)\b/ },
  { geste: 'en cas de baisse anormale, consultez le réseau', demande: /\bconsultez le reseau\b/, dit: /\b(?:montrez|amenez|allez|appelez|consultez)\b.*\b(?:reseau|garage)\b/ },
  { geste: 'à la norme que demande la notice', demande: /\bsi elle porte aussi la norme\b/, dit: /\bsi (?:elle|le bidon) porte aussi la norme\b/ },
  { geste: 'prenez d\'abord l\'huile prévue', demande: /\bprenez d abord l huile prevue\b/, dit: /\bprenez d abord l huile prevue\b/ },
  { geste: 'jamais par grand froid', demande: /\bjamais s il fait moins de\b/, dit: /\bjamais s il fait moins de\b/ },
  { geste: 'les deux pneus du même essieu', demande: /\bmeme essieu\b/, dit: /\bmeme essieu\b|\bles deux (?:pneus )?(?:avant|de devant)\b/ },
  { geste: 'si les pneus ne sont pas endommagés', demande: /\bsi les pneus ne sont pas endommages\b/, dit: /\bsi (?:les pneus|aucun pneu) (?:\S+ ){0,2}(?:endommages?|abimes?|intacts?)\b/ },
  { geste: 'faites réparer', demande: /\bfaites les reparer\b|\bpour les faire reparer\b/, dit: /\b(?:reparer|reparation)\b/ },
  { geste: 'la contre-visite dans les deux mois', demande: /\bdans les deux mois\b/, dit: /\bdans les deux mois\b/ },
  { geste: 'un contrôle technique complet', demande: /\brepasser un controle technique complet\b/, dit: /\bcontrole (?:technique )?complet\b/ },
  { geste: 'prenez rendez-vous', demande: /\bprenez rendez vous\b/, dit: /\bprenez rendez vous\b/ },
  { geste: 'demandez comment y amener la voiture', demande: /\bcomment l y amener\b/, dit: /\bcomment (?:l y amener|y amener la voiture)\b/ },
  { geste: 'sauf si un voyant ou un défaut demande de s\'arrêter', demande: /\bsauf si un voyant\b/, dit: /\bsauf si un voyant ou un defaut\b/ },
  { geste: 'quatre pneus hiver, ou des chaînes ou chaussettes', demande: /\bil faut quatre pneus hiver\b/, dit: /\bquatre pneus hiver\b.*\bchaussettes\b/ },
  { geste: 'respectez le panonceau qui impose les chaînes', demande: /\bun panonceau peut imposer\b/, dit: /\bpanonceau\b.*\bmontez\b|\brespectez le\b/ },
  { geste: 'gardez-les à bord', demande: /\bgardez les a bord\b/, dit: /\b(?:gardez|laissez) les (?:a bord|dans le coffre)\b/ },
  { geste: 'montez-les sur au moins deux roues motrices', demande: /\bau moins deux roues motrices au premier\b/, dit: /\bmontez\b.*\b(?:au moins )?deux roues motrices\b/ },
  { geste: 'au premier endroit sûr', demande: /\bau premier endroit sur\b/, dit: /\bau premier endroit sur\b/ },
  { geste: 'n\'ajoutez pas de liquide', demande: /\bne faites pas l appoint\b/, dit: /\bn ajoutez pas de liquide\b/ },
  { geste: 'moteur froid', demande: /\bappoint moteur froid\b/, dit: /\bmoteur froid\b/ },
  { geste: 'le liquide que demande la notice', demande: /\bliquide preconise par votre notice\b/, dit: /\bliquide que demande votre notice\b/ },
  { geste: 'sans dépasser le maxi', demande: /\bsans depasser le repere maxi\b/, dit: /\bne depassez pas le repere maxi\b/ },
  { geste: 'faites remplacer la batterie par un garage', demande: /\bfaites la remplacer par un garage\b/, dit: /\bfaites la remplacer par un garage\b/ },
  { geste: 'une batterie équivalente à celle d\'origine', demande: /\bbatterie equivalente\b/, dit: /\bbatterie equivalente\b/ },
  { geste: 'ne la changez vous-même que si la notice le permet', demande: /\bne la changez vous meme que si\b/, dit: /\bne la changez vous meme que si\b/ },
  { geste: 'n\'utilisez pas une batterie abîmée', demande: /\bne l utilisez pas\b/, dit: /\bne demarrez pas et ne roulez pas avec\b/ },
  { geste: 'ne la rechargez pas, ne démarrez pas avec des câbles', demande: /\bne la rechargez pas et ne demarrez pas avec des cables\b/, dit: /\bne la rechargez pas et ne demarrez pas avec des cables\b/ },
  { geste: 'un chargeur de 12 volts, pour batterie au plomb', demande: /\bchargeur prevu pour une batterie au plomb de 12 volts\b/, dit: /\bchargeur de 12 volts\b.*\bbatteries au plomb\b/ },
  { geste: 'dans un endroit aéré', demande: /\bendroit aere\b/, dit: /\bendroit aere\b/ },
  { geste: 'hors d\'un endroit fermé', demande: /\bhors d un endroit ferme\b/, dit: /\bhors d un endroit ferme\b/ },
  { geste: 'moteur tournant au moins 30 minutes, à l\'arrêt, avant de rouler', demande: /\ba l arret au moins 30 minutes\b/, dit: /\bau moins 30 minutes avant de rouler\b.*\brestez a l arret\b/ },
  { geste: 'jusqu\'à ce que le message disparaisse', demande: /\bjusqu a ce que le message disparaisse\b/, dit: /\bjusqu a ce que le message disparaisse\b/ },
  { geste: 'resserrez et nettoyez les cosses', demande: /\bresserrez ou nettoyez les cosses\b/, dit: /\bresserrez les cosses\b.*\bnettoyez les\b/ },
  { geste: 'démarrez avec une autre batterie', demande: /\bdemarrez avec une autre batterie\b/, dit: /\bdemarrez avec une autre batterie\b/ },
  { geste: 'faites réviser la batterie', demande: /\bfaites reviser la batterie\b/, dit: /\bfaites reviser la batterie\b/ },
  { geste: 'n\'ouvrez pas la batterie, n\'y ajoutez rien', demande: /\bn ouvrez pas la batterie\b/, dit: /\bn ouvrez pas la batterie et n ajoutez rien dedans\b/ },
  { geste: 'laissez refroidir le moteur', demande: /\blaissez refroidir le moteur\b/, dit: /\blaissez refroidir(?: le moteur)?\b/ },
  { geste: 'regardez les pneus', demande: /\bverifiez l etat des pneus\b/, dit: /\b(?:regardez|verifiez) (?:l etat des |les )pneus\b/ },
  { geste: 'appelez un concessionnaire de la marque', demande: /\bcontactez un concessionnaire\b/, dit: /\bappelez un concessionnaire\b/ },
];
/** Gestes de l'action validée que le texte affiché ne dit pas. */
export function gestesTus(action: string, affiche: string): string[] {
  const [demande, dit] = [n(action), n(affiche)];
  return GESTES.filter((g) => g.demande.test(demande) && !g.dit.test(dit)).map((g) => g.geste);
}
/**
 * Mots qui disent d'agir sans attendre. Le format 3 n'écrit plus l'urgence de la grille à côté du verdict : quand elle est
 * « immédiate » et que la voiture peut rouler, la consigne doit la dire. (À « non », la consigne dit déjà de s'arrêter.)
 */
const SANS_ATTENDRE = /\b(?:sans attendre|au plus tot|au plus vite|tout de suite|immediatement|des que possible|des que la circulation le permet)\b/;
export const urgenceTue = (ligne: Pick<LigneResolue, 'verdict' | 'urgence'>, affiche: string): boolean => ligne.urgence === 'immédiate' && !interdit(ligne.verdict) && !SANS_ATTENDRE.test(n(affiche));
/** Montant en euros écrit à la main. */
const EUROS = /\d[\s\u00a0\u202f]*(?:€|euros?\b)/i;
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] as const;

const nomVoiture = (v: Pick<Voiture, 'marque' | 'modele'>): string => `${v.marque} ${v.modele}`;

// ---- Données de la page --------------------------------------------------------------------------------------------------

export function constatsTextesFormat3(page: PageEditoriale, lignes: readonly LigneResolue[], donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  const { format3 } = page;
  if (format3 === undefined) return [erreur('FORMAT3-CAS', 'page au format 3 sans champ « format3 »', fichier)];
  const enClair: ConstatFormat3[] = [];
  constatsEnClair(page, (regle, message) => void enClair.push(erreur(regle, message, fichier)));
  return [
    ...enClair,
    ...constatsPrudence(page, format3, lignes, donnees, fichier),
    ...constatsMemeConsigne(page, format3, lignes, donnees, fichier),
    ...constatsNormes(page, format3, lignes, fichier),
    ...constatsLampes(format3, lignes, donnees.voyants, fichier),
    ...constatsDessins(page, format3, lignes, fichier),
    ...constatsVoitures(format3, lignes, donnees, fichier),
    ...constatsPrix(page, format3, donnees, fichier),
  ];
}

function constatsPrudence(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  const constats: ConstatFormat3[] = [];
  const signaler = (regle: string, message: string): void => void constats.push(erreur(regle, message, fichier));
  /** Une situation, ou une rangée de la liste des voyants : l'arrêt dit en grand, chaque geste de l'action validée, l'urgence. */
  const prudence = (nom: string, ligne: LigneResolue, consigne: string, suite: string): void => {
    if (interdit(ligne.verdict) && !ditDeSArreter(consigne)) signaler('FORMAT3-PRUDENCE', `${nom} : le niveau de sa ligne est « ${ligne.verdict} », sa consigne dit de s'arrêter ou de ne pas démarrer ; écrite : « ${consigne} »`);
    const affiche = `${consigne} ${suite}`;
    const gestes = gestesTus(ligne.action, affiche);
    if (gestes.length > 0) signaler('FORMAT3-PRUDENCE', `${nom} : l'action validée demande aussi ${gestes.map((g) => `« ${g} »`).join(', ')} ; le texte affiché ne le dit pas : « ${affiche} »`);
    if (urgenceTue(ligne, affiche)) signaler('FORMAT3-PRUDENCE', `${nom} : l'urgence de sa ligne est « ${ligne.urgence} », le texte affiché dit d'agir sans attendre ; écrit : « ${affiche} »`);
  };
  // Page de tous les voyants : la liste donne la situation de l'encadré avec les autres.
  constatsDeLaListe(page, format3, donneesDeLaListe(donnees), signaler);
  const deLaListe = rangeesDeLaListe(page, format3, donneesDeLaListe(donnees), signaler);
  for (const r of deLaListe) prudence(`voyant « ${r.titre} »`, r.ligne, r.consigne, r.suite);
  lignes.forEach((ligne, i) => {
    if (ligne.voyant !== undefined && deLaListe.some((r) => r.voyant.id === ligne.voyant)) return;
    const siens = format3.cas.filter((c) => c.ligne === i + 1);
    if (siens.length !== 1) constats.push(erreur('FORMAT3-CAS', `ligne ${i + 1} de l'encadré (« ${ligne.situation.slice(0, 60)} ») : un cas, et un seul, la donne (format3.cas) ; trouvé : ${siens.length}`, fichier));
    for (const cas of siens) prudence(`cas « ${cas.titre} »`, ligne, cas.consigne, cas.suite);
  });
  const enTrop = format3.cas.filter((c) => c.ligne !== undefined && c.ligne > lignes.length);
  if (enTrop.length > 0) constats.push(erreur('FORMAT3-CAS', `cas sans ligne dans l'encadré : ${enTrop.map((c) => `« ${c.titre} » (ligne ${c.ligne})`).join(', ')}`, fichier));
  const premiere = lignes[0];
  if (page.reponse_directe !== undefined && premiere !== undefined && interdit(premiere.verdict) && !ditDeSArreter(page.reponse_directe)) {
    constats.push(erreur('FORMAT3-PRUDENCE', `la réponse directe dit de ne pas démarrer ou de s'arrêter : la première situation de la page est à « ${premiere.verdict} »`, fichier));
  }
  return constats;
}

/**
 * Un voyant, une consigne : quand la ligne d'une situation est un voyant de la base, sa consigne est, mot pour mot, celle que donne la
 * page de ce voyant. Un lecteur qui passe d'une page à l'autre lit le même ordre. La « suite » reste libre : elle dit ce qui est propre
 * à la page, et `FORMAT3-PRUDENCE` y contrôle chaque geste de l'action validée.
 */
function constatsMemeConsigne(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], donnees: DonneesFormat3, fichier: string): ConstatFormat3[] {
  return format3.cas.flatMap((cas) => {
    const voyant = lignes[(cas.ligne ?? 0) - 1]?.voyant;
    const reference = voyant === undefined ? undefined : donnees.liste?.casDesVoyants?.get(voyant);
    if (reference === undefined || reference.page === page.id || reference.consigne === cas.consigne) return [];
    return [erreur('FORMAT3-CONSIGNE', `situation « ${cas.titre} » : la consigne de ce voyant est celle de sa page (${reference.page}), mot pour mot : « ${reference.consigne} » ; écrite ici : « ${cas.consigne} »`, fichier)];
  });
}

/** Grade ou norme d'une huile ou d'un liquide, comme sur un bidon : « 5W30 », « ACEA C3 », « 9.55535-S2 », « VW 504 00 », « DOT 4 », « G12evo ». */
const NORMES = /\b\d{1,2}W[- ]?\d{2}\b|\bACEA [A-F]\d(?:\/[A-F]\d)?|\bAPI [A-Z]{2}\b|\bILSAC GF-\d[A-Z]?|\b9\.55535-[A-Z0-9]+|\bWSS-[A-Z0-9-]+|\bVW \d{3} \d{2}\b|\bDOT \d(?:\.\d)?|\bG1[1-3](?:evo|\+{0,2})/g;
const normesDe = (texte: string): string[] => [...texte.replace(/[\u00a0\u202f]/g, ' ').matchAll(NORMES)].map((m) => m[0].replace(/(\dW)[- ]/, '$1'));
/** « (5W30, 5W40…) » : une liste d'exemples qui montre à quoi ressemble un grade, pas une huile conseillée. */
const sansExemples = (texte: string): string => texte.replace(/\([^()]*…\)/g, '');

/**
 * Une norme fausse abîme un moteur ou des freins : celle qu'affiche une situation ou la réponse directe est écrite dans les données
 * validées de la page (situations, actions, extraits des notices, champ « normes »). Hors une liste d'exemples entre parenthèses, finie par « … ».
 */
function constatsNormes(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], fichier: string): ConstatFormat3[] {
  const champs = 'normes' in page ? (page.normes ?? []) : [];
  const validees = new Set(normesDe([...champs, ...lignes.flatMap((l) => [l.situation, l.action, ...l.citations.map((c) => c.extrait)])].join(' ¶ ')));
  const affiches: [string, string][] = [['réponse directe', page.reponse_directe ?? ''], ...format3.cas.map((c): [string, string] => [`situation « ${c.titre} »`, `${c.titre} ${c.consigne} ${c.suite}`])];
  return affiches.flatMap(([ou, texteAffiche]) => {
    const inconnues = [...new Set(normesDe(sansExemples(texteAffiche)))].filter((x) => !validees.has(x));
    return inconnues.length === 0 ? [] : [erreur('FORMAT3-NORME', `${ou} : ${inconnues.map((x) => `« ${x} »`).join(', ')} n'est ni dans les situations et actions validées de la page, ni dans ses extraits de notices, ni dans son champ « normes »`, fichier)];
  });
}

/** Dessin au trait : partout sauf sur une page voyant ou code, à côté d'une situation sans voyant de la base (FORMAT3-CHAMP). */
function constatsDessins(page: PageEditoriale, format3: Format3, lignes: readonly LigneResolue[], fichier: string): ConstatFormat3[] {
  return format3.cas
    .filter((cas) => cas.dessin !== undefined)
    .flatMap((cas) => [
      ...('contexte' in page || 'journal_modifications' in page || informative(page) ? [] : [erreur('FORMAT3-CHAMP', `situation « ${cas.titre} » : un dessin au trait ne va pas sur une page voyant ou code : elle montre le voyant et donne la consigne de chaque voiture`, fichier)]),
      ...(lignes[(cas.ligne ?? 0) - 1]?.voyant === undefined ? [] : [erreur('FORMAT3-CHAMP', `situation « ${cas.titre} » : sa ligne est un voyant de la base, elle montre ce voyant, pas un dessin au trait`, fichier)]),
    ]);
}

/** Voyants dessinés à côté des situations d'une page voyant, et des voyants liés d'une page fluide (FORMAT3-LAMPE). */
function constatsLampes(format3: Format3, lignes: readonly LigneResolue[], voyants: ReadonlyMap<string, VoyantBase>, fichier: string): ConstatFormat3[] {
  return format3.cas
    .filter((cas) => cas.dessin === undefined && (cas.place === 'haut' || cas.place === 'voyant'))
    .flatMap((cas) => {
      const ligne = lignes[(cas.ligne ?? 0) - 1];
      if (ligne === undefined) return [];
      const allumes = voyantsDuCas(cas, ligne.voyant, voyants);
      if (allumes === undefined) return [erreur('FORMAT3-LAMPE', `situation « ${cas.titre} » : dire quel voyant s'allume (« lampes ») : sa ligne n'en a pas dans la base, ou celui qu'elle nomme n'y est pas`, fichier)];
      const couleur = ligne.voyant !== undefined ? voyants.get(ligne.voyant)?.couleur : undefined;
      return couleur === undefined || allumes.some((v) => v.couleur === couleur) ? [] : [erreur('FORMAT3-LAMPE', `situation « ${cas.titre} » : un des voyants dessinés est ${couleur}, comme dans la base ; trouvé : ${allumes.map((v) => v.couleur).join(', ')}`, fichier)];
    });
}

/**
 * Libellés d'état qui ne disent qu'une chose : un voyant de la base, ou une situation saisie, reconnue à ses mots. Les autres
 * (Fixe, Clignote, Orange, Rouge, STOP) se lisent sur le voyant (`libelleAdmis`).
 */
export const ETATS_NOMMES: Readonly<Partial<Record<LibelleConsigne | LibelleAutre, { voyant: string } | { situation: RegExp }>>> = {
  'Niveau bas': { voyant: 'huile-niveau' },
  Révision: { voyant: 'entretien-vidange' },
  Plaquettes: { situation: /\bplaquettes\b/i },
  'Frein à main': { voyant: 'frein-stationnement' },
  Réserve: { voyant: 'adblue-reserve' },
  Défaut: { voyant: 'adblue-defaut' },
  'À 0 km': { voyant: 'adblue-demarrage-impossible' },
  Seul: { voyant: 'fap' },
  'Avec le voyant moteur': { voyant: 'moteur-orange-fixe' },
  "S'éteint": { voyant: 'prechauffage' },
  Allumé: { voyant: 'airbag-defaut' },
  OFF: { voyant: 'airbag-passager-desactive' },
  'ABS et frein': { voyant: 'abs-et-frein' },
  'ABS seul': { voyant: 'abs' },
  'ESP fixe': { voyant: 'esp-defaut' },
  'ESP clignote': { voyant: 'esp-clignotant' },
  'Clignote, puis fixe': { voyant: 'pression-pneus-systeme' },
};

/**
 * Libellé d'état qui convient à une situation, pour la voiture de `notice` ou pour « Une autre voiture » (sans notice). Quand la
 * base réunit un voyant rouge et le témoin STOP, une autre voiture peut avoir l'un ou l'autre : « Rouge ou STOP », pas « Rouge ».
 */
function libelleAdmis(libelle: LibelleConsigne | LibelleAutre, ligne: LigneResolue, voyants: ReadonlyMap<string, VoyantBase>, notice?: string): boolean {
  const voyant = ligne.voyant !== undefined ? voyants.get(ligne.voyant) : undefined;
  const nomme = ETATS_NOMMES[libelle];
  if (nomme !== undefined) return 'voyant' in nomme ? voyant?.id === nomme.voyant : voyant === undefined && nomme.situation.test(ligne.situation);
  if (libelle === 'Clignote') return /\bclignot(?:ant|e)\b/i.test(voyant?.nom ?? ligne.situation);
  if (voyant === undefined) return false;
  if (libelle === 'Fixe') return /\bfixe\b/i.test(voyant.nom);
  if (libelle === 'Orange') return voyant.couleur === 'orange';
  if (voyant.couleur !== 'rouge') return false;
  const avecStop = /\bSTOP\b/.test(voyant.nom);
  if (libelle === 'Rouge') return notice !== undefined || !avecStop;
  if (libelle === 'Rouge ou STOP') return avecStop;
  return (voyants.get(VOYANT_STOP)?.citations ?? []).some((c) => c.source === notice);
}

/**
 * Pourquoi le renvoi d'une voiture à une autre de ses lignes (« voir ») est refusé, ou rien s'il est admis. Il vaut quand sa notice
 * décrit ce cas avec un autre voyant allumé en même temps : la situation visée montre les deux voyants (`lampes`), celui de cette
 * ligne compris, la notice y donne une consigne, et cette situation n'est jamais moins grave que celle d'où l'on part.
 */
function renvoiRefuse(k: Voiture['consignes'][number], v: Voiture, ligne: LigneResolue, visee: LigneResolue | undefined, format3: Format3, citee: boolean): string | undefined {
  if (citee || k.texte !== undefined) return 'sa notice décrit ce cas, la consigne est attendue, pas un renvoi';
  if (visee === undefined || k.voir === k.ligne || v.consignes.find((c) => c.ligne === k.voir)?.texte === undefined) return 'aucune consigne de sa notice à cette ligne';
  const lampes = format3.cas.find((c) => c.ligne === k.voir)?.lampes ?? [];
  if (lampes.length < 2 || !lampes.some((l) => 'voyant' in l && l.voyant === ligne.voyant)) return 'cette situation ne montre pas les deux voyants allumés ensemble (« lampes »), dont celui de cette ligne';
  if (rangVerdict(visee.verdict) < rangVerdict(ligne.verdict)) return `situation moins grave (« ${visee.verdict} ») que celle-ci (« ${ligne.verdict} »)`;
  return undefined;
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
      if (!libelleAdmis(k.libelle, ligne, donnees.voyants, v.notice)) e(v, `« ${k.libelle} » ne convient pas à la situation ${k.ligne} (« ${voyant?.nom ?? ligne.situation} »)`);
      const citations = [
        ...ligne.citations.filter((c) => c.source === v.notice),
        ...stop.filter((s) => s.ligne === k.ligne && s.citation.source === v.notice).map((s) => ({ ...s.citation, verdict: donnees.voyants.get(VOYANT_STOP)?.verdict })),
      ];
      for (const c of citations) {
        const pages = pagesDuRenvoi(c.emplacement);
        pagesCitees.push(...pages);
        if (pages[0] !== undefined) premieres.push(pages[0]);
      }
      if (k.voir !== undefined) {
        const motif = renvoiRefuse(k, v, ligne, lignes[k.voir - 1], format3, citations.length > 0);
        if (motif !== undefined) e(v, `« ${k.libelle} » envoie à la ligne ${k.voir} (« voir ») : ${motif}`);
      } else if (citations.length > 0 !== (k.texte !== undefined)) {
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
    if (!libelleAdmis(k.libelle, ligne, donnees.voyants)) a(`« ${k.libelle} » ne convient pas à la situation ${k.ligne} (« ${voyant?.nom ?? ligne.situation} »)`);
    if (interdit(ligne.verdict) && !ditDeSArreter(k.texte)) a(`« ${k.libelle} » : la consigne la plus prudente dit de s'arrêter ou de ne pas démarrer ; écrite : « ${k.texte} »`);
    const gestes = gestesTus(ligne.action, k.texte);
    if (gestes.length > 0) a(`« ${k.libelle} » : l'action validée demande aussi ${gestes.map((g) => `« ${g} »`).join(', ')} ; écrite : « ${k.texte} »`);
    if (urgenceTue(ligne, k.texte)) a(`« ${k.libelle} » : l'urgence de la situation est « ${ligne.urgence} », la consigne dit d'agir sans attendre ; écrite : « ${k.texte} »`);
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
    const auGarage = cause.pieces.filter((id) => !['aucun', 'geste'].includes(donnees.couts.pieces.get(id)?.tranche ?? ''));
    if (cause.prix !== undefined && PRIX_SANS_GARAGE.includes(cause.prix) && auGarage.length > 0) constats.push(erreur('FORMAT3-PRIX', `panne « ${cause.cause} » : « ${cause.prix} » alors qu'elle peut passer par le garage (${auGarage.join(', ')})`, fichier));
    if (fourchette === undefined && cause.prix === undefined) constats.push(erreur('FORMAT3-PRIX', `panne « ${cause.cause} » : ni fourchette relevée chez deux éditeurs, ni mots prévus à la place d'un montant (« prix »)`, fichier));
  }
  const ecrits = [
    ...format3.cas.flatMap((c) => [c.titre, c.consigne, c.suite]),
    ...(format3.liste?.groupes ?? []).flatMap((g) => g.voyants.flatMap((l) => [l.titre, l.sens, l.consigne ?? '', l.suite ?? ''])),
    ...(format3.voitures?.liste ?? []).flatMap((v) => v.consignes.flatMap((k) => (k.texte !== undefined ? [k.texte] : []))),
    ...(format3.gestes?.liste ?? []).flatMap((g) => [g.titre, g.texte]),
    ...causes.flatMap((c) => [c.cause, c.explication ?? '']),
    ...(format3.voitures !== undefined ? [format3.voitures.introduction, format3.voitures.autre.introduction, ...format3.voitures.autre.consignes.map((k) => k.texte), format3.voitures.autre.fin] : []),
    format3.note_prix ?? '',
    format3.en_clair ?? '',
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
  // Page d'un code : ce que veut dire le code, en clair, entre la signature et la première situation ; il ne porte aucune consigne.
  const enClair = 'code' in page;
  const premiere = page.reponse_directe !== undefined ? '[data-reponse-directe]' : enClair ? '[data-en-clair]' : '[data-encadre-decision]';
  const signatures = $('[data-signature]');
  if (format3.liste !== undefined) constatsListeAffichee(page, format3, $, { ...donneesDeLaListe(attendus), sources: attendus.sources }, e);
  else if (signatures.length === 1 && (!signatures.next().is(premiere) || (enClair && !signatures.next().next().is('[data-encadre-decision]')))) {
    e('FORMAT3-ORDRE', `${page.reponse_directe !== undefined ? 'la réponse directe suit' : enClair ? 'le code en clair, puis la première situation, suivent' : 'la première situation suit'} immédiatement la signature`);
  }
  const ordre = $('*').toArray();
  const derniereSituation = $('[data-encadre-ligne]').last();
  const finSituations = Math.max(-1, ...[...derniereSituation.toArray(), ...derniereSituation.find('*').toArray()].map((el) => ordre.indexOf(el)));
  if ($('[data-emplacement-pub], .adsbygoogle').toArray().some((el) => ordre.indexOf(el) <= finSituations)) e('R9-PUB-AVANT-ENCADRE', 'un emplacement publicitaire précède une situation de l\'encadré de décision');

  // Signature (FORMAT3-SIGNATURE).
  const attendue = cheerio.load(signatureFormat3(page, attendus.lienMethode ?? '', lignes, attendus.sources));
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
    if (cas.lien !== undefined && 'vers' in cas.lien) {
      const { vers, libelle } = cas.lien;
      const ancre = vers === format3.voitures?.titre ? ID_VOITURES : elements('[data-corps] h2').find((h) => texte(h) === n(vers))?.attr('id');
      if (ancre === undefined || bloc.find('a').length !== 1 || bloc.find('a').attr('href') !== `#${ancre}`) e('FORMAT3-CAS', `${nom} : lien « ${libelle} » vers la partie « ${vers} »${ancre !== undefined ? ` (#${ancre})` : ', absente de la page'}`);
    } else if (cas.lien !== undefined) {
      const { page: cible, libelle } = cas.lien;
      const attendu = adresseDuVoyant({ page: cible, adresse: attendus.liste?.plan.get(cible)?.adresse ?? '?' }, ligne?.voyant, format3.cas, attendus.liste?.casDesVoyants);
      if (attendu === undefined || bloc.find('a').length !== 1 || bloc.find('a').attr('href') !== attendu) e('FORMAT3-CAS', `${nom} : lien « ${libelle} » vers la page « ${cible} », au choix de la voiture si elle l'a (${attendu ?? 'page refusée'})`);
    }
  }

  // Une consigne de notice ne vaut que pour son modèle (FORMAT3-MODELE, charte éditoriale §2.5) : hors des extraits, des sources,
  // des légendes et du choix de la voiture, une marque dont une notice est au registre est suivie du modèle de cette notice. Le
  // réseau et les réparateurs d'une marque se nomment par elle seule, et une prise en charge (texte de data/couts.json, validé)
  // vaut pour des marques entières, pas pour une notice. Textes comparés sans accents ni majuscules (n).
  const voituresLues = [...attendus.sources.values()].filter((s) => s.categorie === 'notice-constructeur').map((s) => n(voitureDeLaNotice(s)));
  const marquesLues = [...new Set(voituresLues.map((v) => v.split(' ')[0] ?? v))];
  const marque = new RegExp(`(?<!(?:reseau|reparateur) )(?<![\\p{L}\\d])(?:${marquesLues.join('|')})(?![\\p{L}\\d])`, 'gu');
  const seules = new Set<string>();
  for (const el of elements('main h2, main h3, main p, main li, main dt, main dd, main th, main td')) {
    if (marquesLues.length === 0 || el.closest('[data-extraits], [data-sources], [data-sommaire], [data-prise-en-charge], figcaption, .choix').length > 0 || el.find('h2, h3, p, li, dl').length > 0) continue;
    // Page d'un code : la partie des cas décrits par marque nomme les modèles de documents techniques, pas de notices.
    if ('code' in page && el.closest('section').find('[data-cas-par-marque]').length > 0) continue;
    // Dossier : le tableau des rappels, son élément unique, nomme les modèles des fiches de rappel officielles, pas de notices.
    if ('journal_modifications' in page && el.closest('[data-element-unique="tableau"]:not([data-causes])').length > 0) continue;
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
  for (const [selecteur, nom] of [['[data-encadre-ligne], [data-outil-ligne]', 'une situation'], ['[data-outil-index]', 'un dessin à toucher'], ['[data-signature]', 'la signature'], ['[data-reponse-directe]', 'la réponse directe'], ['[data-depannage]', 'la consigne sur autoroute'], ['[data-tutoriel-etapes]', 'une étape'], ['[data-sans-voyant], [data-en-clair]', 'ce que veut dire le code, ou la consigne sans voyant allumé'], ['[data-fiche-tutoriel]', 'ce qu\'il faut prévoir avant les étapes']] as const) {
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

  // Montant fixé par un texte (FORMAT3-PRIX) : l'encadré ne le date plus, le texte le donne une fois, avec sa date de vérification.
  for (const id of attendus.montants.filter((m) => m !== MONTANT_AUTOROUTE)) {
    const fixe = attendus.couts.montants.get(id);
    if (fixe === undefined || texte($('[data-corps]')).split(n(montantDate(fixe))).length !== 2) e('FORMAT3-PRIX', `montant « ${id} » : donné une fois dans le texte, avec sa date (« ${fixe === undefined ? '?' : montantDate(fixe)} », marqueur {{montant:${id}}})`);
  }

  // Tableau des pannes (FORMAT3-PRIX).
  const causes = 'causes' in page ? (page.causes ?? []) : [];
  if (causes.length > 0) {
    const lus = elements('[data-causes] tbody tr').map((tr) => [texte(tr.children('th')), texte(tr.children('.prix')), texte(tr.children('.signe'))].join('¶'));
    const voulus = causes.map((c) => [n(c.cause), n(prixDeLaCause(c, attendus.couts.pieces, page.id) ?? ''), n(c.explication ?? '')].join('¶'));
    if ($('[data-causes]').length !== 1 || lus.join('¶¶') !== voulus.join('¶¶')) e('FORMAT3-PRIX', 'le tableau des pannes donne chaque cause de la page, dans l\'ordre, avec son prix (fourchette relevée, sinon les mots prévus) et son signe, au texte exact');
    if (texte($('[data-note-prix]')) !== n(format3.note_prix ?? '')) e('FORMAT3-PRIX', `sous le tableau : « ${format3.note_prix ?? ''} »`);
    const prises = 'cout_probable' in page ? (page.cout_probable?.prise_en_charge ?? []) : [];
    const affichees = elements('[data-causes] ~ [data-prise-en-charge]').map((p) => [p.attr('data-prise-en-charge') ?? '', texte(p)].join('¶'));
    const attendues = prises.map((id) => [id, n(attendus.couts.prises_en_charge.get(id)?.texte ?? '')].join('¶'));
    if (affichees.join('¶¶') !== attendues.join('¶¶') || $('[data-prise-en-charge]').length !== prises.length) e('FORMAT3-PRIX', `sous le tableau, chaque prise en charge déclarée (cout_probable.prise_en_charge), au texte exact de data/couts.json ; attendues : ${prises.length}, trouvées : ${$('[data-prise-en-charge]').length}`);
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
  const nomEtEndroit = (c: { source: string; emplacement: string }): string => {
    const endroit = sansArticleRepete(nom(c.source), pageCourte(c.emplacement));
    return endroit === '' ? nom(c.source) : `${nom(c.source)}, ${endroit}`;
  };
  const voulus = groupes.flatMap((g) => g.citations.map((c) => [n(g.titre), c.source, n(nomEtEndroit(c)), n(c.extrait)].join('¶')));
  const manquants = voulus.filter((v) => !vus.includes(v));
  const enTrop = vus.filter((v) => !voulus.includes(v));
  const titre = titreDesExtraits(groupes, attendus.sources);
  if (partie.length !== (groupes.length > 0 ? 1 : 0) || manquants.length > 0 || enTrop.length > 0 || vus.length !== voulus.length) {
    e('FORMAT3-EXTRAITS', `« ${titre} » : chaque citation des situations, avec sa notice et sa page ; ${voulus.length} attendue(s), ${vus.length} affichée(s)${manquants[0] !== undefined ? ` ; manque : ${manquants[0].replace(/¶/g, ' · ').slice(0, 160)}` : ''}`);
  }
  if (partie.length === 1 && (!partie.is('details') || partie.is('[open]') || texte(partie.children('summary')) !== n(titre))) e('FORMAT3-EXTRAITS', `les extraits sont dans une partie repliée (details fermé), au titre « ${titre} »`);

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
  // Une page qui a une photo peut aussi montrer son illustration, une fois, dans le texte (« {{illustration}} »).
  const visuels = elements('figure[data-photo], figure[data-illustration]');
  const dansLeTexte = visuels.filter((v) => v.is('[data-illustration]') && v.closest('[data-corps]').length > 0 && visuels.some((x) => x.is('[data-photo]')));
  if (visuels.length - dansLeTexte.length !== 1 || dansLeTexte.length > 1) e('FORMAT3-VISUEL', `une photo du registre ou une illustration du site, une seule, et au plus l'illustration de la page dans le texte quand la page a une photo ; trouvé : ${visuels.length}`);
  const dessin = visuels.find((v) => v.is('[data-illustration]'));
  if (dessin !== undefined) {
    const svg = dessin.children('svg, img').first();
    const nomme = svg.is('svg') ? svg.attr('role') === 'img' && (svg.attr('aria-label') ?? '').trim() !== '' : (svg.attr('alt') ?? '').trim() !== '';
    if (!nomme || !dessin.find('figcaption').text().replace(/\s+/g, ' ').trim().endsWith(FORMAT2.credit)) e('FORMAT3-VISUEL', `l'illustration est nommée (texte alternatif) et sa légende se termine par « ${FORMAT2.credit} »`);
  }

  // « À lire ensuite » : les libellés de la page (la présence de chaque page liée : PAGES-LIEES-ABSENTES).
  const suite = elements('[data-pages-liees] a').map((a) => texte(a));
  if (suite.join('|') !== Object.values(format3.ensuite).map(n).join('|')) e('FORMAT3-ENSUITE', `« ${FORMAT3.ensuite} » : ${Object.values(format3.ensuite).join(' ; ')}`);

  constatsBlocsDuType(page, $, attendus.sources, e);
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
  const consignesDe = (liste: Parameters<typeof texteDeLaConsigne>[1]): string[] => liste.map((k) => `${k.libelle} ${texteDeLaConsigne(k, liste, voitures.autre)}`);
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
