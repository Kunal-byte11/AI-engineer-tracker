export type Priority = "must" | "often" | "bonus";

export type TopicStatus = "todo" | "done";

export interface SubtopicItem {
  id: string;
  sectionId: string;
  groupId: string;
  groupTitle: string;
  subsection?: string;
  title: string;
  priority: Priority;
}

export interface TopicGroup {
  id: string;
  sectionId: string;
  subsection?: string;
  title: string;
  hint?: string;
  priority: Priority;
  subtopics: SubtopicItem[];
}

export interface CurriculumSection {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  groups: TopicGroup[];
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  description: string;
  sectionIds: string[];
  badge: string;
}

export const PRIORITY_META: Record<
  Priority,
  {
    label: string;
    shortLabel: string;
    emoji: string;
    description: string;
  }
> = {
  must: {
    label: "Must-Have",
    shortLabel: "Core",
    emoji: "🔴",
    description: "Almost every job asks for it",
  },
  often: {
    label: "Asked Often",
    shortLabel: "Often",
    emoji: "🟡",
    description: "Asked often in interviews and projects",
  },
  bonus: {
    label: "Bonus",
    shortLabel: "Bonus",
    emoji: "🟢",
    description: "A bonus that differentiates you",
  },
};

function makeGroup(
  sectionId: string,
  id: string,
  title: string,
  priority: Priority,
  items: { id: string; title: string }[],
  options?: { subsection?: string; hint?: string },
): TopicGroup {
  return {
    id,
    sectionId,
    subsection: options?.subsection,
    title,
    hint: options?.hint,
    priority,
    subtopics: items.map((item) => ({
      id: item.id,
      sectionId,
      groupId: id,
      groupTitle: title,
      subsection: options?.subsection,
      title: item.title,
      priority,
    })),
  };
}

function makeSingle(
  sectionId: string,
  id: string,
  title: string,
  priority: Priority,
  options?: { subsection?: string; hint?: string },
): TopicGroup {
  return makeGroup(sectionId, id, title, priority, [{ id, title }], options);
}

export const CURRICULUM_SECTIONS: CurriculumSection[] = [
  {
    id: "sec-1",
    number: 1,
    title: "Programming and CS foundations",
    groups: [
      makeGroup("sec-1", "1-python", "Python", "must", [
        { id: "1-python-oop", title: "OOP (Object-Oriented Programming)" },
        { id: "1-python-decorators", title: "Decorators" },
        { id: "1-python-generators", title: "Generators" },
        { id: "1-python-async", title: "async / await" },
        { id: "1-python-types", title: "Type hints" },
        { id: "1-python-venv", title: "Virtual environments" },
        { id: "1-python-packaging", title: "Packaging" },
      ]),
      makeGroup(
        "sec-1",
        "1-pydantic",
        "Pydantic",
        "must",
        [
          { id: "1-pydantic-validation", title: "Data validation" },
          {
            id: "1-pydantic-structured",
            title: "Structured outputs (used everywhere in LLM work)",
          },
        ],
      ),
      makeGroup("sec-1", "1-dsa", "Data structures and algorithms", "must", [
        { id: "1-dsa-arrays", title: "Arrays" },
        { id: "1-dsa-hashmaps", title: "Hashmaps" },
        { id: "1-dsa-trees", title: "Trees" },
        { id: "1-dsa-graphs", title: "Graphs" },
        { id: "1-dsa-sorting", title: "Sorting" },
        { id: "1-dsa-dp", title: "DP basics" },
      ]),
      makeGroup("sec-1", "1-git", "Git and GitHub", "must", [
        { id: "1-git-branching", title: "Branching" },
        { id: "1-git-prs", title: "Pull requests" },
        { id: "1-git-review", title: "Code review" },
      ]),
      makeSingle("sec-1", "1-linux", "Linux and bash basics", "must"),
      makeGroup("sec-1", "1-testing", "Testing, logging & resilience", "often", [
        { id: "1-pytest", title: "pytest (testing)" },
        { id: "1-logging", title: "Logging" },
        { id: "1-errors", title: "Error handling" },
        { id: "1-retries", title: "Retries" },
      ]),
      makeGroup("sec-1", "1-demo-ui", "Quick demo UIs", "bonus", [
        { id: "1-ts-js", title: "TypeScript / JavaScript" },
        {
          id: "1-react-streamlit",
          title: "React or Streamlit for quick demo UIs",
        },
      ]),
    ],
  },
  {
    id: "sec-2",
    number: 2,
    title: "Backend and APIs",
    groups: [
      makeSingle("sec-2", "2-fastapi", "FastAPI", "must"),
      makeGroup("sec-2", "2-rest", "REST & HTTP fundamentals", "must", [
        { id: "2-rest-design", title: "REST design" },
        { id: "2-rest-json", title: "JSON" },
        { id: "2-rest-status", title: "HTTP status codes" },
      ]),
      makeGroup("sec-2", "2-auth", "Authentication", "must", [
        { id: "2-auth-apikeys", title: "API keys" },
        { id: "2-auth-jwt", title: "JWT / OAuth basics" },
      ]),
      makeGroup(
        "sec-2",
        "2-async-jobs",
        "Async programming, background jobs & queues",
        "often",
        [
          { id: "2-async-prog", title: "Async programming" },
          { id: "2-celery", title: "Background jobs (Celery or similar)" },
          {
            id: "2-queues",
            title: "Queues (Redis, RabbitMQ or Kafka basics)",
          },
        ],
      ),
      makeGroup(
        "sec-2",
        "2-streaming",
        "WebSockets and streaming (SSE)",
        "often",
        [
          { id: "2-websockets", title: "WebSockets" },
          {
            id: "2-sse",
            title: "Server-Sent Events (SSE) for token streaming",
          },
        ],
      ),
      makeGroup("sec-2", "2-resilience", "API resilience & protection", "often", [
        { id: "2-ratelimit", title: "Rate limiting" },
        { id: "2-caching", title: "Caching" },
        { id: "2-idempotency", title: "Idempotency" },
      ]),
    ],
  },
  {
    id: "sec-3",
    number: 3,
    title: "Databases and data",
    groups: [
      makeGroup("sec-3", "3-sql", "SQL with PostgreSQL", "must", [
        { id: "3-sql-joins", title: "Joins" },
        { id: "3-sql-agg", title: "Aggregations" },
        { id: "3-sql-windows", title: "Window functions" },
        { id: "3-sql-indexes", title: "Indexes" },
      ]),
      makeSingle(
        "sec-3",
        "3-pgvector",
        "pgvector or another vector DB (see section 6)",
        "must",
      ),
      makeGroup("sec-3", "3-nosql", "NoSQL & in-memory stores", "often", [
        { id: "3-mongodb", title: "MongoDB" },
        { id: "3-redis", title: "Redis (cache and memory)" },
      ]),
      makeGroup("sec-3", "3-pandas-numpy", "Pandas and NumPy", "often", [
        { id: "3-pandas", title: "Pandas" },
        { id: "3-numpy", title: "NumPy" },
      ]),
      makeGroup("sec-3", "3-etl", "Data cleaning and ETL", "often", [
        { id: "3-etl-pdfs", title: "PDFs" },
        { id: "3-etl-excel", title: "Excel" },
        { id: "3-etl-html", title: "HTML" },
        { id: "3-etl-scanned", title: "Scanned documents" },
      ]),
      makeGroup("sec-3", "3-warehouses", "Data warehouses & Spark", "bonus", [
        {
          id: "3-dw",
          title: "Data warehouses (BigQuery, Snowflake)",
        },
        { id: "3-spark", title: "Spark basics" },
      ]),
    ],
  },
  {
    id: "sec-4",
    number: 4,
    title: "ML and deep learning fundamentals",
    groups: [
      makeGroup("sec-4", "4-core-ml", "Core ML concepts", "must", [
        { id: "4-sup-unsup", title: "Supervised vs unsupervised learning" },
        { id: "4-overfitting", title: "Overfitting & bias-variance" },
        { id: "4-splits", title: "Train / val / test split" },
        { id: "4-cv", title: "Cross-validation" },
      ]),
      makeGroup("sec-4", "4-metrics", "Evaluation metrics", "must", [
        { id: "4-acc", title: "Accuracy" },
        { id: "4-prec-rec", title: "Precision & recall" },
        { id: "4-f1", title: "F1 score" },
        { id: "4-roc", title: "ROC-AUC" },
        { id: "4-cm", title: "Confusion matrix" },
      ]),
      makeSingle(
        "sec-4",
        "4-embeddings",
        "Embeddings and cosine similarity",
        "must",
      ),
      makeGroup(
        "sec-4",
        "4-sklearn",
        "scikit-learn & feature engineering",
        "often",
        [
          { id: "4-sklearn-lib", title: "scikit-learn" },
          { id: "4-feat-eng", title: "Basic feature engineering" },
        ],
      ),
      makeGroup("sec-4", "4-nn", "Neural network basics", "often", [
        { id: "4-backprop", title: "Backpropagation" },
        { id: "4-gd", title: "Gradient descent" },
        { id: "4-loss", title: "Loss functions" },
      ]),
      makeSingle("sec-4", "4-pytorch", "PyTorch basics", "often"),
      makeGroup(
        "sec-4",
        "4-transformers",
        "Transformer architecture (conceptual)",
        "often",
        [
          { id: "4-attention", title: "Attention" },
          { id: "4-tokenization", title: "Tokenization" },
          { id: "4-ctx-win", title: "Context window" },
          { id: "4-pos-enc", title: "Positional encoding" },
        ],
      ),
      makeGroup("sec-4", "4-classical", "CNN/RNN & classical NLP", "bonus", [
        { id: "4-cnn-rnn", title: "CNN / RNN basics" },
        { id: "4-tfidf-bm25", title: "Classical NLP (TF-IDF, BM25)" },
      ]),
    ],
  },
  {
    id: "sec-5",
    number: 5,
    title: "LLM fundamentals and prompting",
    groups: [
      makeGroup(
        "sec-5",
        "5-apis",
        "LLM APIs",
        "must",
        [
          { id: "5-api-openai", title: "OpenAI API" },
          { id: "5-api-anthropic", title: "Anthropic API" },
          { id: "5-api-gemini", title: "Gemini API" },
        ],
        {
          hint: "Learn at least two, because many companies use multiple providers.",
        },
      ),
      makeGroup("sec-5", "5-prompting", "Prompt engineering", "must", [
        { id: "5-sys-prompts", title: "System prompts" },
        { id: "5-fewshot", title: "Few-shot prompting" },
        { id: "5-cot", title: "Chain-of-thought" },
        { id: "5-role-fmt", title: "Role / format control" },
      ]),
      makeGroup("sec-5", "5-structured", "Structured outputs", "must", [
        { id: "5-json-schema", title: "JSON schema" },
        { id: "5-pydantic-parse", title: "Pydantic parsing" },
      ]),
      makeSingle("sec-5", "5-tools", "Function / tool calling", "must"),
      makeGroup("sec-5", "5-sampling", "Sampling parameters", "must", [
        { id: "5-temp", title: "Temperature" },
        { id: "5-topp", title: "top-p" },
        { id: "5-maxtok", title: "max tokens" },
        { id: "5-stop", title: "Stop sequences" },
      ]),
      makeGroup("sec-5", "5-tokens", "Tokens, limits & economics", "must", [
        { id: "5-ctx-limits", title: "Tokens & context window limits" },
        { id: "5-cost-calc", title: "Cost calculation" },
        { id: "5-latency-calc", title: "Latency calculation" },
      ]),
      makeGroup("sec-5", "5-api-opt", "Prompt caching, batch & streaming", "often", [
        { id: "5-prompt-cache", title: "Prompt caching" },
        { id: "5-batch-api", title: "Batch APIs" },
        { id: "5-streaming", title: "Streaming" },
      ]),
      makeGroup("sec-5", "5-ctx-eng", "Context engineering", "often", [
        { id: "5-ctx-what", title: "What goes into the context" },
        { id: "5-ctx-memory", title: "Memory" },
        { id: "5-ctx-summary", title: "Summarization" },
      ]),
      makeGroup("sec-5", "5-multimodal", "Multimodal inputs", "often", [
        { id: "5-mm-images", title: "Images" },
        { id: "5-mm-pdfs", title: "PDFs" },
        { id: "5-mm-audio", title: "Audio" },
      ]),
      makeGroup("sec-5", "5-oss", "Open-source models", "often", [
        { id: "5-hf", title: "Hugging Face" },
        { id: "5-oss-models", title: "Llama, Mistral, Qwen" },
        { id: "5-ollama", title: "Running locally with Ollama" },
      ]),
    ],
  },
  {
    id: "sec-6",
    number: 6,
    title: "RAG",
    subtitle: "A core skill",
    groups: [
      makeGroup("sec-6", "6-parsing", "Document loading and parsing", "must", [
        { id: "6-parse-pdf-docx", title: "PDF & DOCX" },
        { id: "6-parse-html-tables", title: "HTML & tables" },
        { id: "6-parse-ocr", title: "OCR (Tesseract or cloud OCR)" },
      ]),
      makeGroup("sec-6", "6-chunking", "Chunking strategies", "must", [
        { id: "6-chunk-fixed", title: "Fixed chunking" },
        { id: "6-chunk-recursive", title: "Recursive chunking" },
        { id: "6-chunk-semantic", title: "Semantic chunking" },
        { id: "6-chunk-structure", title: "Structure-aware chunking" },
      ]),
      makeSingle(
        "sec-6",
        "6-embed-models",
        "Embedding models and how to choose one",
        "must",
      ),
      makeGroup(
        "sec-6",
        "6-vectordb",
        "Vector databases",
        "must",
        [
          { id: "6-vdb-pgvector", title: "pgvector" },
          { id: "6-vdb-local", title: "Qdrant / Chroma / FAISS" },
          { id: "6-vdb-managed", title: "Pinecone / Weaviate / Milvus" },
        ],
        { hint: "Know the idea, pick one deeply." },
      ),
      makeGroup("sec-6", "6-retrieval", "Retrieval", "must", [
        { id: "6-ret-topk", title: "top-k" },
        { id: "6-ret-sim", title: "Similarity metrics" },
        { id: "6-ret-meta", title: "Metadata filtering" },
      ]),
      makeGroup("sec-6", "6-hybrid", "Hybrid search and reranking", "must", [
        { id: "6-hybrid-bm25", title: "Hybrid search (BM25 + vectors)" },
        {
          id: "6-rerank",
          title: "Reranking (cross-encoders, Cohere Rerank)",
        },
      ]),
      makeGroup("sec-6", "6-query", "Query transformations", "often", [
        { id: "6-q-rewrite", title: "Query rewriting" },
        { id: "6-q-multi", title: "Multi-query" },
        { id: "6-q-hyde", title: "HyDE" },
        { id: "6-q-routing", title: "Query routing" },
      ]),
      makeGroup("sec-6", "6-grounding", "Citations and grounding", "often", [
        { id: "6-citations", title: "Citations and grounding" },
        { id: "6-idk", title: 'Handling "I don\'t know"' },
      ]),
      makeSingle(
        "sec-6",
        "6-multitenant",
        "Multi-tenant RAG and access control",
        "often",
      ),
      makeGroup("sec-6", "6-advanced", "Advanced RAG patterns", "bonus", [
        { id: "6-graphrag", title: "GraphRAG" },
        { id: "6-agentic-rag", title: "Agentic RAG" },
        { id: "6-mm-rag", title: "Multimodal RAG" },
        { id: "6-vectorless", title: "Vectorless RAG" },
      ]),
    ],
  },
  {
    id: "sec-7",
    number: 7,
    title: "Agents and orchestration",
    groups: [
      makeGroup("sec-7", "7-agent-core", "What an agent is", "must", [
        {
          id: "7-loop",
          title: "The loop: reason, call tool, observe, repeat",
        },
        { id: "7-when-not", title: "Know when NOT to use an agent" },
      ]),
      makeGroup("sec-7", "7-tools", "Tool design", "must", [
        { id: "7-tool-schemas", title: "Schemas" },
        { id: "7-tool-errors", title: "Error handling" },
        { id: "7-tool-retries", title: "Retries & timeouts" },
      ]),
      makeGroup("sec-7", "7-mcp", "MCP (Model Context Protocol)", "must", [
        { id: "7-mcp-consume", title: "Consuming MCP servers" },
        { id: "7-mcp-build", title: "Building MCP servers" },
      ]),
      makeGroup(
        "sec-7",
        "7-langchain",
        "LangChain and LangGraph",
        "often",
        [
          { id: "7-lc", title: "LangChain" },
          { id: "7-lg", title: "LangGraph" },
        ],
        { hint: "The most-asked frameworks in job posts." },
      ),
      makeSingle("sec-7", "7-llamaindex", "LlamaIndex (strong for RAG)", "often"),
      makeGroup("sec-7", "7-sdks", "Provider Agent SDKs", "often", [
        { id: "7-openai-agents", title: "OpenAI Agents SDK" },
        {
          id: "7-anthropic-agents",
          title: "Anthropic SDK & Claude Agent SDK",
        },
      ]),
      makeGroup("sec-7", "7-state", "Memory, planning & state", "often", [
        { id: "7-memory", title: "Memory (short-term and long-term)" },
        { id: "7-planning", title: "Planning" },
        { id: "7-hitl", title: "Human-in-the-loop" },
        { id: "7-state-mgmt", title: "State management" },
      ]),
      makeGroup("sec-7", "7-multiagent", "Multi-agent frameworks", "bonus", [
        { id: "7-crew-autogen", title: "CrewAI / AutoGen" },
        { id: "7-multi-patterns", title: "Multi-agent patterns" },
      ]),
      makeSingle(
        "sec-7",
        "7-n8n",
        "n8n or similar workflow automation for quick client wins",
        "bonus",
      ),
    ],
  },
  {
    id: "sec-8",
    number: 8,
    title: "Fine-tuning",
    subtitle: "Know when and why",
    groups: [
      makeSingle(
        "sec-8",
        "8-decision",
        "Prompting vs RAG vs fine-tuning, and how to decide between them",
        "often",
      ),
      makeGroup("sec-8", "8-lora", "Instruction tuning & LoRA", "often", [
        { id: "8-lora-qlora", title: "LoRA / QLoRA" },
        { id: "8-inst-tuning", title: "Instruction tuning" },
        { id: "8-dataset-prep", title: "Dataset preparation" },
      ]),
      makeGroup("sec-8", "8-hf-stack", "Fine-tuning libraries", "often", [
        { id: "8-hf-trans", title: "Hugging Face Transformers" },
        { id: "8-peft", title: "PEFT" },
        { id: "8-trl", title: "TRL" },
      ]),
      makeGroup("sec-8", "8-alignment", "RLHF, distillation & quantization", "bonus", [
        { id: "8-rlhf-dpo", title: "RLHF / DPO concepts" },
        { id: "8-distill", title: "Distillation" },
        { id: "8-quant", title: "Quantization (GGUF, AWQ)" },
      ]),
    ],
  },
  {
    id: "sec-9",
    number: 9,
    title: "Evaluation",
    subtitle: "The differentiator",
    groups: [
      makeSingle(
        "sec-9",
        "9-golden",
        "Building a golden dataset (50-200 hand-labeled real examples)",
        "must",
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-offline-online",
        "Offline vs online evals & regression testing",
        "must",
        [
          { id: "9-offline-vs-online", title: "Offline vs online evals" },
          {
            id: "9-regression",
            title: "Regression testing for prompt and model changes",
          },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-ret-metrics",
        "Retrieval metrics",
        "must",
        [
          { id: "9-m-recall", title: "recall@k" },
          { id: "9-m-precision", title: "precision@k" },
          { id: "9-m-mrr", title: "MRR" },
          { id: "9-m-ndcg", title: "nDCG" },
          { id: "9-m-hit", title: "Hit rate" },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-gen-metrics",
        "Generation metrics",
        "must",
        [
          { id: "9-g-faithful", title: "Faithfulness / groundedness" },
          { id: "9-g-relevance", title: "Answer relevance" },
          { id: "9-g-correctness", title: "Correctness" },
          { id: "9-g-ctx", title: "Context precision / recall" },
          { id: "9-g-hallucination", title: "Hallucination rate" },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-judge",
        "LLM-as-judge",
        "must",
        [
          { id: "9-j-rubric", title: "Rubric design & judging prompts" },
          { id: "9-j-pairwise", title: "Pairwise comparison" },
          {
            id: "9-j-biases",
            title: "Biases (position, verbosity, self-preference)",
          },
          { id: "9-j-calibrate", title: "Calibrating judge against human labels" },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-classic",
        "Classic text metrics",
        "often",
        [
          { id: "9-c-em-f1", title: "Exact match & F1" },
          { id: "9-c-bleu-rouge", title: "BLEU / ROUGE" },
        ],
        { subsection: "Concepts", hint: "Limited value, but asked about." },
      ),
      makeGroup(
        "sec-9",
        "9-agent-evals",
        "Agent evals",
        "often",
        [
          { id: "9-a-success", title: "Task success rate" },
          { id: "9-a-tool", title: "Tool-call accuracy" },
          { id: "9-a-traj", title: "Trajectory evaluation" },
          { id: "9-a-steps", title: "Step count" },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-struct-evals",
        "Structured-output evals",
        "often",
        [
          { id: "9-s-schema", title: "Schema validity" },
          {
            id: "9-s-field",
            title: "Field-level accuracy (key for extraction projects)",
          },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-safety-evals",
        "Safety evals",
        "often",
        [
          { id: "9-safe-inj", title: "Prompt injection tests" },
          { id: "9-safe-jail", title: "Jailbreak tests" },
          { id: "9-safe-pii", title: "PII leakage" },
          { id: "9-safe-red", title: "Red teaming" },
        ],
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-human-eval",
        "Human evaluation",
        "often",
        [
          { id: "9-h-workflow", title: "Annotation workflows" },
          { id: "9-h-iaa", title: "Inter-annotator agreement" },
        ],
        { subsection: "Concepts" },
      ),
      makeSingle(
        "sec-9",
        "9-synthetic",
        "Synthetic test data generation",
        "often",
        { subsection: "Concepts" },
      ),
      makeGroup(
        "sec-9",
        "9-online",
        "Online signals",
        "often",
        [
          { id: "9-o-thumbs", title: "Thumbs up / down" },
          { id: "9-o-ab", title: "A/B tests" },
          { id: "9-o-loops", title: "User feedback loops" },
        ],
        { subsection: "Concepts" },
      ),
      makeSingle(
        "sec-9",
        "9-benchmarks",
        "Public benchmarks (MMLU, SWE-bench and others) and their limits",
        "bonus",
        { subsection: "Concepts" },
      ),
      makeSingle(
        "sec-9",
        "9-langfuse",
        "Langfuse or LangSmith (tracing plus evals)",
        "must",
        { subsection: "Tools" },
      ),
      makeGroup(
        "sec-9",
        "9-eval-libs",
        "Eval frameworks",
        "often",
        [
          { id: "9-t-ragas", title: "Ragas" },
          { id: "9-t-deepeval", title: "DeepEval" },
          { id: "9-t-promptfoo", title: "promptfoo" },
        ],
        { subsection: "Tools" },
      ),
      makeGroup(
        "sec-9",
        "9-eval-platforms",
        "Eval platforms",
        "often",
        [
          { id: "9-t-braintrust", title: "Braintrust" },
          { id: "9-t-phoenix", title: "Arize Phoenix" },
          { id: "9-t-oai-evals", title: "OpenAI Evals" },
        ],
        { subsection: "Tools" },
      ),
      makeSingle(
        "sec-9",
        "9-pytest-evals",
        "Homemade eval harness with pytest + scripts",
        "often",
        {
          subsection: "Tools",
          hint: "A homemade eval harness impresses interviewers more than a tool name.",
        },
      ),
    ],
  },
  {
    id: "sec-10",
    number: 10,
    title: "Observability, guardrails and security",
    groups: [
      makeGroup(
        "sec-10",
        "10-tracing",
        "Tracing and logging every LLM call",
        "must",
        [
          { id: "10-tr-prompts", title: "Prompts & outputs" },
          { id: "10-tr-metrics", title: "Latency, tokens & cost" },
        ],
      ),
      makeGroup("sec-10", "10-security", "LLM security risks", "must", [
        { id: "10-inj", title: "Prompt injection (direct and indirect)" },
        { id: "10-exfil", title: "Data exfiltration risks" },
      ]),
      makeGroup("sec-10", "10-guardrails", "Guardrails", "often", [
        {
          id: "10-gr-io",
          title: "Input/output validation & custom Pydantic checks",
        },
        { id: "10-gr-pii", title: "PII redaction" },
        {
          id: "10-gr-filters",
          title: "Content filters (Guardrails AI, NeMo Guardrails)",
        },
      ]),
      makeGroup("sec-10", "10-reliability", "Reliability patterns", "often", [
        { id: "10-rel-fallbacks", title: "Fallbacks & retries" },
        {
          id: "10-rel-cb",
          title: "Circuit breakers & graceful degradation",
        },
      ]),
      makeGroup("sec-10", "10-cost", "Cost control", "often", [
        { id: "10-cost-cache", title: "Caching" },
        { id: "10-cost-small", title: "Smaller models for easy tasks" },
        { id: "10-cost-route", title: "Routing" },
      ]),
      makeGroup("sec-10", "10-latency", "Latency optimization", "often", [
        { id: "10-lat-stream", title: "Streaming" },
        { id: "10-lat-parallel", title: "Parallel calls" },
        { id: "10-lat-cache", title: "Prompt caching" },
      ]),
      makeSingle(
        "sec-10",
        "10-responsible",
        "Responsible AI basics and compliance (data privacy, GDPR/DPDP awareness)",
        "bonus",
      ),
    ],
  },
  {
    id: "sec-11",
    number: 11,
    title: "Deployment and infrastructure",
    groups: [
      makeSingle("sec-11", "11-docker", "Docker", "must"),
      makeGroup("sec-11", "11-cloud", "One cloud platform", "must", [
        { id: "11-aws", title: "AWS (EC2, S3, Lambda, Bedrock)" },
        { id: "11-gcp", title: "GCP (Vertex AI)" },
        { id: "11-azure", title: "Azure (OpenAI Service)" },
      ]),
      makeSingle(
        "sec-11",
        "11-secrets",
        "Environment variables, secrets management",
        "must",
      ),
      makeSingle("sec-11", "11-cicd", "CI/CD (GitHub Actions)", "often"),
      makeGroup("sec-11", "11-paas", "App hosting", "often", [
        { id: "11-paas-platforms", title: "Render, Railway, or Vercel" },
        { id: "11-paas-vm", title: "Plain VM deployment" },
      ]),
      makeSingle("sec-11", "11-k8s", "Basic Kubernetes awareness", "often"),
      makeGroup("sec-11", "11-serving", "Serving open models", "bonus", [
        { id: "11-vllm-tgi", title: "vLLM / Hugging Face TGI" },
        { id: "11-ollama", title: "Ollama" },
        { id: "11-gpu", title: "GPU basics" },
      ]),
      makeGroup("sec-11", "11-mlops", "MLOps tools", "bonus", [
        { id: "11-mlflow", title: "MLflow" },
        { id: "11-wandb", title: "Weights & Biases" },
        { id: "11-dvc", title: "DVC" },
      ]),
    ],
  },
  {
    id: "sec-12",
    number: 12,
    title: "FDE-specific skills",
    subtitle: "What separates you from other AI engineers",
    groups: [
      makeSingle(
        "sec-12",
        "12-requirements",
        "Requirement gathering and turning vague asks into scoped tasks",
        "must",
      ),
      makeGroup("sec-12", "12-docs", "Technical documentation", "must", [
        { id: "12-doc-readme", title: "Writing README files" },
        { id: "12-doc-arch", title: "Architecture diagrams" },
        { id: "12-doc-summary", title: "One-page summaries" },
      ]),
      makeSingle(
        "sec-12",
        "12-demos",
        "Live demos to non-technical people",
        "must",
      ),
      makeGroup(
        "sec-12",
        "12-integrations",
        "Integrating with customer systems",
        "must",
        [
          { id: "12-int-api-sql", title: "REST APIs & SQL databases" },
          { id: "12-int-files", title: "SFTP & Excel / CSV" },
          { id: "12-int-comms", title: "Email, Slack & CRMs" },
        ],
      ),
      makeSingle(
        "sec-12",
        "12-estimation",
        'Estimation, scope management, saying "not yet" clearly',
        "often",
      ),
      makeSingle(
        "sec-12",
        "12-domain",
        "Domain basics in one industry (finance, healthcare, logistics or retail)",
        "often",
      ),
    ],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "phase-1",
    phaseNumber: 1,
    title: "Python, Git, SQL, FastAPI",
    description:
      "Build rock-solid engineering foundations: Python + Pydantic, backend APIs, and PostgreSQL.",
    sectionIds: ["sec-1", "sec-2", "sec-3"],
    badge: "Sections 1–3",
  },
  {
    id: "phase-2",
    phaseNumber: 2,
    title: "LLM APIs, prompting, structured outputs & tool calling",
    description:
      "Master multi-provider LLM APIs, prompt engineering, JSON schemas, and function calling.",
    sectionIds: ["sec-5"],
    badge: "Section 5",
  },
  {
    id: "phase-3",
    phaseNumber: 3,
    title: "RAG & your first small project",
    description:
      "Document parsing, chunking, embeddings, vector DBs, hybrid search, and reranking.",
    sectionIds: ["sec-6"],
    badge: "Section 6",
  },
  {
    id: "phase-4",
    phaseNumber: 4,
    title: "ML basics, as needed",
    description:
      "Understand evaluation metrics, overfitting, embeddings, cosine similarity, and transformers.",
    sectionIds: ["sec-4"],
    badge: "Section 4",
  },
  {
    id: "phase-5",
    phaseNumber: 5,
    title: "Agents, MCP & LangGraph",
    description:
      "Build reliable tool-using agents, MCP servers, state management, and know when NOT to use an agent.",
    sectionIds: ["sec-7"],
    badge: "Section 7",
  },
  {
    id: "phase-6",
    phaseNumber: 6,
    title: "Evals, observability & guardrails",
    description:
      "The differentiator: golden datasets, LLM-as-judge, tracing, cost/latency controls, and security.",
    sectionIds: ["sec-9", "sec-10"],
    badge: "Sections 9–10",
  },
  {
    id: "phase-7",
    phaseNumber: 7,
    title: "Deployment",
    description:
      "Containerize with Docker, manage secrets safely, and ship to AWS/GCP/Azure or PaaS.",
    sectionIds: ["sec-11"],
    badge: "Section 11",
  },
  {
    id: "phase-8",
    phaseNumber: 8,
    title: "Fine-tuning (last)",
    description:
      "Learn last because most client work doesn't need it — focus on knowing when vs prompting/RAG, plus LoRA/PEFT.",
    sectionIds: ["sec-8"],
    badge: "Section 8",
  },
];

export const FDE_CONTINUOUS_SECTION_ID = "sec-12";

export const ALL_SUBTOPICS: SubtopicItem[] = CURRICULUM_SECTIONS.flatMap(
  (sec) => sec.groups.flatMap((g) => g.subtopics),
);
