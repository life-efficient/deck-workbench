## 13. Embeddings, Search, RAG, and Persistent Memory

### 13.1. How models represent language

- Models process tokens as numbers rather than as words with human definitions attached.
- An **embedding** is a numerical representation that places an item at coordinates in a high-dimensional space.
- Items with similar meaning should usually lie closer together in that space.
- Embeddings can represent words, passages, documents, images, users, products, or queries.
### 13.2. Retrieval-augmented generation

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
### 13.3. Persistent memory

- A useful AI system should not require the user to re-explain important context every session.
- Persistent memory can combine:
  - canonical human-readable pages for current understanding and decisions;
  - raw source files for original evidence;
  - lexical search for exact names, IDs, dates, URLs, and phrases;
  - semantic retrieval for related meaning;
  - metadata, backlinks, entities, and graph relationships;
  - maintenance processes that reconcile duplicates, update stale pages, preserve provenance, archive old material, and rebuild indexes.
- Do not use the product name BigBrain in general course documentation; teach the architecture and pattern.
- Memory must preserve provenance, distinguish current truth from raw evidence, avoid uncontrolled accumulation, support correction and deletion, and respect privacy and access boundaries.
