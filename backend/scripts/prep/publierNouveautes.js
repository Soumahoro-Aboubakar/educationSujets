#!/usr/bin/env node
/**
 * Met en ligne le nouveau contenu de préparation SANS redéploiement : l'API relit la publication
 * active de la base à chaque requête et l'app se synchronise par le manifeste.
 *
 * Usage courant (depuis backend/) :
 *   npm run prep:publier                      à blanc sur la base du .env (MONGODB_URI)
 *   npm run prep:publier -- --apply           publication (sauvegarde automatique avant écriture)
 *   npm run prep:publier -- --annuler=<n>     à blanc : revenir au contenu de la génération n
 *   npm run prep:publier -- --annuler=<n> --apply
 *
 * Avancé : node scripts/prep/publierNouveautes.js --uri=mongodb://127.0.0.1:27017/<base> [--apply]
 * (une base distante exige --autoriser-distant ; `npm run prep:publier` le passe pour la base du .env).
 *
 * Ce qui est publié, en une seule publication atomique (contrôle de génération) :
 *  - les modules du pack absents de la publication active ;
 *  - les programmes absents (rattachés à l'organisme et au parcours du catalogue, comme lot3) ;
 *  - les programmes déjà publiés dont le pack AJOUTE seulement des modules en fin de matière ou des
 *    matières en fin de liste (et met à jour leurs statistiques). Tout autre écart est signalé, jamais
 *    appliqué : un module ou un programme déjà publié n'est jamais modifié ni retiré par ce script.
 *
 * Garanties : à blanc par défaut ; idempotent ; refus si un brouillon de l'administration attend
 * sur un programme à mettre à jour ; sauvegarde JSON de la publication active avant toute écriture
 * (backend/data/prep/sauvegardes/) ; annulation possible par --annuler=<génération>.
 */
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const service = require('../../services/prep/publicationService');
const Organisme = require('../../models/Organisme');
const ParcoursType = require('../../models/ParcoursType');

const PACK = path.resolve(__dirname, '../../data/prep/build/pack.json');
const SAUVEGARDES = path.resolve(__dirname, '../../data/prep/sauvegardes');
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const key = (r) => `${r.kind}:${r.code}`;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Champs propres à la base (rattachements) ou recalculés (statistiques) : hors comparaison.
const HORS_COMPARAISON = new Set(['matieres', 'organismeId', 'parcoursTypeId', 'stats', 'revision', 'hash']);

const rattacher = async (prog) => {
  const orgs = await Organisme.find({ nom: { $in: prog.organisme.recherche.map((r) => new RegExp(`^${escape(r)}(\\b|\\s|-|$)`, 'i')) }, status: { $nin: ['draft', 'archived'] } }).lean();
  if (orgs.length !== 1) return { erreur: `${prog.code} : ${orgs.length} organisme(s) trouvé(s) pour ${prog.organisme.recherche.join(', ')}` };
  const parcours = await ParcoursType.findOne({ organismeId: orgs[0]._id, nom: prog.parcoursType, status: { $nin: ['draft', 'archived'] } }).lean();
  if (!parcours) return { erreur: `${prog.code} : parcours « ${prog.parcoursType} » introuvable pour ${orgs[0].nom}` };
  return { organismeId: String(orgs[0]._id), parcoursTypeId: String(parcours._id), organisme: orgs[0].nom };
};

/**
 * Compare un programme publié et sa version du pack. Retourne :
 *  - { identique: true } s'il n'y a rien à faire ;
 *  - { payload, ajouts } si le pack ne fait qu'ajouter (modules en fin de matière, matières en fin) ;
 *  - { refus } dans tous les autres cas (retrait, réordonnancement, autre champ modifié…).
 */
const fusionnerProgramme = (publie, pack) => {
  const champs = [...new Set([...Object.keys(publie), ...Object.keys(pack)])].filter((k) => !HORS_COMPARAISON.has(k) && !same(publie[k], pack[k]));
  if (champs.length) return { refus: `champ(s) modifié(s) : ${champs.join(', ')}` };
  const ajouts = [];
  for (const [i, ancienne] of publie.matieres.entries()) {
    const nouvelle = pack.matieres[i];
    if (!nouvelle || nouvelle.nom !== ancienne.nom) return { refus: `matière « ${ancienne.nom} » retirée, renommée ou déplacée` };
    const autres = Object.keys({ ...ancienne, ...nouvelle }).filter((k) => k !== 'modules' && !same(ancienne[k], nouvelle[k]));
    if (autres.length) return { refus: `matière « ${ancienne.nom} » : ${autres.join(', ')} modifié(s)` };
    if (!ancienne.modules.every((m, j) => same(m, nouvelle.modules[j]))) return { refus: `matière « ${ancienne.nom} » : module retiré, déplacé ou masqué` };
    ajouts.push(...nouvelle.modules.slice(ancienne.modules.length).map((m) => `${ancienne.nom} + ${m.code}`));
  }
  ajouts.push(...pack.matieres.slice(publie.matieres.length).map((m) => `nouvelle matière ${m.nom} (${m.modules.map((x) => x.code).join(', ')})`));
  if (!ajouts.length && same(publie.stats, pack.stats)) return { identique: true };
  return { ajouts, payload: { ...pack, organismeId: publie.organismeId, parcoursTypeId: publie.parcoursTypeId } };
};

const sauvegarder = async (active) => {
  const rows = await service.readEntries(active.entries);
  fs.mkdirSync(SAUVEGARDES, { recursive: true });
  const fichier = path.join(SAUVEGARDES, `publication-g${active.generation}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.writeFileSync(fichier, JSON.stringify({ generation: active.generation, entries: active.entries, contenus: rows.map(({ kind, code, revision, hash, payload }) => ({ kind, code, revision, hash, payload })) }));
  return path.relative(process.cwd(), fichier);
};

const run = async ({ apply = false, pack = require(PACK), sauvegarde = true } = {}) => {
  const active = await service.current();
  if (!active.generation) {
    return { dryRun: !apply, generation: 0, message: 'Publication dynamique inactive : l’API sert directement le pack fichier, rien à publier.' };
  }
  const publies = new Map(active.entries.map((e) => [key(e), e]));
  const ajouts = [];
  const misesAJour = [];
  const differents = [];
  const erreurs = [];
  for (const mod of Object.values(pack.modules)) {
    const k = `module:${mod.code}`;
    if (!publies.has(k)) ajouts.push({ kind: 'module', code: mod.code, payload: mod });
    else if (publies.get(k).hash !== service.hash(mod)) differents.push(k);
  }
  const programmesPublies = new Map((await service.readEntries(active.entries.filter((e) => e.kind === 'programme'))).map((r) => [r.code, r]));
  for (const prog of pack.programmes) {
    const k = `programme:${prog.code}`;
    if (publies.has(k)) {
      const row = programmesPublies.get(prog.code);
      const fusion = fusionnerProgramme(row.payload, prog);
      if (fusion.refus) differents.push(`${k} (${fusion.refus})`);
      else if (!fusion.identique) misesAJour.push({ kind: 'programme', code: prog.code, payload: fusion.payload, revisionPubliee: row.revision, detail: fusion.ajouts });
      continue;
    }
    const lien = await rattacher(prog);
    if (lien.erreur) { erreurs.push(lien.erreur); continue; }
    ajouts.push({ kind: 'programme', code: prog.code, payload: { ...prog, organismeId: lien.organismeId, parcoursTypeId: lien.parcoursTypeId }, organisme: lien.organisme });
  }
  // Un nouveau module que rien ne référence resterait invisible : on le signale.
  const references = new Set([...ajouts, ...misesAJour].filter((i) => i.kind === 'programme').flatMap((i) => i.payload.matieres.flatMap((m) => m.modules.map((x) => x.code))));
  for (const row of programmesPublies.values()) if (!misesAJour.some((m) => m.code === row.code)) row.payload.matieres.forEach((m) => m.modules.forEach((x) => references.add(x.code)));
  const orphelins = ajouts.filter((a) => a.kind === 'module' && !references.has(a.code)).map((a) => a.code);

  const resume = {
    dryRun: !apply,
    generation: active.generation,
    ajouts: ajouts.map((a) => key(a) + (a.organisme ? ` → ${a.organisme}` : '')),
    programmesMisAJour: Object.fromEntries(misesAJour.map((m) => [m.code, m.detail.length ? m.detail : ['statistiques seulement']])),
    modulesNonRattaches: orphelins,
    differentsNonModifies: differents,
    erreurs,
  };
  if (erreurs.length) throw Object.assign(new Error(`Rattachement impossible :\n  ${erreurs.join('\n  ')}`), { resume });
  if ((!ajouts.length && !misesAJour.length) || !apply) return resume;

  for (const item of misesAJour) {
    const dernier = await service.latest(item.kind, item.code);
    if (dernier.revision !== item.revisionPubliee) throw new Error(`${key(item)} : un brouillon de l’administration (révision ${dernier.revision}) attend d’être publié ou supprimé. Rien n’a été publié.`);
  }
  if (sauvegarde) resume.sauvegarde = await sauvegarder(active);
  const revisions = [];
  for (const item of ajouts) {
    const existant = await service.latest(item.kind, item.code);
    if (existant && existant.hash === service.hash(item.payload) && existant.status !== 'archived') revisions.push(existant);
    else if (existant) throw new Error(`${key(item)} : un brouillon différent existe déjà dans l’administration. Rien n’a été publié.`);
    else revisions.push(await service.saveDraft(item, true));
  }
  for (const item of misesAJour) revisions.push(await service.saveDraft({ kind: item.kind, code: item.code, payload: item.payload, expectedRevision: item.revisionPubliee }));
  const publie = await service.publish({ expectedGeneration: active.generation, revisions: revisions.map(({ kind, code, revision }) => ({ kind, code, revision })) }, null);
  return { ...resume, generation: publie.generation };
};

/** Revient au contenu exact d'une génération antérieure (nouvelle génération, historique conservé). */
const annuler = async ({ generation, apply = false, sauvegarde = true }) => {
  const active = await service.current();
  const cible = active.history.find((h) => h.generation === generation);
  if (!cible || generation >= active.generation) throw new Error(`Génération ${generation} introuvable dans l’historique (active : ${active.generation}).`);
  const avant = new Set(active.entries.map((e) => `${key(e)}@${e.revision}`));
  const apres = new Set(cible.entries.map((e) => `${key(e)}@${e.revision}`));
  const resume = {
    dryRun: !apply,
    generation: active.generation,
    retourA: generation,
    retires: [...avant].filter((x) => !apres.has(x)),
    restaures: [...apres].filter((x) => !avant.has(x)),
  };
  if (!apply) return resume;
  if (sauvegarde) resume.sauvegarde = await sauvegarder(active);
  const publie = await service.publish({ expectedGeneration: active.generation, rollbackGeneration: generation }, null);
  return { ...resume, generation: publie.generation };
};

const assertUri = (uri, distant) => {
  if (!uri) throw new Error('--uri=mongodb://… ou --env (MONGODB_URI du .env) obligatoire.');
  if (!distant && !/^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(uri)) throw new Error('Base distante refusée. Ajouter --autoriser-distant uniquement sur décision du propriétaire.');
};

const main = async () => {
  const args = process.argv.slice(2);
  let uri = args.find((v) => v.startsWith('--uri='))?.slice(6);
  if (!uri && args.includes('--env')) { require('dotenv').config({ quiet: true }); uri = process.env.MONGODB_URI; }
  assertUri(uri, args.includes('--autoriser-distant'));
  const apply = args.includes('--apply');
  const annulation = args.find((v) => v.startsWith('--annuler='));
  await mongoose.connect(uri, { autoIndex: false, autoCreate: false });
  // Seul le nom de la base est affiché, jamais l'adresse ni les identifiants.
  console.log(`Base : ${mongoose.connection.name}${apply ? '' : ' (à blanc : ajouter --apply pour publier)'}`);
  try {
    const resultat = annulation ? await annuler({ generation: Number(annulation.slice(10)), apply }) : await run({ apply });
    console.log(JSON.stringify(resultat, null, 2));
  } catch (error) { if (error.resume) console.log(JSON.stringify(error.resume, null, 2)); throw error; }
  finally { await mongoose.disconnect(); }
};
if (require.main === module) main().catch((error) => { console.error(error.message); process.exitCode = 1; });
module.exports = { run, annuler, assertUri, fusionnerProgramme };
