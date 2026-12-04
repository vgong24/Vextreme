# Orientation Integrity

**Anchor:** `[VXG RealForever]`

**Status:** accepted orientation process contract. The original Orientation Integrity
`0/4` audit is preserved below as dated formation evidence, not as current route truth.

**Currentness:** resolve present routing from `AGENTS.md`,
`config/orientation-maps.json`, `docs/architecture/00-reading-guide.md`, live
coordination evidence, and the health checks named by those sources. The 2026-07-12
audit baseline remains useful provenance for why the later map/check layers exist.

**Scope:** public Vextreme onboarding and orientation only

## Purpose

Orientation Integrity answers a question that no single existing map answers:

> Given a question, which repository map should a fresh human or AI read, what
> authority and freshness does that map carry, what does it exclude, and how can
> the answer be traced back to its sources, decisions, evidence, and known gaps?

This is a routing contract, not a new source of product truth. It does not replace
`AGENTS.md`, culture, continuity, architecture, the lattice, status registries,
pull requests, or live work claims. It describes how to choose among them without
silently promoting history, proposals, generated projections, private references,
or missing live state into current authority.

The working principle is:

> **Curiosity chooses the next question. Integrity constrains the sources,
> authority, freshness, visibility, and scope of the answer. Traversal preserves
> how the understanding was formed.**

### Meaning before routing vocabulary

A mechanically valid route can still be misunderstood. Before treating map vocabulary as
an answer, reconstruct the task in ordinary language: what is being attempted, what already
exists, what prior work is being continued, what is uncertain, and what action actually
depends on that uncertainty.

Repository terms such as `authority`, `freshness`, `owner`, `projection`,
`partial`, and `unknown` are precision labels after that relationship is understood.
Repeating the labels is not evidence of understanding.

The task-aware selector's `routed` status means a relevant route was found. It does not
mean the returned sources were read, the human intention was recovered, live facts were
verified, or the participant is ready to act. A fresh companion continuing inherited work
must recover that work's decision record and latest substantive checkpoint before treating
the live diff as a complete explanation of the trajectory.

## Authority and freshness order

For claims about current repository state, use this order:

```text
live main + validated open-PR claims + present environment evidence
  > current continuity index
  > newest active session
  > accepted architecture and process sources
  > generated projections
  > context notes and historical records
  > external or task-specific handoff snapshots
```

The order is question-sensitive. An accepted architecture source remains the
authority for a design constraint even when a live PR exists; the live PR is the
authority for whether that source is currently being changed. A generated file can
be the fastest query surface without becoming its own write-side authority.

Every current-state answer should make these fields explicit in prose or data:

- `answeredAt`
- `observedFrom`
- `authorityState`
- `freshnessState`
- `status`
- `knownGaps`
- `liveVerificationRequired`
- `permissionEnvelope`, when work may continue beyond one PR
- `workWindow`, when several relational PRs are intentionally in flight
- `supersededBy`, when applicable
- `nextSafeAction`

## Status vocabulary

Statuses may be combined; they must not be collapsed into a single optimistic word.

| Status | Meaning |
|---|---|
| `observed` | Directly seen in the named checkout, command output, render, or live service at the stated time. |
| `generated` | A read-side projection produced from other sources; never the independent write authority. |
| `accepted` | Merged or otherwise explicitly adopted repository policy, architecture, or source truth. |
| `proposed` | Preserved design or candidate direction without implementation or standing-practice authority. |
| `historical` | Correct for a prior state or useful for reasoning history; not a current-state claim by itself. |
| `partial` | Intentionally or accidentally incomplete coverage; exclusions must be named. |
| `private-reference` | A public-safe statement that a bounded private capability or boundary exists; no private mechanics or state may be exposed. |
| `unknown` | Evidence is unavailable or insufficient. Unknown never means absent, idle, available, safe, or authorized. |

Capability discovery is not execution authority. A work claim is coordination
visibility only. A merge is repository-state evidence only. Neither proves human
acceptance, implementation permission, disclosure permission, or external-effect
authority. A separate Victor-authorized work window may grant bounded continuation
permission without changing those claim semantics.

## Cold-start front doors

The current front doors form a layered route rather than one monolith.

| Front door | Questions answered | Status | Does not answer | Health / freshness |
|---|---|---|---|---|
| `AGENTS.md` | What must be read first? Which hard constraints and commands govern entry? | `accepted`, `partial` | Live PR ownership, full current architecture, or task-specific implementation depth | Some pointers are checked by `lib/check-map-bindings.js`; the entire route is not mechanically bound. |
| `docs/culture.md` | How should ambiguity, maps, generated artifacts, verification, continuity, and handoff be interpreted? | `accepted` | Current state or path ownership | Human/PR review; no corpus-level route check. |
| `docs/continuity/INDEX.md` | What is the current narrative snapshot, open work, active batch, and latest session coordinate? | `accepted`, `partial` | Live PR claims or accepted technical design by itself | Batch/context bindings via `lib/check-map-bindings.js`; narrative lag is reported by `lib/check-continuity-lag.js`. |
| Newest active session file | What changed most recently, why, and with which assumptions? | `accepted`, `historical` | The complete current state after later merges or open PRs | Filename/range/latest-session binding is checked; content accuracy remains review-dependent. |
| `config/work-coordination.json` + open PR claim blocks | Which participants, work windows, dependencies, and bounded paths have visible active/waiting/review claims? | `accepted`, `observed`, `partial` | Actual availability, authenticated identity, implementation authority, or unclaimed PR ownership | `lib/work-coordination.js`, tests, leases, and `npm run current-work`; live GitHub access is required. |
| `docs/architecture/00-reading-guide.md` | Which architecture source should be read and in what conceptual order? | `accepted`, `partial` | Current work or current system state | No guide/source/projection parity check exists at this audit point. |
| Task-relevant `docs/architecture/*.md` | What accepted design constraints govern the task? | `accepted` | Live implementation status or open ownership | Source review and subsystem tests; corpus reachability is currently incomplete. |
| `docs/architecture.md` | What does the assembled architecture projection contain? | `generated`, `partial` | Whether it is fresh unless checked against all sources | Built by `lib/build-architecture.js`; no parity check currently runs. |
| `docs/Readme.md` | How did the v1 Squarespace system work? | `historical` | Active v2 state or current work | No dedicated freshness check; cold start labels it lower priority. |

Two wording conflicts are observable today and must be treated as routing defects,
not interpreted away:

1. `AGENTS.md` owns the repository entry order. `INDEX.md` is the continuity entry
   reached from that route and no longer claims the total repository startup order.
2. `INDEX.md` links `docs/README.md`, but the tracked filename is
   `docs/Readme.md`. That path works only on case-insensitive filesystems.

Before generating a bounded task packet, use `docs/process/task-aware-orientation-packets.md`. Interpret its deterministic result through `docs/process/orientation-integrity-evaluation.md`; neither document replaces this source's authority/freshness distinctions.

## Question-to-map routing

| Question class | Begin with | Expand deliberately to | Known exclusion or gap |
|---|---|---|---|
| Has a foundational boundary changed or become unclear? | `docs/culture.md#foundation-for-every-substantial-task` | Re-enter the exact owner/map/architecture/process source implicated by the trigger | Prior orientation is not permanent clearance. `partial`, unknown, contradiction, or stale currentness holds the dependent effect until re-grounded. |
| What is happening now? | `npm run current-work` and validated open-PR claims | `docs/continuity/INDEX.md`, then the newest session | The command does not fetch. Unavailable GitHub state means ownership is `unknown`. |
| Why did the system move? | The relevant merged PR decision record | Session narrative, culture, lesson registry | A diff shows what, not why. An open PR body is not accepted history. |
| Which architecture governs this task? | `docs/architecture/00-reading-guide.md` | One task-relevant source chapter | The guide routes numbered sources 00–19; it does not replace live implementation/currentness evidence. |
| Which Development Standard surface answers this feature? | Development Standard route from `AGENTS.md` or orientation question `development-standard` | Builder Field Guide → Live Demonstration → Experience Graph, stopping at the smallest surface that answers the question | The Experience Graph remains a stacked candidate until #616 is accepted; worked examples are witnesses, not templates. |
| Is the architecture projection current? | Architecture source listing + `lib/build-architecture.js` | `docs/architecture.md` | No current health check proves parity. |
| What else moves if this file changes? | `docs/lattice-map.json` | Follow `changeMap`, `reads`, `writes`, `loadedBy`, and tests until the circuit closes | Coverage is partial and file-level. |
| Where does this function/global/value originate? | Lattice when covered, then targeted `rg` and tests | Relevant build/runtime sources | Function/value reverse traversal is the unbuilt `pe-014`; broad grep is still sometimes required. |
| What debt, enhancement, or open question exists? | `data/status/open-discussions.json`, `tech-debt.json`, or `planned-enhancements.json` | `data/status.json` for generated rollup and the Ecosystem Hub for projection | Generated counts do not replace source items; some narrative open work remains in `INDEX.md`. |
| Is a page wired, reachable, or healthy? | `node lib/audit-pages.js`, `node lib/audit-nav.js`, or `data/page-health.json` according to the question | Source builders/tests and the page only when a real case requires it | “Wired,” “reachable,” and “healthy” are different claims. Do not bulk-read pages for orientation. |
| What reusable failure knowledge exists? | `config/lessons/*.json` | `data/lessons.json` and Ecosystem Hub projection | Lessons are lookup material, not mandatory cold-start context. |
| Is preserved reasoning adopted? | `docs/continuity/CONTEXT-NOTES.md` | Read a note only when its `Use When` trigger matches | Context is not architecture, queue state, or implementation authorization until promoted by PR. |
| What can this machine/session do? | Present command evidence plus the limited environment facts in `current-work` | `docs/process/environment-health-design.md` | Environment Health is `proposed`; no complete command exists. Missing capability never frees a path. |
| What is public versus private? | `docs/process/public-private-boundary.md` | Public-safe interface/proof sources | Private algorithms, counts, roadmap state, client data, credentials, and implementation details remain out of scope. |
| Which private capability could later converge? | Public/private boundary plus a boundary-level capability name | Explicit Victor/Vex convergence decision | Status is `private-reference` or `unknown`; existence does not authorize copying, disclosure, or use. |

## Map-family inventory

| Map family | Sources and projections | Status | Forward route present? | Reverse route present? | Drift protection | Explicit limitation |
|---|---|---|---|---|---|---|
| Cold-start routing | `AGENTS.md` | `accepted`, `partial` | Yes, to culture, continuity, coordination, architecture, Development Standard, and task-specific owners | No generated “why this route” index | Partial pointer checks plus cold-review pressure | The router can still drift if a subordinate owner changes without its route/currentness checks following. |
| Culture | `docs/culture.md` | `accepted` | Yes, from mandatory foundation/re-entry triggers to selected process/architecture owners | Prose cross-links plus generated orientation question/trigger routes | Orientation evaluation + review | Doctrine is not current state; reading it once is not permanent clearance after a foundational trigger fires. |
| Continuity | `INDEX.md`, batch files | `accepted`, `historical`, `partial` | Yes, index to active batch/session | Partial, through previous-session links and PR references | Map bindings + continuity-lag report | Narrative freshness cannot be inferred from green structural checks alone. |
| Work coordination | participant registry + open PR claim blocks; `current-work` projection | `accepted`, `observed`, `partial` | Yes, participant/window/claim to PR/path | PR disappears from live set when closed; durable historical reverse route depends on PR history | Claim, window-cap, ordered-overlap, and lease validation | No visible claim means availability `unknown`; legacy/unclaimed PRs remain warnings. |
| Architecture corpus | reading guide + source chapters + generated blueprint | `accepted`, `generated`, `partial` | Present for numbered sources 00–19 through the question/trigger table | Source-to-projection transform and guide/source/projection parity are checked; symbol/value reverse lookup remains incomplete | `node lib/check-architecture-integrity.js` | Corpus routing/currentness is mechanically checked; full symbol/runtime-value lineage remains outside this map. |
| Development Standard | Builder Field Guide + Live Demonstration + Experience Graph | `accepted`, `proposed`, `partial` | Yes, from AGENTS and the generated orientation map to the three ordered surfaces | Reverse route returns to cold-start and architecture through generated map edges | Three focused VexArchitecture tests + orientation evaluation | Builder/Live are accepted; Experience Graph is the stacked #616 candidate. No surface is runtime/product truth or a mandatory implementation template. |
| Context notes | `CONTEXT-NOTES.md` + note files | `proposed`, `historical`, `partial` | Registry carries `Use When` and conversion path | Bidirectional registry/file binding | `check-map-bindings` | Preserved reasoning is not adopted work. |
| File lattice | `docs/lattice-map.json` + generated in-file headers | `accepted`, `partial` | Reads/writes/loadedBy/changeMap | Reciprocal edges and generated headers | Header drift and lattice-edge checks | 61 mapped nodes; status reports 52 of 67 eligible files (78% coverage). File-level, not full symbol/value lineage. |
| Terrain | lattice/status/screenshots → `data/terrain-map.json` → Terrain page | `generated`, `partial` | Source/build/projection/consumer chain | UI cross-references and lattice edges | Builder tests plus lattice checks | A navigable projection, not source truth or complete repository coverage. |
| Status queues | `data/status/*.json` → `data/status.json` | `accepted`, `generated` | Source items to rollup/Hub | Item IDs route back to authored sources | Builder tests; selected domain checks | A status item can be open without being selected or authorized. |
| Page health/navigation | page/build/config sources → audits and `data/page-health.json` | `generated`, `partial` | Yes, from sources to health projection | Per-page evidence/gaps route to contributing facts | Builder/projection tests | Health, reachability, identity, FAB delivery, and placement remain separate axes. |
| Lessons | `config/lessons/*.json` → `data/lessons.json` → Ecosystem Hub | `accepted`, `historical`, `generated` | Yes | IDs and related PRs provide partial return paths | Builder tests | Lookup archive, not a live queue. |
| Environment capability | `docs/process/environment-health-design.md` | `proposed` | Design names future inputs/output | None implemented | Future tests specified only | No command currently answers the whole environment question. |
| Public/private boundary | `docs/process/public-private-boundary.md` | `accepted`, `partial` | Public proof to boundary decision | Conceptual references only | Review and readiness boundaries in each repo | Public orientation must not make private state globally readable. |
| v1 history | `docs/Readme.md`, v1 data/runtime files | `historical` | Yes for v1 loader concepts | Manual file responsibility table | Legacy tests/checks only | Must not be used as the active v2 source without task-specific evidence. |
| Private process capabilities | Public-safe boundary-level references only | `private-reference`, `unknown` | Only through explicit convergence decisions | No public reverse traversal into private implementation | Public/private review boundary | No private source path, algorithm, count, active state, or authority belongs in this map. |

## What reverse traversal means here

Reverse traversal is not a backlink pasted into every document. Author each
relationship once, then generate the inverse where a deterministic inverse exists.

The target route is:

```text
question
  -> selected map
  -> authoritative source
  -> transformation
  -> generated projection
  -> consumer
  -> test / evidence / gap
```

with a return path:

```text
answer, file, runtime value, or process state
  <- consumer
  <- projection
  <- transformation
  <- source
  <- decision and evidence
```

Not every semantic judgment can be inferred mechanically. When the inverse is
unknown, the map must return `unknown` or a bounded next query rather than inventing
an edge.

## Audit findings at the row `0/4` baseline

These are dated observations, not standing counters.

### 1. Architecture had a three-surface integrity gap — historical baseline, repaired

At the row `0/4` baseline, later architecture chapters could exist without matching
reading-guide reachability or generated-projection parity. That observation motivated
Orientation Integrity `1/4`.

Current accepted state is different:

- `docs/architecture/00-reading-guide.md` routes numbered sources `00` through `19`
  exactly once and names the question/trigger that makes each source required;
- `lib/build-architecture.js` remains the deterministic source-to-projection transform;
- `lib/check-architecture-integrity.js` checks guide/source/projection parity and is
  the architecture map's current health check;
- symbol/value reverse traversal remains a separately named limitation rather than a
  reason to broad-read the architecture corpus.

The old gap below is provenance for the repair, not a current routing limitation.

### 2. A stale checkout can allocate an already-owned continuity coordinate

During this audit, public `main` already tracked Session 034 as the accepted
multi-agent coordination session. A stale local checkout independently held an
untracked file at that same path, while open PR #128 also changed Session 034,
`INDEX.md`, and generated artifacts. The old checkout could not perceive the newer
coordinate and PR #128 had no machine-readable claim.

This is evidence for all of the following rules:

- never allocate a session number from stale local `main`;
- preserve dirty user work and re-ground in an isolated checkout;
- live open-PR paths matter even when a PR has no valid claim;
- a warning is not ownership data, but it is not permission to overlap;
- continuity reconciliation must use the next available coordinate after current
  main and open work are re-read.

This row does not repair, rebase, close, or reinterpret PR #128.

### 3. Live claim policy correctly outranks a stale task packet

The first draft claim opened for this row used authority flags from its incoming
task packet. `npm run current-work` rejected it because merged policy requires
`coordinationOnly: true` and `implementationAuthority: false`. The claim was
corrected before this file was created, and the next live check reported healthy.

The claim remains visibility only. Victor’s task authorization is a separate input.
This is a worked example of the authority/freshness order functioning as intended.

### 4. Current checks are strong inside their declared domains

At the audit baseline:

- `lib/check-map-bindings.js --json` reported clean context-note and continuity bindings;
- `lib/check-lattice-edges.js` checked 377 edges, skipped 153 non-path/template edges, and reported clean;
- `lib/build-lattice-headers.js --check` reported 52 unchanged eligible headers and 9 non-applicable nodes;
- the lattice source contained 61 nodes and the Terrain projection contained 61 nodes / 111 edges;
- `data/status.json` reported lattice eligibility coverage of 52 / 67 files (78%);
- `data/page-health.json` projected 39 pages, but only one as healthy.

These green results prove their named contracts. They do not prove architecture
corpus parity, narrative freshness, environment capability, function/value lineage,
page reachability, or human acceptance unless those claims are explicitly part of
the check.

## Worker and lane visibility

The public participant registry currently knows four actor references:

| Actor reference | What is known | What remains unknown without live evidence |
|---|---|---|
| `codex-windows-continuity` | Registered Codex participant with a Windows environment reference | Availability, capacity, and any private work state |
| `codex-macbook-collaborator` | Registered Codex participant with a MacBook environment reference | Availability outside its visible, leased public claim |
| `claude-code-collaborator` | Registered collaborator; environment declared per session | Current instance, availability, and ownership without a claim |
| `victor-human-operator` | Registered human authority/operator reference | Presence or a specific decision unless explicitly recorded |

At the baseline live check, PR #130 carried this row’s healthy active claim and PR
#128 remained an unclaimed open draft. The latter is `observed` work with ownership
claim state `unknown`; it is not an available path.

Public orientation may state that generalized private capabilities and parallel
private work exist. It may not expose private implementation, active roadmap detail,
protected counts, client information, credentials, or algorithms. Cross-repository
convergence requires an explicit boundary and dependency edge; shared vocabulary is
not shared authority.

## Window-scoped continuation

Victor's 2026-07-12 process refinement supersedes the audit's initial
merge-by-merge assumption. Victor establishes an epic permission envelope in an
explicit relay or the first governing PR. Vex and Codex may then shape fixed work
windows inside that envelope without asking Victor to repeat the same authorization.
Each window has one unique `windowRef` and covers four PRs, or five when the dependency
relationships remain explicit. Codex may implement and publish every row in that
window without waiting for individual predecessor merges or renewed permission.

Dependency order still governs branch bases, review deltas, merge order, feedback
propagation, and retargeting. It no longer creates mandatory idle time between
implementation rows. Each PR stays separately reviewable and carries a `windowRef`,
its exact `dependsOn` edge, and bounded paths. The machine policy permits intentional
overlap only inside one ordered window owned by the same actor, instance, and epic.

Victor can clear three or four PRs in a batch. When two or fewer claims remain, Codex
re-runs interval checks, reconciles review comments and merged ancestors, and opens a
new fixed window within the already-authorized epic. The old `windowRef` is not reused.
At most two rolling windows and seven total window claims may coexist for one actor,
instance, and epic. The interval checks occur:

- at window construction;
- before each new claim begins mutation;
- after each push and CI result;
- after an ancestor merges or receives relational review feedback;
- before refilling the queue.

Expected approval enables planning and continued development. It never changes an
open PR's status to accepted, grants merge authority, or proves human acceptance.

The live machine check is deliberately narrower than the governing contract. It
validates schema, leases, queue caps, shared window identity, open dependency cycles,
explicit `stackedOn` PR bases, rolling-window order, and path overlap. It cannot prove
Victor's authorization, exact diff coverage, separate reviewability, a completion
signal, or historical uniqueness of a `windowRef`. Those remain PR and merged-history
review questions. Unclaimed PRs render warning health and unknown ownership rather
than a healthy implication that their paths are free.

## Historical repair lineage

The original audit decomposed the repair into rows `0/4`–`4/4`. Those rows are now
realized as repository sources rather than future instructions:

1. **`0/4` — Audit and contract:** this document established authority/freshness,
   exclusions, and bounded traversal semantics.
2. **`1/4` — Architecture corpus integrity:** the numbered reading guide plus
   `lib/check-architecture-integrity.js` bind guide/source/generated parity.
3. **`2/4` — Map-of-maps and reverse reachability:**
   `config/orientation-maps.json` generates `data/orientation-map.json` with
   question/path indices and forward/reverse relationships.
4. **`3/4` — Task-aware orientation packets:**
   `lib/select-orientation-context.js` selects a bounded corridor with explicit
   exclusions and gaps. Its text matching is deliberately literal, not semantic AI
   inference.
5. **`4/4` — Evaluation and closeout:**
   `config/orientation-integrity-evaluation.json` and its generated evaluation
   exercise cold start, mandatory foundation re-entry, routing, Development Standard
   whole-feature reachability, partial results, public/private safety, and named
   environment limits.

This lineage explains why the layers exist. It is not a command to replay their
formation on a fresh entry.

## Known gaps preserved for later judgment

- Recorded continuity can lag live repository/provider state; structural continuity
  checks do not turn an old narrative snapshot into current truth.
- `current-work` is intentionally read-only and does not fetch; remote freshness may
  require a separately authorized fetch.
- Open PRs without valid claim blocks remain visible warnings with unknown ownership.
- Lattice coverage is partial, and `pe-014` function/value reverse traversal is unbuilt.
- The task-aware selector matches authored task triggers literally. A semantically
  related phrase that does not match is a `partial` routing result, not evidence that
  the unmatched depth is irrelevant; use an exact question/path or follow a named
  adjacent route. Conversely, `routed` proves only that a route matched; it does not
  prove semantic comprehension.
- Environment Health remains design-only.
- No measured token/context savings claim exists for task-aware selection.
- Private capability status is intentionally not knowable from the public map.
- Human acceptance remains unknown until Victor explicitly records it; expected
  approval is continuation posture, not accepted state.

## Stop conditions

Stop and return to Victor/Vex when:

- live claim state is unavailable, invalid, expired, or overlapping;
- a proposed route crosses the public/private boundary;
- a map would expose private mechanics, protected context, or hidden totals;
- an orientation selector begins to resemble a live AI/RAG crawler;
- a discovered process capability is treated as execution authority;
- environment availability or worker capacity would need to be inferred;
- a work window exceeds five open claims, loses its dependency order, or cannot keep
  each row separately reviewable;
- a check fails outside the bounded row and its cause is unclear;
- cleanup, reset, stash, deletion, force-push, or another user’s dirty work is implicated;
- scope expands beyond Orientation Integrity `0/4`–`4/4`.

## Historical row `0/4` completion boundary

This was the original audit boundary and is retained as formation provenance, not as
the current acceptance gate. At that baseline, a reviewer needed to use this document to:

- identify the current cold-start front doors;
- select a map from a real question without loading the full repository;
- see the authority, freshness, status, exclusions, and health check for each map;
- distinguish current, historical, proposed, generated, partial, private-reference,
  and unknown states;
- find the strongest existing forward/reverse routes and the missing ones;
- understand why architecture corpus parity was the next bounded repair at that baseline;
- preserve PR #128 and parallel private work without overlap or hidden state.

It does not claim universal repository understanding, autonomous Vex completion,
model training, live process execution, private capability exposure, or human
acceptance.

<!-- [VXG RealForever] -->
