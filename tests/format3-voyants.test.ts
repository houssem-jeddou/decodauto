// Format 3 étendu aux pages de voyants (demande de changement n° 51, lot 1 : huile, batterie, frein, AdBlue, FAP, préchauffage,
// airbag, ABS et ESP, pression des pneus, direction). Les dix pages réelles, rendues avec les vraies données, passent tous leurs
// contrôles ; puis ce que l'extension ajoute au modèle : bande orange ou rouge, une à quatre situations, une situation sans voyant de
// la base ou qui en allume deux, les états de chaque voyant, les prix sans garage, la prise en charge d'une panne par la marque.
// Outils communs : tests/format3-commun.ts. Le reste du format (ordre, signature, extraits, sources…) : tests/format3.test.ts.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { controlerPictogramme } from '../src/lib/controle.ts';
import { ETATS_NOMMES, GESTES } from '../src/lib/controle-format3.ts';
import { COULEURS_DE_BANDE, ancreCas, motsUnis } from '../src/lib/format3.ts';
import { emplacementsSansRedite, listeDePages, pagesDuRenvoi } from '../src/lib/pages-citees.ts';
import { resoudreLignes } from '../src/lib/calcul.ts';
import { TEXTES_FORMAT3 } from '../src/lib/charte.ts';
import { pageVoyantF3 } from '../src/lib/modeles.ts';
import { CAS_HAUT_MAX, PRIX_SANS_GARAGE } from '../src/schemas/format3.ts';
import { avec, construire, construite, donnees, erreurs, modifie, pagesEcrites, racine, regles, site, type Champs, type Construite } from './format3-commun.ts';

const LOT_1 = ['huile', 'batterie', 'frein', 'adblue', 'fap', 'prechauffage', 'airbag', 'abs-esp', 'pression-pneus', 'direction'].map((v) => `voyant-${v}`);
const pages = await Promise.all(LOT_1.map((id) => construire('voyant', `src/content/voyant/${id}.md`)));
const page = (id: string): Construite => pages.find((p) => p.page.id === id) ?? assert.fail(`page « ${id} » hors du lot`);
const lignesDe = (p: Construite) => resoudreLignes(p.page.situations, site.voyants).lignes;
const format3De = (p: Construite) => p.page.format3 ?? assert.fail(`${p.page.id} : champ « format3 » absent`);
const lisible = (texte: string): string => texte.replace(/\s+/g, ' ').trim();

describe('format 3 : les dix pages de voyants du lot 1, avec les vraies données (demande de changement n° 51)', () => {
  test('modèle du format 3 ; aucun constat, données et page construite (règles de validation à part)', () => {
    for (const p of pages) {
      assert.equal(p.modele, pageVoyantF3, p.page.id);
      assert.deepEqual(erreurs(donnees(p)), [], p.page.id);
      assert.deepEqual(erreurs(construite(p)), [], p.page.id);
      assert.ok(!p.html.includes('{{') && !/<script/.test(p.html), p.page.id);
    }
  });

  test('chaque situation validée est là, une fois, à son niveau et à son ancre ; colonnes du nombre de situations', () => {
    const nombres = new Set<number>();
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const lignes = lignesDe(p);
      const affichees = $('[data-encadre-decision] > [data-encadre-ligne]').toArray().map((el) => $(el));
      assert.deepEqual(affichees.map((li) => `${li.attr('data-verdict')} / ${li.attr('data-urgence')}`), lignes.map((l) => `${l.verdict} / ${l.urgence}`), p.page.id);
      lignes.forEach((l, i) => assert.equal(affichees[i]?.attr('id'), l.voyant !== undefined ? ancreCas(l.voyant) : undefined, `${p.page.id}, ligne ${i + 1}`));
      const classe = lignes.length === 3 ? 'cas' : `cas n${lignes.length}`;
      assert.equal($('[data-encadre-decision]').attr('class'), classe, p.page.id);
      const listes = $('[data-voitures] dl').toArray().map((dl) => $(dl).attr('class') ?? '');
      assert.deepEqual([...new Set(listes)], [lignes.length === 3 ? '' : `n${lignes.length}`], p.page.id);
      nombres.add(lignes.length);
    }
    assert.deepEqual([...nombres].sort(), [1, 2, 3, 4], 'le lot montre les quatre mises en page');
  });

  test('chaque geste demandé par une action validée est reconnu, sur toutes les pages au format 3 : aucune n\'échappe au contrôle FORMAT3-PRUDENCE', () => {
    const plat = (t: string): string => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’'-]/g, ' ').toLowerCase();
    const auFormat3 = pagesEcrites.filter((p) => (p.brut as { format?: unknown } | undefined)?.format === 3 && p.type !== 'socle');
    assert.ok(auFormat3.length >= LOT_1.length + 2);
    for (const p of auFormat3) {
      const { situations } = p.brut as { situations: Parameters<typeof resoudreLignes>[0] };
      // Un fonctionnement normal (« oui », « aucune ») ne demande aucun geste : la grille y refuse une action impérative.
      for (const l of resoudreLignes(situations, site.voyants).lignes.filter((x) => x.verdict !== 'oui' || x.urgence !== 'aucune')) assert.ok(GESTES.some((g) => g.demande.test(plat(l.action))), `${p.fichier} : ${l.action}`);
    }
  });

  test('cinq ou six voitures, puis « Une autre voiture » ; là où une notice ne décrit pas le cas, la page le dit et donne la consigne la plus prudente ; si elle le décrit avec un autre voyant, la page envoie à la bonne ligne', () => {
    let nonDecrits = 0;
    const renvois: string[] = [];
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const { liste } = format3De(p).voitures ?? assert.fail();
      assert.ok(liste.length === 5 || liste.length === 6, `${p.page.id} : ${liste.length} voitures`);
      assert.equal($('[data-voitures] label').length, liste.length + 1, p.page.id);
      const dd = (voiture: string, ligne: number): string => lisible($(`[data-voiture="${voiture}"] [data-consigne-ligne="${ligne}"] dd`).text());
      for (const v of liste) {
        for (const k of v.consignes) {
          const texte = dd(v.id, k.ligne);
          if (k.texte !== undefined) assert.ok(!texte.startsWith(TEXTES_FORMAT3.casNonDecrit), `${p.page.id}, ${v.id}, ligne ${k.ligne}`);
          else if (k.voir !== undefined) {
            renvois.push(`${p.page.id} ${v.id}`);
            assert.equal(texte, `${TEXTES_FORMAT3.casAvecAutreVoyant} « ${v.consignes.find((c) => c.ligne === k.voir)?.libelle ?? ''} ».`, `${p.page.id}, ${v.id}, ligne ${k.ligne}`);
          } else {
            nonDecrits += 1;
            assert.equal(texte, `${TEXTES_FORMAT3.casNonDecrit} ${dd('autre', k.ligne)}`, `${p.page.id}, ${v.id}, ligne ${k.ligne}`);
          }
        }
      }
    }
    assert.ok(nonDecrits > 0);
    // Défaut antipollution d'une 208 ou d'une C3 : leur notice allume le voyant moteur avec le voyant AdBlue.
    assert.deepEqual(renvois, ['voyant-adblue peugeot', 'voyant-adblue citroen']);
  });

  test('visuel : l\'image du fichier servi sur les pages du pilote (demande n° 43), le dessin dans la page ailleurs ; jamais les deux', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const figure = $('figure.vue[data-illustration]');
      const fichier = p.page.illustration?.fichier ?? assert.fail(p.page.id);
      const pilote = site.imagesEnFichiers?.has(p.page.id) === true;
      assert.equal(figure.children('img').length, pilote ? 1 : 0, p.page.id);
      assert.equal(figure.children('svg').length, pilote ? 0 : 1, p.page.id);
      if (pilote) assert.equal(figure.children('img').attr('src'), `/illustrations/${fichier}.svg`);
      const nom = pilote ? figure.children('img').attr('alt') : figure.children('svg').attr('aria-label');
      assert.ok((nom ?? '').length > 20, `${p.page.id} : ${nom ?? ''}`);
    }
    assert.deepEqual(pages.filter((p) => site.imagesEnFichiers?.has(p.page.id) === true).map((p) => p.page.id), ['voyant-huile', 'voyant-abs-esp', 'voyant-pression-pneus']);
  });
});

// ---- Bande du titre ----------------------------------------------------------------------------------------------------------

describe('format 3 : bande du titre, orange ou rouge', () => {
  const ROUGES = ['voyant-huile', 'voyant-batterie', 'voyant-frein'];

  test('la bande prend la couleur et le dessin d\'un voyant de la page : le premier, ou celui que nomme « enseigne »', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const id = format3De(p).enseigne ?? lignesDe(p)[0]?.voyant ?? assert.fail(p.page.id);
      const voyant = site.voyants.get(id) ?? assert.fail(id);
      assert.equal($('.haut').hasClass('rouge'), voyant.couleur === 'rouge', p.page.id);
      // Le même dessin, sans son titre : décoratif, le H1 à côté nomme le voyant.
      const traces = (svg: string): string => lisible(cheerio.load(svg)('svg').children().not('title').toString());
      assert.equal(traces($('.enseigne svg').toString()), traces(site.pictogrammes.get(voyant.pictogramme) ?? assert.fail(voyant.pictogramme)), p.page.id);
      assert.equal($('.enseigne svg').attr('aria-hidden'), 'true', p.page.id);
    }
    assert.deepEqual(pages.filter((p) => cheerio.load(p.html)('.haut').hasClass('rouge')).map((p) => p.page.id), ROUGES);
  });

  test('un voyant absent de l\'encadré ne donne pas sa couleur à la bande : la construction échoue', () => {
    const batterie = page('voyant-batterie');
    const autre = structuredClone(batterie.page);
    if (autre.format3 !== undefined) autre.format3.enseigne = 'moteur-orange-fixe';
    assert.throws(() => batterie.modele(autre, site, batterie.corps), /voyant de la bande « moteur-orange-fixe »/);
  });

  test('contrastes : titre et fil sur chaque bande, voyant allumé sur son écran, textes gris et liens sur leurs fonds (4,5 : 1 pour un texte, 3 : 1 pour un dessin)', async () => {
    const css = await readFile(join(racine, 'src/styles/charte-c.css'), 'utf8');
    const racineCss = /:root\{([\s\S]*?)\}/.exec(css)?.[1] ?? assert.fail(':root absent');
    const couleur = (nom: string): string => new RegExp(`--${nom}:(#[0-9a-f]{3,6})\\b`).exec(racineCss)?.[1] ?? assert.fail(`--${nom} absente de :root`);
    const luminance = (hex: string): number => {
      const six = hex.length === 4 ? [...hex.slice(1)].map((x) => x + x).join('') : hex.slice(1);
      const [r = 0, g = 0, b = 0] = [0, 2, 4].map((i) => Number.parseInt(six.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contraste = (a: string, b: string): number => {
      const [clair = 0, sombre = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (clair + 0.05) / (sombre + 0.05);
    };
    assert.equal(Math.round(contraste('#000', '#fff')), 21, 'formule des WCAG');
    // Couleur du texte de chaque bande, lue dans la feuille : encre sur l'orange, blanc sur le rouge.
    const bande = (selecteur: string): { fond: string; texte: string } => {
      const regle = new RegExp(`(?:^|\\n)${selecteur.replace(/\./g, '\\.')}\\{--bande:var\\(--([a-z]+)\\);--sur-bande:(?:var\\(--([a-z]+)\\)|(#[0-9a-f]{3,6}))`).exec(css) ?? assert.fail(`règle « ${selecteur} » introuvable`);
      return { fond: couleur(regle[1] ?? ''), texte: regle[2] !== undefined ? couleur(regle[2]) : (regle[3] ?? '') };
    };
    const bandes: Record<string, { fond: string; texte: string }> = { orange: bande('.haut'), rouge: bande('.haut.rouge') };
    assert.deepEqual(Object.keys(bandes), [...COULEURS_DE_BANDE], 'une règle par couleur de bande admise');
    for (const [nom, { fond, texte }] of Object.entries(bandes)) assert.ok(contraste(fond, texte) >= 4.5, `titre sur bande ${nom} : ${contraste(fond, texte).toFixed(2)}`);
    for (const nom of ['lampe-orange', 'lampe-rouge']) assert.ok(contraste(couleur(nom), couleur('ecran')) >= 3, nom);
    for (const [texte, fond] of [['encre', 'papier'], ['gris', 'papier'], ['gris', 'creux'], ['lien', 'papier'], ['lien', 'creux']] as const) {
      assert.ok(contraste(couleur(texte), couleur(fond)) >= 4.5, `${texte} sur ${fond} : ${contraste(couleur(texte), couleur(fond)).toFixed(2)}`);
    }
  });
});

// ---- Situations, états, prix -----------------------------------------------------------------------------------------------------

describe('format 3 : ce que l\'extension ajoute, et ce qu\'elle refuse', () => {
  const refuse = (p: Construite, regle: string, f: (brut: Champs) => void): void => assert.ok(regles(donnees(p, avec(p, f))).includes(regle), `${p.page.id} : ${regle} attendue ; trouvé : ${regles(donnees(p, avec(p, f))).join(', ') || 'rien'}`);
  const refuseLaPage = (p: Construite, regle: string, f: ($: cheerio.CheerioAPI) => void): void => assert.ok(regles(construite(p, modifie(p.html, f))).includes(regle), `${p.page.id} : ${regle} attendue`);

  test('deux voyants allumés ensemble : dessinés l\'un sous l\'autre, dans la couleur de chacun ; un voyant sans ligne dans la base est dessiné quand même', () => {
    const paire = (id: string, ligne: number): (string | undefined)[] => {
      const $ = cheerio.load(page(id).html);
      return $(`[data-encadre-decision] [data-ligne="${ligne}"] .paire > .lampe`).toArray().map((el) => `${$(el).attr('data-pictogramme')} ${$(el).attr('data-couleur')}`);
    };
    assert.deepEqual(paire('voyant-abs-esp', 1), ['abs orange', 'frein rouge']);
    assert.deepEqual(paire('voyant-fap', 2), ['fap orange', 'moteur orange']);
    // Plaquettes : la base n'a pas de ligne pour elles (situation saisie), leur dessin est celui de src/pictogrammes.
    const $ = cheerio.load(page('voyant-frein').html);
    const plaquettes = $('[data-encadre-decision] [data-pictogramme="plaquettes"]');
    assert.equal(plaquettes.length, 1);
    assert.equal(plaquettes.attr('data-couleur'), 'orange');
    // Préchauffage qui clignote : une situation saisie clignote comme un voyant de la base.
    assert.equal(cheerio.load(page('voyant-prechauffage').html)('[data-encadre-decision] .lampe.cligne').length, 1);
  });

  test('FORMAT3-LAMPE : une situation saisie sans voyant dessiné, un voyant d\'une autre couleur que sa ligne, un voyant inconnu', () => {
    refuse(page('voyant-frein'), 'FORMAT3-LAMPE', (b) => {
      for (const c of b['format3'].cas) delete c.lampes;
    });
    refuse(page('voyant-batterie'), 'FORMAT3-LAMPE', (b) => void (b['format3'].cas[0].lampes = [{ voyant: 'moteur-orange-fixe' }]));
    refuse(page('voyant-batterie'), 'FORMAT3-LAMPE', (b) => void (b['format3'].cas[0].lampes = [{ voyant: 'phare' }]));
  });

  test('dessin des plaquettes : mêmes règles que les pictogrammes de la base (PICTO-*)', async () => {
    const contenu = await readFile(join(racine, 'src/pictogrammes/plaquettes.svg'), 'utf8');
    assert.deepEqual(controlerPictogramme({ id: 'plaquettes', contenu }), []);
    assert.deepEqual(controlerPictogramme({ id: 'plaquettes', contenu: contenu.replace('</svg>', '<script>1</script></svg>') }).map((c) => c.regle), ['PICTO-INVALIDE']);
  });

  test('états : chaque libellé nommé sert sur une page du lot, et ne convient qu\'à sa situation (FORMAT3-VOITURE, FORMAT3-AUTRE)', () => {
    const servis = new Set(pages.flatMap((p) => (format3De(p).voitures?.autre.consignes ?? []).map((k) => k.libelle as string)));
    for (const libelle of Object.keys(ETATS_NOMMES)) assert.ok(servis.has(libelle), `« ${libelle} » ne sert à aucune page`);
    const changer = (p: Construite, libelle: string): void => {
      refuse(p, 'FORMAT3-VOITURE', (b) => void (b['format3'].voitures.liste[0].consignes[0].libelle = libelle));
      refuse(p, 'FORMAT3-AUTRE', (b) => void (b['format3'].voitures.autre.consignes[0].libelle = libelle));
    };
    changer(page('voyant-airbag'), 'OFF');
    changer(page('voyant-abs-esp'), 'ESP fixe');
    changer(page('voyant-pression-pneus'), 'Clignote, puis fixe');
    changer(page('voyant-direction'), 'Rouge');
    changer(page('voyant-fap'), 'Réserve');
    changer(page('voyant-huile'), 'Révision');
    // Une situation saisie se reconnaît à ses mots : « Plaquettes » ne va pas au voyant de frein rouge.
    changer(page('voyant-frein'), 'Plaquettes');
  });

  test('FORMAT3-VOITURE : un renvoi (« voir ») n\'est admis que vers une consigne de la même notice, là où les deux voyants sont allumés, jamais moins grave', () => {
    const adblue = page('voyant-adblue');
    const refuseLeRenvoi = (motif: string, f: (b: Champs, consigne: (voiture: string, ligne: number) => Champs) => void): void => {
      const constats = erreurs(donnees(adblue, avec(adblue, (b) => f(b, (voiture, ligne) => b['format3'].voitures.liste.find((v: Champs) => v['id'] === voiture).consignes[ligne - 1]))));
      assert.ok(constats.some((c) => c.startsWith('FORMAT3-VOITURE') && c.includes(motif)), `« ${motif} » attendu ; trouvé : ${constats.join(' // ') || 'rien'}`);
    };
    refuseLeRenvoi('la consigne est attendue, pas un renvoi', (_b, consigne) => {
      delete consigne('seat', 2)['texte'];
      consigne('seat', 2)['voir'] = 3;
    });
    refuseLeRenvoi('la consigne est attendue, pas un renvoi', (_b, consigne) => void (consigne('peugeot', 2)['texte'] = 'Allez au garage au plus tôt.'));
    refuseLeRenvoi('aucune consigne de sa notice à cette ligne', (_b, consigne) => void (consigne('peugeot', 2)['voir'] = 2));
    refuseLeRenvoi('aucune consigne de sa notice à cette ligne', (_b, consigne) => void (consigne('peugeot', 2)['voir'] = 5));
    refuseLeRenvoi('ne montre pas les deux voyants allumés ensemble', (_b, consigne) => void (consigne('peugeot', 2)['voir'] = 4));
    refuseLeRenvoi('ne montre pas les deux voyants allumés ensemble', (b) => void delete b['format3'].cas[2].lampes);
    // STOP (« non »), que la notice Seat ne cite pas, renvoyé à la réserve d'AdBlue (« oui avec précautions »).
    refuseLeRenvoi('situation moins grave', (b, consigne) => {
      b['situations'][1] = { voyant: 'stop' };
      b['situations'][2] = { voyant: 'adblue-reserve' };
      b['format3'].cas[2].lampes = [{ voyant: 'stop' }, { voyant: 'adblue-reserve' }];
      delete consigne('seat', 2)['texte'];
      consigne('seat', 2)['voir'] = 3;
    });
  });

  test('schéma (FORMAT3-CHAMP) : quatre situations au plus sous le titre', () => {
    const abs = page('voyant-abs-esp');
    assert.equal(CAS_HAUT_MAX, 4);
    refuse(abs, 'FORMAT3-CHAMP', (b) => void b['format3'].cas.push({ ...b['format3'].cas[0], ligne: 5 }));
  });

  test('FORMAT3-PRUDENCE : aucune page du lot ne passe si la consigne d\'une situation à « non » ne dit plus de s\'arrêter', () => {
    let arrets = 0;
    for (const p of pages) {
      lignesDe(p).forEach((l, i) => {
        if (!l.verdict.startsWith('non')) return;
        arrets += 1;
        refuse(p, 'FORMAT3-PRUDENCE', (b) => void (b['format3'].cas.find((c: Champs) => c['ligne'] === i + 1).consigne = 'Roulez jusqu’au garage.'));
        refuse(p, 'FORMAT3-AUTRE', (b) => void (b['format3'].voitures.autre.consignes[i].texte = 'Roulez jusqu’au garage.'));
      });
    }
    assert.ok(arrets >= 8, `situations d'arrêt du lot : ${arrets}`);
  });

  test('FORMAT3-PRUDENCE et FORMAT3-AUTRE : une urgence immédiate qui laisse rouler se dit (« sans attendre », « au plus tôt »…), aussi pour « Une autre voiture »', () => {
    let urgentes = 0;
    for (const p of pages) {
      lignesDe(p).forEach((l, i) => {
        if (l.verdict.startsWith('non') || l.urgence !== 'immédiate') return;
        urgentes += 1;
        refuse(p, 'FORMAT3-PRUDENCE', (b) => {
          const cas = b['format3'].cas.find((c: Champs) => c['ligne'] === i + 1);
          cas.consigne = 'Vous pouvez rouler.';
          cas.suite = l.action.replace(/sans attendre|au plus tôt|tout de suite|dès que possible|Dès que la circulation le permet/g, 'un jour');
        });
        refuse(p, 'FORMAT3-AUTRE', (b) => void (b['format3'].voitures.autre.consignes[i].texte = l.action.replace(/sans attendre|au plus tôt|tout de suite|dès que possible|Dès que la circulation le permet/g, 'un jour')));
      });
    }
    assert.ok(urgentes >= 9, `situations urgentes où l'on peut rouler : ${urgentes}`);
  });

  test('FORMAT3-PRIX : « gratuit », « rien à payer » et les autres mots sans garage, seulement pour une panne qui n\'y passe pas', () => {
    for (const prix of PRIX_SANS_GARAGE) {
      refuse(page('voyant-direction'), 'FORMAT3-PRIX', (b) => {
        const cause = b['causes'].find((c: Champs) => c['prix'] === 'selon la voiture') ?? assert.fail();
        cause.prix = prix;
      });
    }
    const gonflage = page('voyant-pression-pneus');
    const $ = cheerio.load(gonflage.html);
    assert.equal(lisible($('[data-causes] tbody tr').first().children('.prix').text()), 'gratuit ou presque');
    // Une panne chiffrée n'affiche pas aussi des mots ; une panne sans prix doit en avoir.
    refuse(page('voyant-batterie'), 'FORMAT3-PRIX', (b) => {
      const chiffree = b['causes'].find((c: Champs) => c['prix'] === undefined) ?? assert.fail();
      chiffree.prix = 'selon la voiture';
    });
    refuse(gonflage, 'FORMAT3-PRIX', (b) => void delete b['causes'][0].prix);
  });

  test('prise en charge d\'une panne : sous les prix, au texte exact de data/couts.json ; elle vaut pour des marques entières (FORMAT3-MODELE ne la vise pas)', () => {
    const adblue = page('voyant-adblue');
    const [id, ...reste] = adblue.page.cout_probable.prise_en_charge ?? assert.fail();
    assert.equal(reste.length, 0);
    const prise = site.couts.prises_en_charge.get(id ?? '') ?? assert.fail();
    const $ = cheerio.load(adblue.html);
    const affichee = $('[data-causes] + [data-prise-en-charge]');
    assert.equal(lisible(affichee.text()), lisible(prise.texte.replace(/'/g, '’')));
    assert.match(prise.texte, /Peugeot, Citroën, DS ou Opel/);
    refuseLaPage(adblue, 'FORMAT3-PRIX', ($2) => void $2('[data-prise-en-charge]').remove());
    refuseLaPage(adblue, 'FORMAT3-PRIX', ($2) => void $2('[data-prise-en-charge]').text('La marque paie tout.'));
    // Ailleurs dans la page, une marque seule reste refusée.
    refuseLaPage(adblue, 'FORMAT3-MODELE', ($2) => void $2('[data-corps] p').first().append(' Peugeot demande autre chose.'));
    for (const p of pages.filter((q) => q !== adblue)) assert.equal(cheerio.load(p.html)('[data-prise-en-charge]').length, 0, p.page.id);
  });

  test('pages d\'un renvoi : « p. 295 et 298 » donne les deux pages ; un numéro de rubrique n\'en est pas une', () => {
    assert.deepEqual(pagesDuRenvoi('p. 295 et 298, « Système de détection de perte de pression »'), [295, 298]);
    assert.deepEqual(pagesDuRenvoi('p. 2 et 5-6'), [2, 5, 6]);
    assert.deepEqual(pagesDuRenvoi('p. 293 et 7.2.4'), [293]);
    assert.deepEqual(pagesDuRenvoi('p. 286-287, « AdBlue » ; quantité minimale p. 287'), [286, 287, 287]);
    assert.deepEqual(pagesDuRenvoi('p. 13, 17 et 20'), [13, 17, 20]);
    assert.deepEqual(pagesDuRenvoi('p. 292-293, 7.2.4 « Si un voyant s\'allume »'), [292, 293]);
  });

  test('« Sources » : les passages nommés, puis chaque page restante une seule fois, dans l\'ordre', () => {
    const nommes = ['p. 14, « Freinage » ; renvois (1) et (2) p. 13', 'p. 14, « Frein de stationnement manuel »'];
    assert.deepEqual(emplacementsSansRedite([...nommes, 'p. 14', 'p. 14 ; renvois p. 13', 'p. 14 et p. 17']), [...nommes, 'p. 17']);
    assert.deepEqual(emplacementsSansRedite(['p. 13', 'p. 117', 'p. 12-13', 'p. 116 et p. 118', 'p. 118']), ['p. 12, 13 et 116 à 118']);
    assert.deepEqual(emplacementsSansRedite(['annexe I, point 1.1.13', 'article 7']), ['annexe I, point 1.1.13', 'article 7']);
    assert.deepEqual(emplacementsSansRedite([]), []);
    assert.equal(listeDePages([166, 163, 164, 163]), 'p. 163, 164 et 166');
    // Dans les dix pages, aucune notice n'affiche deux fois la même seule page.
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      $('[data-sources] li').each((_i, li) => {
        const seules = ($(li).text().match(/Cité : ([\s\S]*?)\. Consulté/)?.[1] ?? '').split(' ; ').filter((e) => /^p\.[\s\u00a0]\d+$/.test(e));
        assert.ok(seules.length <= 1, `${p.page.id} : ${seules.join(' ; ')}`);
      });
    }
  });

  test('mots jamais coupés en fin de ligne : trait d\'union, « pas » d\'une interdiction, modèle et numéro, message de la voiture', () => {
    const uni = (texte: string): string[] => cheerio.load(motsUnis(`<p>${texte}</p>`))('.uni').get().map((e) => cheerio.load(e).text());
    assert.deepEqual(uni('Peut-on rouler ? Ralentissez sans à-coup et arrêtez-vous.'), ['Peut-on', 'à-coup', 'arrêtez-vous']);
    assert.deepEqual(uni('Ne démarrez pas la Clio 5, ni la Citroën C3 ni la Peugeot 208.'), ['Ne démarrez pas', 'Clio 5', 'Citroën C3', 'Peugeot 208']);
    assert.deepEqual(uni('« … KM blocage remplir AdBlue »'), ['… KM']);
    // Ni balise, ni attribut : une adresse à trait d'union reste entière.
    assert.equal(motsUnis('<a href="/voyants/abs-esp/">ABS</a>'), '<a href="/voyants/abs-esp/">ABS</a>');
  });
});
