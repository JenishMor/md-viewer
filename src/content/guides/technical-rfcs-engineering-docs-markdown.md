{"title":"Technical RFCs and Engineering Docs in Markdown","description":"Draft an engineering RFC with decision criteria, architecture diagrams, alternatives, rollout gates, and a review process that preserves unresolved questions.","category":"Engineering workflows","published":"2026-12-05","updated":"2026-12-05"}
---
A technical RFC is a request for a decision. Its job is to help reviewers understand a problem, compare options, and identify risks before implementation makes changes expensive. Markdown works well because prose, code samples, diagrams, and review history can live together. MDViewer provides a convenient place to draft and inspect the document before exporting it into your repository's review process.

This walkthrough uses an invented proposal to move report generation into a background queue. It is deliberately small enough to evaluate in one meeting. The aim is not to produce the longest design document. It is to expose the assumptions and decision points that another engineer would need to challenge. Keep confidential production details out of public examples and use your organization's approved storage for sensitive drafts.

## State the problem before the solution

Begin with the reader's problem and an observable consequence. “We need a queue” is already a solution. “Report requests occupy web workers long enough to delay unrelated requests” describes a problem that can be measured and compared against alternatives. State whether the evidence comes from measurements, incidents, or an untested hypothesis.

```markdown
# RFC: Asynchronous report generation

Status: Draft
Owner: Reporting maintainers
Decision needed: Approve an asynchronous job API

## Problem
Long-running reports compete with interactive requests for capacity.

## Goals
- Return a job identifier after accepting valid work.
- Expose progress and an explicit failure status.

## Non-goals
- Changing report contents.
- Replacing the authentication system.
```

The rendered preview should give reviewers an immediate map: what this proposes, who owns it, and which concerns are outside scope. Replace role labels with real owners in your private project document. Do not assign responsibility to a person who has not agreed to it. An owner field is useful only when it points to an actual decision or maintenance responsibility.

## Make constraints and criteria explicit

List constraints before evaluating designs. A constraint might be an existing database, a deployment limitation, or an operational support requirement. A preference is weaker: familiar tooling may be valuable, but it is not automatically a hard constraint. Distinguish the two so reviewers can question assumptions without appearing to disregard requirements.

Then write decision criteria that can be evaluated. For the queue example, useful criteria include duplicate-job handling, recovery after worker failure, status visibility, and deployment complexity. Avoid a table full of “good,” “better,” and “best” without definitions. A reader should understand why one option receives a particular assessment and what evidence could change that assessment.

Use a Markdown table for a compact comparison, but keep detailed reasoning in paragraphs. A table cell is a poor place for a page of operational caveats. Link each option to its explanation and label unknowns honestly. An unresolved cost estimate is not zero cost; a prototype that has not been tested under failure is not proof of reliable recovery.

## Draw the proposal at the right level

A sequence diagram can clarify when the client receives a response:

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Queue
  participant Worker
  Client->>API: Request report
  API->>Queue: Submit job
  API-->>Client: Job identifier
  Queue->>Worker: Execute job
  Client->>API: Read job status
  API-->>Client: Pending or completed
```

Follow the diagram with the behavior it cannot express by itself. Is submission atomic with recording the job? What happens if the queue accepts work but the API response is lost? How long is a completed artifact retained? A diagram should reveal these questions rather than substitute for answers. See the [Mermaid guide](/guides/mermaid-diagrams-in-markdown) for failure branches and readable exports.

Describe data ownership separately from message flow. Identify the source of truth for job state, the component allowed to transition a job to completed, and the rule for retries. If two components can update the same status, specify how conflicting updates are handled. These details often matter more than the choice of library drawn inside a box.

## Include alternatives that could win

An alternatives section is useful only if it treats competing options fairly. For this example, compare synchronous execution with tighter limits, a database-backed job table, and a dedicated queue. Explain when each would be reasonable. If the workload is small and bounded, adding a queue may create more operational burden than benefit.

Record why the current proposal wins under the stated constraints, then identify the condition that would reverse that decision. For instance, if measured report times are consistently short, synchronous execution might remain adequate. This makes the RFC reusable when circumstances change, because future maintainers can revisit the criteria instead of treating the original conclusion as permanent truth.

Avoid invented measurements. If you need a capacity test, write its method and acceptance threshold as planned work. Separate illustrative numbers from observed results. Link real measurements to their collection procedure, including sample size and environment. A chart without provenance can create false confidence, even when its Markdown and visual formatting are impeccable.

## Plan rollout and recovery together

Write the rollback procedure before implementation starts. A feature flag may switch request handling, but it does not necessarily undo queued jobs or reverse a schema migration. State what happens to work already accepted when the new path is disabled. Make the distinction between stopping new work and safely draining existing work visible to reviewers.

```markdown
## Rollout gates
- [ ] Validate duplicate submission handling.
- [ ] Exercise a worker crash during processing.
- [ ] Confirm status endpoints explain failed jobs.
- [ ] Document how to stop new submissions.
- [ ] Rehearse recovery with pending jobs present.

## Open questions
- Who owns alerts for jobs that never finish?
- What retention period applies to generated artifacts?
```

Task lists render clearly in MDViewer, but a checked box is not evidence by itself. Link each completed gate to a test result, runbook, or review comment in your project. Keep open questions visible until someone answers them. Moving unresolved items into a hidden appendix can make a proposal appear more settled than it is.

## Review the document as a reader

Before requesting review, read only the title, headings, diagrams, and decision summary. Can a reviewer identify the proposed change and the most important risk? Then read the full source and check every link. Relative repository links may not work in a standalone export, so use appropriate absolute links for a document intended to travel outside its repository.

Export Markdown for version-controlled review. Export HTML or PDF for readers who need a self-contained reading copy, while remembering that chart interactivity and some external assets have limitations. Keep the Markdown as the authoritative editable source and put a version or commit reference in distributed snapshots. Otherwise, two reviewers may comment on materially different documents without realizing it.

After a decision, record the outcome and any conditions of approval. Update the status from draft to accepted, rejected, or superseded according to your team's convention. Link implementation changes back to the RFC, and record deviations that affect its reasoning. The [documentation style guide](/guides/open-source-documentation-changelog-guide) covers maintenance conventions, while the [local-storage guide](/guides/client-side-local-storage-markdown-privacy) explains why browser autosave should not be your only copy.
