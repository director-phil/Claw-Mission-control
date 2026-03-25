const agents = [
  { id: "main", name: "main", icon: "🧠", role: "CEO / Orchestrator", model: "Sonnet", lastTask: "Coordinating agent fleet deployment" },
  { id: "dataanalystbot", name: "dataanalystbot", icon: "📊", role: "Data & BigQuery", model: "Sonnet", lastTask: "Analysing job revenue trends" },
  { id: "googleoptimiser", name: "googleoptimiser", icon: "🎯", role: "Google Ads", model: "Sonnet", lastTask: "Optimising ad spend by suburb" },
  { id: "dashboardbot", name: "dashboardbot", icon: "🚀", role: "Dashboards & Vercel", model: "Sonnet", lastTask: "Deploying Mission Control" },
  { id: "bookkeeperbot", name: "bookkeeperbot", icon: "💰", role: "Xero & Finance", model: "Sonnet", lastTask: "Reconciling March invoices" },
  { id: "marketresearchbot", name: "marketresearchbot", icon: "🔍", role: "Competitor Research", model: "Haiku", lastTask: "Scraping competitor pricing" },
  { id: "scraperbot", name: "scraperbot", icon: "🕷️", role: "Web Scraping", model: "Haiku", lastTask: "Collecting suburb lead data" },
  { id: "metabot", name: "metabot", icon: "📱", role: "Meta / Facebook Ads", model: "Haiku", lastTask: "Monitoring Meta campaign ROAS" },
  { id: "spendbot", name: "spendbot", icon: "💳", role: "Spend Monitoring", model: "Haiku", lastTask: "Checking daily ad budgets" },
  { id: "securitybot", name: "securitybot", icon: "🔒", role: "Security & Credentials", model: "Haiku", lastTask: "Rotating API key vault" },
  { id: "reviewbot", name: "reviewbot", icon: "✅", role: "Data Review & QA", model: "Sonnet", lastTask: "Validating dashboard data integrity" },
];

export default function Home() {
  const now = new Date().toLocaleString("en-AU", {
    timeZone: "Australia/Sydney",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#0a0a0a", color: "#f5f5f5" }}>
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              <span style={{ color: "#FF4500" }}>Reliable Tradies</span>
              <span className="text-gray-400 mx-2">—</span>
              <span>AI Command Centre</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">Real-time agent fleet status</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">AEST</div>
            <div className="text-sm text-gray-300 font-mono">{now}</div>
            <div className="flex items-center gap-1.5 mt-1 justify-end">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400 font-semibold">ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats bar */}
      <div className="border-b border-gray-800 px-6 py-3">
        <div className="max-w-7xl mx-auto flex gap-6 text-sm">
          <div>
            <span className="text-gray-500">Agents: </span>
            <span className="font-bold text-white">11</span>
          </div>
          <div>
            <span className="text-gray-500">Active: </span>
            <span className="font-bold" style={{ color: "#FF4500" }}>11</span>
          </div>
          <div>
            <span className="text-gray-500">Sonnet: </span>
            <span className="font-bold text-blue-400">6</span>
          </div>
          <div>
            <span className="text-gray-500">Haiku: </span>
            <span className="font-bold text-purple-400">5</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="rounded-xl border border-gray-800 p-5 flex flex-col gap-3 hover:border-orange-700 transition-colors duration-200"
              style={{ backgroundColor: "#111111" }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{agent.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-white leading-tight">{agent.name}</div>
                    <div className="text-xs text-gray-400">{agent.role}</div>
                  </div>
                </div>
                {/* Status dot */}
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
                  <span className="text-xs text-green-400 font-medium">Active</span>
                </div>
              </div>

              {/* Model badge */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    agent.model === "Sonnet"
                      ? "bg-blue-900/60 text-blue-300 border border-blue-700"
                      : "bg-purple-900/60 text-purple-300 border border-purple-700"
                  }`}
                >
                  Claude {agent.model}
                </span>
              </div>

              {/* Last task */}
              <div className="border-t border-gray-800 pt-3">
                <div className="text-xs text-gray-500 mb-0.5">Last task</div>
                <div className="text-xs text-gray-300 leading-snug">{agent.lastTask}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-4 mt-4">
        <div className="max-w-7xl mx-auto text-center text-xs text-gray-600">
          Reliable Tradies AI Fleet · Phase 1 — Static Status · Phase 2: Live Heartbeats
        </div>
      </footer>
    </main>
  );
}
