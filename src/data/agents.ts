export type AgentCategory = "all" | "sre" | "rag" | "routing" | "infra";

export interface MarketplaceAgent {
  id: string;
  name: string;
  category: Exclude<AgentCategory, "all">;
  version: string;
  runtime: string;
  hitlGated: boolean;
  summary: string;
  capabilities: string[];
  repoUrl: string;
  liveUrl?: string;
  manifest: Record<string, unknown>;
}

export const INITIAL_AGENTS: MarketplaceAgent[] = [
  {
    id: "incident-triage-agent",
    name: "Incident Triage Agent",
    category: "sre",
    version: "v1.0.0",
    runtime: "LangGraph + Ollama (qwen3)",
    hitlGated: true,
    summary:
      "Structured Pydantic TriageDecision entry gate, bounded ReAct telemetry investigation, and LangGraph interrupt() approval before executing restart_service.",
    capabilities: ["triage_gate", "read_telemetry", "restart_service (HITL)"],
    repoUrl: "https://github.com/melvincarassco/incident-triage-agent",
    liveUrl: "https://melvincarassco.github.io/applied-ai-case-studies/#incident-triage-agent",
    manifest: {
      agent_id: "incident-triage-agent",
      runtime: "langgraph",
      entry_gate: "TriageDecision",
      tools: [
        { name: "fetch_service_logs", hitl: false },
        { name: "check_p99_latency", hitl: false },
        { name: "restart_service", hitl: true },
      ],
    },
  },
  {
    id: "logpulse-gcp",
    name: "LogPulse GCP",
    category: "sre",
    version: "v1.0.0",
    runtime: "Python + Cloud/Local Logs",
    hitlGated: false,
    summary:
      "AI-powered Cloud & local log triage agent that correlates stack traces, error bursts, and anomalous service patterns into actionable root-cause summaries.",
    capabilities: ["gcp_log_query", "anomaly_clustering", "rca_summary"],
    repoUrl: "https://github.com/melvincarassco/logpulse-gcp",
    manifest: {
      agent_id: "logpulse-gcp",
      runtime: "python",
      tools: [
        { name: "query_cloud_logs", hitl: false },
        { name: "summarize_error_burst", hitl: false },
      ],
    },
  },
  {
    id: "nexus-triage-commander",
    name: "Nexus Triage Commander",
    category: "sre",
    version: "v0.1.0",
    runtime: "NexusAgents DAG",
    hitlGated: true,
    summary:
      "Multi-node parallel DAG agent combining runbook lookup and SLO burn-rate math in Wave 1, checkpointing to SQLite WAL before HITL ticket escalation.",
    capabilities: ["knowledge_lookup", "calculator", "create_incident_ticket (HITL)"],
    repoUrl: "https://github.com/melvincarassco/nexus-agents",
    liveUrl: "https://melvincarassco.github.io/nexus-agents/",
    manifest: {
      agent_id: "nexus-triage-commander",
      runtime: "nexus-agents-dag",
      waves: 2,
      checkpoint_store: "sqlite-wal",
    },
  },
  {
    id: "atlas-knowledge-agent",
    name: "Atlas Enterprise Knowledge Agent",
    category: "rag",
    version: "v0.1.0",
    runtime: "AtlasRAG + Qdrant",
    hitlGated: false,
    summary:
      "Tenant-isolated hybrid retrieval agent with pre-filtered ACLs, cross-encoder reranking, inline citation verification, and automatic low-confidence abstention.",
    capabilities: ["hybrid_rrf_search", "acl_prefilter", "citation_verifier"],
    repoUrl: "https://github.com/melvincarassco/atlas-rag",
    liveUrl: "https://melvincarassco.github.io/atlas-rag/",
    manifest: {
      agent_id: "atlas-knowledge-agent",
      runtime: "atlas-rag",
      retrieval: "dense+bm25-rrf",
      reranker: "BAAI/bge-reranker-base",
    },
  },
  {
    id: "prism-router-agent",
    name: "Prism Resilient Router",
    category: "routing",
    version: "v0.1.0",
    runtime: "PrismGateway",
    hitlGated: false,
    summary:
      "Model-agnostic routing proxy enforcing per-tenant RPM/USD budgets, SHA-256 TTL caching, and automatic circuit-breaker failover across local and cloud LLMs.",
    capabilities: ["circuit_breaker", "budget_guard", "ttl_cache"],
    repoUrl: "https://github.com/melvincarassco/prism-gateway",
    liveUrl: "https://melvincarassco.github.io/prism-gateway/",
    manifest: {
      agent_id: "prism-resilient-router",
      runtime: "prism-gateway",
      protocol: "openai-v1-compat",
    },
  },
  {
    id: "agent-mesh",
    name: "Agent Mesh",
    category: "infra",
    version: "v0.1.0",
    runtime: "Distributed Agent Mesh",
    hitlGated: false,
    summary:
      "Inter-agent communication and capability discovery mesh enabling specialized agents to delegate subtasks cleanly across service boundaries.",
    capabilities: ["service_discovery", "task_delegation"],
    repoUrl: "https://github.com/melvincarassco/agent-mesh",
    manifest: {
      agent_id: "agent-mesh",
      runtime: "python",
      pattern: "mesh-coordination",
    },
  },
];
