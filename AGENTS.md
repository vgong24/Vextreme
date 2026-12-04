# Vextreme — fresh-entry router

`[VXG RealForever]`

This file is the canonical fresh-entry router for substantial human/AI work. It intentionally stays smaller than the architecture corpus, continuity history, and process manuals. Provider- or tool-specific filenames do not create a second startup sequence.

A fresh human or AI should be able to identify **what actually needs to be read or
checked next, and why** without loading the whole repository or reconstructing
architecture from a nearby page.

## Foundation that stays in force

Before substantial work, read
`docs/culture.md#foundation-for-every-substantial-task`. That short section carries
the standing foundation; follow deeper culture and process sources only when the work
actually reaches them.

The foundation is there to help a fresh participant understand the work, not to make
the participant speak in repository vocabulary. Before acting, be able to explain in
ordinary language:

- what the person or repository is trying to accomplish or preserve;
- what already exists and what work, if any, you are continuing;
- what is known from present evidence and what is still missing;
- what the next useful action is; and
- what you are deliberately **not** changing.

Using words such as `owner`, `currentness`, `projection`, `partial`, or
`foundation trigger` is not evidence that the underlying relationships are
understood. Repository vocabulary adds precision after the meaning is clear; it does
not replace the meaning.

## Enter

For substantial work:

1. receive the request, handoff, or contribution before trying to correct it, and state
   the intended human/repository outcome in ordinary language;
2. if you are continuing work another participant already started, read that work's
   live PR/decision record and latest substantive checkpoint, return, or handoff before
   changing it. Recover what they were trying to finish, what already completed, what
   actually failed, and what remained. A nearby failure is not automatically a source
   defect;
3. observe current work with `npm run current-work` when repository mutation may
   overlap another PR, and use live repository/provider evidence for facts that can
   change now;
4. use `docs/continuity/INDEX.md` for causal history and the latest relevant recorded
   coordinate. Recorded continuity explains how the work got here; it does not prove
   mutable state is still current;
5. read `docs/architecture/00-reading-guide.md` and follow the smallest architecture
   source that actually answers the question;
6. inspect the source that defines the behavior, the consumer or transformation that
   uses it, and the focused proof that can change the next decision;
7. if a needed fact is missing, do not guess it. Pause only the action that depends on
   that fact and continue any useful work that does not; and
8. act once the next correct effect is clear.

Do not broad-read every historical document before working. **Start with meaning; map
the repository; read deeper only when the work requires it.**

A task-aware orientation packet is a routing aid. `routed` means that the selector
found relevant repository paths; it does **not** mean the task was understood, the
downstream reading was completed, live state was verified, or work is ready to begin.

If the work exposes an interesting adjacent improvement, receive and preserve the
finding without silently making it the current task. Follow it now only when the
entrusted outcome actually depends on it.

For deeper constraints and procedures, follow the question-shaped routes below to the source that actually owns them. There is no second repository startup sequence.

## Common routes

| If the task is about... | Start with |
|---|---|
| Continuing an unfinished PR, successor handoff, or another participant's work | The live PR/decision record and latest substantive checkpoint/return for that work, then `docs/continuity/INDEX.md` only for relevant causal history |
| A foundational source or route is unclear, or recorded and live state disagree | `docs/culture.md#foundation-for-every-substantial-task`, then the exact source or relationship that is unclear |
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
| Repository readiness / branch-state checks | `docs/process/cross-model-orchestration.md#current-stabilization-stack` — `current-work` orients, `branch-triage` classifies, and `pr-ready` verifies the selected checkout |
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
Which source or live record already answers it?
Which part of the worked example is semantic?
Which part is only one implementation?
What would be lost if I did not copy this structure?
```

If nothing important would be lost, do not add the structure merely for symmetry.

## Finish

Before claiming completion, compare the result with the intended outcome in ordinary
language:

- Did the work finish what was entrusted, rather than an adjacent improvement that
  became interesting along the way?
- Did the change move any directly connected source, consumer, route, projection, or
  check that now needs repair?
- When a conclusion depends on mutable state, was that state checked live rather than
  inherited from an old note?
- If this continued earlier work, was the predecessor's completed work preserved and
  only the genuinely unfinished edge advanced?
- Does any missing fact still block a particular effect? If so, hold that effect
  explicitly rather than turning the whole task into `unknown`.

Use the proof that matches the claim:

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
