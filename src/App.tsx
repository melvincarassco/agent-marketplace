import { FormEvent, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  ExternalLink,
  Github,
  Moon,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Store,
  Sun,
  X,
} from "lucide-react";
import { INITIAL_AGENTS, type AgentCategory, type MarketplaceAgent } from "./data/agents";

const CATEGORIES: { id: AgentCategory; label: string }[] = [
  { id: "all", label: "All Agents" },
  { id: "sre", label: "SRE & Incident" },
  { id: "rag", label: "RAG & Knowledge" },
  { id: "routing", label: "LLM Routing" },
  { id: "infra", label: "Mesh & Infra" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("am-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [agents, setAgents] = useState<MarketplaceAgent[]>(INITIAL_AGENTS);
  const [category, setCategory] = useState<AgentCategory>("all");
  const [search, setSearch] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<MarketplaceAgent | null>(null);
  const [showBuilder, setShowBuilder] = useState(false);

  // New agent form state
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<Exclude<AgentCategory, "all">>("sre");
  const [newRuntime, setNewRuntime] = useState("LangGraph + Ollama");
  const [newHitl, setNewHitl] = useState(true);
  const [newSummary, setNewSummary] = useState("");
  const [newCaps, setNewCaps] = useState("read_telemetry, escalate (HITL)");
  const [newRepo, setNewRepo] = useState("https://github.com/melvincarassco/");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("am-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [darkMode]);

  const filtered = agents.filter((a) => {
    const matchesCat = category === "all" || a.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.capabilities.some((c) => c.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  function handleRegisterAgent(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newSummary.trim()) return;
    const slug = newName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const caps = newCaps
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const created: MarketplaceAgent = {
      id: slug,
      name: newName.trim(),
      category: newCategory,
      version: "v0.1.0",
      runtime: newRuntime.trim() || "Python",
      hitlGated: newHitl,
      summary: newSummary.trim(),
      capabilities: caps,
      repoUrl: newRepo.trim() || "https://github.com/melvincarassco",
      manifest: {
        agent_id: slug,
        runtime: newRuntime.trim(),
        hitl_gated: newHitl,
        capabilities: caps,
      },
    };
    setAgents((prev) => [created, ...prev]);
    setSelectedAgent(created);
    setShowBuilder(false);
    setNewName("");
    setNewSummary("");
  }

  return (
    <>
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md surface-card"
        style={{ backgroundColor: "color-mix(in srgb, var(--bg-card) 88%, transparent)" }}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-md accent-bg text-white flex items-center justify-center">
              <Store className="w-4 h-4" />
            </span>
            <span className="font-bold text-sm text-main">Agent Marketplace</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBuilder(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold accent-bg text-white transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Agent</span>
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <a
              href="https://github.com/melvincarassco/agent-marketplace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Repo</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 pt-12 pb-20 space-y-10">
        <section className="max-w-2xl">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.16em] accent-text font-semibold mb-2">
            Modular Agent Catalog
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-main">
            Production Agent Marketplace
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-sec leading-relaxed">
            Discover, inspect, and register schema-defined AI agents across SRE incident triage,
            multi-tenant RAG, and resilient LLM routing.
          </p>
        </section>

        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl border surface-card shadow-sm self-start">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  category === c.id ? "accent-bg text-white" : "text-sec hover:text-main"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-mut absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agents or capabilities..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border surface-card text-xs text-main focus:outline-none"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((agent) => (
            <article
              key={agent.id}
              className="p-5 rounded-2xl border surface-card shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-lg accent-soft-bg flex items-center justify-center">
                    <Bot className="w-4 h-4 accent-text" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-code text-[10px] px-2 py-0.5 rounded surface-elevated text-sec">
                      {agent.version}
                    </span>
                    {agent.hitlGated ? (
                      <span className="inline-flex items-center gap-1 font-mono-code text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 border border-amber-500/30">
                        <ShieldAlert className="w-3 h-3" /> HITL
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono-code text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">
                        <ShieldCheck className="w-3 h-3" /> AUTO
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="text-base font-bold text-main mt-3">{agent.name}</h2>
                <div className="font-mono-code text-[11px] text-mut mt-0.5">{agent.runtime}</div>
                <p className="text-xs text-sec mt-2 leading-relaxed">{agent.summary}</p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {agent.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded border surface-subtle text-sec"
                    >
                      {cap}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t text-xs"
                  style={{ borderColor: "var(--border-main)" }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedAgent(agent)}
                    className="font-semibold accent-text hover:underline"
                  >
                    Inspect Manifest
                  </button>
                  <div className="flex items-center gap-3">
                    {agent.liveUrl && (
                      <a
                        href={agent.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sec hover:text-main inline-flex items-center gap-1"
                      >
                        Demo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={agent.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sec hover:text-main inline-flex items-center gap-1"
                    >
                      Repo <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t surface-card">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-mut">
          <span>Melvin Carassco · Agent Marketplace</span>
          <a href="https://melvincarassco.github.io/" className="hover:underline accent-text">
            Back to Portfolio
          </a>
        </div>
      </footer>

      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]">
          <div className="w-full max-w-lg rounded-2xl border surface-card shadow-2xl overflow-hidden">
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: "var(--border-main)" }}
            >
              <div>
                <div className="text-sm font-bold text-main">{selectedAgent.name}</div>
                <div className="font-mono-code text-xs text-mut">
                  {selectedAgent.runtime} · {selectedAgent.version}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="p-1.5 rounded-lg surface-elevated text-sec hover:text-main"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-mut">
                Agent Manifest (src/data/agents.ts)
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono-code text-xs overflow-x-auto">
                {JSON.stringify(selectedAgent.manifest, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      {showBuilder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]">
          <div className="w-full max-w-lg rounded-2xl border surface-card shadow-2xl overflow-hidden">
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: "var(--border-main)" }}
            >
              <div className="text-sm font-bold text-main">Register New Agent</div>
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="p-1.5 rounded-lg surface-elevated text-sec hover:text-main"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleRegisterAgent} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-medium text-sec mb-1">Agent Name</label>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Kubernetes Rollback Agent"
                  className="w-full px-3 py-2 rounded-lg border surface-subtle text-main"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-sec mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Exclude<AgentCategory, "all">)}
                    className="w-full px-3 py-2 rounded-lg border surface-subtle text-main"
                  >
                    <option value="sre">SRE &amp; Incident</option>
                    <option value="rag">RAG &amp; Knowledge</option>
                    <option value="routing">LLM Routing</option>
                    <option value="infra">Mesh &amp; Infra</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-sec mb-1">Runtime</label>
                  <input
                    value={newRuntime}
                    onChange={(e) => setNewRuntime(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border surface-subtle text-main"
                  />
                </div>
              </div>
              <div>
                <label className="block font-medium text-sec mb-1">Summary</label>
                <textarea
                  required
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="What does this agent automate?"
                  className="w-full px-3 py-2 rounded-lg border surface-subtle text-main"
                />
              </div>
              <div>
                <label className="block font-medium text-sec mb-1">Capabilities (comma-separated)</label>
                <input
                  value={newCaps}
                  onChange={(e) => setNewCaps(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border surface-subtle text-main font-mono-code"
                />
              </div>
              <div>
                <label className="block font-medium text-sec mb-1">Repository URL</label>
                <input
                  value={newRepo}
                  onChange={(e) => setNewRepo(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border surface-subtle text-main font-mono-code"
                />
              </div>
              <label className="flex items-center gap-2 text-sec pt-1">
                <input
                  type="checkbox"
                  checked={newHitl}
                  onChange={(e) => setNewHitl(e.target.checked)}
                />
                <span>Requires Human-in-the-Loop (HITL) approval for mutating tools</span>
              </label>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBuilder(false)}
                  className="px-3.5 py-2 rounded-lg border surface-card text-sec"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg accent-bg text-white font-semibold">
                  Preview &amp; Add to Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
