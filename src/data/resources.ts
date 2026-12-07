export type ResourceCategory =
  | "python-data"
  | "dev-frontend"
  | "backend-apis"
  | "databases"
  | "ml-genai"
  | "aptitude";

export interface ResourceCategoryMeta {
  id: ResourceCategory;
  label: string;
  description: string;
}

export interface VideoResource {
  id: string;
  order: number;
  title: string;
  url: string;
  category: ResourceCategory;
}

export const RESOURCE_CATEGORIES: ResourceCategoryMeta[] = [
  {
    id: "python-data",
    label: "Python & Data",
    description: "Core Python, numerical computing, data analysis, and validation",
  },
  {
    id: "dev-frontend",
    label: "Tools & Frontend",
    description: "Version control, Linux/Bash workflow, and React UIs",
  },
  {
    id: "backend-apis",
    label: "Backend & APIs",
    description: "FastAPI, REST, auth, Kafka queues, and WebSocket streaming",
  },
  {
    id: "databases",
    label: "Databases & Vector DB",
    description: "Relational SQL and vector databases for retrieval",
  },
  {
    id: "ml-genai",
    label: "ML, DL & Gen AI",
    description: "Machine learning, deep learning, LLMs, and Generative AI series",
  },
  {
    id: "aptitude",
    label: "Aptitude",
    description: "Quantitative aptitude, logical reasoning, and interview prep",
  },
];

export const VIDEO_RESOURCES: VideoResource[] = [
  {
    id: "res-python",
    order: 1,
    title: "Python Basics to Advance",
    url: "https://youtu.be/_aWbUudZ5Yo",
    category: "python-data",
  },
  {
    id: "res-numpy",
    order: 2,
    title: "NumPy",
    url: "https://youtu.be/Utgwk0r9Zq4",
    category: "python-data",
  },
  {
    id: "res-pandas",
    order: 3,
    title: "Pandas",
    url: "https://youtu.be/QUaSmqBeR9w",
    category: "python-data",
  },
  {
    id: "res-dataviz",
    order: 4,
    title: "Data Visualization Tools",
    url: "https://youtu.be/-jTD74eEy2I",
    category: "python-data",
  },
  {
    id: "res-pydantic",
    order: 5,
    title: "Pydantic",
    url: "https://youtu.be/lRArylZCeOs",
    category: "python-data",
  },
  {
    id: "res-git",
    order: 6,
    title: "Git & GitHub",
    url: "https://youtu.be/AB3J8ufDYHQ",
    category: "dev-frontend",
  },
  {
    id: "res-linux-bash",
    order: 7,
    title: "Linux & Bash",
    url: "https://youtu.be/e01GGTKmtpc",
    category: "dev-frontend",
  },
  {
    id: "res-react",
    order: 8,
    title: "React One Shot",
    url: "https://youtu.be/Xe8CkYZvCig",
    category: "dev-frontend",
  },
  {
    id: "res-fastapi",
    order: 9,
    title: "FastAPI",
    url: "https://youtu.be/pGQfWLN2tMY",
    category: "backend-apis",
  },
  {
    id: "res-rest-api",
    order: 10,
    title: "REST API",
    url: "https://www.youtube.com/live/-58TX3yCHI4",
    category: "backend-apis",
  },
  {
    id: "res-auth",
    order: 11,
    title: "Authentication",
    url: "https://youtu.be/pkKn8q5AvsY",
    category: "backend-apis",
  },
  {
    id: "res-kafka",
    order: 12,
    title: "Kafka Basics",
    url: "https://youtu.be/ZJJHm_bd9Zo",
    category: "backend-apis",
  },
  {
    id: "res-websocket",
    order: 13,
    title: "WebSocket & Streaming",
    url: "https://youtu.be/WS352jTTkPU",
    category: "backend-apis",
  },
  {
    id: "res-sql",
    order: 14,
    title: "SQL",
    url: "https://youtu.be/p1epCuYb5OQ",
    category: "databases",
  },
  {
    id: "res-vectordb",
    order: 15,
    title: "Vector DB",
    url: "https://youtu.be/8KrTO9bS91s",
    category: "databases",
  },
  {
    id: "res-ml",
    order: 16,
    title: "ML Basics",
    url: "https://youtu.be/JxgmHe2NyeY",
    category: "ml-genai",
  },
  {
    id: "res-dl",
    order: 17,
    title: "DL Basics",
    url: "https://youtu.be/d2kxUVwWWwU",
    category: "ml-genai",
  },
  {
    id: "res-llm",
    order: 18,
    title: "LLM Fundamentals",
    url: "https://youtu.be/YHNi88FaGug",
    category: "ml-genai",
  },
  {
    id: "res-genai-1",
    order: 19,
    title: "Gen AI Part 1",
    url: "https://youtu.be/4RtKGasvNC0",
    category: "ml-genai",
  },
  {
    id: "res-genai-2",
    order: 20,
    title: "Gen AI Part 2",
    url: "https://youtu.be/YIv_GDxJqbA",
    category: "ml-genai",
  },
  {
    id: "res-genai-3",
    order: 21,
    title: "Gen AI Part 3",
    url: "https://youtu.be/GNkqbA9aDao",
    category: "ml-genai",
  },
  {
    id: "res-aptitude",
    order: 22,
    title: "Aptitude",
    url: "https://youtu.be/rRABH8uiGDU",
    category: "aptitude",
  },
];
