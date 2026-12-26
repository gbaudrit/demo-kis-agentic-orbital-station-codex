# Assembly sequence

The maintainer requested a reset and a strict production order. Visual implementation is paused while [architecture and planning](https://github.com/gbaudrit/demo-kis-agentic-orbital-station-codex/issues/3) is open. The 38-piece manifest remains the inventory of planned assets. Its layer values control rendering.

## Required rule

Let the approved assembly order be `p1, p2, …, p38`. The first piece establishes the starting point. For every other piece, the preceding piece in the order must have been produced and verified, and the two pieces must meet at a documented physical interface. Drawing order, common ownership, a shared coordinate convention, or proximity do not establish that interface.

Before restarting, publish the complete sequence with the two Task IDs, mating points and contact geometry for every transition. Retain the genuine technical prerequisites and check that all can be met in the chosen order. Replace superseded dispatch guidance and reconcile the native blocker graph. For every transition, set the immediate predecessor as a native blocker and verify both directions in GitHub. Start one visual Task at a time after the preceding SVG and its handoff have been verified and the blocker closed. The separate shell Task has no visual piece in the sequence.

## Constraint in the current geometry

In the existing [geometry contract](geometry.md), the following pieces each have a single mating partner:

| Terminal piece | Sole mating partner | Interface |
| --- | --- | --- |
| `habitat-portholes` | `habitat-hull` | Four bezels on the pressure shell, clear of the hatch |
| `laboratory-radiator` | `laboratory-hull` | Exchange loop ports at (1228,230) and (1228,340) |
| `communication-dish` | `communication-mast` | Dish heel at (800,108), clear of the secondary antennas |
| `shuttle-cockpit` | `shuttle-fuselage` | Cockpit recess around (800,728) |

Each terminal piece can occur only at an endpoint of a sequence of distinct pieces with direct contact at every step. The sequence has two endpoints and the current design has at least four such pieces. The current attachments therefore cannot support the strict order as written.

The remaining design decision is whether to revise physical interfaces for a strict chain, or keep the current geometry and allow the next piece to attach to a previously completed part of the assembly. The latter permits a connected build to return to a junction before opening another branch. Both approaches retain explicit native blockers and individual SVGs. Await the maintainer's decision before authorizing a replacement order.
