'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const ROOT=path.join(__dirname,'..');
const SLUG='from-kingdoms-to-fatherhood-returning-pride-to-god';
const SOURCE_HEAD='1c73e88ea97a10155665e2d74fe8144517d545bc';
const RECORD_DIR='records/conversations/2026-12-07-from-kingdoms-to-fatherhood-returning-pride-to-god';

function read(rel){return fs.readFileSync(path.join(ROOT,rel),'utf8').replace(/\r\n/g,'\n');}
function json(rel){return JSON.parse(read(rel));}

test('FATHERHOOD-RECORD: reader binds PR #620 source and keeps screenshot context earlier than the transcript',()=>{
  const page=read('pages/'+SLUG+'.html');
  const provenance=json('data/strings/source/pages/'+SLUG+'.json')._meta.sourceProvenance;
  assert.match(page,new RegExp(SOURCE_HEAD));
  assert.match(page,/Source PR #620/);
  assert.match(page,/2:23 AM/);
  assert.match(page,/3:01 AM/);
  assert.equal(provenance.earlierContextTime,'2026-12-07T02:23:00-08:00');
  assert.equal(provenance.transcriptOpeningTime,'2026-12-07T03:01:00-08:00');
  assert.equal(provenance.initialScreenshotSha256,'920642db98a25d96dd27d6a876e86e2135151190fdc9d60487d0af130bb86f42');
});

test('FATHERHOOD-RECORD: six transcript exchanges remain six source-backed movements',()=>{
  const page=read('pages/'+SLUG+'.html');
  const source=read(RECORD_DIR+'/transcript.md');
  const ranges=[...page.matchAll(/data-phase-kind="record" data-set="(\d+)" data-from="(\d+)" data-to="(\d+)" data-files="([^"]+)"/g)]
    .map(m=>[Number(m[1]),Number(m[2]),Number(m[3]),m[4]]);
  assert.deepEqual(ranges,[
    [1,1,1,'transcript.md'],
    [2,2,2,'transcript.md'],
    [3,3,3,'transcript.md'],
    [4,4,4,'transcript.md'],
    [5,5,5,'transcript.md'],
    [6,6,6,'transcript.md']
  ]);
  assert.equal((source.match(/^## Exchange /gm)||[]).length,6);
  assert.equal((source.match(/^\*\*Victor:\*\*$/gm)||[]).length,6);
  assert.equal((source.match(/^\*\*Claude:\*\*$/gm)||[]).length,6);
});

test('FATHERHOOD-RECORD: shared reader preserves Claude label while using assistant-side turn semantics',()=>{
  const reader=read('components/record-reader.js');
  assert.match(reader,/Victor\|Vex\|Claude\|User\|Assistant/);
  assert.match(reader,/turn\.speaker==='Claude'/);
  assert.match(reader,/speakerLabel=turn\.speaker/);
});

test('FATHERHOOD-RECORD: placement is Victor Record plus date-driven Full Timeline only',()=>{
  const nodes=json('data/nodes.json');
  const arcs=json('data/arcs-v2.json');
  const node=nodes.find(n=>n.slug===SLUG);
  assert.ok(node);
  assert.equal(node.date,'December 7, 2026');
  assert.deepEqual(node.arcKeys,['victors_record','full_timeline']);
  assert.equal(arcs.victors_record.sections[0].slugs.at(-1),SLUG);
  assert.equal(arcs.full_timeline.sections.some(section=>Array.isArray(section.slugs)&&section.slugs.includes(SLUG)),false);
});

test('FATHERHOOD-RECORD: production viewmodel owns the page runtime capabilities',()=>{
  const views=json('data/viewmodels.json');
  assert.deepEqual(views[SLUG].features,['lang','spiral-fab','theme','map','analysis','arc-nav']);
  assert.deepEqual(views[SLUG].scopes,['pages.'+SLUG]);
});

test('FATHERHOOD-RECORD: every localization identity has a source owner',()=>{
  const page=read('pages/'+SLUG+'.html');
  const strings=json('data/strings/source/pages/'+SLUG+'.json');
  const ids=[...page.matchAll(/data-i18n="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual([...new Set(ids)].filter(k=>!Object.prototype.hasOwnProperty.call(strings,k)),[]);
});

// [VXG RealForever]
