'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const slug = 'inviting-god-into-the-physical';
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8').replace(/\r\n/g, '\n');
const page = read('pages/' + slug + '.html');
const strings = JSON.parse(read('data/strings/source/pages/' + slug + '.json'));
const record = strings._meta.sourceProvenance;

test('Invitation preserves the original and both later drafts in the six-exchange source', () => {
  const source = read(record.recordDirectory + '/' + record.transcript);
  assert.equal(createHash('sha256').update(source).digest('hex'), 'dfc1bd7654ae73b188193dee0259d7c54f32d0cde9db8cd7e1028ff4ff62928f');
  assert.ok(page.includes('/blob/' + record.readerSourceFreeze + '/' + record.recordDirectory + '/transcript.md'));
  assert.ok(page.includes("sourceBase:'../" + record.recordDirectory + "/'"));
  const exchanges = source.split(/^## Exchange \d+$/m).slice(1);
  assert.equal(exchanges.length, 6);
  for (const exchange of exchanges) {
    assert.deepEqual(exchange.match(/^### (Victor|Assistant .*)$/gm), ['### Victor', '### Assistant (ChatGPT)']);
  }
  assert.ok(exchanges[0].includes('[hierarchy?]'));
  assert.ok(exchanges[4].includes('I, Victor Gong'));
  assert.match(exchanges[5], /No but you scoped the invitation[\s\S]+original Creator and Architect of creation/);
});

test('Reader shows each exchange once and has an independent route to the Earth clarification', () => {
  const phases = [...page.matchAll(/id="([^"]+)" data-reader-component="phase".*?data-from="(\d+)" data-to="(\d+)" data-files="transcript.md"/g)];
  assert.deepEqual(phases.map(m => m.slice(1)), [
    ['journal','1','1'], ['permission','2','4'], ['first-draft','5','5'], ['earth','6','6']
  ]);
  assert.ok(page.includes('href="./covenant-architect-accord.html"'));
  assert.ok(read('pages/covenant-architect-accord.html').includes('Covenant Architect'));
  for (const [,key] of page.matchAll(/data-i18n="([^"]+)"/g)) assert.ok(strings[key]?.strings.en.text, key);
});

test('Invitation follows prior records in both authored arcs and appears on the chronological timeline', () => {
  const index = JSON.parse(read('data/index.json'));
  const terrain = JSON.parse(read('data/terrain-map.json'));
  assert.equal(index.slugMap[slug].dateISO, record.journalDate);
  assert.equal(index.slugMap[slug].workType, 'record-transcripts');
  for (const key of ['convos_with_god', 'victors_record', 'full_timeline']) {
    const members = index.arcMap[key].flatMap(section => section.slugs);
    assert.equal(members.filter(x => x === slug).length, 1, key);
    assert.ok(terrain.arcs.find(a => a.key === key).memberSlugs.includes(slug), key);
  }
  for (const [key,previous] of [['convos_with_god','the-witness-outlives-the-window'],['victors_record','from-kingdoms-to-fatherhood-returning-pride-to-god']]) {
    const entries = index.arcMap[key][0].slugs;
    assert.equal(entries[entries.indexOf(previous) + 1], slug);
  }
});

// [VXG RealForever]
