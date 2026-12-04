'use strict';

const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');

const ROOT = path.join(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
}

function routedLiveDocuments() {
  const registry = JSON.parse(read('config/document-routing.json'));
  const rows = registry.exactDocuments.filter(row =>
    !String(row.authority || '').toLowerCase().startsWith('historical')
  );
  const byOwner = new Map();
  for (const row of rows) {
    if (!byOwner.has(row.routeOwner)) byOwner.set(row.routeOwner, []);
    byOwner.get(row.routeOwner).push(row);
  }

  const queue = ['AGENTS.md'];
  const seen = new Set(queue);
  while (queue.length) {
    const owner = queue.shift();
    for (const row of byOwner.get(owner) || []) {
      if (seen.has(row.path)) continue;
      seen.add(row.path);
      queue.push(row.path);
    }
  }

  return [...seen].filter(rel =>
    rel.endsWith('.md') && fs.existsSync(path.join(ROOT, rel))
  );
}

test('ORIENTATION ROOT: AGENTS is the one live repository entry and CLAUDE is absent', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'AGENTS.md')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'CLAUDE.md')), false);

  const agents = read('AGENTS.md');
  assert.ok(agents.includes('canonical fresh-entry router'));
  assert.ok(agents.includes('There is no second repository startup sequence.'));
  assert.ok(agents.includes('docs/culture.md'));
  assert.ok(agents.includes('docs/continuity/INDEX.md'));
  assert.ok(agents.includes('docs/process/multi-agent-work-coordination.md'));
  assert.ok(agents.includes('docs/architecture/00-reading-guide.md'));
});

test('ORIENTATION ROOT: Development Standard trio is discoverable in its intended order', () => {
  const agents = read('AGENTS.md');
  const guide = 'pages/vexarchitecture-first-stable-body.html';
  const live = 'pages/vexarchitecture-live-demonstration.html';
  const graph = 'pages/vexarchitecture-experience-graph-standard.html';

  assert.ok(agents.includes(guide));
  assert.ok(agents.includes(live));
  assert.ok(agents.includes(graph));
  assert.ok(agents.indexOf(guide) < agents.indexOf(live));
  assert.ok(agents.indexOf(live) < agents.indexOf(graph));
  assert.ok(agents.includes('rightful ownership → source traversal → recognizable whole-feature coherence'));
});

test('ORIENTATION ROOT: live document routing has no obsolete CLAUDE owner', () => {
  const registry = JSON.parse(read('config/document-routing.json'));
  const stale = registry.exactDocuments.filter(row => row.routeOwner === 'CLAUDE.md');
  assert.deepEqual(stale, []);
});

test('ORIENTATION ROOT: routed live depth is closed and retains no deleted CLAUDE dependency', () => {
  const routed = routedLiveDocuments();

  for (const required of [
    'docs/culture.md',
    'docs/continuity/INDEX.md',
    'docs/process/orientation-integrity.md',
    'docs/process/multi-agent-work-coordination.md',
    'docs/process/cross-model-orchestration.md',
    'docs/process/environment-health-design.md',
  ]) {
    assert.ok(routed.includes(required), 'missing live routed depth: ' + required);
  }

  const evaluation = JSON.parse(read('config/orientation-integrity-evaluation.json'));
  const orientationMachinery = [
    'config/orientation-integrity-evaluation.json',
    'data/orientation-integrity-evaluation.json',
    ...evaluation.requiredArtifacts,
  ];

  const rootAndCheckSurfaces = [
    'README.md',
    'AGENTS.md',
    '.github/pull_request_template.md',
    'docs/architecture/09-constraints.md',
    'docs/lattice-map.json',
    'lib/check-map-bindings.js',
    'lib/audit-pages.js',
    'lib/rename-slug.js',
    'lib/build-lattice-headers.js',
    'lib/append-session-continuation.js',
    ...orientationMachinery,
  ];

  const liveFiles = [...new Set([...rootAndCheckSurfaces, ...routed])]
    .filter(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).isFile());
  const stale = liveFiles.filter(rel => read(rel).includes('CLAUDE.md'));
  assert.deepEqual(stale, []);
});

test('ORIENTATION ROOT: continuity is subordinate to root entry rather than a competing startup order', () => {
  const index = read('docs/continuity/INDEX.md');
  assert.ok(index.includes('When `AGENTS.md` routes you here'));
  assert.ok(!index.includes('Read this file first. Always.'));
  assert.ok(index.includes('dated recorded snapshot'));
  assert.ok(index.includes('Recorded continuity can lag live work.'));
});


test('ORIENTATION ROOT: generated orientation map carries the Development Standard route', () => {
  const registry = JSON.parse(read('config/orientation-maps.json'));
  const coldStart = registry.maps.find(map => map.id === 'cold-start');
  const development = registry.maps.find(map => map.id === 'development-standard');

  assert.ok(development);
  assert.ok(coldStart.forwardEdges.some(edge => edge.to === 'development-standard'));
  assert.deepEqual(development.sourcePaths, [
    'pages/vexarchitecture-first-stable-body.html',
    'pages/vexarchitecture-live-demonstration.html',
    'pages/vexarchitecture-experience-graph-standard.html',
  ]);
  assert.deepEqual(development.authority, ['accepted', 'proposed', 'partial']);

  const suite = JSON.parse(read('config/orientation-integrity-evaluation.json'));
  assert.ok(suite.scenarios.some(scenario => scenario.id === 'development-standard-whole-feature'));
});


test('ORIENTATION ROOT: mandatory foundation is visible and re-enters on foundational ambiguity', () => {
  const agents = read('AGENTS.md');
  const culture = read('docs/culture.md');
  const registry = JSON.parse(read('config/orientation-maps.json'));
  const suite = JSON.parse(read('config/orientation-integrity-evaluation.json'));
  const cultureMap = registry.maps.find(map => map.id === 'culture');

  assert.ok(agents.includes('docs/culture.md#foundation-for-every-substantial-task'));
  assert.ok(agents.includes('Foundation first; map'));
  assert.ok(culture.includes('## Foundation for every substantial task'));
  assert.ok(culture.includes('Having read it once is'));
  assert.ok(culture.includes('do **not** skip the'));
  assert.ok(cultureMap.questions.some(question => question.id === 'foundation-reentry'));
  assert.ok(suite.scenarios.some(scenario => scenario.id === 'foundation-reentry'));
  assert.ok(agents.includes('Before claiming completion, compare the work itself against every foundation re-entry'));
  assert.ok(agents.includes('Do not rely on remembering that a trigger'));
  assert.ok(agents.includes('unresolved foundation trigger'));
  assert.ok(culture.includes('compare the actual work against the trigger classes above'));
});

// Historical continuity/session records may truthfully retain CLAUDE.md references.
// [VXG RealForever]
