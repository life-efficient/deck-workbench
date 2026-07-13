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
