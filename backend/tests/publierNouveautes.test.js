/**
 * Mise en ligne sans redéploiement (scripts/prep/publierNouveautes.js) : nouveaux modules,
 * rattachement aux programmes déjà publiés par simple ajout, refus de tout autre écart, annulation.
 * La partie base est ignorée sans TEST_MONGODB_URI (base locale jetable).
 *   TEST_MONGODB_URI=mongodb://127.0.0.1:27017/fatafalta-publier-test node --require ./tests/helpers/testEnvironment.cjs --test tests/publierNouveautes.test.js
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { run, annuler, fusionnerProgramme } = require('../scripts/prep/publierNouveautes');
const pack = require('../data/prep/build/pack.json');

const NOUVEAUX = ['CAFOP-PROF-INCLUSION', 'CAFOP-PROF-METACOGNITION', 'CAFOP-PROF-CARRIERE'];
const clone = (v) => structuredClone(v);
const complet = pack.programmes.find((p) => p.code === 'CAFOP-PROF');
const sans = (prog, codes) => ({ ...clone(prog), matieres: prog.matieres.map((m) => ({ ...m, modules: m.modules.filter((x) => !codes.includes(x.code)) })) });
const ancien = { ...sans(complet, NOUVEAUX), organismeId: 'a'.repeat(24), parcoursTypeId: 'b'.repeat(24) };

test('fusion : ajouts en fin de matière acceptés, rattachements de la base conservés', () => {
  const r = fusionnerProgramme(ancien, complet);
  assert.ok(r.payload);
  assert.deepEqual(r.ajouts, ['Psychopédagogie + CAFOP-PROF-INCLUSION', 'Psychopédagogie + CAFOP-PROF-METACOGNITION', 'ECM et Fonction publique + CAFOP-PROF-CARRIERE']);
  assert.equal(r.payload.organismeId, ancien.organismeId);
  assert.equal(r.payload.parcoursTypeId, ancien.parcoursTypeId);
  assert.deepEqual(fusionnerProgramme({ ...clone(complet), organismeId: 'x' }, complet), { identique: true });
});

test('fusion : retrait, déplacement, masquage ou autre champ modifié refusés', () => {
  const retrait = sans(ancien, [ancien.matieres[0].modules[0].code]);
  assert.match(fusionnerProgramme(ancien, retrait).refus, /retiré, déplacé ou masqué/);
  const deplace = clone(complet); deplace.matieres[0].modules.reverse();
  assert.match(fusionnerProgramme(ancien, deplace).refus, /retiré, déplacé ou masqué/);
  const masque = clone(complet); masque.matieres[0].modules[0].publie = false;
  assert.match(fusionnerProgramme(ancien, masque).refus, /retiré, déplacé ou masqué/);
  assert.match(fusionnerProgramme(ancien, { ...clone(complet), titre: 'Autre' }).refus, /titre/);
  const renomme = clone(complet); renomme.matieres[1].nom = 'ECM';
  assert.match(fusionnerProgramme(ancien, renomme).refus, /retirée, renommée ou déplacée/);
});

const uri = process.env.TEST_MONGODB_URI;
test('base : publication atomique, idempotence, refus et annulation', { skip: !uri && 'TEST_MONGODB_URI absent' }, async () => {
  const service = require('../services/prep/publicationService');
  const Organisme = require('../models/Organisme');
  const ParcoursType = require('../models/ParcoursType');
  await mongoose.connect(uri);
  await mongoose.connection.db.dropDatabase();
  try {
    const org = await Organisme.create({ nom: 'CAFOP' });
    const parcours = await ParcoursType.create({ organismeId: org._id, nom: complet.parcoursType });
    const codes = complet.matieres.flatMap((m) => m.modules.map((x) => x.code));
    const modules = Object.fromEntries(codes.map((c) => [c, pack.modules[c]]));
    // Génération 1 : l'ancien programme et ses modules.
    const initial = { ...sans(complet, NOUVEAUX), organismeId: String(org._id), parcoursTypeId: String(parcours._id) };
    const rows = [];
    for (const c of codes.filter((x) => !NOUVEAUX.includes(x))) rows.push(await service.saveDraft({ kind: 'module', code: c, payload: modules[c] }, true));
    rows.push(await service.saveDraft({ kind: 'programme', code: initial.code, payload: initial }, true));
    await service.publish({ expectedGeneration: 0, revisions: rows.map(({ kind, code, revision }) => ({ kind, code, revision })) }, null, { bootstrap: true });

    const local = { modules, programmes: [complet] };
    const blanc = await run({ pack: local });
    assert.equal(blanc.dryRun, true);
    assert.deepEqual(blanc.ajouts.sort(), NOUVEAUX.map((c) => `module:${c}`).sort());
    assert.equal(blanc.programmesMisAJour['CAFOP-PROF'].length, 3);
    assert.deepEqual(blanc.modulesNonRattaches, []);
    assert.equal((await service.current()).generation, 1, 'à blanc : rien écrit');

    const publie = await run({ pack: local, apply: true, sauvegarde: false });
    assert.equal(publie.generation, 2);
    const active = await service.current();
    const [prog] = await service.readEntries(active.entries.filter((e) => e.kind === 'programme'));
    assert.equal(prog.revision, 2);
    assert.equal(prog.payload.organismeId, String(org._id));
    assert.ok(NOUVEAUX.every((c) => active.entries.some((e) => e.code === c)));

    const encore = await run({ pack: local, apply: true, sauvegarde: false });
    assert.equal(encore.generation, 2, 'idempotent');
    assert.deepEqual(encore.ajouts, []);

    // Un retrait dans le pack n'est jamais appliqué.
    const retrait = await run({ pack: { modules, programmes: [sans(complet, ['CAFOP-PROF-CARRIERE'])] }, apply: true, sauvegarde: false });
    assert.equal(retrait.generation, 2);
    assert.match(retrait.differentsNonModifies[0], /programme:CAFOP-PROF/);

    // Un module ajouté sans rattachement est signalé.
    const orphelin = await run({ pack: { modules: { ...modules, 'CAFOP-PSYCHOTECH': pack.modules['CAFOP-PSYCHOTECH'] }, programmes: [complet] } });
    assert.deepEqual(orphelin.modulesNonRattaches, ['CAFOP-PSYCHOTECH']);

    // Annulation : retour exact au contenu de la génération 1, dans une génération 3.
    const retour = await annuler({ generation: 1, apply: true, sauvegarde: false });
    assert.equal(retour.generation, 3);
    const apres = await service.current();
    assert.ok(!apres.entries.some((e) => NOUVEAUX.includes(e.code)));
    assert.equal(apres.entries.find((e) => e.kind === 'programme').revision, 1);
  } finally {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  }
});
