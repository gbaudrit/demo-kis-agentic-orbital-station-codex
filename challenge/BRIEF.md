# Level 5 — Orbital Research Station

Build a detailed, original, front-facing modular orbital research station as a static SVG web application. This advanced challenge deliberately exercises a multi-agent Epic: multiple independently qualifiable Features, multiple meaningful implementation Tasks within each Feature, real geometric handoffs, independent reviews and progressive integration.

![Orbital Research Station reference](target.png)

## Expected Features and component outcomes

Use the reference as the visual target for the assembled station. The following ten subsystems are the expected independently qualifiable Feature outcomes. Each row lists **candidate implementation Tasks**, not mandatory issue titles or pre-created issues. The architecture and planning Stage confirms the decomposition, dependencies and interfaces. Each Feature must contain multiple meaningful implementation Tasks; do not reduce an entire subsystem to a single SVG-generation Task.

| Feature | Component outcomes to decompose into Tasks |
| --- | --- |
| Command hub | Octagonal structural hull; observation glazing and central window; docking connectors; external details and access panels. |
| Structural truss | Left/right main frame; structural braces; modular joints; mounting supports for connected subsystems. |
| Solar arrays | Array support masts; golden panel frames; photovoltaic cell grids; articulation and attachment assemblies. |
| Habitat module | Cylindrical hull and end caps; portholes; entrance hatch; exterior equipment and panel details. |
| Science laboratory | Laboratory hull; observatory glazing; visible instrumentation; radiator assembly. |
| Communication system | Antenna mast and structural mount; large parabolic dish; secondary antenna assemblies. |
| Docking system | Connecting tunnel; coupling rings and collars; docking mechanism/details. |
| Space shuttle | Fuselage; cockpit glazing; wings; shuttle engine assembly. |
| Propulsion module | Service chassis; fuel-tank assemblies; main nozzles; auxiliary thruster assemblies. |
| Utility network | Power routes; data routes; connector endpoints; conduit mounts and cross-subsystem connections. |

The expected scale is approximately 38 engineering Tasks before qualification; adjust the count when genuine component boundaries or prerequisites justify it. Do not create Tasks merely to reach a number.

## Coordination challenge

- Agree a global viewBox and diagram coordinate system, overall layout, common visual vocabulary (palette, strokes, panel proportions), and a registry of attachment points and ownership before implementing pieces.
- Define genuine interfaces: hub/truss, truss/solar arrays, truss/habitat and laboratory, hub/communication and docking, docking/shuttle, propulsion/service connection, and utility connections to the relevant structures. Record the smallest actual prerequisites; avoid a global dependency between whole Features when a confirmed interface or a particular Task is sufficient.
- Keep the station's environment, including the dark background and any minimal stars, separate from the subsystem artwork. The shell may provide the environment and compose actual delivered pieces only. Partial compositions must remain renderable.
- Use this challenge to exercise real parallel delegation. The Epic owner coordinates Features; a responsible agent owns each Stage and may delegate scoped Tasks or justified Task Groups to independent sub-agents using the authorized agent environment. Actively prefer parallel execution where dependencies and file ownership allow it. If the environment lacks sub-agent support or delegation is disabled, report that constraint and follow the approved execution plan; do not present serial work as multi-agent.
- Every meaningful visual Task must produce its own unitary, self-contained SVG contribution in a distinct planned path, with stable manifest identifiers, global viewBox, transparent background and explicit layer. One Task may own multiple distinct files if a real outcome warrants them. Do not collapse all visual Tasks of a Feature into a single composite SVG, or generate the whole station in one operation. Non-visual Tasks need not produce images. Preserve these file boundaries in the integrated result.
- Plan the root `orbital-station-puzzle.json` manifest at framing time using the exact Live Viewer schema in the reusable planning prompt. Each unitary SVG entry maps to the actual local producing branch (Feature branch or delegated Task branch); multiple entries may share the same branch. Record the Task-to-asset and branch ownership outside the manifest. Make each valid, real piece observable incrementally as it is saved; keep the producing worktrees visible until those contributions reach the observed integration ref, where practical. Do not manufacture progress, blank placeholders or artificial delays.

## Acceptance

The final station is recognizable as the reference: the central command hub connects to left/right trusses and solar arrays, habitat and laboratory sit above the trusses, a communications assembly extends above the hub, the shuttle attaches below through a docking module, a service propulsion module connects below/right, and visible utility routes join the appropriate subsystems. Use front-on geometric SVG artwork with coherent proportions, connected interfaces, intentional overlap and consistent style. The illustration need not be pixel-identical.

All required component pieces must remain individually addressable and composable; no monolithic replacement of the station or use of the reference bitmap as delivered artwork. Validate component geometry, native SVG composition, desktop/mobile rendering, accessibility and actual integration. Follow the [shared challenge requirements](REQUIREMENTS.md) and authoritative Epic Delivery workflow. Evidence and qualification remain required regardless of what appears in the live viewer.
