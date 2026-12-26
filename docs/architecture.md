# Architecture and planning

The [Orbital Research Station Epic](https://github.com/gbaudrit/demo-kis-agentic-orbital-station-codex/issues/2) delivers one static, front-facing station. The [architecture and planning Stage](https://github.com/gbaudrit/demo-kis-agentic-orbital-station-codex/issues/3) owns this plan, the [geometry contract](geometry.md), the [qualification plan](qualification.md) and the [Live Viewer manifest](../orbital-station-puzzle.json).

## Application

- One Vite page at `/`, with TypeScript and native SVG. A single responsive scene uses `viewBox="0 0 1600 900"`, a stable accessible name and description, a dark shell background and sparse decorative stars. Keep the whole silhouette visible on narrow screens. There are no interactive controls or external runtime services.
- Use the root manifest at build time as the ordered path/layer inventory. Load only available `src/pieces/*.svg` through a Vite eager URL glob. Draw each available layer as an SVG `<image>` filling the scene, with separately emitted local assets and asset inlining disabled. Ignore branch and ref fields in the application. Omitted assets leave transparent space and the shell stays usable with any subset.
- Every SVG is an autonomous transparent UTF-8 document with the same viewBox. Geometry uses the agreed absolute coordinates, local gradients or masks and explicit presentation attributes. Product builds exclude the reference PNG and all experiment tooling.

## Ownership and delivery

| Scope | Exclusive writes | Branch and target |
| --- | --- | --- |
| Epic owner | Manifest, framing documents, acceptance and integration decisions | `integration/orbital-station` → `main` after qualified delivery |
| Shell Task | `index.html`, `src/main.ts`, `src/styles.css`, `package.json`, lockfile, TypeScript/Vite/Vitest configuration and `.gitignore` | `task/station-shell` → `integration/orbital-station` |
| Visual Task | Its path in the manifest | `task/<piece-id>` → corresponding `feature/<feature-id>` |
| Integration checks Task | `tests/contracts.test.ts`, `tests/station.smoke.spec.ts`, `playwright.config.ts`, `.github/workflows/ci.yml` | `task/station-integration-checks` → `integration/orbital-station` |
| Candidate preparation Task | `docs/delivery-evidence.md` and the final candidate PR | `task/station-candidate` → `integration/orbital-station` |
| Deferred viewing scenario | `tests/station-viewing.spec.ts` and `docs/ux-coverage.md` | `task/station-viewing-coverage` → `main`, after its independent gates |

The shell owner establishes the npm commands `build`, `test` and `test:e2e`; the integration checks owner implements their test inputs and CI wiring. The Epic owner coordinates any required changes to a shared contract. One Feature owner serializes merges to each Feature candidate. Independently authored Task branches share the approved baseline; the Feature owner reconciles compatible shell changes when preparing the candidate for UX review. Each **qualified** Feature delivers to the Epic integration branch by PR. The Epic owner serializes integration and records the reviewed revision when a merge changes composition. Final validation precedes the protected PR merge to `main`.

The candidate preparation waits for qualified Features and the integration checks. Integration preparation can start with the shell once planning is accepted. Within a Feature, its implementation Stage gates security and UX in parallel. The Feature UX review leaf also needs the shell to inspect the actual candidate in a browser. The direct delivery review consumes both review Stages and the implementation evidence. Remediation is opened for confirmed defects only. Each change of ownership is a Stage handoff or a prerequisite between actual Tasks, so all engineering Tasks are direct Stage children, with no Task Groups. See the [qualification plan](qualification.md) for reviewer checks.

## Worktrees and delegation

The Epic owner coordinates the integration branch, contracts and handoff. Assign a responsible Feature owner before its execution, and one responsible owner for each implementation, security or UX Stage before that Stage begins. An implementation Stage owner delegates ready, disjoint Task scopes and verifies geometry, source files and handoff before closing work. Review Stage owners and direct delivery validators are chosen independently of the relevant authors whenever capacity permits. Record the identity, Task, actual branch, checkout path, revisions and validation at handoff.

During framing, Codex ran three independent sub-agents on geometry and manifest, qualification, and the temporary GitHub publication helper. For production, plan on the coordinating Epic owner and up to three concurrent delegated agents in this session. Refill available slots with ready leaves across different Features and reserve reviewer capacity as candidates land. Launch only agents with a verified checkout and exclusive scope. Advance consumers as soon as their own prerequisites reach the designated candidate, using [the geometry dependencies](geometry.md) to choose work. Roles can be held by the same responsible agent across Stages or Features where accountability and review independence allow.

The proposed first dispatch is `station-shell`, `hub-connectors` and `solar-frames` in three isolated worktrees. The shell opens the later browser qualification path. Command connectors unlock the lab hull, inboard truss joints and propulsion chassis and supply one input to the habitat elbow and docking collars. Solar frames open the cell-grid work and supply one input to articulation. Refill slots from ready hub hull, truss rails, docking tunnel or habitat hull as soon as those workers can report their verified handoffs. Utility routes, mast/artwork Tasks and the other ready leaves can move independently of this suggested order.

Use one registered worktree for each active Task, with the exact branch name in the manifest. Choose an accessible path per worktree and record it on handoff. Verify it from the execution repository with `git worktree list --porcelain`; do not derive it from a fixed directory convention. Save each finished visual contribution immediately in its assigned file. Keep its worktree accessible until the piece is observable on the local `integration/orbital-station` ref. Verify the integrated commit and coordinate a manifest update if a producing branch changes. Closing a slot or issue does not justify removing the only observed source.

## Approval gates

1. The maintainer accepts the framing, including interfaces, dependency graph and manifest. Until then, the architecture Stage is open and the production Tasks are in Backlog.
2. Before the first visual Task, run a Live Viewer version that accepts the complete manifest. The local baseline `b2d9106` enforces a 24-piece limit. Full observation requires support for this experiment's 38 entries in one manifest. Verify the compatible Viewer separately with the actual execution checkout and manifest.
3. Before security reviews, confirm the private reporting channel with the maintainer. The GitHub private reporting feature was disabled at bootstrap.
4. Record maintainer acceptance of the actual UX candidates and the required PR approvals at delivery. The observing Viewer can demonstrate when an asset becomes available. Technical and UX qualification evidence is recorded in GitHub against candidate revisions.
