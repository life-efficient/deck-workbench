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
