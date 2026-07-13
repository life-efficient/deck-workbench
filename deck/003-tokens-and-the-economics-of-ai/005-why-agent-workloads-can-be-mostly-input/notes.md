# Why agent workloads can be mostly input

## Core message

Why agent workloads can be mostly input

## Source coverage

- A user may see a short final answer while the harness repeatedly supplies a large working context to the model.
- In Harry's cited real-world case study:
  - output represented approximately 0.5% of all tokens;
  - input represented approximately 99.5%;
  - the input-to-output ratio was therefore approximately 199:1, rather than 195:1;
  - approximately 90% of input tokens were cached;
  - the total-token mix was therefore approximately 89.55% cached input, 9.95% uncached input, and 0.5% output.
- Use this example to show why prompt caching matters enormously for long-running agents with repeated instructions, tool definitions, and conversation state.

## Direction

This is the first editorial breakdown of the subsection. Review density and split it into additional slides where the idea needs more space.

## Visual and layout notes

- First-pass HTML composition generated from the canonical agenda.
- The AI deck generator may split, combine, rewrite, or redesign this slide while preserving the source meaning.
- Add any images, citations, examples, speaker notes, or layout instructions as files in this folder.
