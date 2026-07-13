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
