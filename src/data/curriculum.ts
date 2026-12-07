import { VIDEO_RESOURCES } from "./resources";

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
  videoUrl?: string;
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

const RESOURCE_URL_BY_ID = new Map<string, string>(
  VIDEO_RESOURCES.map((r) => [r.id, r.url]),
);

function makeGroup(
  sectionId: string,
  id: string,
  title: string,
  priority: Priority,
  items: { id: string; title: string }[],
  options?: { subsection?: string; hint?: string; resourceId?: string },
): TopicGroup {
  return {
    id,
    sectionId,
    subsection: options?.subsection,
    title,
    hint: options?.hint,
    videoUrl: options?.resourceId
      ? RESOURCE_URL_BY_ID.get(options.resourceId)
      : undefined,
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

export const CURRICULUM_SECTIONS: CurriculumSection[] = [
  {
    id: "sec-1",
    number: 1,
    title: "Python & Data",
    subtitle: "Core Python, numerical computing, visualization & validation",
    groups: [
      makeGroup(
        "sec-1",
        "1-python",
        "Python Basics to Advance",
        "must",
        [
          { id: "1-python-basics", title: "Loops, functions, lists & dicts" },
          { id: "1-python-oop", title: "OOP (Object-Oriented Programming)" },
          { id: "1-python-decorators", title: "Decorators & generators" },
          { id: "1-python-async", title: "async / await" },
          { id: "1-python-types", title: "Type hints & virtual environments" },
        ],
        { resourceId: "res-python" },
      ),
      makeGroup(
        "sec-1",
        "1-numpy",
        "NumPy",
        "often",
        [
          { id: "1-numpy-arrays", title: "Arrays & vectorization" },
          { id: "1-numpy-slicing", title: "Indexing, slicing & broadcasting" },
          { id: "1-numpy-linalg", title: "Matrix & math operations" },
        ],
        { resourceId: "res-numpy" },
      ),
      makeGroup(
        "sec-1",
        "1-pandas",
        "Pandas",
        "often",
        [
          { id: "1-pandas-df", title: "Series & DataFrames" },
          { id: "1-pandas-clean", title: "Filtering, cleaning & missing data" },
          { id: "1-pandas-agg", title: "GroupBy, merges & CSV/Excel ETL" },
        ],
        { resourceId: "res-pandas" },
      ),
      makeGroup(
        "sec-1",
        "1-dataviz",
        "Data Visualization Tools",
        "often",
        [
          { id: "1-viz-matplotlib", title: "Matplotlib basics" },
          { id: "1-viz-seaborn", title: "Seaborn statistical plots" },
          { id: "1-viz-eda", title: "Exploratory data charts" },
        ],
        { resourceId: "res-dataviz" },
      ),
      makeGroup(
        "sec-1",
        "1-pydantic",
        "Pydantic",
        "must",
        [
          { id: "1-pydantic-models", title: "BaseModel & data validation" },
          { id: "1-pydantic-nested", title: "Nested schemas & custom validators" },
          {
            id: "1-pydantic-structured",
            title: "Structured outputs for FastAPI & LLMs",
          },
        ],
        { resourceId: "res-pydantic" },
      ),
    ],
  },
  {
    id: "sec-2",
    number: 2,
    title: "Tools & Frontend",
    subtitle: "Version control, Linux shell & React UIs",
    groups: [
      makeGroup(
        "sec-2",
        "2-git",
        "Git & GitHub",
        "must",
        [
          { id: "2-git-basics", title: "Commits, staging & history" },
          { id: "2-git-branching", title: "Branching & merging" },
          { id: "2-git-prs", title: "Pull requests & code review" },
        ],
        { resourceId: "res-git" },
      ),
      makeGroup(
        "sec-2",
        "2-linux",
        "Linux & Bash",
        "must",
        [
          { id: "2-linux-nav", title: "File navigation & permissions" },
          { id: "2-linux-pipes", title: "Pipes, grep & processes" },
          { id: "2-linux-scripts", title: "Bash scripting & env variables" },
        ],
        { resourceId: "res-linux-bash" },
      ),
      makeGroup(
        "sec-2",
        "2-react",
        "React One Shot",
        "bonus",
        [
          { id: "2-react-jsx", title: "Components, props & JSX" },
          { id: "2-react-hooks", title: "Hooks (useState, useEffect)" },
          { id: "2-react-api", title: "Fetching APIs & demo UIs" },
        ],
        { resourceId: "res-react" },
      ),
    ],
  },
  {
    id: "sec-3",
    number: 3,
    title: "Backend & APIs",
    subtitle: "FastAPI, REST, auth, Kafka queues & real-time streaming",
    groups: [
      makeGroup(
        "sec-3",
        "3-fastapi",
        "FastAPI",
        "must",
        [
          { id: "3-fastapi-routes", title: "Path/query params & routing" },
          { id: "3-fastapi-models", title: "Request/response Pydantic schemas" },
          { id: "3-fastapi-async", title: "Async endpoints & dependencies" },
        ],
        { resourceId: "res-fastapi" },
      ),
      makeGroup(
        "sec-3",
        "3-rest",
        "REST API",
        "must",
        [
          { id: "3-rest-design", title: "RESTful resource design" },
          { id: "3-rest-methods", title: "HTTP methods & status codes" },
          { id: "3-rest-json", title: "JSON payloads & error handling" },
        ],
        { resourceId: "res-rest-api" },
      ),
      makeGroup(
        "sec-3",
        "3-auth",
        "Authentication",
        "must",
        [
          { id: "3-auth-apikeys", title: "API keys & password hashing" },
          { id: "3-auth-jwt", title: "JWT tokens" },
          { id: "3-auth-oauth", title: "OAuth2 & role-based access" },
        ],
        { resourceId: "res-auth" },
      ),
      makeGroup(
        "sec-3",
        "3-kafka",
        "Kafka Basics",
        "often",
        [
          { id: "3-kafka-topics", title: "Topics, partitions & brokers" },
          { id: "3-kafka-prod-cons", title: "Producers & consumer groups" },
          { id: "3-kafka-events", title: "Async background event pipelines" },
        ],
        { resourceId: "res-kafka" },
      ),
      makeGroup(
        "sec-3",
        "3-websocket",
        "WebSocket & Streaming",
        "often",
        [
          { id: "3-ws-basics", title: "WebSockets bidirectional messaging" },
          {
            id: "3-sse-streaming",
            title: "Server-Sent Events (SSE) for LLM token streaming",
          },
        ],
        { resourceId: "res-websocket" },
      ),
    ],
  },
  {
    id: "sec-4",
    number: 4,
    title: "Databases & Vector DB",
    subtitle: "Relational SQL and vector similarity search",
    groups: [
      makeGroup(
        "sec-4",
        "4-sql",
        "SQL",
        "must",
        [
          { id: "4-sql-joins", title: "SELECT, WHERE & Joins" },
          { id: "4-sql-agg", title: "Aggregations & GROUP BY" },
          { id: "4-sql-windows", title: "Window functions & CTEs" },
          { id: "4-sql-indexes", title: "Indexes & schema design" },
        ],
        { resourceId: "res-sql" },
      ),
      makeGroup(
        "sec-4",
        "4-vectordb",
        "Vector DB",
        "must",
        [
          { id: "4-vdb-embeddings", title: "Storing & indexing embeddings" },
          {
            id: "4-vdb-similarity",
            title: "Cosine / L2 similarity & top-k search",
          },
          {
            id: "4-vdb-filter",
            title: "Metadata filtering & pgvector / Qdrant / Chroma",
          },
        ],
        { resourceId: "res-vectordb" },
      ),
    ],
  },
  {
    id: "sec-5",
    number: 5,
    title: "ML, DL & Gen AI",
    subtitle: "Machine learning, deep learning, LLMs & Gen AI parts 1–3",
    groups: [
      makeGroup(
        "sec-5",
        "5-ml",
        "ML Basics",
        "must",
        [
          { id: "5-ml-sup", title: "Supervised vs unsupervised learning" },
          { id: "5-ml-overfit", title: "Overfitting & train/val/test split" },
          {
            id: "5-ml-metrics",
            title: "Metrics (Accuracy, Precision, Recall, F1, ROC-AUC)",
          },
          { id: "5-ml-sklearn", title: "scikit-learn & feature engineering" },
        ],
        { resourceId: "res-ml" },
      ),
      makeGroup(
        "sec-5",
        "5-dl",
        "DL Basics",
        "often",
        [
          { id: "5-dl-nn", title: "Neural networks & activation functions" },
          { id: "5-dl-backprop", title: "Loss functions, gradient descent & backprop" },
          { id: "5-dl-pytorch", title: "PyTorch tensors & training loop" },
        ],
        { resourceId: "res-dl" },
      ),
      makeGroup(
        "sec-5",
        "5-llm",
        "LLM Fundamentals",
        "must",
        [
          { id: "5-llm-arch", title: "Transformers, attention & tokenization" },
          { id: "5-llm-params", title: "Context window, temperature & top-p" },
          {
            id: "5-llm-prompt",
            title: "System prompts, few-shot & chain-of-thought",
          },
          { id: "5-llm-apis", title: "LLM APIs & structured outputs" },
        ],
        { resourceId: "res-llm" },
      ),
      makeGroup(
        "sec-5",
        "5-genai-1",
        "Gen AI Part 1",
        "must",
        [
          { id: "5-genai1-foundations", title: "Gen AI foundations & API workflows" },
          { id: "5-genai1-chunking", title: "Document parsing & chunking" },
          { id: "5-genai1-rag", title: "RAG pipeline basics" },
        ],
        { resourceId: "res-genai-1" },
      ),
      makeGroup(
        "sec-5",
        "5-genai-2",
        "Gen AI Part 2",
        "must",
        [
          { id: "5-genai2-tools", title: "Function / tool calling" },
          { id: "5-genai2-agents", title: "Agents, memory & orchestration" },
          { id: "5-genai2-frameworks", title: "LangChain / LangGraph & MCP" },
        ],
        { resourceId: "res-genai-2" },
      ),
      makeGroup(
        "sec-5",
        "5-genai-3",
        "Gen AI Part 3",
        "often",
        [
          { id: "5-genai3-evals", title: "Evals, RAG metrics & LLM-as-judge" },
          {
            id: "5-genai3-guardrails",
            title: "Observability, guardrails & security",
          },
          {
            id: "5-genai3-deploy",
            title: "Deployment, cost & latency optimization",
          },
        ],
        { resourceId: "res-genai-3" },
      ),
    ],
  },
  {
    id: "sec-6",
    number: 6,
    title: "Aptitude",
    subtitle: "Quantitative aptitude, logical reasoning & placement prep",
    groups: [
      makeGroup(
        "sec-6",
        "6-aptitude",
        "Aptitude",
        "must",
        [
          {
            id: "6-apt-quant",
            title: "Quantitative aptitude (percentages, ratios, probability)",
          },
          { id: "6-apt-logic", title: "Logical reasoning & puzzles" },
          { id: "6-apt-speed", title: "Timed speed & accuracy practice" },
        ],
        { resourceId: "res-aptitude" },
      ),
    ],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "phase-1",
    phaseNumber: 1,
    title: "Python & Data",
    description:
      "Python Basics to Advance, NumPy, Pandas, Data Visualization Tools, and Pydantic.",
    sectionIds: ["sec-1"],
    badge: "5 Resources",
  },
  {
    id: "phase-2",
    phaseNumber: 2,
    title: "Tools & Frontend",
    description: "Git & GitHub, Linux & Bash, and React One Shot.",
    sectionIds: ["sec-2"],
    badge: "3 Resources",
  },
  {
    id: "phase-3",
    phaseNumber: 3,
    title: "Backend & APIs",
    description:
      "FastAPI, REST API, Authentication, Kafka Basics, and WebSocket & Streaming.",
    sectionIds: ["sec-3"],
    badge: "5 Resources",
  },
  {
    id: "phase-4",
    phaseNumber: 4,
    title: "Databases & Vector DB",
    description: "SQL queries & schema design plus Vector DB similarity search.",
    sectionIds: ["sec-4"],
    badge: "2 Resources",
  },
  {
    id: "phase-5",
    phaseNumber: 5,
    title: "ML, DL & Gen AI",
    description:
      "ML Basics, DL Basics, LLM Fundamentals, and Gen AI Parts 1, 2 & 3.",
    sectionIds: ["sec-5"],
    badge: "6 Resources",
  },
  {
    id: "phase-6",
    phaseNumber: 6,
    title: "Aptitude & Interview Prep",
    description:
      "Quantitative aptitude, logical reasoning, and timed test readiness.",
    sectionIds: ["sec-6"],
    badge: "1 Resource",
  },
];

export const ALL_SUBTOPICS: SubtopicItem[] = CURRICULUM_SECTIONS.flatMap(
  (sec) => sec.groups.flatMap((g) => g.subtopics),
);
