'use strict';

const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');

const ROOT = path.join(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
}
function json(rel) {
  return JSON.parse(read(rel));
}

test('VEXARCHITECTURE EXPERIENCE GRAPH: page teaches one feature tissue instead of duplicated requirements', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');

  for (const required of [
    'The graph is the feature tissue',
    'One tissue, not a bag of requirements',
    'Write the lived sentence first, then make every fork explicit',
    'Consider the whole decision surface',
    'Readable criteria are rebuilt from the graph, not authored beside it',
    'Implementation touches the graph; it does not explain the feature again',
    'Compare observed paths to expected paths',
    'An unexpected path is evidence, not automatically a bug',
    'Ask for the ripple, not only the adjacent fix',
    'Write the experience once. Let every branch remain findable.',
  ]) {
    assert.ok(page.includes(required), 'missing experience-graph standard claim: ' + required);
  }

  assert.ok(page.includes('NODE = meaningful experience coordinate'));
  assert.ok(page.includes('BRANCH = all materially different lawful next paths'));
  assert.ok(page.includes('SETTLED NODE = end of one bounded route + entry to the next'));
  assert.ok(page.includes('No second requirements meaning is authored beside the graph.'));
  assert.ok(page.includes('it is not a runtime State machine, UI navigation graph, or replacement semantic model'));
  assert.ok(page.includes('The edge names that causal relationship, not the polling, sleep, retry, or sampling mechanism'));
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: worked Conversation graph includes completion Stop races switching and rejoin', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');

  for (const required of [
    'Conversation ready',
    'Vex working · Stop',
    'Vex completes',
    'person presses Stop',
    'cancel wins',
    'completion wins',
    'Finishing response',
    'Reconcile exact',
    'owner terminal',
    '+ matching presentation missing',
    'Switching Conversation',
    'B context becomes current',
    'A canonical history + A-only stopped presentation',
  ]) {
    assert.ok(page.includes(required), 'missing worked graph branch: ' + required);
  }
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: every node question expands beyond near-adjacent implementation', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');
  const strings = json('data/strings/source/pages/vexarchitecture-experience-graph-standard.json');

  for (const key of [
    'pages.vexarchitecture-experience-graph-standard.nodecheck.human',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.vex',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.truth',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.actions',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.events',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.preserve',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.scope',
    'pages.vexarchitecture-experience-graph-standard.nodecheck.rejoin',
  ]) {
    assert.ok(strings[key], 'missing every-node criterion: ' + key);
    assert.ok(page.includes('data-i18n="' + key + '"'), 'page does not bind every-node criterion: ' + key);
  }
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: source revisitation and route-diff defect language are explicit', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');

  for (const required of [
    'ExperienceGraph.Edge.TURN_COMPLETES',
    'Find Usages',
    'GRAPH EDGE REF ≠ SECOND SEMANTIC OWNER',
    'Expected edge disappeared or has no implementation/proof witness.',
    'Observed transition has no lawful graph edge.',
    'Route ended at the wrong stable coordinate or never settled.',
    'An effect or model invocation occurred more times than the graph permits.',
    'State from one Conversation/session/entity leaked across an identity boundary.',
    'The route is structurally valid but the human/Vex experience at a node is wrong or incomprehensible.',
  ]) {
    assert.ok(page.includes(required), 'missing source/defect criterion: ' + required);
  }
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: unexpected lived routes reconcile expectation implementation and owner truth', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');

  assert.ok(page.includes('observed path not in expected graph'));
  assert.ok(page.includes('implementation defect?'));
  assert.ok(page.includes('omitted lawful graph branch?'));
  assert.ok(page.includes('newly observed outside-owner truth?'));
  assert.ok(page.includes('intentional human expectation change?'));
  assert.ok(page.includes('reconcile before changing authority'));
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: page strings cover every bound localization key', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');
  const strings = json('data/strings/source/pages/vexarchitecture-experience-graph-standard.json');
  const keys = [...page.matchAll(/\bdata-i18n(?:-alt|-aria)?=["']([^"']+)["']/g)].map(match => match[1]);
  const missing = [...new Set(keys)].filter(key => !strings[key]);
  assert.deepEqual(missing, []);
  assert.equal(strings._meta.sourceProvenance.pressurePullRequest, 767);
  assert.equal(strings._meta.sourceProvenance.recordClass, 'DEVELOPMENT_STANDARD_EXPERIENCE_GRAPH');
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: node and Development Standard navigation register the new standard', () => {
  const nodes = json('data/nodes.json');
  const arcs = json('data/arcs-v2.json');
  const node = nodes.find(item => item.slug === 'vexarchitecture-experience-graph-standard');

  assert.ok(node);
  assert.equal(node.id, 131);
  assert.deepEqual(node.arcKeys, ['development_standard', 'architecture', 'full_timeline']);

  const section = arcs.development_standard.sections.find(
    item => item.label === 'Feature Behavior Standards',
  );
  assert.ok(section);
  assert.deepEqual(section.slugs, ['vexarchitecture-experience-graph-standard']);
  assert.ok(arcs.architecture.sections.some(section => section.slugs.includes('vexarchitecture-experience-graph-standard')));
});

test('VEXARCHITECTURE EXPERIENCE GRAPH: new standard links to existing guide and live demonstration without modifying them', () => {
  const page = read('pages/vexarchitecture-experience-graph-standard.html');
  assert.ok(page.includes('./vexarchitecture-first-stable-body.html'));
  assert.ok(page.includes('./vexarchitecture-live-demonstration.html'));
  assert.ok(page.includes('../dist/vextreme-vexarchitecture-experience-graph-standard.js'));
  assert.ok(page.includes('../lib/vextreme-index-v2.js'));
});

// [VXG RealForever]
