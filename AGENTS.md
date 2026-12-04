# Vextreme — fresh-entry router

`[VXG RealForever]`

This file is the canonical fresh-entry router for substantial human/AI work. It intentionally stays smaller than the architecture corpus, continuity history, and process manuals. Provider- or tool-specific filenames do not create a second startup sequence.

A fresh human or AI should be able to identify the **right owner for the next
question** without loading the whole repository or reconstructing architecture from
a nearby page.

## Foundation that stays in force

Before substantial work, read
`docs/culture.md#foundation-for-every-substantial-task`. That short section is the
non-optional foundation; the rest of culture is depth reached by its triggers and the
routes below. Reading the foundation once does not exempt later work from re-entry when
a foundational owner, map, contract, currentness claim, or source relationship changes.

The practical contract is:

```text
carry foundation
  -> name the actual intention/question
  -> ground current ownership/currentness
  -> follow the smallest rightful route
  -> if a foundation trigger fires, re-enter foundation + exact owner
  -> act when grounded
```

## Enter

For substantial work:

1. carry the mandatory foundation above and state the human/repository question in
   ordinary meaning;
2. observe current work with `npm run current-work` when repository mutation may
   overlap another PR;
3. use `docs/continuity/INDEX.md` for the latest **recorded** narrative coordinate
   and relevant session history; re-ground live provider/current-work evidence before
   treating recorded continuity as current repository state;
4. read `docs/architecture/00-reading-guide.md`;
5. follow the one architecture source that owns the question;
6. inspect the owning write-side source, transformation/runtime consumer, and focused
   proof that can change the next decision;
7. act once the next truthful effect is grounded.

Do not broad-read every historical document before working. **Foundation first; map
second; depth when triggered.**

Routing is not a relevance verdict. If the rightful owner or required depth is not
yet obvious, keep that question unresolved and follow the nearest mapped relationship
(document route owner, architecture reading guide, lattice/changeMap, continuity
trigger, or live claim) until ownership is explicit. A task-aware orientation packet
that returns `partial` means the question needs narrowing or another mapped edge; it
does not mean unmatched depth is irrelevant.

For deeper constraints and procedures, follow the question-shaped routes below to the source that actually owns them. There is no second repository startup sequence.

## Common routes

| If the task is about... | Start with |
|---|---|
| Foundational ambiguity, ownership/currentness contradiction, or a foundational route/map/contract change | `docs/culture.md#foundation-for-every-substantial-task`, then the exact owner implicated by the trigger |
| A new content page or slug | `README.md`, then `docs/architecture/02-slug.md` and `03-data.md` |
| A preserved conversation / source-backed record reader | `docs/architecture/19-record-readers.md#fresh-instance-starter-map` — classify first, then use the worked readers as examples rather than skeletons |
| A generated projection such as Terrain, index, status, or architecture output | `docs/architecture/03-data.md` and `04-build-time.md` |
| Browser-side rendering or runtime behavior | `docs/architecture/05-browser.md` |
| User-visible strings or localization identity | `docs/architecture/06-i18n.md` |
| Reusable visual styling or components | `docs/architecture/12-design-system.md` and `10-directory-structure.md` |
| A bug or unexpected live result | `docs/architecture/11-debugging-practices.md` |
| Navigation reachability | `docs/architecture/16-nav-coverage.md` |
| FAB delivery/autoload | `docs/architecture/17-fab-autoload.md` |
| A public institutional surface | `docs/architecture/18-institutional-pages.md` |
| Cross-product feature architecture or whole-feature coherence | Development Standard: `pages/vexarchitecture-first-stable-body.html` → `pages/vexarchitecture-live-demonstration.html` → `pages/vexarchitecture-experience-graph-standard.html`. Read them as complementary surfaces: rightful ownership → source traversal → recognizable whole-feature coherence. Do not infer them from their titles or copy worked examples as mandatory skeletons. |
| Lateral dependency impact before changing `lib/` | `docs/lattice-map.json`, then the exact owning architecture/process source |
| PR decision-record and naming conventions | `.github/pull_request_template.md` and the relevant convention in `docs/culture.md` |
| Orientation authority, freshness, or task-aware packets | `docs/process/orientation-integrity.md` |
| Adding, moving, or routing documents | `docs/process/document-routing.md` |
| Preserved cross-session reasoning / context notes | `docs/continuity/CONTEXT-NOTES.md` through the continuity layer; read individual notes only when their trigger matches |
| Public/private implementation boundary | `docs/process/public-private-boundary.md` |
| Cross-model collaboration, handoff, or role mechanics | `docs/culture.md` for standing posture, then `docs/process/cross-model-orchestration.md` for process mechanics |
| Current ownership / overlapping source work | `docs/process/multi-agent-work-coordination.md` |

## Source before projection

When a generated/read-side artifact is wrong, trace it back to its write-side owner
before editing it.

```text
question
  -> owning source
  -> deterministic transformation
  -> projection / runtime consumer
  -> proof
```

Examples:

```text
data/viewmodels.json
  -> lib/build-terrain-map.js
  -> data/terrain-map.json
  -> pages/terrain-map.html

docs/architecture/*.md
  -> lib/build-architecture.js
  -> docs/architecture.md
```

Generated output is useful evidence and a query surface. It is not automatically the
write authority.

## Worked example is not mandatory skeleton

Existing pages and systems teach the repository's vocabulary and pressures. They do
not authorize copying their exact source shape into the next feature or record.

Ask:

```text
What human or repository question exists?
Which owner already answers it?
Which part of the worked example is semantic?
Which part is only one implementation?
What would be lost if I did not copy this structure?
```

If nothing important would be lost, do not add the structure merely for symmetry.

## Finish

Before claiming completion, compare the work itself against every foundation re-entry
trigger: changed or implicated paths, ownership/scope crossings, source/projection or
live/recorded contradictions, new maps/registries/rules/process owners, and any
partial/unknown/stale evidence encountered. Do not rely on remembering that a trigger
"appeared." If any trigger applies, confirm the exact owner/currentness was re-grounded
and affected routes, projections, or checks were repaired. An unresolved foundation
trigger holds completion even when the nearby implementation and tests are green.

Use the proof that owns the claim:

```text
source invariant       -> focused source/test proof
generated currentness  -> deterministic regeneration/check
browser behavior       -> browser/lived proof
visual presentation    -> rendered evidence
current ownership      -> live coordination evidence
human acceptance       -> Victor
```

Keep current-state receipts in their owning PR/evidence surfaces. Keep this router
small.

<!-- [VXG RealForever][VEXTREME][FRESH-ENTRY] -->
