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
