# Task-aware orientation packets

**Status:** accepted deterministic orientation process; bounded routing evidence, not authority

## Purpose

`lib/select-orientation-context.js` turns a bounded task description into the
smallest deterministic packet supported by `data/orientation-map.json`. It is a
router, not a search engine, an understanding engine, or an authority engine.

A packet status of `routed` means only that the selector found repository routes that
match the supplied task/question/path signals. It does **not** mean the human intention
was understood, the returned sources were read to sufficient depth, live state was
verified, or work is ready to begin.

The repository-owned PUBLIC_VEXTREME provider is a sibling contract, not an
extension of that router. See `docs/process/public-orientation-provider.md` for
the pure provider-receipt adapter that composes already-collected public
current-work evidence with the accepted public-safe synthetic Process Atlas.

```bash
node lib/select-orientation-context.js \
  --task "fix a public page whose shared navigation is missing" \
  --path pages/example.html
```

Inputs may be repeated:

- `--question <question-id>` uses an exact id from the generated question index;
- `--path <repository-relative-path>` routes through registered source and
  projection boundaries;
- `--task <text>` matches authored trigger phrases literally;
- `--max-maps <n>` can tighten task-specific depth, but explicit cold-start/onboarding
  still keeps the complete entry set required by the repository; no packet expands beyond
  five maps.

## Selection contract

Every packet contains `cold-start`, `culture`, and `work-coordination`. These are the
routing baseline: repository entry, standing foundation, and live-claim verification.
When the request explicitly describes a cold start, onboarding, or a new instance, the
packet also carries `continuity` and `architecture` because the root entry itself
requires those relationships before substantial work begins.

Outside explicit cold entry, task-specific maps are ranked by exact question id,
registered path containment, and literal trigger matches. Ties resolve by map id. The
five-map cap remains a bound on automatic routing depth; adjacent depth stays available
through `nextRoutes`.

The selector does not recursively load adjacent maps. It returns forward and
reverse edges as bounded next routes so the reader can expand only when the first
packet leaves a named gap. Directory paths represent registered corpus boundaries;
use the selected map's question route or projection to choose the smallest file
inside that boundary rather than bulk-reading it.

The output distinguishes:

- `source` from `projection` reads;
- authority and freshness from selection score;
- current health checks from historical verification evidence;
- a routed answer from a partial baseline-only result;
- selected evidence from exclusions and unknowns.

## Fail-closed boundaries

The selector performs no network request, filesystem crawl, embedding, semantic
search, AI/RAG inference, or private-repository discovery. Absolute paths and `..`
traversal are rejected. A mention of SDK or private work selects only the public
boundary map; it does not reveal or infer private paths, algorithms, counts,
roadmap state, client data, credentials, worker availability, or implementation
permission.

`culture` is always present because the mandatory foundation must travel with every
substantial-work packet rather than depending on a reader to remember a follow-up link.
`work-coordination` is always present because a technically relevant source can
still be actively owned. Its claim visibility never proves availability, capacity,
authorization, review, merge order, or human acceptance.

## Reading the packet

1. Check `status` and `gaps`. `routed` means a route was found, not that orientation
   is complete. `partial` means the deterministic router lacks enough matching structure
   for the supplied signals. Neither status substitutes for explaining the task in ordinary
   language, reading the returned sources, or checking live facts that the next action
   actually depends on.
2. Follow `readOrder` in sequence and preserve each item's `source` or `projection`
   role.
3. Run only the returned `healthChecks` that apply to the current environment.
4. Use `nextRoutes` only when the selected evidence cannot answer the task.
5. Treat `boundaries` and each map's `exclusions` as part of the answer.

The packet is orientation evidence only. Victor's explicit permission envelope and
review decisions remain separate.

<!-- [VXG RealForever] -->
