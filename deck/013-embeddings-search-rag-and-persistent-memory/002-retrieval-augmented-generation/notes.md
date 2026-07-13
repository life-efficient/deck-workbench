# Retrieval-augmented generation

## Core message

Retrieval-augmented generation

## Source coverage

- **RAG** retrieves relevant external information and supplies it to the model as context before generation.
- A simple semantic-search flow:
  - collect source material;
  - split it into useful chunks;
  - embed each chunk;
  - store the chunks and embeddings;
  - embed the user's query;
  - compare similarity;
  - retrieve the closest relevant chunks;
  - add them to the model's context;
  - generate an answer using that evidence.
- Strong systems may combine semantic search, lexical search, exact matching, metadata filters, graph relationships, reranking, citations, freshness rules, and access controls.
- RAG does not guarantee truth: retrieval can miss, rank badly, return stale material, omit contradictions, or expose information the user should not access.

## Direction

This is the first editorial breakdown of the subsection. Review density and split it into additional slides where the idea needs more space.

## Visual and layout notes

- First-pass HTML composition generated from the canonical agenda.
- The AI deck generator may split, combine, rewrite, or redesign this slide while preserving the source meaning.
- Add any images, citations, examples, speaker notes, or layout instructions as files in this folder.
