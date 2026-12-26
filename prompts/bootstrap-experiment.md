# Bootstrap an experiment

You are responsible for preparing the execution repository for a KIS Agentic Epic Delivery demonstration. Do not implement the application or start delivery planning yet.

## Inputs

- Execution repository: the current repository (confirm its exact owner/name and default branch).
- Challenge catalog: `gbaudrit/demo-kis-agentic-epic-delivery`, branch `feat/demo-bootstrap`. Use a maintainer-specified commit when supplied; otherwise resolve that branch to an exact commit before copying.
- Challenge: `01-house` by default; replace with `02-rocket`, `03-robot`, `04-castle` or `05-orbital-station` for another experiment.
- Workflow template: `gbaudrit/template-kis-agentic-epic-delivery`, provisional branch `feat/agentic-epic-delivery`, commit `617f63f5ad8958346e01a6bd1875775133024047`. Use a different revision only if explicitly specified by the maintainer.

## Work

1. Inspect the execution repository, its existing files and Git status. Confirm it is the intended experiment and that the source refs are available. Do not modify the source repositories or merge unrelated Git histories.
2. Read the selected template's `AGENTS.md`, `.agentic/epic-delivery/INSTRUCTIONS.md` and every required reference. Import the template's workflow instructions, canonical issue forms, issue type and review-label manifests, PR template, setup scripts and supporting policy files at the exact selected commit. Preserve existing project instructions and MIT license; integrate rather than silently overwrite conflicting files. Treat the provisional rules as the baseline under test, not as approved upstream policy.
3. Copy the chosen challenge's `BRIEF.md` and `target.png` to `challenge/`, and copy `challenges/README.md` to `challenge/REQUIREMENTS.md`. Make the brief's shared-requirements link work in its new location. Do not copy other challenges, the catalog's own AGENTS.md, or an implementation. Copy the reusable prompts to `prompts/` for the experiment so planning and Stage execution use the same pinned challenge revision.
4. Create a concise execution-repository README identifying the challenge and pointing to `challenge/BRIEF.md` and `challenge/REQUIREMENTS.md`. Add the challenge references to the imported root AGENTS.md without bypassing its workflow entry point. Record template and catalog commit SHAs, challenge identifier, and agent/environment and model if known in `experiment.md`. Check whether the selected agent environment supports authorized native sub-agent spawning and worktree isolation; report any capability or authorization constraints during setup. Do not start sub-agents or implementation during bootstrap.
5. Check native GitHub issues, types, statuses, relationship capabilities and required review labels against the imported configuration. Use the template's label synchronization dry run. Apply changes only in the authorized execution repository; ask for missing permissions or account-level actions. Verify the canonical issue forms become available on the execution repository's default branch before creating any delivery issues. Do not invent substitute labels or claim unsupported native capabilities.
6. Verify all imported workflow references, forms, manifests and challenge files exist. Report any mismatch or missing capability. Commit the setup on the agreed branch and open a PR if needed; obtain approval before merging into the default branch.

Return the source revisions, changed files, configuration actually verified, remaining prerequisites, and the URL of the setup commit or PR. Stop there; wait for explicit authorization to plan the Epic. Do not create fictitious issue histories, implement the figure, or approve any template revision.
