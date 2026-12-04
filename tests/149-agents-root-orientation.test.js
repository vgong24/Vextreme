'use strict';

const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');

const ROOT = path.join(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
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

test('ORIENTATION ROOT: known live entry/check surfaces do not retain CLAUDE dependencies', () => {
  const liveFiles = [
    'README.md',
    'AGENTS.md',
    '.github/pull_request_template.md',
    'config/document-routing.json',
    'docs/culture.md',
    'docs/continuity/INDEX.md',
    'docs/continuity/CONTEXT-NOTES.md',
    'docs/continuity/context-notes/README.md',
    'docs/process/orientation-integrity.md',
    'docs/process/multi-agent-work-coordination.md',
    'docs/architecture/09-constraints.md',
    'docs/architecture.md',
    'docs/lattice-map.json',
    'lib/check-map-bindings.js',
    'lib/audit-pages.js',
    'lib/rename-slug.js',
    'lib/build-lattice-headers.js',
    'lib/append-session-continuation.js',
  ];

  const stale = liveFiles.filter(rel => read(rel).includes('CLAUDE.md'));
  assert.deepEqual(stale, []);
});

test('ORIENTATION ROOT: continuity is subordinate to root entry rather than a competing startup order', () => {
  const index = read('docs/continuity/INDEX.md');
  assert.ok(index.includes('When `AGENTS.md` routes you here'));
  assert.ok(!index.includes('Read this file first. Always.'));
});

// Historical continuity/session records may truthfully retain CLAUDE.md references.
// [VXG RealForever]
