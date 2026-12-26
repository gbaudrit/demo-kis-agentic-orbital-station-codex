# Shared challenge requirements

Each challenge asks agents to build an original static SVG composition as a small web application. The visible result must emerge from the actual implementation of separate Features, not from a simulated project state.

## Product and technical constraints

- TypeScript, Vite, native SVG, Vitest, Playwright and GitHub Actions. Static frontend only; no server, accounts, databases, drag and drop, puzzle mechanics, animation or external runtime dependencies. Keep dependencies minimal.
- Display the final figure on a responsive, uncluttered canvas, with descriptive accessible text. The application must render partial figures without pretending missing pieces exist.
- Each specified subsystem is an independently identifiable and qualifiable functional Feature represented by one or more separately owned SVG source assets. For simple challenges a Feature may contain just one visual Task; complex Features should have several independently executable implementation Tasks. Related geometry may share a Feature (e.g. a pair of rocket fins). Do not split individual SVG primitives into artificial Features or Tasks.
- Give each meaningful visual implementation Task its own unitary SVG file (or separately identified files where justified), a distinct write scope and a stable manifest entry. Save each real contribution independently as it becomes available, not as one generated Feature-wide or challenge-wide batch. No placeholder art, artificial delays or synthetic progress. Non-visual Tasks need no SVG entry. Preserve individual files through integration.
- At architecture/planning time, agree a single global coordinate system and viewBox, stable piece identifiers and paths, attachment points, orientation, draw order and ownership of overlaps. Keep the contract small and explicit. Use transparent piece backgrounds so actual SVG files can be composed. Keep SVGs self-contained, free of scripts, external references and embedded target images.
- The integration shell composes implemented pieces; never redraw the complete figure in the shell or encode its appearance in status logic. An absent piece is absent. Do not commit dummy completed pieces, trace the reference bitmap as delivered content, or use the PNG as a product asset.
- Agree the complete expected unitary SVG inventory and ordering in the Live Viewer manifest during planning, including actual planned producing branches at the Feature or Task level. A live viewer consumes that contract and actual SVG sources from worktrees and the Epic integration branch; do not make the application depend on the viewer. The manifest may describe expected pieces, but must not claim they have been implemented.
- Explicitly plan and permit authorized delegation to sub-agents for independent Tasks or justified Task Groups, especially on advanced challenges. Prefer actual parallel execution when work can be isolated. Record real delegation and handoffs, not just issue assignments. A single agent remains accountable for its Stage. Report unavailable capabilities or permission constraints rather than fabricating parallel execution or silently treating it as performed.
- Test geometry/contract and composition with Vitest as appropriate; use Playwright for real browser smoke/regression checks and maintain CI. New reusable deferred UX scenarios follow the template's rules. Review actual responsive rendering and accessibility, with evidence. No fake results.

## Acceptance

The final composition is recognizable as the selected reference's figure and contains all required pieces, properly aligned, layered and consistently styled at desktop and mobile sizes. The reference PNG communicates approximate arrangement, palette and proportions; pixel-perfect matching is not required. The implementation and review evidence must satisfy the authoritative Epic Delivery template and the approved plan. Missing or unqualified work is visible and accurately reported.

## Scope of the challenge briefs

A brief defines the product outcome and expected visible pieces, not pre-created issues, detailed Tasks, review conclusions, exact coordinates, or a delivery schedule. The Epic architecture and planning Stage determines the actual implementation decomposition, interfaces, genuine dependencies, accountability and integration targets. Keep the number of tasks, groups and reviews proportionate.
