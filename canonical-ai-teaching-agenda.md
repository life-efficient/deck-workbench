# Canonical AI Teaching Agenda

## 1. What Modern AI Is

### 1.1. AI, models, machine learning, neural networks, and deep learning

- **Artificial intelligence:** an approach to getting computers to perform tasks that are difficult to write the step-by-step rules for how humans do them.
- **A model:** the part of an AI system that turns inputs into outputs.
  - An image can become a classification.
  - A prompt can become a response.
  - A prompt can become a generated image.
  - Business or financial metrics can become an estimate or valuation.
  - A model is called a model because it is a simplified representation of something we want to understand or predict.
  - A model village or Lego village is a simplified representation of a real village: it leaves out most of reality, but can still be useful for understanding the thing it represents.
  - At the end of the day, a model is a mathematical function.
  - Inputs are converted into numbers, the function transforms those numbers, and its numerical outputs are converted back into whatever form they are meant to represent.
  - Modern AI models may be extraordinarily complicated functions, but they still perform the same fundamental operation of turning inputs into outputs.
- **Machine learning:** an approach to AI in which computers learn patterns or behavior from data rather than receiving every rule explicitly.
- **A neural network:** a model architecture made from connected layers of learned numerical operations.
  - Neural networks are loosely modelled on the connected networks of neurons in the human brain.
  - This is an inspiration and analogy rather than a faithful simulation of how the brain works.
- **Deep learning:** machine learning using multi-layer neural networks.
- The introductory relationship between the layers:
  - AI is the overall field or objective.
  - Models turn inputs into outputs.
  - Machine learning is an approach to AI for producing models that learn from data.
  - Neural networks are a model architecture used in machine learning.
  - Deep learning is machine learning using multi-layer neural networks.

### 1.2. Transformers, LLMs, and multimodal models

- **Transformers:** a neural-network architecture that became especially effective for language and other sequential or multimodal data.
- **Large language models:** transformer-based models trained to process and generate language as sequences of tokens.
- **Multimodal models:** models that accept or produce combinations of text, images, audio, video, code, and structured data.
- Natural language becomes a general interface to computing:
  - people can describe outcomes rather than learn every application's controls or programming syntax;
  - models can translate natural-language intentions into code, tool calls, and computer operations.

### 1.3. From LLMs to agents

- An LLM generates a response to an input.
- An **agent** uses an LLM repeatedly to pursue an outcome across multiple steps.
- An agent can:
  - decide what to do next;
  - use tools;
  - observe results;
  - revise its approach;
  - continue until the task is complete or requires human input.
- More capable models enable agents to undertake longer, more complex, and more reliable work.

### 1.4. Harnesses as the next layer of the stack

- A **harness** is the software environment around a model that turns model capability into a useful working agent.
- The harness is the next infrastructure layer in the stack:
  - agents run on LLMs;
  - LLMs use transformers;
  - transformers are neural-network architectures;
  - neural networks are used in deep learning;
  - deep learning is an approach to machine learning;
  - machine learning is an approach to AI.
- A harness can provide:
  - instructions and context;
  - tools and code execution;
  - access to files, browsers, computers, and applications;
  - persistent memory;
  - permissions and approvals;
  - sub-agents and parallel work;
  - long-running task management.
- Codex and Claude Code are examples of agent harnesses.
- The deeper section on agents and harnesses covers how these capabilities work in practice.

## 2. The Evolution of Modern AI

- The sequence of turning points needed to understand why the current AI stack looks the way it does, rather than a complete history of AI.
- **ImageNet, 2009:**
  - A very large labelled image dataset and benchmark made it possible to measure progress in visual recognition at scale.
  - The lesson is that better data, a shared task, and measurable evaluation can unlock rapid research progress.
- **AlexNet, 2012:**
  - A deep convolutional neural network dramatically improved ImageNet image-classification results using GPUs.
  - This became the emblematic moment when deep learning displaced many hand-engineered approaches as the dominant practical direction in computer vision.
- **Transformers, 2017:**
  - *Attention Is All You Need* introduced the transformer architecture.
  - Transformers made it easier to train large sequence models in parallel and became the foundation of modern LLMs.
- **Large-scale language-model pretraining, roughly 2018–2020:**
  - The GPT and BERT era demonstrated that training transformer models on enormous text collections produced reusable capabilities that could transfer across many tasks.
  - Scaling data, compute, and model size became a central route to improved capability.
- **Diffusion models, 2020 onward:**
  - Diffusion emerged as a parallel generative-model branch, especially for images and later audio and video.
  - It is not a stage in the LLM pipeline; it is a different family of generative approaches worth understanding alongside language models.
- **Instruction tuning and RLHF, leading into 2022:**
  - Pretrained language models became much easier and safer to use when post-training taught them to follow instructions and prefer more helpful responses.
  - InstructGPT is a useful reference point for supervised demonstrations, human preference comparisons, reward modelling, and reinforcement learning.
- **ChatGPT, November 2022:**
  - ChatGPT turned an instruction-following conversational model into a mass-market interface.
  - The breakthrough was not only a new model; it was a usable conversational product that made iteration, clarification, and practical assistance accessible to ordinary users.
- **Reasoning models, 2024 onward:**
  - Models increasingly used reinforcement learning to improve multi-step problem solving and learned to spend more inference-time computation checking, correcting, and changing strategy.
  - This introduced an important distinction between ordinary visible output tokens and additional internal reasoning tokens used before the answer appears.
- **Agents and long-running work, 2025 onward:**
  - Reasoning models combined with tools, browsers, code execution, files, memory, and loops became capable of completing longer tasks rather than only answering individual prompts.
  - The practical unit of AI work began shifting from the chatbot response to the agent completing and verifying a task.

## 3. Tokens and the Economics of AI

### 3.1. Tokens and tokenization

- Models do not read and write whole human words directly; they process **tokens**.
- A token may be:
  - a whole short word;
  - part of a longer word;
  - punctuation;
  - a fragment of code;
  - another unit used by the model's tokenizer.
- Tokenization matters because:
  - context windows are measured in tokens;
  - API usage is billed in tokens;
  - generating more tokens requires more model computation;
  - different kinds of input and output tokens may have different prices.

### 3.2. Why tokens cost money

- Every token processed or generated requires mathematical computation on computer hardware.
- That computation uses accelerators, memory, networking, data-centre capacity, and energy.
- More tokens generally mean more work for the model provider, although exact cost also depends on the model, hardware, batching, caching, service tier, and other optimizations.
- Token-based API billing is a way of charging for the amount and type of model computation used.

### 3.3. Input, cached-input, output, and reasoning tokens

- **Input tokens:**
  - The instructions, conversation history, retrieved evidence, tool definitions, files, and other context sent to the model.
  - Long agent tasks can contain far more input than visible output because the harness repeatedly resends or reconstructs working context.
- **Cached-input tokens:**
  - Input tokens from an exact repeated prompt prefix whose earlier computation can be reused.
  - Caching does not replay an old answer; the model still generates a new response.
  - Stable instructions and repeated context are placed first, while changing content comes later, to improve the chance of an exact prefix match.
  - Cache reads are normally billed at a lower cached-input rate, but cache-write rules and prices vary by model generation and should be checked on the live pricing page.
- **Output tokens:**
  - The new tokens generated by the model and returned as the visible answer, code, tool arguments, or other output.
  - Output tokens are often priced more highly than input tokens because generation happens sequentially.
- **Reasoning tokens:**
  - Internal tokens used by reasoning models to work through a problem before producing the visible answer.
  - They are reported separately in detailed usage but are billed as output tokens.
  - More reasoning effort can improve difficult-task performance while increasing cost and latency.

### 3.4. Reading an API pricing table

- **Model-pricing tables:** compare the price per million tokens for:
  - uncached input;
  - cached input;
  - output.
- Explain that prices vary by model and change over time, so public teaching examples should always name the model and date.
### 3.5. Why agent workloads can be mostly input

- A user may see a short final answer while the harness repeatedly supplies a large working context to the model.
- In Harry's cited real-world case study:
  - output represented approximately 0.5% of all tokens;
  - input represented approximately 99.5%;
  - the input-to-output ratio was therefore approximately 199:1, rather than 195:1;
  - approximately 90% of input tokens were cached;
  - the total-token mix was therefore approximately 89.55% cached input, 9.95% uncached input, and 0.5% output.
- Use this example to show why prompt caching matters enormously for long-running agents with repeated instructions, tool definitions, and conversation state.

### 3.6. API billing versus subscriptions

- API usage is generally billed according to model usage and is separate from ChatGPT or agent-product subscriptions.
- A subscription is a bundled product with usage limits and should not be described as a literal prepaid bucket of API tokens.
- Heavy users can nevertheless receive a very large effective discount compared with pricing equivalent usage at API rates.
- Harry's cited anecdotal case study:
  - a friend estimated using roughly one billion tokens per week;
  - the equivalent usage under the relevant model and token-mix assumptions was estimated at roughly US$4,000 per week;
  - compared with the subscription price, this represented an estimated effective discount of about 20×.
- Present this as a case study rather than a universal subscription guarantee.
- Before using it publicly, preserve or recreate the worksheet and name the model, pricing date, subscription, and assumptions.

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

## 5. Training and Inference

### 5.1. Training versus inference

- **Training** changes the model's parameters by learning from data, demonstrations, preferences, rewards, and evaluation feedback.
- **Inference** uses the trained model to process a new input and generate a result.
- Training is generally an expensive model-building process performed by a model developer.
- Inference is what happens when a user sends a prompt, an application calls an AI API, or an agent decides its next step.
- Reasoning models can use more computation during inference to explore, check, and revise a solution without changing the underlying model weights.

### 5.2. A common modern training pipeline

- There is no single universal frontier-model pipeline. Laboratories disclose only parts of their process, terminology varies, and stages may overlap, repeat, be omitted, or use different algorithms.
- A useful current conceptual pipeline is:
  - data and architecture preparation;
  - pretraining;
  - optional mid-training or continued pretraining;
  - supervised fine-tuning or instruction tuning;
  - preference and alignment post-training;
  - reasoning-focused reinforcement learning where relevant;
  - optional distillation;
  - evaluation, safety work, red-teaming, and iteration throughout;
  - deployment and inference.
#### 5.2.1. Data and architecture preparation

- Assemble, filter, deduplicate, clean, and tokenize training data.
- Choose the model architecture, parameter scale, context design, training objective, and compute plan.
- The intuition:
  - The model can only learn from the information and signals made available to it.
  - Data quality, mixture, coverage, and duplication strongly shape the resulting capabilities and failures.

#### 5.2.2. Pretraining

- Train on enormous collections of text, code, images, audio, video, or other data, commonly using next-token prediction for language models.
- For an LLM, this can include showing the model enormous amounts of text and other data gathered from the internet and additional licensed, curated, or synthetic sources.
- The model repeatedly predicts what comes next and updates its parameters when it is wrong.
- The intuition:
  - Pretraining gives the model broad patterns of language, knowledge, representation, and latent capability.
  - It produces a base model, not yet a polished assistant.
  - This stage consumes most of the foundational training compute.

#### 5.2.3. Mid-training or continued pretraining

- Optionally continue training with a changed data mixture or a stronger focus on particular domains, modalities, context lengths, or capabilities.
- Related terms may include continued pretraining, domain adaptation, annealing, or mid-training; exact meanings vary by laboratory.
- The intuition:
  - Strengthen capabilities that broad pretraining did not develop deeply enough.
  - Shift the model toward the information or tasks needed before assistant-style post-training.
- Do not present this as a mandatory or universally standardized stage.

#### 5.2.4. Supervised fine-tuning or instruction tuning

- Train on demonstrations of desirable prompt-and-response behavior.
- Human experts, contractors, synthetic systems, or stronger models may provide examples.
- The intuition:
  - Turn a model that can continue text into a model that follows instructions in a useful format.
  - Teach conventions such as answering questions, following a role, using tools, producing structured output, or refusing inappropriate requests.

#### 5.2.5. Preference and alignment post-training

- Compare or rank alternative responses to learn which behaviors people or evaluators prefer.
- Classic RLHF may involve:
  - collecting human comparisons;
  - training a reward model;
  - using reinforcement learning such as PPO to optimize model behavior.
- Modern alternatives or additions can include:
  - direct preference optimization;
  - rejection sampling;
  - AI-generated feedback;
  - constitutional or rule-based feedback;
  - other reward and preference-learning methods.
- The intuition:
  - Shape the model toward being more helpful, honest, safe, clear, and instruction-following.
  - Learn from relative judgments where there is not one simple correct next token.
- **Post-training** is the umbrella covering several alignment and capability stages; it should not be described as one single technique.

#### 5.2.6. Reasoning-focused reinforcement learning

- Use large-scale reinforcement learning to reward productive multi-step problem solving.
- Domains with verifiable answers, such as mathematics or code, can provide clearer outcome signals.
- The intuition:
  - Teach the model to spend computation exploring, checking, correcting, and changing strategy.
  - Improve the process used to reach an answer, not only the tone or surface form of the answer.
- This is a post-training specialization and is not synonymous with all RLHF.

#### 5.2.7. Optional distillation

- Use outputs or behavior from a stronger teacher model to train a smaller or cheaper student model.
- The intuition:
  - Transfer useful behavior into a model that is faster, smaller, or cheaper to run.
- Distillation is optional and can occur around supervised fine-tuning or post-training; it is not a required frontier-model stage.

#### 5.2.8. Evaluation, safety work, and iteration

- Evaluate throughout the pipeline rather than only at the end.
- Use:
  - capability evaluations;
  - safety evaluations;
  - domain-specific tests;
  - red-teaming;
  - adversarial testing;
  - human review;
  - deployment feedback.
- Failures can lead back to new data, revised training mixtures, additional post-training, improved safeguards, or product-level controls.

#### 5.2.9. Deployment and inference

- Freeze and serve a trained model so it can process new inputs.
- During inference, the model consumes input tokens and generates output and, for reasoning models, internal reasoning tokens.
- The model may be placed inside a product or agent harness that adds context, tools, memory, permissions, and interfaces.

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

## 7. How Agents Act and Use Computers

### 7.1. Tool calling

- A model can select a tool and generate the structured arguments needed to call it.
- The harness validates and executes the call and returns the result to the model.
- The agent uses that result to decide what to do next.
- Tool use creates a recurring loop:
  - decide;
  - act;
  - observe;
  - update;
  - verify.
- Permissions and human approval should scale with consequence, reversibility, uncertainty, data sensitivity, and the number of affected people.

### 7.2. Writing and running code

- Code is one of the most general-purpose tools available to an agent.
- LLMs are particularly capable at generating code because code is a structured form of language.
- A harness may give an agent tools for:
  - writing and editing files;
  - running Python;
  - executing terminal commands;
  - transforming data;
  - creating documents and presentations;
  - manipulating spreadsheets;
  - querying databases;
  - calling services;
  - building applications.
- Almost every action performed through a computer interface ultimately causes code to run.
- An agent can often accomplish useful computer work by generating and executing code even when no dedicated connector exists.
- Users benefit from understanding:
  - what the code does;
  - where it runs;
  - what it can access;
  - what it changes;
  - how its result is verified;
  - whether the change can be reversed.

### 7.3. Browser use

- Browser tools allow an agent to:
  - open pages;
  - search websites;
  - follow links;
  - read web content;
  - enter information;
  - operate web applications;
  - inspect results.
- Browser use may combine structured page information, screenshots, JavaScript, and simulated interaction.
- Browser operation is useful when a website does not expose a suitable API or connector.
- Browser workflows can be slower and more fragile because websites, layouts, and interfaces change.

### 7.4. Computer use

- Computer-use tools allow a model to interact with a graphical interface through actions such as:
  - moving the pointer;
  - clicking;
  - scrolling;
  - typing;
  - using keyboard shortcuts;
  - interpreting screenshots.
- Computer use lets an agent operate software designed for humans.
- It is highly general because almost any application can theoretically be controlled through its interface.
- It is not always the most efficient or reliable approach:
  - graphical interfaces were designed for humans;
  - actions may be slow;
  - screen interpretation can be ambiguous;
  - layouts change;
  - accidental actions may be difficult to detect.
- Direct software interfaces are generally preferable when available.

### 7.5. APIs as the direct route into software

- An **API** gives software a structured way to request data or actions from another system.
- APIs let agents interact directly with applications rather than imitating human button clicks.
- Compared with graphical computer use, APIs are generally:
  - faster;
  - more precise;
  - easier to validate;
  - easier to automate;
  - more structured;
  - less sensitive to interface changes.
- APIs define:
  - available operations;
  - required inputs;
  - returned outputs;
  - authentication;
  - permissions;
  - limits;
  - errors.
- Most familiar digital products use APIs behind their visible interfaces.

### 7.6. AI APIs and the OpenAI API platform

- An AI API lets an application send inputs to a model and receive generated outputs or tool decisions.
- **OpenAI API platform:**
  - projects and API keys;
  - model selection;
  - the Playground or equivalent interactive request surface;
  - text and multimodal inputs;
  - the Responses API;
  - structured outputs;
  - function and tool calling;
  - usage reporting;
  - token-based billing;
  - rate limits and errors.
- Explain the difference between:
  - using ChatGPT as a finished application;
  - using the OpenAI API as a building block inside another application;
  - using an agent harness that may call one or more model APIs behind the scenes.

### 7.7. MCP

- The **Model Context Protocol (MCP)** is a standard way for AI applications to discover and use external tools and context sources.
- An API is an interface offered by a service; MCP standardizes how an AI client connects to and understands agent-facing capabilities, which may themselves wrap one or many APIs.
- MCP commonly involves a client, a server, tool discovery, structured definitions, calls, results, authentication, permissions, and sometimes contextual resources or documentation.

### 7.8. Apps, connectors, and plugins

- An **app or connector** gives the agent authorized access to an external service or data source such as email, calendar, cloud storage, documents, spreadsheets, databases, repositories, or messaging.
- A **plugin** is a packaged extension that may bundle skills, tools, MCP configuration, apps, connectors, hooks, scripts, reference material, templates, or assets.

## 8. Using ChatGPT and Codex Effectively

### 8.1. ChatGPT capabilities and power-user practices

- Choose an appropriate model and mode for the job.
- Add files, images, screenshots, source documents, links, and connected apps as working context.
- Ask for missing information, explicit assumptions, alternatives, critique, revision, sources, and date checks.
- Use research, data analysis, document creation, presentations, image generation, and connected applications where appropriate.
- Separate exploratory conversation from a clean production brief, and move important requirements into durable artifacts when the work becomes long-running.
### 8.2. Codex capabilities and power-user practices

- Understand tasks, turns, working directories, files, permissions, artifacts, and local versus remote execution.
- Use the in-app browser for research, website operation, application testing, inspection, and verification.
- Configure task-list presentation, including chronological ordering where available.
- Use separate tasks for parallel work and built-in task-management capabilities for fan-out.
- Inspect, steer, stop, and synthesize sub-agent work.
- Use Codex remotely or on mobile for monitoring, reviewing, and continuing work away from the main machine.
- Use skills, plugins, connectors, MCP servers, automations, and durable instructions.
- Verify file writes, browser actions, external updates, tests, and final artifacts rather than relying only on completion language.

## 9. Skills and Repeatable Workflows

- A **skill** is a reusable workflow stored as instructions, often with reference material, templates, examples, scripts, tests, or assets.
- It is similar to a long structured prompt that can be selected automatically, invoked by name, or exposed through a slash command.
- Good skills define triggers, required inputs, ordered steps, decision points, safeguards, failure conditions, output shape, and verification.
- Skills turn a successful one-off interaction into a repeatable operating process.
- Distinguish:
  - one-off prompt: instructions for this task;
  - persistent personal instructions: how the agent should generally work for this user;
  - project instructions: durable conventions for one project;
  - skill: a reusable procedure for a category of tasks;
  - plugin: a bundle that may include skills and other capabilities;
  - deterministic code: behavior that should be exact and tested.
- Examples:
  - create a presentation;
  - produce a sourced report;
  - prepare for a meeting;
  - ingest a document;
  - review a website;
  - plan a course;
  - update a knowledge base.

## 10. Automations and Proactive AI

- **Automations** run agent instructions on a schedule or trigger, optionally using skills, connected tools, external data, memory, or an existing conversation's context.
- Cron is a useful analogy for time-based scheduling, but an agent automation can reason about current state, retrieve fresh information, select tools, adapt its actions, ask for input, and place results in a review queue.
- Distinguish:
  - reminder;
  - scheduled deterministic job;
  - scheduled agent run;
  - event-triggered workflow;
  - long-running monitor.
- Examples:
  - morning brief;
  - weekly review;
  - inbox triage;
  - monitor a changing webpage;
  - refresh a report;
  - follow up on stale tasks;
  - maintain a knowledge base.
- Automation design questions:
  - What triggers the run?
  - What context and tools does it need?
  - What may it do automatically?
  - What requires approval?
  - Where are results delivered?
  - What happens when nothing changes or the run fails?

## 11. Parallel Work with Sub-agents and Separate Tasks

- **Sub-agents** are delegated workers inside an orchestrated parent workflow. They handle bounded work and return findings, tests, reviews, summaries, or artifacts for the parent to synthesize.
- **Separate tasks or threads** are independently managed conversations with their own context, history, working state, lifecycle, and outputs.
- Separate-task context does not automatically merge into the originating task, but results can still be inspected, linked, summarized, or handed back.
- Use sub-agents for parallel work that must converge into one answer, such as independent research, accuracy/clarity/risk reviews, testing, or specialist analysis.
- Use separate tasks for durable workstreams that may continue independently.
- The modern productivity standard includes keeping multiple agents doing useful, clearly bounded work while the human retains prioritization, taste, review, judgment, and accountability.

## 12. Building Software and Projects with AI

### 12.1. How AI writes software

- Code is text, and language models are strong at generating and transforming text.
- An agent can inspect a project, understand existing code, create and edit files, install dependencies, start an application, run tests, inspect logs, reproduce errors, and deploy changes.
- Code translates a plain-language product idea into interfaces, logic, data storage, integrations, automations, and services.
- A robust loop is: specify, inspect, plan, implement, run, test, review, and iterate.
### 12.2. The minimum modern development stack

- **Files and folders:** store code, configuration, assets, data, and documentation.
- **Dependencies and package managers:** reuse and manage external libraries.
- **Front end:** the interface the user sees and interacts with.
- **Back end:** server-side logic, data access, authentication, and integrations.
- **Database:** structured persistent storage an application can query and update.
- **API:** the contract connecting models, applications, databases, and services.
- **Server:** a continuously available process that responds to requests or runs jobs.
- **Local application:** runs primarily on the user's machine.
- **Hosted application:** runs on remote infrastructure and is reached over a network.
- **Serverless:** managed, event-driven execution without directly operating a continuously provisioned server.
- **Authentication:** establishes who a user or system is.
- **Authorization:** determines what that user or system may do.
- **Secrets and environment variables:** store credentials and environment-specific configuration.
- **Git and GitHub:** provide history, branching, collaboration, review, rollback, and automation.
- **Testing:** checks whether the system behaves as expected.
- **Logs and observability:** show what the system is doing and help diagnose failures.
- **Deployment:** makes the system available in its intended environment.
- **Backups and recovery:** protect against data loss and failed changes.
- **Background workers and queues:** perform controlled asynchronous work.
- **Scheduled jobs and long-running services:** keep work running without a user manually triggering every step.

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

## 14. Building a Personal AI Stack

### 14.1. Personalization

- Give the AI durable preferences, working conventions, goals, roles, boundaries, communication style, and verification expectations.
- Separate global personal preferences from project-specific instructions and task-specific briefs.
- Keep personalization inspectable, editable, current, and appropriately scoped.

### 14.2. Connected tools and live context

- Connect the files, browsers, calendars, email, documents, spreadsheets, databases, repositories, task systems, and other applications used in real work.
- Give the least access required and understand where data travels, who stores it, how long it is retained, what the agent may do, and what requires approval.
- Prefer live retrieval for changing facts rather than storing stale copies as permanent truth.

### 14.3. Skills, memory, and automations as an operating layer

- Package repeated work into skills.
- Add automations when work should happen proactively, on a schedule, after an event, or when monitored state changes.
- Combine personalization, connected tools, persistent memory, skills, and automations so the system improves through reuse rather than starting cold.
- Start with one high-value repeated workflow rather than connecting everything at once.

### 14.4. Building the stack

- choose the primary conversational and agent harnesses;
- define personal and project instructions;
- connect one or two high-value tools;
- create a persistent memory layer;
- turn one repeated workflow into a skill;
- schedule one low-risk automation;
- add verification, permission boundaries, backups, and maintenance;
- review the first real runs;
- expand only when the stack is demonstrably useful.

## 15. Open-Weight and Open-Source Models

### 15.1. What “open” means

- Distinguish:
  - open-weight models, whose trained weights can be downloaded and run independently;
  - open-source software around the model;
  - open training data;
  - open training code;
  - open research disclosure.
- A model can be open-weight without every part of its data, training pipeline, runtime, or surrounding service being open source.

### 15.2. Comparing capability

- Do not compare models only through headline benchmarks.
- Evaluate:
  - performance on the user's real tasks;
  - the qualitative “vibe” of interaction and output;
  - instruction following;
  - reliability across longer tasks;
  - reasoning behavior;
  - coding ability;
  - tool and function calling;
  - structured outputs;
  - context length and context reliability;
  - modalities such as text, image, audio, and video;
  - language and domain coverage;
  - safety behavior;
  - latency and throughput.
### 15.3. Operational overhead

- Running an open-weight model may require responsibility for:
  - hardware or cloud accelerators;
  - model download and storage;
  - quantization and hardware fit;
  - inference runtimes;
  - deployment;
  - scaling and concurrency;
  - latency optimization;
  - monitoring;
  - security;
  - maintenance and upgrades;
  - specialist debugging and support.
- The ability to run a model privately does not make the operational burden disappear.

### 15.4. End cost

- Compare total cost rather than only a provider's per-token price.
- Open-weight cost can include hardware or cloud utilization, engineering, operations, monitoring, maintenance, idle capacity, and upgrades.
- Managed API cost bundles much of that operational layer into a usage price.
- Self-hosting may be cheaper for some stable, high-volume, privacy-sensitive workloads; a managed API may be cheaper for variable or lower-volume workloads once operational costs are included.
- There is no universal winner: the answer depends on workload, required capability, privacy, scale, hardware utilization, and the team's ability to operate the system.

## 16. Responsible and Effective Use Across the Stack

- Know whether the model is generating, retrieving, calculating, transforming, reasoning, or acting.
- Treat fluent output as a proposal until evidence or testing supports it.
- Verify facts, citations, calculations, dates, file writes, messages, external updates, and consequential actions.
- Preserve meaningful human control over goals, values, exceptions, approvals, accountability, correction, and redress.
- Understand privacy, data movement, retention, access control, and third-party exposure.
- Cover hallucination, bias, prompt injection, data leakage, tool abuse, impersonation, unsafe autonomy, over-delegation, automation bias, stale retrieval, and hidden assumptions.
- Match review and approval requirements to consequence, reversibility, uncertainty, sensitivity, and the number of affected people.
- Use logs, tests, evaluations, monitoring, red-teaming, and feedback loops to improve systems based on observed performance.
- Recognize hype, unsupported vendor claims, misleading benchmarks, false productivity, and output that creates more cleanup than value.
- Ask:
  - Can this be automated?
  - Should it be automated?
  - Under what safeguards?
  - Who may be affected?
  - Who remains responsible?
  - What happens when it fails?
  - How can the decision be corrected or appealed?
