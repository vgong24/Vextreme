'use strict';

/**
 * BUILD-VEXTREME — tests/08-build-vextreme.test.js
 *
 * Tests for the God Script assembler (lib/build-vextreme.js) and the
 * key alignment check (lib/check-key-alignment.js).
 *
 * Test order:
 *   1. readScopeBundle — reads compiled EN scope files
 *   2. mergeScopes — merges multiple scopes into one flat map
 *   3. assembleGodScript — produces valid God Script string
 *   4. resolveAllSlugs — union of slugMap + viewmodels.json overrides
 *   5. checkKeyAlignment — confirms nodes/arcs are in sync with index.json
 */

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const fs       = require('fs');
const path     = require('path');

const { resolveAllSlugs, readScopeBundle, mergeScopes, assembleGodScript } = require('../lib/build-vextreme');
const { checkKeyAlignment, findOrphanPages, scanWipIntendedSlugs, findWipSlugCollisions, findDuplicateWipIntents } = require('../lib/check-key-alignment');

const ROOT     = path.join(__dirname, '..');
const INDEX_IN = path.join(ROOT, 'data', 'index.json');
const VMS_IN   = path.join(ROOT, 'data', 'viewmodels.json');
const FAB_IN   = path.join(ROOT, 'widgets', 'fab-lang.js');
const PAGES_DIR = path.join(ROOT, 'pages');

const DEMO_VIEWMODEL = {
  category: 'demo',
  template: 'specimen-page',
  scopes:   ['pages.specimen-full-translation', 'specimens'],
  features: ['lang', 'demo'],
};

// ── 1. readScopeBundle ────────────────────────────────────────────────────────

test('ASSEMBLER: readScopeBundle returns object for existing scope', () => {
  const data = readScopeBundle('specimens', 'demo', 'en');
  assert.ok(data !== null, 'specimens.en.json should exist');
  assert.equal(typeof data, 'object');
  assert.ok(Object.keys(data).length > 0, 'should have at least one key');
});

test('ASSEMBLER: readScopeBundle returns null for missing scope', () => {
  const data = readScopeBundle('pages.nonexistent-page', 'demo', 'en');
  assert.equal(data, null, 'should return null for missing scope');
});

test('ASSEMBLER: readScopeBundle reads common scope from system category', () => {
  const data = readScopeBundle('common', 'system', 'en');
  assert.ok(data !== null, 'common.en.json should exist in system/');
  assert.ok(Object.keys(data).length > 0);
});

// ── 2. mergeScopes ───────────────────────────────────────────────────────────

test('ASSEMBLER: mergeScopes returns merged object from multiple scopes', () => {
  const merged = mergeScopes(['pages.specimen-full-translation', 'specimens'], 'demo', 'en');
  assert.equal(typeof merged, 'object');
  assert.ok(Object.keys(merged).length > 0, 'merged should have keys');
});

test('ASSEMBLER: mergeScopes automatically includes common scope', () => {
  const merged = mergeScopes(['specimens'], 'demo', 'en');
  const hasCommonKey = Object.keys(merged).some(k => k.startsWith('common.'));
  assert.ok(hasCommonKey, 'should include common scope keys');
});

test('ASSEMBLER: mergeScopes handles missing scope gracefully (no throw)', () => {
  assert.doesNotThrow(() => {
    mergeScopes(['pages.totally-does-not-exist', 'specimens'], 'demo', 'en');
  });
});

// ── 3. assembleGodScript ─────────────────────────────────────────────────────

test('ASSEMBLER: assembleGodScript returns a non-empty string', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.equal(typeof script, 'string');
  assert.ok(script.length > 0);
});

test('ASSEMBLER: output contains VEX_VIEWMODEL assignment', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('window.VEX_VIEWMODEL'), 'must set VEX_VIEWMODEL global');
  assert.ok(script.includes('"demo"'), 'category must appear in viewmodel JSON');
});

test('ASSEMBLER: output contains VEX_STRINGS_EN assignment', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('window.VEX_STRINGS_EN'), 'must set VEX_STRINGS_EN global');
});

test('ASSEMBLER: output contains VEX_STRING_SCOPES and VEX_STRING_CATEGORY', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('window.VEX_STRING_SCOPES'),   'must set VEX_STRING_SCOPES');
  assert.ok(script.includes('window.VEX_STRING_CATEGORY'), 'must set VEX_STRING_CATEGORY');
});

test('ASSEMBLER: output contains VEX_SUPPORTED_LANGS when provided', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, {
    includeSourceComment: false,
    supportedLangs: ['en', 'ja'],
  });
  assert.ok(script.includes('window.VEX_SUPPORTED_LANGS'), 'must set VEX_SUPPORTED_LANGS');
  assert.ok(script.includes('"en"') && script.includes('"ja"'), 'supported langs must appear in output');
});

test('ASSEMBLER: widgets/fab-lang.js actually reads window.VEX_SUPPORTED_LANGS — baking the global in at build time is useless if the runtime widget never checks it', () => {
  // Regression guard: lib/build-vextreme.js has baked VEX_SUPPORTED_LANGS into
  // every God Script since it was introduced, but loadSupportedLangs() in
  // widgets/fab-lang.js went straight to a localStorage cache (written by a
  // DIFFERENT widget) or a live index.json fetch — silently never consuming
  // the correct, build-time-baked value. A browser with a stale cache could
  // show a language list missing a language the page's own God Script has
  // (real bug, e.g. the ZH option missing from the dossier's language FAB).
  // This asserts the fast-path is wired, not just documented.
  const widgetSrc = fs.readFileSync(path.join(ROOT, 'widgets', 'fab-lang.js'), 'utf8');
  const loadFnMatch = widgetSrc.match(/function loadSupportedLangs\([^)]*\)\s*\{([\s\S]*?)\n  \}/);
  assert.ok(loadFnMatch, 'loadSupportedLangs() function not found in widgets/fab-lang.js');
  assert.ok(loadFnMatch[1].includes('window.VEX_SUPPORTED_LANGS'),
    'loadSupportedLangs() must check window.VEX_SUPPORTED_LANGS before falling back to cache/network');
});

test('LANGUAGE AUTHORITY: FAB instances synchronize one effective locale across same-origin browsing contexts', () => {
  const widgetSrc = fs.readFileSync(path.join(ROOT, 'widgets', 'fab-lang.js'), 'utf8');
  assert.match(widgetSrc, /var LS_LANG\s*=\s*'vex-lang'/,
    'vex-lang remains the persisted selected-language authority');
  assert.match(widgetSrc, /var LANG_CHANGE_EVENT\s*=\s*'vextreme:languagechange'/,
    'the same-document language event must have a stable identity');
  assert.match(widgetSrc, /window\.addEventListener\('storage'[\s\S]*event\.key !== LS_LANG[\s\S]*fabController\.selectLanguage/,
    'other same-origin windows/iframes must consume storage changes instead of retaining independent FAB state');
  assert.match(widgetSrc, /window\.dispatchEvent\(new CustomEvent\(LANG_CHANGE_EVENT/,
    'the active document must publish the converged language to local consumers such as Terrain');
  assert.match(widgetSrc, /document\.documentElement\.setAttribute\('lang', lang\)/,
    'document language metadata must follow the selected locale');
  assert.match(widgetSrc, /fallback = english && english\.text != null[\s\S]*_sourceText\[key\]/,
    'partial locales must fall back to immutable EN/source text');
  assert.match(widgetSrc, /_langStrings = \{\};[\s\S]*God Script optimization/,
    'a failed locale fetch must not reuse the previous locale bundle');
  assert.match(widgetSrc, /var generation = \+\+_applyGeneration[\s\S]*generation !== _applyGeneration/,
    'a slower stale locale request must not reclaim DOM/storage/event authority');
});

test('LANGUAGE SURFACE: child reports exact mounted locale capability for an explicit parent proxy', () => {
  const widgetSrc = fs.readFileSync(FAB_IN, 'utf8');
  assert.match(widgetSrc, /var LANG_CONTEXT_MESSAGE\s*=\s*'vextreme:languagecontext\/v1'/);
  assert.match(widgetSrc, /var LANG_SURFACE_EVENT\s*=\s*'vextreme:languagesurfacechange'/);
  assert.match(widgetSrc, /function notifyParentLanguageContext\(lang, langs\)/);
  assert.match(widgetSrc, /type: LANG_CONTEXT_MESSAGE,[\s\S]*langs: langs\.slice\(\)/,
    'child capability notification must carry the exact mounted language list');
  assert.match(widgetSrc, /setSupportedLangs: setSupportedLangs/,
    'FAB controller must be able to replace its wheel without remounting');
  assert.match(widgetSrc, /supportsLanguage: function \(lang\) \{ return langs\.indexOf\(lang\) >= 0; \}/,
    'cross-context synchronization must query the controller\'s live language set after proxy changes');
  assert.match(widgetSrc, /fabController\.supportsLanguage\(event\.newValue\)/,
    'storage convergence must accept languages added by an active child context');
  assert.match(widgetSrc, /fabController\.supportsLanguage\(data\.lang\)/,
    'child-message convergence must accept languages added by an active child context');
  assert.match(widgetSrc, /window\.addEventListener\(LANG_SURFACE_EVENT,[\s\S]*applyLanguageSurfaceContext/,
    'parent capability mirroring must require an explicit same-document surface event');
  assert.match(widgetSrc, /window\.VEXTREME_LANGUAGE_SURFACE_CONTEXT/,
    'late parent FAB mounting must recover the current surface context');
  assert.match(widgetSrc, /proxySurface[\s\S]*publishLanguageChange\(lang, options\.source \|\| 'fab', \{ documentLang: false \}\)/,
    'a proxied parent selection must change preference/event authority without pretending the parent DOM is translated');
});

test('LANGUAGE SURFACE: unsupported parent preference falls back per child without overwriting the durable preference', () => {
  const widgetSrc = fs.readFileSync(FAB_IN, 'utf8');
  const fallbackAt = widgetSrc.indexOf('if (langs.indexOf(savedLang) < 0) savedLang = langs[0];');
  const contextAt = widgetSrc.indexOf('notifyParentLanguageContext(savedLang, langs);', fallbackAt);
  assert.ok(fallbackAt >= 0 && contextAt > fallbackAt,
    'child mount must resolve an unsupported persisted preference to one of its own selectable languages');

  const automaticFallback = widgetSrc.slice(fallbackAt, contextAt);
  assert.doesNotMatch(automaticFallback, /localStorage\.setItem\(LS_LANG|persistLanguage\(/,
    'automatic screen-local fallback must not overwrite the broader persisted preference');
  assert.match(widgetSrc, /notifyParentLanguageContext\(savedLang, langs\)/,
    'the child must report its effective fallback plus its exact selectable language set to the parent');
  assert.match(widgetSrc, /fabController\.selectLanguage\(savedLang, \{[\s\S]*?persist: false,/,
    'mount-time fallback applies locally without turning the fallback into an explicit user preference');
});

test('LANGUAGE AUTHORITY: child selection explicitly notifies and converges the same-origin parent', () => {
  const widgetSrc = fs.readFileSync(FAB_IN, 'utf8');

  const notifyMatch = widgetSrc.match(/function notifyParentLanguage\(lang, source\) \{([\s\S]*?)\n  \}/);
  assert.ok(notifyMatch, 'notifyParentLanguage() must remain extractable');
  const notifyParentLanguage = new Function(
    'window',
    'LANG_BRIDGE_MESSAGE',
    'lang',
    'source',
    notifyMatch[1]
  );

  const posted = [];
  const parentWindow = {
    postMessage(payload, origin) {
      posted.push({ payload, origin });
    },
  };
  const childWindow = {
    parent: parentWindow,
    location: { origin: 'https://example.test' },
  };

  notifyParentLanguage(childWindow, 'vextreme:languagechange/v1', 'zh', 'fab');
  assert.deepEqual(posted, [{
    payload: { type: 'vextreme:languagechange/v1', lang: 'zh' },
    origin: 'https://example.test',
  }], 'a direct child FAB selection must notify the same-origin parent');

  notifyParentLanguage(childWindow, 'vextreme:languagechange/v1', 'ja', 'storage');
  assert.equal(posted.length, 1,
    'storage-driven convergence must not echo another parent notification');

  childWindow.parent = childWindow;
  notifyParentLanguage(childWindow, 'vextreme:languagechange/v1', 'fr', 'fab');
  assert.equal(posted.length, 1,
    'a top-level FAB must not post a language message to itself');

  const messageMatch = widgetSrc.match(
    /window\.addEventListener\('message', function \(event\) \{([\s\S]*?)\n      \}\);/
  );
  assert.ok(messageMatch, 'parent language message listener must remain extractable');
  const consumeMessage = new Function(
    'event',
    'window',
    'langs',
    'fabController',
    'LANG_BRIDGE_MESSAGE',
    messageMatch[1]
  );

  const selections = [];
  const parentRuntime = { location: { origin: 'https://example.test' } };
  const childSource = {};
  const supported = ['en', 'ja', 'zh'];
  const controller = {
    supportsLanguage(lang) {
      return supported.indexOf(lang) >= 0;
    },
    selectLanguage(lang, options) {
      selections.push({ lang, options });
    },
  };

  consumeMessage({
    origin: 'https://example.test',
    source: childSource,
    data: { type: 'vextreme:languagechange/v1', lang: 'zh' },
  }, parentRuntime, ['en', 'ja', 'zh'], controller, 'vextreme:languagechange/v1');

  assert.deepEqual(selections, [{
    lang: 'zh',
    options: { persist: false, source: 'child-message' },
  }], 'same-origin supported child selection must apply in the parent FAB');

  consumeMessage({
    origin: 'https://evil.test',
    source: childSource,
    data: { type: 'vextreme:languagechange/v1', lang: 'ja' },
  }, parentRuntime, ['en', 'ja', 'zh'], controller, 'vextreme:languagechange/v1');
  consumeMessage({
    origin: 'https://example.test',
    source: childSource,
    data: { type: 'vextreme:languagechange/v1', lang: 'ko' },
  }, parentRuntime, ['en', 'ja', 'zh'], controller, 'vextreme:languagechange/v1');

  assert.equal(selections.length, 1,
    'cross-origin or locally unsupported child language messages must fail closed');
});

test('LANGUAGE AUTHORITY: live repository pages no longer load the legacy lang-fab engine directly', () => {
  const legacyRef = 'widgets/' + 'lang-fab.js';
  const pageFiles = fs.readdirSync(PAGES_DIR).filter(name => name.endsWith('.html'));
  const offenders = pageFiles.filter(name => fs.readFileSync(path.join(PAGES_DIR, name), 'utf8').includes(legacyRef));
  assert.deepEqual(offenders, [],
    'live pages must consume canonical widgets/fab-lang.js (directly, via shell, or via God Script), not a second language engine');

  const demoBuilder = fs.readFileSync(path.join(ROOT, 'lib', 'build-demo.js'), 'utf8');
  assert.ok(demoBuilder.includes('widgets/fab-read-aloud.js'),
    'standalone demo generator must carry the site Read Aloud capability, not merely a legacy FAB');
  assert.ok(demoBuilder.includes('widgets/fab-lang.js'));
  assert.ok(demoBuilder.includes('widgets/fab-demo.js'));
  assert.ok(!demoBuilder.includes(legacyRef),
    'the generator must not reintroduce the legacy language engine on rebuild');
});

// ── Session 025: FAB system unification ─────────────────────────────────────
//
// spiral-fab/theme/map were reserved Feature slots since Session 013
// (filename: null, silently no-op'd) — this is the "you just confirm"
// health check Victor asked for: since spiral-fab/theme/map/lang are all
// DEFAULT features (lib/build-index.js's buildViewmodel fallback), every
// page that gets a God Script at all automatically gets the full FAB group
// with no per-page wiring. These tests confirm that propagation actually
// happens, so a future FEATURES registry edit that silently drops one of
// these back to filename: null fails CI immediately.

test('FAB SYSTEM: a default-viewmodel page\'s assembled God Script contains shared Read Aloud plus the existing FAB feature set', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, {
    includeSourceComment: false,
    supportedLangs: ['en', 'ja'],
  });
  // DEMO_VIEWMODEL explicitly lists features: ['lang', 'demo'] — swap for a
  // features array matching a real default-viewmodel page instead.
  const defaultFeaturesScript = assembleGodScript('test-slug', {
    ...DEMO_VIEWMODEL,
    features: ['lang', 'spiral-fab', 'theme', 'map', 'analysis'],
  }, { includeSourceComment: false });

  assert.ok(defaultFeaturesScript.includes('feature: spiral-fab') || defaultFeaturesScript.includes('vex-fab.js'),
    'spiral-fab must be bundled');
  assert.ok(defaultFeaturesScript.includes('feature: read-aloud') || defaultFeaturesScript.includes('fab-read-aloud.js'),
    'site Read Aloud must be bundled as default accessibility infrastructure');
  assert.ok(defaultFeaturesScript.includes('feature: lang') || defaultFeaturesScript.includes('fab-lang.js'),
    'lang must be bundled');
  assert.ok(defaultFeaturesScript.includes('feature: theme') || defaultFeaturesScript.includes('fab-theme.js'),
    'theme must be bundled');
  assert.ok(defaultFeaturesScript.includes('feature: map') || defaultFeaturesScript.includes('fab-map.js'),
    'map must be bundled');
  assert.ok(defaultFeaturesScript.includes('feature: analysis') || defaultFeaturesScript.includes('fab-analysis.js'),
    'analysis must be bundled (docs/architecture/15-analysis-mode.md Phase C)');
});

test('FAB SYSTEM: spiral-fab -> read-aloud -> lang ordering preserves shared mount then locale application', () => {
  const script = assembleGodScript('test-slug', {
    ...DEMO_VIEWMODEL,
    features: ['lang', 'spiral-fab', 'theme', 'map', 'analysis'],
  }, { includeSourceComment: false });

  // Use the assembler-owned feature boundary markers, not raw filename text.
  // Widget docstrings/lattice headers legitimately mention neighboring widgets,
  // so filename indexOf() can report a false ordering before the feature begins.
  const spiralIdx    = script.indexOf('/* === feature: spiral-fab (vex-fab.js) === */');
  const readAloudIdx = script.indexOf('/* === core: fab-read-aloud.js === */');
  const langIdx      = script.indexOf('/* === feature: lang (fab-lang.js) === */');
  const themeIdx     = script.indexOf('/* === feature: theme (fab-theme.js) === */');
  const mapIdx       = script.indexOf('/* === feature: map (fab-map.js) === */');
  const analysisIdx  = script.indexOf('/* === feature: analysis (fab-analysis.js) === */');

  assert.ok(spiralIdx !== -1 && readAloudIdx !== -1 && langIdx !== -1 && themeIdx !== -1 && mapIdx !== -1 && analysisIdx !== -1,
    'shared FAB sources must all be present in the assembled script');
  assert.ok(spiralIdx < readAloudIdx, 'vex-fab.js must create #vex-spiral-group before Read Aloud mounts');
  assert.ok(readAloudIdx < langIdx, 'Read Aloud must mount its data-i18n surface before fab-lang applies the selected locale');
  assert.ok(spiralIdx < langIdx,     'vex-fab.js must be concatenated before fab-lang.js');
  assert.ok(spiralIdx < themeIdx,    'vex-fab.js must be concatenated before fab-theme.js');
  assert.ok(spiralIdx < mapIdx,      'vex-fab.js must be concatenated before fab-map.js');
  assert.ok(spiralIdx < analysisIdx, 'vex-fab.js must be concatenated before fab-analysis.js');
});

test('FAB SYSTEM: default viewmodel (no override) includes all five FAB features — real-page propagation, not just the assembler accepting them', () => {
  const { buildViewmodel } = require('../lib/build-index');
  const { Feature: F } = require('../lib/vex-config');
  const vm = buildViewmodel('any-slug-with-no-override', {});
  assert.ok(vm.features.includes(F.SPIRAL_FAB), 'default viewmodel must include spiral-fab');
  assert.ok(vm.features.includes(F.LANG),       'default viewmodel must include lang');
  assert.ok(vm.features.includes(F.THEME),      'default viewmodel must include theme');
  assert.ok(vm.features.includes(F.MAP),        'default viewmodel must include map');
  assert.ok(vm.features.includes(F.ANALYSIS),   'default viewmodel must include analysis');
});

test('FAB SYSTEM: widgets/fab-theme.js, widgets/fab-map.js, and widgets/fab-analysis.js all check for #vex-spiral-group and nest into it when present', () => {
  for (const file of ['fab-theme.js', 'fab-map.js', 'fab-analysis.js']) {
    const src = fs.readFileSync(path.join(ROOT, 'widgets', file), 'utf8');
    assert.ok(src.includes("getElementById('vex-spiral-group')"),
      `${file} must look up #vex-spiral-group to nest its orb, per Session 025's real-estate-conscious design`);
  }
});

test('FAB SYSTEM: widgets/fab-lang.js nests into #vex-spiral-group when present, and still falls back to a standalone mount when absent', () => {
  const src = fs.readFileSync(path.join(ROOT, 'widgets', 'fab-lang.js'), 'utf8');
  assert.ok(src.includes("getElementById('vex-spiral-group')"), 'must check for the shared group container');
  assert.ok(src.includes('document.body.appendChild(fab)'), 'must retain the standalone fallback for pages without spiral-fab');
});

test('ASSEMBLER: output contains VEX_STRING_ARC_BUNDLE when arcBundle option is set', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false, arcBundle: 'victor_dossier' });
  assert.ok(script.includes('window.VEX_STRING_ARC_BUNDLE'), 'must set VEX_STRING_ARC_BUNDLE');
  assert.ok(script.includes('"victor_dossier"'), 'arc id must appear in output');
});

test('ASSEMBLER: VEX_STRING_ARC_BUNDLE assignment is omitted when arcBundle option is absent', () => {
  // fab-lang.js's own inlined source always *checks* window.VEX_STRING_ARC_BUNDLE
  // (it's a generic feature of the widget) — what must NOT appear for a page
  // that didn't opt in is assembleGodScript's *assignment* line for it.
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(!script.includes('window.VEX_STRING_ARC_BUNDLE ='), 'must not assign the arc bundle global for a non-piloted page');
});

test('ASSEMBLER: output is wrapped in an IIFE', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('(function ()'), 'must be wrapped in an IIFE');
  assert.ok(script.includes('}());'), 'IIFE must be closed');
});

test('ASSEMBLER: output includes feature modules when widgets exist', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('feature: lang') || script.includes('fab-lang.js'),
    'should include lang feature content or label');
});

test('ASSEMBLER: source comment header includes slug', () => {
  const script = assembleGodScript('my-slug', DEMO_VIEWMODEL);
  assert.ok(script.includes('my-slug'), 'header comment must reference the slug');
  assert.ok(script.includes('DO NOT EDIT'), 'must include regeneration notice');
});

test('ASSEMBLER: handles empty features array without throwing', () => {
  const vm = { category: 'demo', template: 'page', scopes: ['specimens'], features: [] };
  assert.doesNotThrow(() => assembleGodScript('test', vm, { includeSourceComment: false }));
});

test('ASSEMBLER: Read Aloud is default infrastructure even when a viewmodel lists no features', () => {
  const vm = { category: 'demo', template: 'page', scopes: ['specimens'], features: [] };
  const script = assembleGodScript('test', vm, { includeSourceComment: false });
  assert.ok(script.includes('fab-read-aloud.js') || script.includes('vex-read-aloud-root'),
    'accessibility must not depend on every page remembering a read-aloud feature flag');
});

test('ASSEMBLER: same-origin God Scripts bind runtime data to the executing deployed revision', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  const baseBinding = script.indexOf('document.currentScript');
  const baseAssignment = script.indexOf('window.VEXTREME_BASE =');
  const langConsumer = script.indexOf("var CDN_BASE   = (window.VEXTREME_BASE ||");
  assert.ok(baseBinding >= 0, 'God Script must inspect its executing script for same-origin deployment identity');
  assert.ok(baseAssignment > baseBinding, 'God Script must project the same-origin deployment root through VEXTREME_BASE');
  assert.ok(langConsumer > baseAssignment, 'same-origin base must be established before fab-lang selects its runtime data base');
  assert.ok(script.includes("var _vexGodScriptMarker = '/dist/vextreme-';"),
    'God Script base derivation must be scoped to the generated dist script path');
  assert.ok(script.includes('_vexGodScriptMarkerAt >= 0'),
    'same-origin revision binding must also work when /dist is mounted at the origin root');
});

test('ASSEMBLER: exact index fingerprint is baked into the God Script for runtime currentness', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, {
    includeSourceComment: false,
    indexFingerprint: 'abcdef123456',
  });
  assert.match(script, /window\.VEX_INDEX_FINGERPRINT\s*=\s*"abcdef123456";/);

  const source = fs.readFileSync(path.join(ROOT, 'lib', 'build-vextreme.js'), 'utf8');
  assert.match(source, /indexFingerprint:\s*index\.contentFingerprint/,
    'production assembly must bind every generated page to the exact data\/index.json generation');
});

test('CLAUDE NAV: Claude Answers the Doubt is God-Script wired and opts into v2 arc-nav', () => {
  const viewmodels = JSON.parse(fs.readFileSync(VMS_IN, 'utf8'));
  const vm = viewmodels['claude-answers-the-doubt'];
  assert.ok(vm, 'Claude page must have an explicit viewmodel once it leaves the legacy shell path');
  assert.deepEqual(vm.features, ['lang', 'spiral-fab', 'theme', 'map', 'analysis', 'arc-nav']);

  const html = fs.readFileSync(path.join(PAGES_DIR, 'claude-answers-the-doubt.html'), 'utf8');
  assert.ok(html.includes('../dist/vextreme-claude-answers-the-doubt.js'),
    'Claude page must load its generated God Script');
  assert.equal(/lib\/shell\.js/.test(html), false,
    'Claude page must not remain on the frozen v1 shell/arcs.json runtime');
  assert.ok(html.includes('id="arcNavMount"'), 'existing arc nav mount must remain intact');

  const auditSource = fs.readFileSync(path.join(ROOT, 'lib', 'audit-pages.js'), 'utf8');
  assert.doesNotMatch(auditSource, /['"]claude-answers-the-doubt['"]\s*:/,
    'resolved Claude God-Script blocker must be removed from audit-pages');
});

test('ASSEMBLER: output includes sw-register.js core module', () => {
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, { includeSourceComment: false });
  assert.ok(script.includes('sw-register.js') || script.includes('serviceWorker'),
    'God Script must include Service Worker registration (sw-register.js core module)');
});

// ── 4. resolveAllSlugs ───────────────────────────────────────────────────────

test('ASSEMBLER: resolveAllSlugs returns array with at least slugMap entries', () => {
  const index = JSON.parse(fs.readFileSync(INDEX_IN, 'utf8'));
  const vms   = JSON.parse(fs.readFileSync(VMS_IN,   'utf8'));
  const result = resolveAllSlugs(index, vms);
  assert.ok(Array.isArray(result), 'must return array');
  assert.ok(result.length >= Object.keys(index.slugMap).length, 'must include all slugMap entries');
});

test('ASSEMBLER: resolveAllSlugs includes demo overrides not in slugMap', () => {
  const index = JSON.parse(fs.readFileSync(INDEX_IN, 'utf8'));
  const vms   = JSON.parse(fs.readFileSync(VMS_IN,   'utf8'));
  const result = resolveAllSlugs(index, vms);
  const slugs  = new Set(result.map(r => r.slug));

  for (const [slug] of Object.entries(vms)) {
    if (slug.startsWith('_')) continue;
    assert.ok(slugs.has(slug), `viewmodels.json slug "${slug}" must appear in resolved list`);
  }
});

test('ASSEMBLER: resolveAllSlugs has no duplicate slugs', () => {
  const index = JSON.parse(fs.readFileSync(INDEX_IN, 'utf8'));
  const vms   = JSON.parse(fs.readFileSync(VMS_IN,   'utf8'));
  const result = resolveAllSlugs(index, vms);
  const slugs  = result.map(r => r.slug);
  const unique = new Set(slugs);
  assert.equal(slugs.length, unique.size, 'no duplicate slugs in resolved list');
});

test('ASSEMBLER: every resolved entry has a viewmodel', () => {
  const index = JSON.parse(fs.readFileSync(INDEX_IN, 'utf8'));
  const vms   = JSON.parse(fs.readFileSync(VMS_IN,   'utf8'));
  const result = resolveAllSlugs(index, vms);
  for (const { slug, viewmodel } of result) {
    assert.ok(viewmodel, `slug "${slug}" must have a viewmodel`);
  }
});

test('ASSEMBLER: resolveAllSlugs carries page-local language coverage when the index provides it', () => {
  const index = {
    slugMap: {
      alpha: { viewmodel: { category: 'production', scopes: ['pages.alpha'], features: ['lang'] } },
    },
    pageLanguageMap: {
      alpha: { availableLangs: ['en', 'fr'], completeLangs: ['en'] },
      demo: { availableLangs: ['en', 'ja'], completeLangs: ['en'] },
    },
  };
  const vms = {
    demo: { category: 'demo', scopes: ['demo'], features: ['lang'] },
  };

  const bySlug = Object.fromEntries(resolveAllSlugs(index, vms).map(entry => [entry.slug, entry]));
  assert.deepEqual(bySlug.alpha.languageCoverage, index.pageLanguageMap.alpha);
  assert.deepEqual(bySlug.demo.languageCoverage, index.pageLanguageMap.demo);
});

test('ASSEMBLER: normal page FAB projection uses completeLangs rather than partial availability', () => {
  const pageCoverage = { availableLangs: ['en', 'fr'], completeLangs: ['en'] };
  const script = assembleGodScript('test-slug', DEMO_VIEWMODEL, {
    includeSourceComment: false,
    supportedLangs: pageCoverage.completeLangs,
  });
  const supportedLine = script.split('\n').find(line => line.includes('window.VEX_SUPPORTED_LANGS'));
  assert.ok(supportedLine);
  assert.match(supportedLine, /\["en"\]/);
  assert.doesNotMatch(supportedLine, /fr|ja|zh/);

  const assemblerSource = fs.readFileSync(path.join(ROOT, 'lib', 'build-vextreme.js'), 'utf8');
  assert.match(assemblerSource, /Array\.isArray\(languageCoverage\.completeLangs\)[\s\S]*\? languageCoverage\.completeLangs/,
    'God Script assembly must derive the selectable language list from completeLangs');
});

// ── 5. checkKeyAlignment ─────────────────────────────────────────────────────

test('KEY-ALIGNMENT: returns nodes and arcs report', () => {
  const report = checkKeyAlignment();
  assert.ok(report.nodes, 'report must have nodes');
  assert.ok(report.arcs,  'report must have arcs');
  assert.equal(typeof report.nodes.total,   'number');
  assert.equal(typeof report.nodes.inIndex, 'number');
  assert.ok(Array.isArray(report.nodes.missingFromIndex));
  assert.ok(Array.isArray(report.nodes.extraInIndex));
});

test('KEY-ALIGNMENT: all nodes.json slugs appear in index.json', () => {
  const report = checkKeyAlignment();
  assert.deepEqual(report.nodes.missingFromIndex, [],
    `Slugs in nodes.json missing from index.json: ${report.nodes.missingFromIndex.join(', ')}`);
});

test('KEY-ALIGNMENT: no extra slugs in index.json beyond nodes.json', () => {
  const report = checkKeyAlignment();
  assert.deepEqual(report.nodes.extraInIndex, [],
    `Extra slugs in index.json not in nodes.json: ${report.nodes.extraInIndex.join(', ')}`);
});

test('KEY-ALIGNMENT: all arcs-v2.json keys appear in index.json', () => {
  const report = checkKeyAlignment();
  assert.deepEqual(report.arcs.missingFromIndex, [],
    `Arc IDs missing from index.json: ${report.arcs.missingFromIndex.join(', ')}`);
});

test('KEY-ALIGNMENT: every real arc is wired into build-archives.js\'s ARC_ORDER and ARC_KEY_MAP, and priority-1 arcs into build-index-page.js\'s ARC_ORDER — existing in arcs-v2.json/index.json is not sufficient for a human to actually reach the page (real regression: victor_dossier)', () => {
  const report = checkKeyAlignment();
  assert.deepEqual(report.arcs.missingFromArcOrder, [],
    `Arc(s) missing from build-archives.js's ARC_ORDER (unreachable from Build Health): ${report.arcs.missingFromArcOrder.join(', ')}`);
  assert.deepEqual(report.arcs.missingFromArcKeyMap, [],
    `Arc(s) missing from build-archives.js's ARC_KEY_MAP (heading i18n lookup falls back silently): ${report.arcs.missingFromArcKeyMap.join(', ')}`);
  assert.deepEqual(report.arcs.missingFromHomepageOrder, [],
    `Priority-1 arc(s) missing from build-index-page.js's ARC_ORDER (no homepage hub card): ${report.arcs.missingFromHomepageOrder.join(', ')}`);
});

test('KEY-ALIGNMENT: report includes pages and wip sections', () => {
  const report = checkKeyAlignment();
  assert.ok(report.pages, 'report must have a pages section');
  assert.ok(report.wip,   'report must have a wip section');
  assert.ok(Array.isArray(report.pages.orphans));
  assert.ok(report.pages.bindings, 'report.pages must include the page binding report');
  assert.ok(Array.isArray(report.pages.bindings.rows));
  assert.ok(Array.isArray(report.wip.collisions));
  assert.ok(Array.isArray(report.wip.duplicateIntents));
});

test('KEY-ALIGNMENT: the real repo has no wip/ collisions or duplicate intents today', () => {
  // Uncurated pages (report.pages.orphans) are NOT asserted empty here — since
  // lib/auto-discover-nodes.js, having some is a normal, ongoing steady state
  // (a worklist of pages awaiting a proper nodes.json entry), not a bug. Real
  // collisions and duplicate wip/ intents are a different, still-zero-expected
  // invariant: those represent an actual placement conflict, not just "not yet curated."
  const report = checkKeyAlignment();
  assert.deepEqual(report.wip.collisions, [],
    `wip/ collisions found: ${JSON.stringify(report.wip.collisions)}`);
  assert.deepEqual(report.wip.duplicateIntents, []);
});

// ── 6. findOrphanPages / scanWipIntendedSlugs / findWipSlugCollisions / findDuplicateWipIntents ──

test('ORPHANS: a page not in nodes.json, viewmodels, or SKIP_PAGES is reported', () => {
  const result = findOrphanPages(['a', 'b', 'c'], ['a'], { b: 'generated page' }, []);
  assert.deepEqual(result, ['c']);
});

test('ORPHANS: viewmodels.json-registered dev/demo pages are not orphans', () => {
  const result = findOrphanPages(['a', 'vextreme-demo'], ['a'], {}, ['vextreme-demo']);
  assert.deepEqual(result, []);
});

test('WIP-INTENT: scanWipIntendedSlugs skips files with no _meta.slug', () => {
  const tmpDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'wip-test-'));
  fs.writeFileSync(path.join(tmpDir, 'no-intent.json'), JSON.stringify({ foo: 'bar' }));
  fs.writeFileSync(path.join(tmpDir, 'has-intent.json'), JSON.stringify({ _meta: { slug: 'my-slug' } }));
  const result = scanWipIntendedSlugs(tmpDir);
  assert.deepEqual(result.map(r => r.slug), ['my-slug']);
  fs.rmSync(tmpDir, { recursive: true });
});

test('WIP-COLLISION: a wip/ slug matching an existing page is a collision', () => {
  const result = findWipSlugCollisions([{ file: 'x.json', slug: 'taken' }], ['taken', 'other']);
  assert.equal(result.length, 1);
  assert.equal(result[0].collidesWith, 'pages/');
});

test('WIP-COLLISION: a wip/ slug matching only a nodes.json placeholder (no page yet) is NOT a collision', () => {
  // This is the real fixture's actual shape: wip/silent-god.json declares
  // "vxg-thread-round-5", which exists in nodes.json as its own placeholder
  // with no page yet — the expected linkage, not a conflict.
  const result = findWipSlugCollisions([{ file: 'silent-god.json', slug: 'vxg-thread-round-5' }], ['some-other-page']);
  assert.deepEqual(result, []);
});

test('WIP-DUPLICATE-INTENT: two wip/ files declaring the same slug are both reported', () => {
  const result = findDuplicateWipIntents([
    { file: 'a.json', slug: 'shared' },
    { file: 'b.json', slug: 'shared' },
    { file: 'c.json', slug: 'unique' },
  ]);
  assert.equal(result.length, 1);
  assert.equal(result[0].slug, 'shared');
  assert.deepEqual(result[0].files.sort(), ['a.json', 'b.json']);
});

test('LANG-FAB: standalone widget refreshes page-aware language coverage before using stale index cache', () => {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  const globalCheck = source.indexOf('window.VEX_SUPPORTED_LANGS');
  const cacheRead   = source.indexOf('localStorage.getItem(LS_DATA)');
  const requestOpen = source.indexOf("req.open('GET', INDEX_URL, true)");

  assert.ok(globalCheck >= 0, 'standalone widget must honor build-time supported lang globals');
  assert.ok(cacheRead >= 0 && requestOpen >= 0, 'widget must still have cache and network paths');
  assert.ok(globalCheck < cacheRead, 'build-time globals must bypass stale localStorage');
  assert.ok(cacheRead < requestOpen, 'cached page-aware langs should be available as fetch fallback');
  assert.match(source, /data\.pageLanguageMap && slug \? data\.pageLanguageMap\[slug\] : null/,
    'standalone fallback must resolve the current slug through pageLanguageMap');
  assert.match(source, /pageCoverage\.completeLangs/,
    'standalone fallback must consume page-local completeLangs');
  assert.match(source, /if \(data\.pageLanguageMap\) return \[LANG_DEFAULT\]/,
    'a modern unmapped surface must fail closed to English rather than inherit the site-wide union');
  assert.match(source, /data\.supportedLangs && data\.supportedLangs\.length/,
    'site-wide supportedLangs remains legacy compatibility fallback only when pageLanguageMap is absent');
  assert.equal(source.indexOf('onReady(cached.supportedLangs)'), -1,
    'cached site-wide supportedLangs must not short-circuit page-aware resolution');
});

test('LANG-FAB: hand-authored pages do not own supported language data', () => {
  const offenders = fs.readdirSync(PAGES_DIR)
    .filter(file => file.endsWith('.html'))
    .filter(file => {
      const html = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
      return /window\.VEX_SUPPORTED_LANGS\s*=/.test(html);
    });

  assert.deepEqual(offenders, [], 'supportedLangs belongs in data/index.json and generated dist scripts, not page HTML');
});

test('LANG-FAB: victor methodology page uses generated script as language context', () => {
  const html = fs.readFileSync(path.join(PAGES_DIR, 'victor-methodology-presentation.html'), 'utf8');

  assert.ok(html.includes('../dist/vextreme-victor-methodology-presentation.js'), 'page must load its generated God Script');
  assert.equal(/window\.VEX_SUPPORTED_LANGS\s*=/.test(html), false, 'page must not inline supported languages');
  assert.equal(/<script[^>]+widgets\/fab-lang\.js/.test(html), false, 'page must not bypass the generated language bundle');
});

// loadSortLangs — pulls the real LANG_NAMES map and sortLangs() function out
// of the widget source and evaluates them directly, instead of a brittle
// text-position check, so this test actually exercises the sort behavior
// rather than just confirming certain strings appear in a certain order.
function loadSortLangs() {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  const namesMatch = source.match(/var LANG_NAMES = \{[\s\S]*?\n  \};/);
  const sortMatch  = source.match(/function sortLangs\([\s\S]*?\n  \}/);
  assert.ok(namesMatch, 'LANG_NAMES map must exist in widgets/fab-lang.js');
  assert.ok(sortMatch, 'sortLangs() must exist in widgets/fab-lang.js');
  const fn = new Function(
    'LANG_DEFAULT',
    namesMatch[0].replace('var LANG_NAMES', 'var LANG_NAMES') + '\n' +
    sortMatch[0] + '\nreturn sortLangs;'
  );
  return fn('en');
}

test('LANG-FAB: sortLangs pins English first regardless of input order', () => {
  const sortLangs = loadSortLangs();
  // Chinese sorts before Japanese alphabetically by display name (C < J).
  assert.deepEqual(sortLangs(['zh', 'ja', 'en']), ['en', 'zh', 'ja']);
  assert.deepEqual(sortLangs(['en', 'ja', 'zh']), ['en', 'zh', 'ja']);
});

test('LANG-FAB: sortLangs orders non-English languages alphabetically by display name', () => {
  const sortLangs = loadSortLangs();
  // Chinese, Japanese, Korean — alphabetical by name puts zh before ja before ko,
  // not code order (ja, ko, zh) and not input order.
  assert.deepEqual(sortLangs(['ko', 'ja', 'zh', 'en']), ['en', 'zh', 'ja', 'ko']);
});

test('LANG-FAB: sortLangs still sorts alphabetically by name when English is absent from the list', () => {
  const sortLangs = loadSortLangs();
  assert.deepEqual(sortLangs(['zh', 'ja']), ['zh', 'ja']);
});

test('LANG-FAB: wheel clips to a partial peek when languages exceed the visible cap', () => {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  assert.ok(/var WHEEL_VISIBLE_ITEMS\s*=\s*\d+/.test(source), 'must declare a visible-items cap');
  assert.ok(/var WHEEL_PEEK_FRACTION\s*=\s*[\d.]+/.test(source), 'must declare a peek fraction for the clipped trailing item');
  assert.ok(source.includes('wheel.style.height'), 'wheel height must be computed per mount, not fixed in CSS, so it can clip to a peek');
  assert.ok(!/#vex-lang-wheel \{[^}]*height:\s*\d+px/.test(source), 'wheel height must not be hardcoded in CSS once it is computed per instance');
});

// loadComputeLangSearch — pulls the real, pure computeLangSearch() out of the
// widget source and evaluates it directly (same technique as loadSortLangs
// above), so the URL-sharing logic is actually exercised rather than only
// text-matched.
function loadComputeLangSearch() {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  const paramMatch = source.match(/var URL_LANG_PARAM = '[^']+';/);
  const fnMatch    = source.match(/function computeLangSearch\([\s\S]*?\n  \}/);
  assert.ok(paramMatch, 'URL_LANG_PARAM must exist in widgets/fab-lang.js');
  assert.ok(fnMatch, 'computeLangSearch() must exist in widgets/fab-lang.js');
  const fn = new Function(
    'LANG_DEFAULT',
    paramMatch[0] + '\n' + fnMatch[0] + '\nreturn computeLangSearch;'
  );
  return fn('en');
}

test('LANG-FAB: computeLangSearch omits ?lang= for the default language, for a clean shareable URL', () => {
  const computeLangSearch = loadComputeLangSearch();
  assert.equal(computeLangSearch('', 'en'), '');
  assert.equal(computeLangSearch('?lang=zh', 'en'), '');
});

test('LANG-FAB: computeLangSearch sets ?lang= explicitly for any non-default language', () => {
  const computeLangSearch = loadComputeLangSearch();
  assert.equal(computeLangSearch('', 'zh'), 'lang=zh');
  assert.equal(computeLangSearch('?lang=en', 'ja'), 'lang=ja');
});

test('LANG-FAB: computeLangSearch preserves unrelated query params', () => {
  const computeLangSearch = loadComputeLangSearch();
  const result = computeLangSearch('?utm_source=share&foo=bar', 'zh');
  const params = new URLSearchParams(result);
  assert.equal(params.get('lang'), 'zh');
  assert.equal(params.get('utm_source'), 'share');
  assert.equal(params.get('foo'), 'bar');
});

test('LANG-FAB: a URL ?lang= param wins over the stored localStorage preference on load', () => {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  const urlLangCheck  = source.indexOf('var urlLang = getUrlLang();');
  const savedLangUse  = source.indexOf('if (langs.indexOf(savedLang) < 0) savedLang = langs[0];');
  assert.ok(urlLangCheck >= 0, 'mount() must check the URL for an explicit language override');
  assert.ok(urlLangCheck < savedLangUse, 'the URL override must be applied before the final savedLang is locked in');
});

test('LANG-FAB: selecting a language from the wheel updates the URL immediately', () => {
  const source = fs.readFileSync(FAB_IN, 'utf8');
  const selectStart = source.indexOf('function selectLanguage(lang, options) {');
  const selectEnd = source.indexOf('function setSupportedLangs(nextLangs, preferredLang, options) {', selectStart);
  assert.ok(selectStart >= 0 && selectEnd > selectStart, 'shared selectLanguage() transition owner must exist');
  const selectLanguage = source.slice(selectStart, selectEnd);
  assert.ok(selectLanguage.includes('syncUrlLang(lang);'), 'shared language transition must synchronize the URL');

  const clickHandler = source.match(/item\.addEventListener\('click', function \(\) \{[\s\S]*?\n\s*\}\);/);
  assert.ok(clickHandler, 'wheel item click handler must exist');
  assert.ok(
    clickHandler[0].includes("selectLanguage(lang, { persist: true, source: 'fab' });"),
    'wheel clicks must delegate to the shared language transition that synchronizes URL, persistence, and page state'
  );
});

// [VXG RealForever]
