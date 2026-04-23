export interface Limit {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  icon: string;
  description: string;
  limits: Limit[];
}

export const products: Product[] = [
  {
    id: "workers",
    name: "Workers",
    icon: "/icons/workers.svg",
    description: "Serverless execution at the edge",
    limits: [
      { label: "Requests", value: "100,000 / day" },
      { label: "CPU time", value: "10 ms / request" },
      { label: "Memory", value: "128 MB" },
      { label: "Worker size", value: "3 MB" },
      { label: "Workers per account", value: "100" },
      { label: "Cron Triggers", value: "5 / account" },
      {
        label: "Subrequests",
        value: "50 external / 1,000 CF services",
      },
      { label: "Static asset files", value: "20,000 / Worker" },
    ],
  },
  {
    id: "pages",
    name: "Pages",
    icon: "/icons/pages.svg",
    description: "Full-stack app deployment on the global network",
    limits: [
      { label: "Builds / month", value: "500" },
      { label: "Concurrent builds", value: "1" },
      { label: "Build timeout", value: "20 minutes" },
      { label: "Files per site", value: "20,000" },
      { label: "Custom domains / project", value: "100" },
      { label: "Static asset requests", value: "Unlimited & free" },
      {
        label: "Functions requests",
        value: "Shared with Workers (100k/day)",
      },
    ],
  },
  {
    id: "r2",
    name: "R2",
    icon: "/icons/r2.svg",
    description: "S3-compatible object storage, zero egress fees",
    limits: [
      { label: "Storage", value: "10 GB-month / month" },
      { label: "Class A ops (writes)", value: "1 million / month" },
      { label: "Class B ops (reads)", value: "10 million / month" },
      { label: "Egress", value: "Always free" },
    ],
  },
  {
    id: "kv",
    name: "Workers KV",
    icon: "/icons/kv.svg",
    description: "Low-latency global key-value store",
    limits: [
      { label: "Reads", value: "100,000 / day" },
      { label: "Writes", value: "1,000 / day" },
      { label: "Deletes", value: "1,000 / day" },
      { label: "List requests", value: "1,000 / day" },
      { label: "Storage", value: "1 GB" },
      { label: "Namespaces", value: "1,000 / account" },
      { label: "Value size", value: "25 MiB" },
    ],
  },
  {
    id: "d1",
    name: "D1",
    icon: "/icons/d1.svg",
    description: "Serverless SQLite database",
    limits: [
      { label: "Rows read", value: "5 million / day" },
      { label: "Rows written", value: "100,000 / day" },
      { label: "Storage", value: "5 GB total" },
    ],
  },
  {
    id: "durable-objects",
    name: "Durable Objects",
    icon: "/icons/durable-objects.svg",
    description: "Globally unique stateful coordination (SQLite backend)",
    limits: [
      { label: "Requests", value: "100,000 / day" },
      { label: "Compute duration", value: "13,000 GB-s / day" },
      { label: "Storage", value: "5 GB total" },
      { label: "DO classes / account", value: "100" },
      { label: "Storage / DO", value: "1 GB" },
      { label: "CPU per request", value: "30 seconds" },
    ],
  },
  {
    id: "queues",
    name: "Queues",
    icon: "/icons/queues.svg",
    description: "Guaranteed message delivery between Workers",
    limits: [
      {
        label: "Operations",
        value: "10,000 / day (reads + writes + deletes)",
      },
      { label: "Queues", value: "Up to 10,000" },
      { label: "Message retention", value: "24 hours" },
    ],
  },
  {
    id: "workers-ai",
    name: "Workers AI",
    icon: "/icons/workers-ai.svg",
    description: "Run AI inference models on Cloudflare's GPU network",
    limits: [{ label: "Neurons", value: "10,000 / day" }],
  },
  {
    id: "vectorize",
    name: "Vectorize",
    icon: "/icons/vectorize.svg",
    description: "Vector database for AI / semantic search",
    limits: [
      { label: "Queried vector dimensions", value: "30 million / month" },
      { label: "Stored vector dimensions", value: "5 million" },
      { label: "Indexes", value: "100 / account" },
      { label: "Namespaces / index", value: "1,000" },
      { label: "Max dimensions / vector", value: "1,536" },
      { label: "Max vectors / index", value: "10 million" },
    ],
  },
  {
    id: "images",
    name: "Cloudflare Images",
    icon: "/icons/images.svg",
    description: "Transform and optimize images at the edge",
    limits: [
      { label: "Unique transformations", value: "5,000 / month" },
      { label: "Cached transformations served", value: "Unlimited" },
      { label: "Max image size (remote)", value: "100 MB / 100 MP" },
      { label: "Hosted storage", value: "Paid plan only" },
    ],
  },
  {
    id: "ai-gateway",
    name: "AI Gateway",
    icon: "/icons/ai-gateway.svg",
    description: "Observe, control, and cache AI API traffic",
    limits: [
      { label: "Gateways", value: "10 / account" },
      {
        label: "Logs stored",
        value: "100,000 total (all gateways)",
      },
      { label: "Analytics", value: "Free" },
      { label: "Caching", value: "Free" },
      { label: "Rate limiting", value: "Free" },
      { label: "DLP scanning", value: "Free" },
    ],
  },
  {
    id: "workflows",
    name: "Workflows",
    icon: "/icons/workflows.svg",
    description: "Durable multi-step execution built on Workers",
    limits: [
      {
        label: "Requests",
        value: "100,000 / day (shared with Workers)",
      },
      { label: "CPU time", value: "10 ms / invocation" },
      { label: "Storage", value: "1 GB" },
    ],
  },
];