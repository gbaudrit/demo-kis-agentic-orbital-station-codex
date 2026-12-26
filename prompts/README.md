# Reusable experiment prompts

Use the same prompts for each challenge and agent environment. Select the execution repository and challenge first, then replace the identifiers indicated in each prompt. The imported template rules, not these handoff prompts, are the authoritative governance policy.

| Prompt | Intended recipient | When |
| --- | --- | --- |
| [Bootstrap experiment](bootstrap-experiment.md) | Setup agent | Fresh execution repository, before planning |
| [Epic planning](epic-planning.md) | Epic owner | Frame the Epic and prepare its architecture and delivery plan |
| [Stage execution](stage-execution.md) | Responsible Stage owner | When the applicable Stage is authorized and ready |
| [Feature delivery](feature-delivery.md) | Feature owner | Coordinate qualification, validation and delivery to the agreed target |
| [Epic delivery](epic-delivery.md) | Epic owner | Consolidate the actual integration candidate and prepare final delivery |

A Stage owner may delegate authorized, bounded leaf work according to the template. For advanced challenges, explicitly prefer real sub-agent delegation and parallel independent Tasks where the environment supports it. The planning prompt defines unitary SVG paths and manifest entries; the execution prompt makes each actual contribution observable when saved. Use separate reviewers where possible and keep the maintainer's explicit planning, UX and integration approvals. These prompts do not grant approval to merge or change external configuration, and do not replace the required forms.
