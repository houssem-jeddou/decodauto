// Format 3 (demande de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages : src/lib/format3.ts,
// src/lib/accueil-format3.ts, src/lib/controle-format3.ts, src/schemas/format3.ts). Les pages réelles « voyant moteur » et
// « niveau d'huile », et l'accueil, rendus avec les vraies données, passent tous leurs contrôles ; puis chaque règle est
// montrée à une page fausse, qu'elle doit refuser. Le vrai rendu Markdown est celui d'Astro (npm run build) : ici, le corps est
// converti par une fonction minimale. L'empreinte de validation (R4-EMPREINTE) a ses propres tests (empreinte-format.test.ts) et
// la construction la contrôle : elle est mise à part ici, pour que ces tests disent la même chose avant et après la validation.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { dateDesDonnees } from './date-des-donnees.ts';
import { construireContexte, controlerPage, type Constat } from '../src/lib/controle.ts';
import { GESTES, ditDeSArreter, gestesTus, pagesDuReleve, pagesDuRenvoi } from '../src/lib/controle-format3.ts';
import { ID_VOITURES, ancreCas, decompteDesSources, enteteFormat3, extraitsDeLaPage, generationDeLaNotice, pagesASuivre, piedFormat3, prixDeLaCause, textesAutoroute } from '../src/lib/format3.ts';
import { GROUPES_ACCUEIL, SAISON_ACCUEIL, SYMPTOMES_ACCUEIL, TEXTES_ACCUEIL_FORMAT3, VERIFICATIONS_ACCUEIL, accueilFormat3Html, encadresDesPages, textesDeLAccueil, voyantsDuGroupe } from '../src/lib/accueil-format3.ts';
import { ancreLigneOutil } from '../src/lib/outil-voyants.ts';
import { pagesListees } from '../src/lib/accueil.ts';
import { resoudreLignes } from '../src/lib/calcul.ts';
import { EXPRESSIONS_INTERDITES, MENTION_EN_TETE, TEXTES_FORMAT3 } from '../src/lib/charte.ts';
import { fourchetteAffichee } from '../src/lib/cout.ts';
import { articleJsonLd, scriptJsonLd } from '../src/lib/donnees-structurees.ts';
import { creditPhoto, imageDonneesStructurees, legendePhoto, registrePhotos } from '../src/lib/photos.ts';
import { imgPhotoFormat3, PLACES_PHOTO } from '../src/lib/format3.ts';
import { modeleDeLaPage, pageNiveauF3, pageVoyantF3 } from '../src/lib/modeles.ts';
import { PAGE_METHODE } from '../src/lib/charte.ts';
import { ID_OUTIL_VOYANTS } from '../src/lib/plan.ts';
import { schemasPage, type PageEditoriale } from '../src/schemas/pages.ts';
import { VOITURES_MAX } from '../src/schemas/format3.ts';
import { AUTEUR_DES_EXEMPLES } from '../scripts/lib/controler-site.ts';
import { chargerDonnees, chargerPages, lireFrontmatter, separerFrontmatter } from '../scripts/lib/charger.ts';
import { donneesDuSite } from '../scripts/lib/donnees-site.ts';
import { constatsPhotoDeLaPage, constatsPhotosDeLAccueil } from '../scripts/lib/photos.ts';
import {
  constatsAccueil,
  constatsExpressionsInterdites,
  constatsIdentifiants,
  constatsImages,
  constatsMaillage,
  constatsMentionEtSignalement,
  constatsMenuEtPied,
  constatsPartCitee,
  constatsRessourcesTierces,
  constatsTexteRedige,
  constatsTypographie,
} from '../scripts/lib/dist.ts';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const FICHIERS = { voyant: 'src/content/voyant/voyant-moteur.md', fluide: 'src/content/fluide/niveau-huile.md' } as const;
type TypeEssai = keyof typeof FICHIERS;
const AUJOURDHUI = await dateDesDonnees(racine, ['data/sources.json', 'data/couts.json', ...Object.values(FICHIERS)]);

const pagesEcrites = await chargerPages(racine);
const libelles = new Map(
  pagesEcrites.flatMap((p): [string, string][] => {
    const brut = p.brut as { id?: unknown; libelle_court?: unknown } | undefined;
    return p.type !== 'socle' && typeof brut?.id === 'string' && typeof brut.libelle_court === 'string' ? [[brut.id, brut.libelle_court]] : [];
  }),
);
const { site, contexte } = await donneesDuSite(racine, libelles, AUJOURDHUI, [AUTEUR_DES_EXEMPLES]);
const adresse = (id: string): string => site.plan.get(id)?.adresse ?? assert.fail(`page « ${id} » absente du plan`);
const PAGES_DU_MENU = pagesListees(site.plan, libelles);
const A_PROPOS = adresse(PAGE_METHODE);
const MENTIONS = adresse('mentions-legales');

/** Règles en erreur, triées, une fois chacune ; l'empreinte de validation à part (voir l'en-tête). */
const regles = (constats: readonly Constat[]): string[] => [...new Set(constats.filter((c) => c.gravite === 'erreur' && c.regle !== 'R4-EMPREINTE').map((c) => c.regle))].sort();
const erreurs = (constats: readonly Constat[]): string[] => constats.filter((c) => c.gravite === 'erreur' && c.regle !== 'R4-EMPREINTE').map((c) => `${c.regle} : ${c.message}`);

/** Conversion minimale du corps Markdown des deux pages : titres, paragraphes, listes à puces et numérotées, liens, gras. */
function enHtml(markdown: string): string {
  const enLigne = (t: string): string => t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\s*\n\s*/g, ' ');
  const ancre = (t: string): string => t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
  return markdown
    .trim()
    .split(/\n{2,}/)
    .map((bloc) => {
      const texte = bloc.trim();
      const titre = /^(#{2,3}) (.+)$/.exec(texte);
      if (titre !== null) return `<h${titre[1]?.length} id="${ancre(titre[2] ?? '')}">${titre[2]}</h${titre[1]?.length}>`;
      if (texte.startsWith('- ')) return `<ul>${texte.slice(2).split(/\n- /).map((i) => `<li>${enLigne(i)}</li>`).join('')}</ul>`;
      if (/^1\. /.test(texte)) return `<ol>${texte.slice(3).split(/\n\d+\. /).map((i) => `<li>${enLigne(i)}</li>`).join('')}</ol>`;
      assert.doesNotMatch(texte, /^(?:\*(?!\*)|[\d#>|])/, `bloc non pris en charge par la conversion minimale : ${texte.slice(0, 40)}`);
      return `<p>${enLigne(texte)}</p>`;
    })
    .join('');
}

/** Document complet, comme Base.astro au format 3 : en-tête, contenu, pied. */
const document = (contenu: string, tetes: { title: string; description: string }, adressePage: string): string =>
  [
    `<!doctype html><html lang="fr" data-format="3"><head><title>${tetes.title}</title><meta name="description" content="${tetes.description.replace(/"/g, '&quot;')}"></head>`,
    `<body><header class="tete">${enteteFormat3({ pages: PAGES_DU_MENU, adressePage, aPropos: A_PROPOS })}</header><main>${contenu}</main>`,
    `<footer class="pied">${piedFormat3({ adressePage, adresseConfidentialite: MENTIONS, aPropos: A_PROPOS })}</footer></body></html>`,
  ].join('');

async function construire(type: TypeEssai) {
  const contenu = await readFile(join(racine, FICHIERS[type]), 'utf8');
  const brut = lireFrontmatter(contenu) as Record<string, unknown>;
  const page = schemasPage[type].parse(brut) as PageEditoriale;
  const choix = modeleDeLaPage(type, page);
  assert.ok('modele' in choix, JSON.stringify(choix));
  const corps = enHtml(separerFrontmatter(contenu).corps);
  const adressePage = adresse(page.id);
  const html = document(choix.modele(page, site, corps), page, adressePage);
  const mere = site.plan.get(page.id)?.parent;
  return { type, fichier: FICHIERS[type], brut, page, modele: choix.modele, corps, adressePage, html, mere: mere !== undefined && libelles.has(mere) ? adresse(mere) : undefined };
}
type Construite = Awaited<ReturnType<typeof construire>>;
const moteur = await construire('voyant');
const huile = await construire('fluide');

/** Contrôles des données de la page (frontmatter), sans page construite. */
const donnees = (p: Construite, brut: Record<string, unknown> = p.brut): Constat[] => controlerPage({ type: p.type, brut, fichier: p.fichier }, contexte).constats;
/** Tous les contrôles d'une page construite : ses blocs, puis ceux que chaque page du site passe. */
const construite = (p: Construite, html: string = p.html): Constat[] => [
  ...controlerPage({ type: p.type, brut: p.brut, fichier: p.fichier }, { ...contexte, pagesEcrites: site.libelles }, html).constats,
  ...constatsTypographie(html, p.fichier),
  ...constatsIdentifiants(html, p.fichier),
  ...constatsExpressionsInterdites(html, p.fichier),
  ...constatsTexteRedige(html, p.fichier),
  ...constatsPartCitee(html, p.fichier),
  ...constatsImages(html, p.fichier),
  ...constatsRessourcesTierces(html, p.fichier),
  ...constatsMentionEtSignalement(html, p.fichier, p.adressePage),
  ...constatsMenuEtPied(html, p.fichier, { pages: PAGES_DU_MENU, aPropos: A_PROPOS }, p.adressePage),
  ...constatsMaillage(html, p.fichier, { parent: p.mere, enfants: [], liees: pagesASuivre(p.page.id, site).map(adresse) }),
  ...constatsPhotoDeLaPage(html, p.fichier, site.photos?.get(p.page.id)),
];

/** Copie du frontmatter, modifiée. */
type Champs = Record<string, any>;
const avec = (p: Construite, f: (brut: Champs) => void): Record<string, unknown> => {
  const copie = structuredClone(p.brut) as Champs;
  f(copie);
  return copie;
};
const modifie = (html: string, f: ($: cheerio.CheerioAPI) => void): string => {
  const $ = cheerio.load(html);
  f($);
  return $.html();
};

// ---- Pages réelles ---------------------------------------------------------------------------------------------------------

describe('format 3 : les pages de l\'essai, avec les vraies données (demande de changement n° 49)', () => {
  test('modèle de chaque page : voyant et fluide au format 3', () => {
    assert.equal(moteur.modele, pageVoyantF3);
    assert.equal(huile.modele, pageNiveauF3);
  });

  test('voyant moteur et niveau d\'huile : aucun constat, données et page construite', () => {
    for (const p of [moteur, huile]) {
      assert.deepEqual(erreurs(donnees(p)), [], p.page.id);
      assert.deepEqual(erreurs(construite(p)), [], p.page.id);
    }
  });

  test('voyant moteur : ordre de la page, une situation par ligne de l\'encadré avec le niveau de la base, rien de recopié à la main', () => {
    const marques = ['data-fil-ariane', '<h1', 'data-signature', 'data-encadre-decision', 'data-depannage', '<figure class="vue"', 'data-voitures', 'data-sommaire', 'data-corps', 'data-causes', 'data-pages-liees', 'data-extraits', 'data-sources'];
    const positions = marques.map((m) => moteur.html.indexOf(m));
    assert.ok(positions.every((i) => i >= 0), JSON.stringify(marques.map((m, i) => `${m} ${positions[i]}`)));
    assert.deepEqual([...positions].sort((a, b) => a - b), positions);
    const $ = cheerio.load(moteur.html);
    const { lignes } = resoudreLignes(moteur.page.situations, site.voyants);
    assert.deepEqual($('[data-encadre-ligne]').toArray().map((el) => `${$(el).attr('data-verdict')} / ${$(el).attr('data-urgence')}`), lignes.map((l) => `${l.verdict} / ${l.urgence}`));
    // Les voyants tels qu'ils s'allument : orange fixe, orange qui clignote, rouge.
    assert.deepEqual($('[data-encadre-ligne] .lampe').toArray().map((el) => $(el).attr('class')), ['lampe', 'lampe cligne', 'lampe rouge']);
    assert.equal($('script').length, 0);
    assert.ok(!moteur.html.includes('{{'), 'marqueur non remplacé');
  });

  test('voyant moteur : un bouton par notice lue puis « Une autre voiture », aucun coché ; la phrase fixe là où la notice ne décrit pas le cas', () => {
    const $ = cheerio.load(moteur.html);
    assert.deepEqual($('[data-voitures] label').toArray().map((el) => $(el).text()), [
      'Peugeot 208 2e génération',
      'Citroën C3 3e génération',
      'Renault Clio 5 phase 2',
      'Dacia Sandero 3 depuis le 15/10/2025',
      'Seat Ibiza 5e génération',
      'Toyota Yaris depuis 2020, non hybride',
      'Une autre voiture ou une autre génération',
    ]);
    assert.equal($('[data-voitures] input[checked]').length, 0);
    // Sous le nom de la voiture : la notice lue, avec sa génération et son édition, puis ses pages (charte §2.5).
    assert.match($('[data-voiture="peugeot"] .page').text().replace(/\s/g, ' '), /^Relevé dans la notice : Peugeot 208 .*2e génération.*, pages 13 et 15\. Autre modèle ou autre génération \?/);
    // « Une autre voiture » : une consigne par situation, le voyant rouge et STOP compris.
    assert.deepEqual($('[data-voiture="autre"] dt').toArray().map((el) => $(el).text()), ['Fixe', 'Clignote', 'Rouge ou STOP']);
    const sansTexte = moteur.page.format3?.voitures?.liste.flatMap((v) => v.consignes.filter((k) => k.texte === undefined).map(() => v.id));
    assert.deepEqual(sansTexte, ['seat', 'toyota']);
    // Cas que la notice ne décrit pas : la phrase le dit, puis la consigne la plus prudente, celle d'« Une autre voiture » (demande n° 51).
    const dd = (voiture: string, ligne: number): string => $(`[data-voiture="${voiture}"] [data-consigne-ligne="${ligne}"] dd`).text().replace(/\s+/g, ' ');
    for (const id of ['seat', 'toyota']) assert.equal(dd(id, 3), `${TEXTES_FORMAT3.casNonDecrit} ${dd('autre', 3)}`, id);
    assert.equal($('[data-voitures] dd').filter((_i, el) => $(el).text().replace(/\s+/g, ' ').startsWith(TEXTES_FORMAT3.casNonDecrit)).length, 2);
    // Anciennes ancres du tableau des notices : les autres pages y mènent (« Votre marque »).
    for (const id of ['moteur-orange-fixe', 'moteur-orange-clignotant', 'moteur-rouge']) assert.equal($(`#da-notices-${id}`).closest(`#${ID_VOITURES}`).length, 1, id);
  });

  test('voyant moteur : sur l\'autoroute, la sécurité avant le tarif ; prix relevés chez deux éditeurs, sinon les mots prévus', () => {
    const $ = cheerio.load(moteur.html);
    const route = $('[data-depannage]').text();
    assert.ok(route.indexOf('gilet') > 0 && route.indexOf('gilet') < route.indexOf('Tarif'), route);
    const prix = Object.fromEntries($('[data-causes] tbody tr').toArray().map((tr) => [$(tr).children('th').text(), $(tr).children('.prix').text().replace(/\s/g, ' ')]));
    assert.match(prix['Catalyseur'] ?? '', /300.*1 000/);
    assert.match(Object.entries(prix).find(([panne]) => /lire le code au garage/i.test(panne))?.[1] ?? '', /100/);
    assert.equal(prix['Vanne EGR encrassée ou bloquée'], 'selon la voiture');
  });

  test('niveau d\'huile : ordre de la page, gestes numérotés avec le temps d\'attente de chaque voiture, trois lectures de la jauge', () => {
    const marques = ['data-fil-ariane', '<h1', 'data-signature', 'data-reponse-directe', '<figure class="photo"', 'data-tutoriel-etapes', 'data-encadre-decision', 'data-sommaire', 'data-corps', 'data-pages-liees', 'data-extraits', 'data-sources'];
    const positions = marques.map((m) => huile.html.indexOf(m));
    assert.ok(positions.every((i) => i >= 0), JSON.stringify(marques.map((m, i) => `${m} ${positions[i]}`)));
    assert.deepEqual([...positions].sort((a, b) => a - b), positions);
    const $ = cheerio.load(huile.html);
    assert.equal($('ol[data-tutoriel-etapes] > li').length, 4);
    assert.equal($('[data-element-unique="tableau"] tr').length, 4);
    assert.deepEqual($('[data-encadre-decision] h3').toArray().map((el) => $(el).text().replace(/\s/g, ' ')), ['Trop bas : sous le MIN', 'Correct : entre les deux', 'Trop d’huile : au-dessus du MAX']);
    // Chaque situation est affichée une fois, où qu'elle soit dans la page.
    assert.deepEqual($('[data-encadre-ligne]').toArray().map((el) => $(el).attr('data-ligne')).sort(), ['1', '2', '3', '4', '5']);
  });

  test('extraits : les citations de chaque voyant rattaché à la page, STOP compris là où la notice donne ce témoin ; ceux d\'un autre voyant restent sur sa page', () => {
    const lignes = resoudreLignes(moteur.page.situations, site.voyants).lignes;
    const groupes = extraitsDeLaPage(moteur.page, moteur.page.format3 ?? assert.fail(), lignes, site.voyants);
    assert.equal(groupes.length, 3);
    assert.ok(groupes[2]?.citations.some((c) => /STOP/.test(c.extrait)), 'le témoin STOP de Renault et Dacia');
    const huileLignes = resoudreLignes(huile.page.situations, site.voyants).lignes;
    assert.deepEqual(extraitsDeLaPage(huile.page, huile.page.format3 ?? assert.fail(), huileLignes, site.voyants).map((g) => g.ligne).sort(), [1, 2, 3], 'les voyants d’huile ont leurs extraits sur /voyants/huile/');
  });
});

// ---- Briques ---------------------------------------------------------------------------------------------------------------

describe('format 3 : briques', () => {
  test('ditDeSArreter : les mots d\'une consigne d\'arrêt, et eux seuls', () => {
    for (const t of ['Arrêtez-vous dès que c’est sans danger.', 'Ne démarrez pas. Ajoutez d’abord de l’huile.', 'Arrêt impératif. Garez-vous.']) assert.ok(ditDeSArreter(t), t);
    for (const t of ['Levez le pied et roulez prudemment.', 'Faites appel à un atelier.', 'Vous pouvez redémarrer.', 'C’est bon.']) assert.ok(!ditDeSArreter(t), t);
  });

  test('pages d\'un renvoi et pages annoncées : étendues dépliées, édition ignorée', () => {
    assert.deepEqual(pagesDuRenvoi('p. 15, « Système d\'autodiagnostic moteur » ; renvoi (2) p. 13'), [15, 13]);
    assert.deepEqual(pagesDuRenvoi('p. 292-293, 7.2.4'), [292, 293]);
    assert.deepEqual(pagesDuReleve('pages 9 à 11'), [9, 10, 11]);
    assert.deepEqual(pagesDuReleve('pages 125, 137 et 139'), [125, 137, 139]);
    assert.deepEqual(pagesDuReleve('page 288 (édition 11/20)'), [288]);
  });

  test('gestesTus : chaque geste de l\'action validée est dit, en clair ou par un geste plus prudent', () => {
    const action = 'Levez le pied, puis arrêtez-vous dès que vous pouvez le faire sans danger. Ne repartez que si la notice de votre voiture le permet, en réduisant le régime moteur et jusqu\'au garage le plus proche ; sinon, faites appel à un garage ou à l\'assistance.';
    assert.deepEqual(gestesTus(action, 'Levez le pied et arrêtez-vous dès que c’est sans danger. Ne repartez que si votre notice le permet, à bas régime et jusqu’au garage le plus proche ; sinon, appelez un garage ou l’assistance.'), []);
    assert.deepEqual(gestesTus(action, 'Arrêtez-vous, ne redémarrez pas et appelez l’assistance.'), [], 'ne pas redémarrer dispense de dire comment rouler');
    assert.deepEqual(gestesTus(action, 'Arrêtez-vous dès que c’est sans danger et appelez l’assistance.'), ['levez le pied', 'ne repartez que si votre notice le permet', 'à bas régime', 'allez droit au garage']);
    assert.deepEqual(gestesTus('Arrêtez-vous, coupez le moteur et ne le redémarrez pas. Faites appel à un garage.', 'Arrêtez-vous et appelez un garage.'), ['coupez le moteur', 'ne redémarrez pas']);
    assert.deepEqual(gestesTus('Vérifiez sans attendre le niveau d\'huile, et faites l\'appoint.', 'Vérifiez le niveau, puis ajoutez de l’huile.'), []);
    // Chaque geste demandé par une ligne de la base que montrent les deux pages est reconnu : aucune action n'échappe au contrôle.
    const actions = [moteur, huile].flatMap((p) => resoudreLignes(p.page.situations, site.voyants).lignes.map((l) => l.action.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’'-]/g, ' ').toLowerCase()));
    for (const a of actions) assert.ok(GESTES.some((g) => g.demande.test(a)), a);
  });

  test('génération lue au registre : phase, années ou génération, sans la marque, le modèle ni l\'édition ; vide si le registre n\'en dit rien', () => {
    const generation = (id: string): string => generationDeLaNotice(site.sources.get(id) ?? assert.fail(id));
    assert.equal(generation('notice-peugeot-208'), '2e génération');
    assert.equal(generation('notice-renault-clio-5'), 'phase 2');
    assert.equal(generation('notice-dacia-sandero-3'), 'depuis le 15/10/2025');
    assert.equal(generation('notice-toyota-yaris'), 'depuis 2020, non hybride');
    assert.equal(generationDeLaNotice({ titre: 'Peugeot 208 — Guide d’utilisation', categorie: 'notice-constructeur' }), '');
  });

  test('autoroute : titre, geste et tarif tirés de data/couts.json ; un texte sans deux-points, sans consigne ou sans date fait échouer', () => {
    const montant = site.couts.montants.get('depannage-autoroute') ?? assert.fail();
    const { titre, consigne, tarif } = textesAutoroute(montant);
    assert.ok(montant.consigne?.texte.startsWith(titre));
    assert.match(consigne, /^[A-ZÀÉ]/);
    assert.match(tarif, /^Le dépannage y est au .+\. Tarif 20\d\d\.$/);
    assert.throws(() => textesAutoroute({ ...montant, texte: 'Sans deux-points' }), /deux-points/);
    assert.throws(() => textesAutoroute({ ...montant, consigne: undefined }), /consigne/);
    assert.throws(() => textesAutoroute({ ...montant, en_vigueur_le: undefined }), /entrée en vigueur/);
  });

  test('décompte des sources : par nature, singulier et pluriel, une administration est officielle', () => {
    const s = (categorie: string, nature?: string) => ({ categorie, nature }) as never;
    const registre = new Map([['a', s('notice-constructeur')], ['b', s('notice-constructeur')], ['c', s('legifrance')], ['d', s('secondaire', 'administration')], ['e', s('secondaire', 'document-technique')], ['f', s('secondaire', 'releve-de-prix')]]);
    assert.equal(decompteDesSources(['a', 'b', 'c', 'd', 'e', 'f'], registre).replace(/\s/g, ' '), '2 notices, 2 sources officielles, 1 document technique, 1 relevé de prix');
    assert.equal(decompteDesSources(['a', 'inconnue'], registre).replace(/\s/g, ' '), '1 notice');
  });

  test('fourchette réservée à une page (« pages ») : donnée sur elle, absente ailleurs', () => {
    assert.ok(fourchetteAffichee(['catalyseur'], site.couts.pieces, 'voyant-moteur') !== undefined);
    assert.equal(fourchetteAffichee(['catalyseur'], site.couts.pieces, 'code-p0420'), undefined);
    assert.equal(fourchetteAffichee(['catalyseur'], site.couts.pieces), undefined);
    assert.equal(prixDeLaCause({ pieces: ['catalyseur'], prix: 'selon la voiture' }, site.couts.pieces, 'code-p0420'), 'selon la voiture');
  });

  test('modèle : un marqueur mal placé, un cas jamais posé, une page liée oubliée ou un titre absent du sommaire fait échouer la construction', () => {
    const rendre = (p: Construite, f: (page: Champs) => void, corps = p.corps): string => {
      const page = structuredClone(p.page) as Champs;
      f(page);
      return p.modele(page as unknown as PageEditoriale, site, corps);
    };
    assert.throws(() => rendre(moteur, () => undefined, moteur.corps.replace('<p>{{pannes}}</p>', '<p>Voir {{pannes}} plus bas.</p>')), /référence illisible/);
    assert.throws(() => rendre(huile, () => undefined, huile.corps.replace('<p>{{voyants}}</p>', '')), /jamais affiché/);
    assert.throws(() => rendre(huile, () => undefined, huile.corps.replace('{{cas:3}}', '{{cas:1}}')), /aucun cas de place « question »/);
    assert.throws(() => rendre(moteur, (p) => void delete p['format3'].ensuite['code-p0420'], moteur.corps.replaceAll('/codes-defaut/p0420/', '/voyants/')), /ni dans « ensuite » ni dans le texte/);
    assert.throws(() => rendre(moteur, (p) => void (p['format3'].ensuite['loi-montagne'] = 'La loi montagne')), /non liée/);
    assert.throws(() => rendre(moteur, (p) => void p['format3'].sommaire.pop()), /oublié/);
    assert.throws(() => rendre(moteur, (p) => void (p['format3'].sommaire[1].vers = 'Un titre absent')), /aucun titre/);
    assert.throws(() => rendre(huile, (p) => void (p['format3'].cas[0].lien.vers = 'Un titre absent')), /lien vers « Un titre absent »/);
    assert.throws(() => rendre(moteur, (p) => void (p['causes'][1].prix = undefined)), /ni fourchette relevée/);
    assert.throws(() => rendre(moteur, (p) => void (p['format3'] = undefined)), /format3/);
  });
});

// ---- Une donnée fausse par règle ------------------------------------------------------------------------------------------

describe('format 3 : chaque règle refuse une donnée fausse (constatsTextesFormat3, schéma)', () => {
  const refuse = (p: Construite, regle: string, f: (brut: Champs) => void): void => assert.deepEqual(regles(donnees(p, avec(p, f))), [regle]);
  const voiture = (brut: Champs, id: string): Champs => brut['format3'].voitures.liste.find((v: Champs) => v['id'] === id);

  test('FORMAT3-PRUDENCE : une situation à « non » dont la consigne ne dit pas de s\'arrêter ; une réponse directe qui oublie de ne pas démarrer', () => {
    refuse(moteur, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[0].consigne = 'Allez au garage rapidement.'));
    refuse(huile, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[0].consigne = 'Ajoutez de l’huile.'));
    refuse(huile, 'FORMAT3-PRUDENCE', (b) => void (b['reponse_directe'] = 'Garez-vous à plat, attendez, puis lisez la jauge entre les deux repères.'));
  });

  test('FORMAT3-PRUDENCE : un geste de l\'action validée que le lecteur ne lit pas', () => {
    refuse(moteur, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[0].suite = 'Une Peugeot 208 peut ensuite aller au garage. Avec une autre voiture, appelez un réparateur.'));
    refuse(moteur, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[2].consigne = 'Arrêtez-vous dès que c’est sans danger et coupez le moteur.'));
    refuse(huile, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[3].suite = 'Vérifiez le niveau et appelez un garage.'));
    refuse(huile, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas[5].suite = 'Contrôlez le niveau souvent et complétez-le.'));
  });

  test('FORMAT3-CAS : une ligne de l\'encadré sans cas, donnée deux fois, ou un cas sans ligne', () => {
    refuse(moteur, 'FORMAT3-CAS', (b) => void b['format3'].cas.pop());
    refuse(moteur, 'FORMAT3-CAS', (b) => void b['format3'].cas.push({ ...b['format3'].cas[2] }));
    refuse(huile, 'FORMAT3-CAS', (b) => void b['format3'].cas.push({ ...b['format3'].cas[3], ligne: 9 }));
  });

  test('FORMAT3-VOITURE : notice d\'une autre voiture, consignes manquantes ou en désordre, libellé qui ne convient pas', () => {
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'peugeot')['modele'] = '3008'));
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'peugeot')['notice'] = 'hella-controle-sonde-lambda'));
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void voiture(b, 'peugeot')['consignes'].reverse());
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void voiture(b, 'seat')['consignes'].pop());
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'renault')['consignes'][0].libelle = 'Clignote'));
    // « STOP » : seulement si la notice décrit ce témoin (Peugeot, Citroën, Renault et Dacia, pas Seat).
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'seat')['consignes'][2].libelle = 'STOP'));
  });

  test('FORMAT3-VOITURE : consigne attribuée à une notice qui ne décrit pas le cas, consigne manquante, arrêt immédiat passé sous silence', () => {
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'toyota')['consignes'][2].texte = 'Arrêtez-vous immédiatement.'));
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void delete voiture(b, 'peugeot')['consignes'][0].texte);
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'toyota')['consignes'][0].texte = 'Contactez un réparateur Toyota.'));
  });

  test('FORMAT3-VOITURE : une page annoncée sans être citée, ou citée sans être annoncée', () => {
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'seat')['releve'] = 'pages 288 et 300'));
    refuse(moteur, 'FORMAT3-VOITURE', (b) => void (voiture(b, 'peugeot')['releve'] = 'page 15'));
  });

  test('FORMAT3-AUTRE : « Une autre voiture » donne la consigne la plus prudente de chaque situation, voyant rouge et STOP compris', () => {
    const autre = (f: (consignes: Champs[]) => void): void => refuse(moteur, 'FORMAT3-AUTRE', (b) => void f(b['format3'].voitures.autre.consignes));
    autre((k) => void ((k[0] as Champs)['texte'] = 'Ouvrez votre notice à la page des voyants.'));
    autre((k) => void ((k[1] as Champs)['texte'] = 'Arrêtez-vous dès que c’est sans danger et appelez un garage.'));
    autre((k) => void ((k[2] as Champs)['texte'] = 'Arrêtez-vous dès que c’est sans danger et appelez un garage.'));
    autre((k) => void k.pop());
    autre((k) => void k.reverse());
    autre((k) => void ((k[2] as Champs)['libelle'] = 'Fixe'));
  });

  test('FORMAT3-PRIX : mots et fourchette à la fois, ni l\'un ni l\'autre, montant écrit à la main, relevé non daté', () => {
    refuse(moteur, 'FORMAT3-PRIX', (b) => void (b['causes'][3].prix = 'selon la voiture'));
    refuse(moteur, 'FORMAT3-PRIX', (b) => void delete b['causes'][1].prix);
    refuse(moteur, 'FORMAT3-PRIX', (b) => void (b['causes'][1].explication = 'La voiture consomme plus. Comptez 150 €.'));
    refuse(moteur, 'FORMAT3-PRIX', (b) => void (b['format3'].cas[2].suite += ' Un moteur coûte 4 000 euros.'));
    refuse(moteur, 'FORMAT3-PRIX', (b) => void (b['format3'].voitures.autre.fin = 'Comptez 80 € pour lire le code.'));
    refuse(moteur, 'FORMAT3-PRIX', (b) => void (b['format3'].note_prix = 'Montants relevés chez deux éditeurs au moins.'));
  });

  test('schéma (FORMAT3-CHAMP) : cas sans ligne, page voyant sans voitures, jauge incomplète, voiture en double', () => {
    refuse(moteur, 'FORMAT3-CHAMP', (b) => void delete b['format3'].cas[0].ligne);
    refuse(moteur, 'FORMAT3-CHAMP', (b) => void delete b['format3'].voitures);
    refuse(huile, 'FORMAT3-CHAMP', (b) => void delete b['format3'].lecture);
    refuse(huile, 'FORMAT3-CHAMP', (b) => void (b['format3'].cas[1].ligne = 1));
    refuse(moteur, 'FORMAT3-CHAMP', (b) => void b['format3'].voitures.liste.push({ ...voiture(b, 'seat') }));
  });

  test('schéma : neuf voitures au plus (la feuille de style n\'affiche que les dix premiers choix) ; le champ « format3 » va avec le format 3, et lui seul', () => {
    const dix = avec(moteur, (b) => void (b['format3'].voitures.liste = Array.from({ length: VOITURES_MAX + 1 }, (_x, i) => ({ ...voiture(b, 'seat'), id: `seat-${i}` }))));
    assert.ok(!schemasPage.voyant.safeParse(dix).success);
    assert.ok(!schemasPage.voyant.safeParse(avec(moteur, (b) => void (b['format'] = 2))).success, 'champ format3 au format 2');
    assert.ok(!schemasPage.voyant.safeParse(avec(moteur, (b) => void delete b['format3'])).success, 'format 3 sans son champ');
  });

  test('la feuille de style montre la consigne de chaque choix possible : autant de règles que de voitures au plus, « Une autre voiture » comprise', async () => {
    const css = await readFile(join(racine, 'src/styles/charte-c.css'), 'utf8');
    for (let rang = 1; rang <= VOITURES_MAX + 1; rang += 1) {
      assert.match(css, new RegExp(`input:nth-of-type\\(${rang}\\):checked[^{]*\\.consigne:nth-child\\(${rang}\\)`), `choix n° ${rang}`);
    }
  });
});

// ---- Une page fausse par règle ---------------------------------------------------------------------------------------------

describe('format 3 : chaque règle refuse une page construite fausse (controlerFormat3)', () => {
  /** La page modifiée enfreint la règle attendue ; `aussi` : autres règles que la même faute enfreint à bon droit. */
  const refuse = (p: Construite, regle: string, f: ($: cheerio.CheerioAPI) => void, aussi: readonly string[] = []): void => {
    assert.deepEqual(regles(construite(p, modifie(p.html, f))), [regle, ...aussi].sort());
  };

  test('une page relue puis réécrite sans modification reste sans constat', () => {
    for (const p of [moteur, huile]) assert.deepEqual(erreurs(construite(p, modifie(p.html, () => undefined))), [], p.page.id);
  });

  test('FORMAT3-ORDRE : un texte entre le titre et la signature, une image avant la première consigne', () => {
    refuse(moteur, 'FORMAT3-ORDRE', ($) => void $('h1').after('<p>Bienvenue sur la page.</p>'), ['MENTION-IA-POSITION']);
    refuse(moteur, 'FORMAT3-ORDRE', ($) => void $('[data-signature]').after('<p>Lisez bien ce qui suit.</p>'));
    refuse(huile, 'FORMAT3-ORDRE', ($) => void $('[data-signature]').after('<hr>'));
  });

  test('MENTION-IA-POSITION : la mention après une consigne, ou avant le titre', () => {
    refuse(moteur, 'FORMAT3-ORDRE', ($) => void $('[data-encadre-decision]').after($('[data-signature]')), ['MENTION-IA-POSITION']);
    refuse(moteur, 'FORMAT3-ORDRE', ($) => void $('.bande').before($('[data-signature]')), ['MENTION-IA-POSITION']);
  });

  test('FORMAT3-SIGNATURE : un mot changé, le lien vers la méthode perdu', () => {
    refuse(moteur, 'FORMAT3-SIGNATURE', ($) => void $('[data-signature]').append(' Bonne lecture.'));
    refuse(moteur, 'FORMAT3-SIGNATURE', ($) => void $('[data-signature] a').attr('href', '/'));
  });

  test('FORMAT3-CAS : verdict ou nombre de notices changés, consigne adoucie, situation retirée, texte ajouté', () => {
    refuse(moteur, 'FORMAT3-CAS', ($) => void $('[data-encadre-ligne]').first().attr('data-verdict', 'oui avec précautions'));
    refuse(moteur, 'FORMAT3-CAS', ($) => void $('[data-encadre-ligne]').first().attr('data-notices', '9'));
    refuse(moteur, 'FORMAT3-CAS', ($) => void $('[data-encadre-ligne] .fais').first().text('Continuez, puis allez au garage.'));
    refuse(moteur, 'FORMAT3-CAS', ($) => void $('[data-encadre-ligne]').last().remove());
    refuse(huile, 'FORMAT3-CAS', ($) => void $('[data-encadre-decision] li:not([data-ligne])').remove());
    refuse(moteur, 'FORMAT3-CAS', ($) => void $('[data-encadre-ligne] > div').first().append('<span>Pas de panique.</span>'));
  });

  test('FORMAT3-CAS : le lien d\'une situation mène à la bonne partie ; l\'ancre où l\'accueil envoie le lecteur est là', () => {
    const $ = cheerio.load(moteur.html);
    assert.equal($('[data-encadre-ligne]').first().find('a').attr('href'), `#${ID_VOITURES}`);
    assert.equal(cheerio.load(huile.html)('[data-encadre-decision] a').attr('href'), `#${cheerio.load(huile.html)('[data-corps] h2').first().attr('id')}`);
    refuse(moteur, 'FORMAT3-CAS', (p) => void p('[data-encadre-ligne] a').first().attr('href', '#da-sources'));
    refuse(huile, 'FORMAT3-CAS', (p) => void p('[data-encadre-decision] a').first().attr('href', '/huile-moteur/'));
    refuse(moteur, 'FORMAT3-CAS', (p) => void p(`#${ancreCas('moteur-rouge')}`).removeAttr('id'));
  });

  test('FORMAT3-MASQUE : une situation, la signature ou la réponse directe cachée', () => {
    refuse(moteur, 'FORMAT3-MASQUE', ($) => void $('[data-encadre-ligne]').last().attr('hidden', ''));
    refuse(moteur, 'FORMAT3-MASQUE', ($) => void $('[data-encadre-ligne]').last().attr('style', 'display:none'));
    refuse(huile, 'FORMAT3-MASQUE', ($) => void $('[data-reponse-directe]').attr('style', 'visibility: hidden'));
    refuse(huile, 'FORMAT3-MASQUE', ($) => void $('[data-tutoriel-etapes]').wrap('<details></details>'));
    refuse(moteur, 'FORMAT3-MASQUE', ($) => void $('[data-depannage]').attr('hidden', ''));
  });

  test('FORMAT3-ROUTE : le tarif avant la sécurité, la consigne perdue', () => {
    refuse(moteur, 'FORMAT3-ROUTE', ($) => void $('[data-depannage-consigne]').before($('[data-depannage-tarif]')));
    refuse(moteur, 'FORMAT3-ROUTE', ($) => void $('[data-depannage-consigne]').remove());
    refuse(moteur, 'FORMAT3-ROUTE', ($) => void $('[data-depannage]').remove());
  });

  test('FORMAT3-VOITURE : consigne changée ou déplacée, choix imposé, ancre des autres pages perdue', () => {
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('[data-voiture="peugeot"] dd').first().text('Roulez jusqu’à demain.'));
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('[data-voiture="peugeot"]').before($('[data-voiture="seat"]')));
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('#da-m-peugeot').attr('checked', ''));
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('#da-notices-moteur-orange-fixe').remove());
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('[data-voiture="toyota"]').attr('data-notice', 'notice-seat-ibiza'));
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('label[for="da-m-autre"]').text('Autre'));
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('label[for="da-m-peugeot"] small').remove());
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('[data-voiture="autre"] dl > div').last().remove());
    refuse(moteur, 'FORMAT3-VOITURE', ($) => void $('[data-voiture="renault"] .page').text('Relevé pages 125, 137 et 139.'));
  });

  test('FORMAT3-MODELE : une consigne de notice nomme le modèle, jamais la marque seule ni un modèle sans notice (charte §2.5)', () => {
    const cas = '[data-corps] h3 + p';
    refuse(moteur, 'FORMAT3-MODELE', ($) => void $(cas).first().text('Peugeot laisse aller au garage.'));
    refuse(moteur, 'FORMAT3-MODELE', ($) => void $(cas).first().text('Une Peugeot 2008 peut aller au garage.'));
    refuse(huile, 'FORMAT3-MODELE', ($) => void $('[data-tutoriel-etapes] th').first().text('Peugeot, Citroën'), ['FORMAT3-GESTES']);
    // Acceptés : le modèle d'une notice du registre, le réseau d'une marque, une marque sans notice lue.
    for (const phrase of ['Une Peugeot 208, une Citroën C3 ou une Renault Clio 5.', 'Appelez le réseau Peugeot ou un réparateur Toyota.', 'Sur une Volkswagen Golf.']) {
      assert.deepEqual(regles(construite(moteur, modifie(moteur.html, ($) => void $(cas).first().text(phrase)))), [], phrase);
    }
  });

  test('FORMAT3-REPONSE et FORMAT3-GESTES : réponse ou geste changé, temps d\'attente faux, matériel perdu', () => {
    refuse(huile, 'FORMAT3-REPONSE', ($) => void $('[data-reponse-directe]').text('Lisez la jauge.'));
    refuse(huile, 'FORMAT3-GESTES', ($) => void $('[data-tutoriel-etapes] td').first().text('trois minutes'));
    refuse(huile, 'FORMAT3-GESTES', ($) => void $('[data-tutoriel-etapes] > li').eq(2).remove());
    refuse(huile, 'FORMAT3-GESTES', ($) => void $('.materiel').text('Rien de spécial.'));
    refuse(huile, 'FORMAT3-GESTES', ($) => void $('[data-notices-lues]').remove());
    assert.match(cheerio.load(huile.html)('[data-notices-lues]').text().replace(/\s/g, ' '), /^Notices lues : .*2e génération.*phase 2/);
  });

  test('FORMAT3-PRIX : un prix changé, une panne retirée, la phrase du relevé perdue', () => {
    refuse(moteur, 'FORMAT3-PRIX', ($) => void $('[data-causes] .prix').first().text('Gratuit'));
    refuse(moteur, 'FORMAT3-PRIX', ($) => void $('[data-causes] tbody tr').last().remove());
    refuse(moteur, 'FORMAT3-PRIX', ($) => void $('[data-note-prix]').text('Prix indicatifs.'));
  });

  test('FORMAT3-EXTRAITS : un extrait retouché, une notice retirée, la partie ouverte d\'office', () => {
    refuse(moteur, 'FORMAT3-EXTRAITS', ($) => void $('[data-extraits] .notices-citation').first().text('Continuez à rouler.'));
    refuse(moteur, 'FORMAT3-EXTRAITS', ($) => void $('[data-extraits] li').first().remove());
    refuse(moteur, 'FORMAT3-EXTRAITS', ($) => void $('[data-extraits]').attr('open', ''));
    refuse(moteur, 'FORMAT3-EXTRAITS', ($) => void $('[data-extraits] [data-source-id]').first().text('Peugeot 208, p. 99'));
  });

  test('FORMAT3-SOURCES et SOURCES-ABSENTE : compte faux, liste ouverte, signalement perdu, source retirée', () => {
    refuse(moteur, 'FORMAT3-SOURCES', ($) => void $('[data-sources] > summary').text('Sources'));
    refuse(moteur, 'FORMAT3-SOURCES', ($) => void $('[data-sources]').attr('open', ''));
    refuse(moteur, 'FORMAT3-SOURCES', ($) => void $('[data-signaler-erreur-sources]').remove());
    refuse(moteur, 'SOURCES-ABSENTE', ($) => void $('[data-sources] [data-source-id="notice-citroen-c3"]').remove(), ['FORMAT3-SOURCES']);
  });

  test('FORMAT3-SOMMAIRE : un titre oublié, une ancre morte, le rappel de la mention IA perdu', () => {
    refuse(moteur, 'FORMAT3-SOMMAIRE', ($) => void $('[data-sommaire]').first().find('li').last().remove());
    refuse(moteur, 'FORMAT3-SOMMAIRE', ($) => void $('[data-corps] h2').last().attr('id', 'ailleurs'));
    refuse(moteur, 'FORMAT3-SOMMAIRE', ($) => void $('[data-sommaire] .rappel').first().remove());
    refuse(moteur, 'FORMAT3-SOMMAIRE', ($) => void $('aside [data-sommaire]').remove());
  });

  test('FORMAT3-ENSUITE et PAGES-LIEES-ABSENTES : un libellé changé, une page liée perdue', () => {
    refuse(moteur, 'FORMAT3-ENSUITE', ($) => void $('[data-pages-liees] a').first().text('Cliquez ici'));
    refuse(huile, 'PAGES-LIEES-ABSENTES', ($) => void $('[data-pages-liees] li').first().remove(), ['FORMAT3-ENSUITE']);
  });

  test('R9-PUB-AVANT-ENCADRE : une publicité avant la dernière situation', () => {
    refuse(moteur, 'R9-PUB-AVANT-ENCADRE', ($) => void $('[data-encadre-ligne]').last().find('div').append('<ins class="adsbygoogle"></ins>'));
  });

  test('FORMAT2-PARAGRAPHES : quatre phrases dans un paragraphe du texte, comme au format 2', () => {
    refuse(moteur, 'FORMAT2-PARAGRAPHES', ($) => void $('[data-corps] section').last().append('<p>Une phrase. Une autre. Encore une. Et une dernière.</p>'));
  });
});

// ---- Visuel -----------------------------------------------------------------------------------------------------------------

describe('format 3 : une photo du registre ou une illustration, une seule', () => {
  const photo = registrePhotos().find((p) => p.page === 'niveau-huile') ?? assert.fail();
  const article = (image: string): string =>
    scriptJsonLd(articleJsonLd({ titre: huile.page.h1, description: huile.page.description, adresse: huile.adressePage, modification: huile.page.date_modification, auteur: { id: 'a', nom: 'A' }, adresseAPropos: A_PROPOS, image }));

  test('page du registre : la photo à la place de l\'illustration, sans petit titre, légende et crédit du registre', () => {
    const $ = cheerio.load(huile.html);
    const figure = $('figure[data-photo]');
    assert.equal(figure.length, 1);
    assert.equal($('figure[data-illustration], [data-visuel], .photo-titre').length, 0);
    assert.ok(figure.is('.photo') && figure.children('img').attr('sizes') === PLACES_PHOTO.photo.tailles);
    // Dans le premier écran du téléphone : image principale, chargée la première, jamais différée.
    assert.deepEqual([figure.children('img').attr('fetchpriority'), figure.children('img').attr('loading')], ['high', undefined]);
    assert.equal(figure.find('.photo-legende').text().replace(/\s/g, ' '), cheerio.load(`<p>${legendePhoto(photo)}</p>`)('p').text().replace(/'/g, '’').replace(/\s/g, ' '));
    assert.ok(figure.html()?.includes(cheerio.load(creditPhoto(photo))('body').html() ?? '—'));
    assert.match(imgPhotoFormat3(photo, '10rem', 'vignette'), / alt="" role="presentation" .* loading="lazy" /);
  });

  test('PHOTO-RENDU, PHOTO-CREDIT et FORMAT3-VISUEL : place affichée fausse, image principale différée, crédit retouché, deux visuels', () => {
    const constats = (f: ($: cheerio.CheerioAPI) => void): string[] => regles(construite(huile, modifie(huile.html, f)));
    assert.deepEqual(constats(($) => void $('figure[data-photo] img').attr('sizes', '100vw')), ['PHOTO-RENDU']);
    assert.deepEqual(constats(($) => void $('figure[data-photo] img').attr('alt', 'Une jauge')), ['PHOTO-RENDU']);
    assert.deepEqual(constats(($) => void $('figure[data-photo] img').attr('loading', 'lazy')), ['PHOTO-RENDU'], 'image principale différée');
    assert.deepEqual(constats(($) => void $('figure[data-photo] img').removeAttr('fetchpriority').attr('loading', 'lazy')), ['PHOTO-RENDU'], 'image principale différée');
    assert.deepEqual(constats(($) => void $('figure[data-photo] [data-credit-auteur]').attr('href', '/')), ['PHOTO-CREDIT']);
    assert.deepEqual(constats(($) => void $('figure[data-photo]').after('<figure data-illustration><svg role="img" aria-label="Jauge"></svg><figcaption>Où regarder. Illustration decodauto.</figcaption></figure>')), ['FORMAT3-VISUEL', 'PHOTO-RENDU']);
    assert.deepEqual(constats(($) => void $('figure[data-photo]').remove()), ['FORMAT3-VISUEL', 'PHOTO-RENDU']);
  });

  test('PHOTO-DONNEES : l\'image de l\'Article est celle de la photo', () => {
    const avecArticle = (image: string): string[] => regles(constatsPhotoDeLaPage(huile.html.replace('</head>', `${article(image)}</head>`), huile.fichier, photo));
    assert.deepEqual(avecArticle(imageDonneesStructurees(photo)), []);
    assert.deepEqual(avecArticle('https://decodauto.com/autre.webp'), ['PHOTO-DONNEES']);
  });
});

// ---- En-tête, menu, pied -------------------------------------------------------------------------------------------------------

describe('format 3 : en-tête, menu et pied (MENU-*, PIED-LIENS)', () => {
  const constats = (html: string, p: Construite = moteur, attendu: Champs = {}): string[] => regles(constatsMenuEtPied(html, p.fichier, { pages: PAGES_DU_MENU, aPropos: A_PROPOS, ...attendu }, p.adressePage));

  test('les deux formes listent les mêmes pages que l\'accueil ; la page affichée y est marquée, le volet de son thème ouvert', () => {
    const $ = cheerio.load(moteur.html);
    const liens = (zone: string): string[] => $(`${zone} a`).toArray().map((a) => $(a).attr('href') ?? '');
    assert.deepEqual(liens('header .nav'), liens('header .volets'));
    assert.equal(liens('header .nav').length, PAGES_DU_MENU.length + 1);
    assert.equal($('header .nav a[aria-current="page"]').attr('href'), moteur.adressePage);
    assert.equal($('header details[open]').attr('data-menu-theme'), 'alertes-et-codes');
    assert.equal($('header a.acces').attr('href'), '/#voyants');
  });

  test('menu absent, page oubliée, mal rangée ou en trop, mauvaise page marquée, lien « Voyants » perdu', () => {
    const page = (f: ($: cheerio.CheerioAPI) => void): string => modifie(moteur.html, f);
    assert.deepEqual(constats(page(($) => void $('[data-menu]').remove())), ['MENU-PRESENT']);
    assert.deepEqual(constats(page(($) => void $('.nav').remove())), ['MENU-PRESENT']);
    assert.deepEqual(constats(page(($) => void $('.nav li').last().remove())), ['MENU-LISTE']);
    assert.deepEqual(constats(page(($) => void $('.volets [data-menu-theme="pannes-et-symptomes"] ul').prepend($('.volets [data-menu-theme="alertes-et-codes"] li').last()))), ['MENU-LISTE']);
    assert.deepEqual(constats(page(($) => void $('.nav a[aria-current]').removeAttr('aria-current'))), ['MENU-ACTUELLE']);
    assert.deepEqual(constats(page(($) => void $('.volets details').last().attr('open', ''))), ['MENU-ACTUELLE']);
    assert.deepEqual(constats(page(($) => void $('a.acces').attr('href', '/'))), ['MENU-LISTE']);
    assert.deepEqual(constats(moteur.html, moteur, { pages: [] }), ['MENU-PRESENT']);
  });

  test('pied : « à propos », signalement, « Réutiliser et citer », confidentialité, dans cet ordre, seulement si la page est construite', () => {
    assert.deepEqual(constats(modifie(moteur.html, ($) => void $('[data-pied-nav] li').first().remove())), ['PIED-LIENS']);
    assert.deepEqual(constats(modifie(moteur.html, ($) => void $('[data-pied-nav]').prepend($('[data-pied-nav] li').last()))), ['PIED-LIENS']);
    const avecReutiliser = document('<h1>T</h1>', moteur.page, moteur.adressePage).replace(/<footer[\s\S]*<\/footer>/, `<footer class="pied">${piedFormat3({ adressePage: moteur.adressePage, adresseConfidentialite: MENTIONS, aPropos: A_PROPOS, reutiliser: { adresse: '/reutiliser/', libelle: 'Réutiliser et citer' } })}</footer>`);
    assert.deepEqual(constats(avecReutiliser, moteur, { reutiliser: '/reutiliser/' }), []);
    assert.deepEqual(constats(avecReutiliser), ['PIED-LIENS'], 'lien sans page construite');
  });

  test('aucune page construite : ni menu, ni lien vers « à propos »', () => {
    const vide = `<html data-format="3"><body><header class="tete">${enteteFormat3({ pages: [] })}</header><main><h1>T</h1></main><footer class="pied">${piedFormat3({})}</footer></body></html>`;
    assert.deepEqual(regles(constatsMenuEtPied(vide, 'x.html', { pages: [] }, undefined)), []);
  });
});

// ---- Accueil ----------------------------------------------------------------------------------------------------------------

describe('format 3 : accueil (src/lib/accueil-format3.ts)', () => {
  const aPropos = { adresse: A_PROPOS, libelle: 'À propos' };
  const encadres = encadresDesPages(pagesEcrites.flatMap((p) => (p.type === 'socle' ? [] : [schemasPage[p.type].parse(p.brut) as PageEditoriale])));
  const entree = { pages: PAGES_DU_MENU, aPropos, voyants: [...site.voyants.values()], plan: site.plan, libelles, encadres, pictogrammes: site.pictogrammes, photos: site.photos ?? new Map() };
  const html = document(accueilFormat3Html(entree), { title: 'Accueil', description: 'Accueil' }, '/');
  const outil = adresse(ID_OUTIL_VOYANTS);
  const attendu = { pages: PAGES_DU_MENU.map((p) => ({ adresse: p.adresse, theme: p.theme })), outil, aPropos: A_PROPOS };
  const photos = registrePhotos();
  const constats = (h: string): string[] =>
    regles([
      ...constatsAccueil(h, 'index.html', attendu),
      ...constatsPhotosDeLAccueil(h, 'index.html', photos),
      ...constatsMentionEtSignalement(h, 'index.html', '/'),
      ...constatsMenuEtPied(h, 'index.html', { pages: PAGES_DU_MENU, aPropos: A_PROPOS }, '/'),
      ...constatsTypographie(h, 'index.html'),
      ...constatsIdentifiants(h, 'index.html'),
      ...constatsExpressionsInterdites(h, 'index.html'),
      ...constatsImages(h, 'index.html'),
      ...constatsRessourcesTierces(h, 'index.html'),
    ]);

  test('l\'accueil réel ne donne aucun constat ; la mention IA suit le titre, avant tout voyant', () => {
    assert.deepEqual(constats(html), []);
    const $ = cheerio.load(html);
    assert.equal($('[data-mention-ia]').text().replace(/\s/g, ' '), cheerio.load(`<p>${MENTION_EN_TETE}</p>`)('p').text().replace(/'/g, '’').replace(/\s/g, ' '));
    assert.ok(html.indexOf('data-mention-ia') < html.indexOf('data-accueil-voyants'));
    assert.equal($('script').length, 0);
  });

  test('chaque voyant de la base a sa place : un lien par couleur et dessin, vers sa page, ou sa carte de l\'outil', () => {
    const $ = cheerio.load(html);
    for (const g of GROUPES_ACCUEIL) {
      const entrees = voyantsDuGroupe(g, entree);
      assert.equal(entrees.length, g.pictogrammes.length, g.couleur);
      assert.deepEqual($(`[data-accueil-groupe="${g.couleur}"] a`).toArray().map((a) => $(a).attr('href')), entrees.map((v) => v.adresse));
    }
    // Le témoin STOP n'a pas de page à lui : sa carte dans l'outil.
    assert.match($('[data-accueil-groupe="rouge"] a').first().attr('href') ?? '', new RegExp(`^${outil}#`));
    assert.equal($('[data-accueil-groupe="orange"] a').first().attr('href'), moteur.adressePage);
  });

  test('un voyant touché mène à SA consigne : la page s\'ouvre sur lui, sinon sa situation dans la page (format 3), sinon sa carte de l\'outil', () => {
    const href = (couleur: string, pictogramme: string): string => {
      const g = GROUPES_ACCUEIL.find((q) => q.couleur === couleur) ?? assert.fail(couleur);
      return voyantsDuGroupe(g, entree)[g.pictogrammes.indexOf(pictogramme)]?.adresse ?? assert.fail(`${couleur} ${pictogramme}`);
    };
    // Voyant moteur rouge : la page s'ouvre sur l'orange fixe ; le lien mène au rouge, dont l'ancre est dans la page construite.
    assert.equal(href('rouge', 'moteur'), `${moteur.adressePage}#${ancreCas('moteur-rouge')}`);
    assert.equal(cheerio.load(moteur.html)(`#${ancreCas('moteur-rouge')}`).attr('data-verdict'), 'non, arrêt immédiat');
    // Direction assistée : sa page (format 2) s'ouvre sur l'orange.
    assert.equal(href('orange', 'direction'), adresse('voyant-direction'));
    assert.equal(href('rouge', 'direction'), `${outil}#${ancreLigneOutil('direction-rouge')}`);
    assert.equal(href('rouge', 'huile'), adresse('voyant-huile'));
    assert.equal(href('orange', 'huile-niveau'), `${outil}#${ancreLigneOutil('huile-niveau')}`);
    // Règle générale, sur tous les voyants : jamais une page qui s'ouvre sur un autre voyant.
    for (const g of GROUPES_ACCUEIL) {
      for (const [i, v] of voyantsDuGroupe(g, entree).entries()) {
        const siens = entree.voyants.filter((l) => l.couleur === g.couleur && l.pictogramme === g.pictogrammes[i]).map((l) => l.id);
        const premiere = [...encadres].find(([id]) => adresse(id) === v.adresse)?.[1].voyants[0];
        assert.ok(v.adresse.includes('#') || (premiere !== undefined && siens.includes(premiere)), `${g.couleur} ${g.pictogrammes[i]} : ${v.adresse}`);
      }
    }
    // Sans l'outil, la page reste la seule adresse possible.
    const sansOutil = new Map([...libelles].filter(([id]) => id !== ID_OUTIL_VOYANTS));
    const rouges = GROUPES_ACCUEIL.find((q) => q.couleur === 'rouge') ?? assert.fail();
    assert.ok(voyantsDuGroupe(rouges, { ...entree, libelles: sansOutil }).some((v) => v.adresse === adresse('voyant-direction')));
  });

  test('un voyant ajouté à la base sans place sur l\'accueil, un groupe qui nomme un dessin absent, un dessin qui mène à deux pages : échec', () => {
    const orange = GROUPES_ACCUEIL.find((g) => g.couleur === 'orange') ?? assert.fail();
    const nouveau = { ...entree, voyants: [...entree.voyants, { id: 'phare', page: 'voyants', pictogramme: 'phare', couleur: 'orange', verdict: 'oui' as const, urgence: 'sous quelques jours' as const }] };
    assert.throws(() => voyantsDuGroupe(orange, nouveau), /sans place sur l'accueil/);
    assert.throws(() => voyantsDuGroupe({ ...orange, pictogrammes: [...orange.pictogrammes, 'phare'] }, entree), /aucun voyant orange « phare »/);
    assert.throws(() => voyantsDuGroupe(orange, { ...entree, voyants: [...entree.voyants, { id: 'moteur-bis', page: 'voyant-fap', pictogramme: 'moteur', couleur: 'orange', verdict: 'oui' as const, urgence: 'sous quelques jours' as const }] }), /plusieurs pages/);
  });

  test('aucun lien vers une page qui n\'est pas construite : le bloc ou l\'entrée disparaît', () => {
    const sans = new Map([...libelles].filter(([id]) => !['bruit-moteur', SAISON_ACCUEIL.page, 'liquide-de-frein'].includes(id)));
    const h = accueilFormat3Html({ ...entree, libelles: sans, pages: pagesListees(site.plan, sans) });
    const $ = cheerio.load(h);
    for (const id of ['bruit-moteur', SAISON_ACCUEIL.page, 'liquide-de-frein']) assert.equal($(`a[href="${adresse(id)}"]`).length, 0, id);
    assert.equal($('.saison').length, 0);
    const vide = accueilFormat3Html({ ...entree, libelles: new Map(), pages: [], aPropos: undefined });
    assert.equal(cheerio.load(vide)('a').filter((_i, a) => (cheerio.load(vide)(a).attr('href') ?? '').startsWith('/')).length, 0);
  });

  test('les pages nommées à la main dans les textes sont dans le plan et construites ; les photos montrées sont au registre', () => {
    for (const id of [...SYMPTOMES_ACCUEIL.map(([page]) => page), ...VERIFICATIONS_ACCUEIL.map((v) => v.page), SAISON_ACCUEIL.page]) assert.ok(site.plan.has(id) && libelles.has(id), id);
    for (const v of VERIFICATIONS_ACCUEIL) assert.ok(site.photos?.has(v.photoDe), v.photoDe);
    assert.ok(site.photos?.has(SAISON_ACCUEIL.page));
  });

  test('textes : ni « nous », ni promesse interdite ; les paragraphes d\'accueil disent qui écrit et qui vérifie', () => {
    const textes = textesDeLAccueil();
    for (const re of EXPRESSIONS_INTERDITES) for (const t of textes) assert.doesNotMatch(t, re);
    assert.match(TEXTES_ACCUEIL_FORMAT3.quiParagraphe, /\{responsable\}/);
    assert.match(TEXTES_ACCUEIL_FORMAT3.quiParagraphe, /Une IA rédige les textes/);
  });

  test('ACCUEIL-LISTE, ACCUEIL-LIEN, MENTION-IA-POSITION : page oubliée, accès à l\'outil perdu, mention après les voyants', () => {
    assert.deepEqual(constats(modifie(html, ($) => void $('[data-accueil-pages] li').last().remove())), ['ACCUEIL-LISTE']);
    assert.deepEqual(constats(modifie(html, ($) => void $('[data-accueil-outil]').remove())), ['ACCUEIL-LIEN']);
    assert.deepEqual(constats(modifie(html, ($) => void $('[data-accueil-voyants]').after($('.signature')))), ['MENTION-IA-POSITION']);
  });

  test('PHOTO-RENDU et PHOTO-CREDIT : image hors du registre, vignette nommée ou sans libellé, crédit perdu, en double ou sans photo', () => {
    const page = (f: ($: cheerio.CheerioAPI) => void): string[] => constats(modifie(html, f));
    assert.deepEqual(page(($) => void $('.photos img').first().attr('src', '/photos/inconnue-800.webp')), ['PHOTO-CREDIT', 'PHOTO-RENDU']);
    assert.deepEqual(page(($) => void $('.photos img').first().attr('alt', 'Une jauge')), ['PHOTO-RENDU']);
    assert.deepEqual(page(($) => void $('.photos a span').first().remove()), ['PHOTO-RENDU']);
    assert.deepEqual(page(($) => void $('.saison img').attr('alt', '')), ['IMAGE-ALT', 'PHOTO-RENDU']);
    assert.deepEqual(page(($) => void $('[data-credit-photo]').first().remove()), ['PHOTO-CREDIT']);
    assert.deepEqual(page(($) => void $('[data-credit-photo]').first().after($('[data-credit-photo]').first().clone())), ['PHOTO-CREDIT']);
    assert.deepEqual(page(($) => void $('[data-credit-photo] a[rel="license"]').first().attr('href', '/')), ['PHOTO-CREDIT']);
  });
});

// ---- Prix et sources ----------------------------------------------------------------------------------------------------------

describe('format 3 : prix relevés (SOURCE-PRIX, COUT-FOURCHETTE-PAGES)', () => {
  const PRIX = 'idgarages-prix-catalyseur';

  test('SOURCE-PRIX : un relevé de prix ne fonde ni une situation, ni un risque, ni une source de page', () => {
    const refuse = (p: Construite, f: (brut: Champs) => void): void => assert.ok(regles(donnees(p, avec(p, f))).includes('SOURCE-PRIX'));
    refuse(moteur, (b) => void b['sources'].push(PRIX));
    refuse(huile, (b) => void (b['situations'][2].citations[0].source = PRIX));
    refuse(moteur, (b) => void (b['format3'].renvois[0].source = PRIX));
    refuse(huile, (b) => void (b['format3'].gestes.liste[0].attente[0].renvois[0].source = PRIX));
    refuse(moteur, (b) => void (b['cout_probable'].si_vous_continuez.citations[0].source = PRIX));
  });

  test('SOURCE-PRIX et COUT-FOURCHETTE-PAGES sur les données communes : base voyants, montant, page réservée absente du plan', async () => {
    const lues = await chargerDonnees(racine);
    const constats = (modif: Partial<typeof lues>): string[] => regles(construireContexte({ ...lues, ...modif, auteurs: [AUTEUR_DES_EXEMPLES] }, AUJOURDHUI).constats);
    const depart = constats({});
    const nouveaux = (modif: Partial<typeof lues>): string[] => constats(modif).filter((r) => !depart.includes(r));
    assert.ok(!depart.includes('SOURCE-PRIX') && !depart.includes('COUT-FOURCHETTE-PAGES'));
    const voyants = structuredClone(lues.voyants) as Champs[];
    (voyants[0] as Champs)['citations'][0].source = PRIX;
    assert.ok(nouveaux({ voyants }).includes('SOURCE-PRIX'));
    const couts = structuredClone(lues.couts) as Champs;
    couts['montants'][0].sources.push(PRIX);
    assert.ok(nouveaux({ couts }).includes('SOURCE-PRIX'));
    const reservee = structuredClone(lues.couts) as Champs;
    reservee['pieces'].find((p: Champs) => p['id'] === 'catalyseur').fourchette.pages = ['page-absente'];
    assert.deepEqual(nouveaux({ couts: reservee }), ['COUT-FOURCHETTE-PAGES']);
  });
});
