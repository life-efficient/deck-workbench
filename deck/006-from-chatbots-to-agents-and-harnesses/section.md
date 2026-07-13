## 6. From Chatbots to Agents and Harnesses

### 6.1. What an agent is

- An **agent** is a model operating in a loop to pursue an objective over multiple steps.
- It can inspect the current state, decide what to do, use a tool, observe the result, adjust its plan, and continue.
- Agent tasks may be interactive, sequential, long-running, scheduled, event-triggered, or split across specialist agents.
- As models improve at reasoning, tool use, and long-horizon reliability, agents can tackle longer, more ambiguous, and more consequential work.
- Distinguish:
  - a one-shot answer;
  - a conversation with repeated manual prompts;
  - an agentic workflow that plans, researches, acts, verifies, and revises.

### 6.2. What a harness is

- A **harness** is the software environment around the model that helps it do useful work, as a climbing harness supports a climber.
- Examples include Codex and Claude Code; ChatGPT also provides agentic tools and surfaces.
- A harness can:
  - maintain conversation and working state;
  - manage system, personal, project, and task instructions;
  - manage context and compact long histories;
  - give the model access to files and the command line;
  - run code and tests;
  - provide web search and browser control;
  - connect apps and services;
  - expose tools, APIs, and MCP servers;
  - manage authentication, permissions, approvals, and sandboxing;
  - support skills, plugins, and automations;
  - delegate to sub-agents;
  - create or manage separate tasks and threads;
  - preserve artifacts and support verification;
  - retrieve durable memory.

- Context windows, context rot, and context engineering are model-use concerns rather than things created by the harness.
- The harness helps manage limited context by maintaining working state and compacting or pruning long histories.
- Compaction extends useful work but can lose nuance, exact wording, unresolved questions, or provenance.
