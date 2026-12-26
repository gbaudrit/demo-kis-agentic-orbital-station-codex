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
- `main` is protected by a pull request ruleset. Verify form availability after the setup PR reaches `main`, before creating delivery issues.
- Verify native parent and blocking relationships in both directions on actual, authorized delivery issues. No disposable issues were created.
- Private vulnerability reporting was disabled at inspection. The acting GitHub account has write access without administrative rights. The maintainer can enable the feature or agree a private reporting channel under the [security policy](SECURITY.md).

## Live Viewer compatibility

The local Live Viewer checkout at `b2d9106` accepts at most 24 pieces in a manifest. The orbital challenge requires an inventory at the granularity of its actual visual Tasks and expects about 38 implementation Tasks. If the agreed inventory exceeds 24 pieces, a compatible Viewer revision is needed for full progressive observation. The Viewer is maintained separately from this repository.
