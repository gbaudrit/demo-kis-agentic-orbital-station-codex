# Experiment record

| Input | Value |
| --- | --- |
| Execution repository | `gbaudrit/demo-kis-agentic-orbital-station-codex` |
| Initial default branch and revision | `main`, `431bae9ec60d2ffa6549a2175049d5b7eb66034d` |
| Provisional workflow | [feat/agentic-epic-delivery at 617f63f5](https://github.com/gbaudrit/template-kis-agentic-epic-delivery/tree/617f63f5ad8958346e01a6bd1875775133024047) |
| Challenge catalog | [feat/demo-bootstrap at 95cc8a3b](https://github.com/gbaudrit/demo-kis-agentic-epic-delivery/tree/95cc8a3b747dd3843e701f329588a34a8210e73d) |
| Challenge | `05-orbital-station` |
| Agent environment | Codex desktop on Windows, GPT-6 |

Both source branch heads matched their pinned commits during import. The existing MIT license was retained. The brief's shared-requirements link was adjusted for its new location.

The environment exposes native sub-agent delegation. A detached trial worktree was created, discovered with `git worktree list --porcelain` and removed successfully. Actual implementation delegation and isolation by Task are subject to maintainer acceptance of the Epic plan.

## GitHub setup

- Issues are enabled. The repository API returned seven enabled native types (Epic, Feature, Stage, Task Group, Task, Review Task and Bug) and the native planning statuses (Draft, Backlog, Todo, In progress, In review, Done, Not planned and Duplicate).
- All 23 Review Task labels were previewed, synchronized and read back with their manifest colors and descriptions. The Windows Python launcher was unavailable, so the preview and the same GitHub CLI upserts were run in PowerShell against the explicit execution repository.
- `main` is protected by a pull request ruleset. Setup [PR #1](https://github.com/gbaudrit/demo-kis-agentic-orbital-station-codex/pull/1) merged with maintainer approval. The repository API returned all 30 form definitions and the chooser configuration from `main` before delivery issue creation. The signed-in web chooser was unavailable for a separate visual check.
- The [issue index](docs/issues.md) records the hierarchy, direct dependencies and standalone coverage relationship checked in GitHub on the actual delivery issues.
- Private vulnerability reporting was disabled at inspection. The acting GitHub account has write access without administrative rights. The maintainer can enable the feature or agree a private reporting channel under the [security policy](SECURITY.md).

## Live Viewer compatibility

The [versioned manifest](orbital-station-puzzle.json) defines 38 unitary SVG contributions. The local Live Viewer at `b2d9106` rejected that actual file because its parser accepts at most 24 pieces. The maintainer requested a capacity change from the Viewer owner. An isolated build of the updated local server source accepted the complete manifest, discovered the execution checkout and returned 38 live entries and 38 integrated entries in its initial event snapshot. The snapshot identified the real integration commit and accurately reported the absent worktrees and files. Use the compatible Viewer build for execution.
