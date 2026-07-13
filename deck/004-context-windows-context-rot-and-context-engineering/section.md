## 4. Context Windows, Context Rot, and Context Engineering

### 4.1. Context windows and limits

- The **context window** is the finite amount of information the model can consider in one inference.
- It may contain system and user instructions, conversation history, tool definitions, files, retrieved documents, images, intermediate work, and tool outputs.
- More context is not automatically better:
  - irrelevant material can crowd out important constraints;
  - contradictory instructions can reduce reliability;
  - old information can conflict with current information;
  - large logs and tool outputs can distract from the task.

### 4.2. Context rot, context engineering, and compaction

- **Context rot** is useful industry shorthand for declining reliability as a working conversation fills with stale, noisy, contradictory, repeated, or less relevant material.
- Related phrases include context crowding, context distraction, stale context, documentation drift, lost-in-the-middle effects, and compounding errors.
- **Context engineering** means deliberately assembling the right instructions, evidence, tools, examples, files, retrieved material, working state, and review criteria.
- **Compaction** summarizes or prunes history while trying to preserve the information needed to continue.
- Compaction extends useful work but can lose nuance, exact wording, unresolved questions, or provenance.
- Long-running work therefore benefits from canonical files, explicit task specifications, decision logs, named sources, clean handoffs, and read-back verification.
