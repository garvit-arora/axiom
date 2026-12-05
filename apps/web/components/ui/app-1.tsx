"use client";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "@firebase/auth";
import {
  Activity, Archive, ArrowRight, Atom, Bell, Blocks, BookOpenCheck, Box, Braces,
  ChartNoAxesCombined, ChevronDown, ChevronRight, CircleGauge, CodeXml,
  Database, FileCheck2, FileText, FlaskConical, GitBranch, GitCompareArrows,
  LayoutDashboard, Menu, Network, PackageCheck, Search, Settings, ShieldCheck,
  Sparkles, TestTubeDiagonal, X, Zap,
  type LucideIcon,
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { getFirebaseAuth } from "@/lib/firebase";
import { DashboardPage } from "@/components/ui/dashboard-pages";

const groups: { label: string; items: [string, string, LucideIcon][] }[] = [
  { label: "Workspace", items: [["Overview", "overview", LayoutDashboard], ["Projects", "projects", Blocks], ["Repositories", "repositories", GitBranch]] },
  { label: "Repository intelligence", items: [["Repository graph", "repository-intelligence", Network], ["Feature discovery", "feature-discovery", Sparkles], ["Task diversity", "task-diversity", GitCompareArrows]] },
  { label: "Compiler & verification", items: [["Contract compiler", "contract-compiler", Braces], ["Constraint solver", "constraint-solver", Atom], ["Behaviour verification", "verification", ShieldCheck]] },
  { label: "Testing infrastructure", items: [["Mutation testing", "mutation-testing", TestTubeDiagonal], ["Counterexamples", "counterexamples", Zap], ["Test optimization", "test-optimization", ChartNoAxesCombined], ["Harbor validation", "harbor-validation", PackageCheck]] },
  { label: "Execution", items: [["Execution monitor", "executions", Activity], ["Benchmarks", "benchmarks", BookOpenCheck], ["Artifacts", "artifacts", Archive]] },
  { label: "Research", items: [["Experiments", "research", FlaskConical], ["Reports", "reports", FileText]] },
];

const stats = [
  { label: "Repositories analysed", value: "—", hint: "No analysis runs", icon: Database },
  { label: "Feature candidates", value: "—", hint: "No candidates generated", icon: Sparkles },
  { label: "Valid contracts", value: "—", hint: "No compilations recorded", icon: CodeXml },
  { label: "Validated benchmarks", value: "—", hint: "No Harbor results", icon: FileCheck2 },
];

const emptyChart = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map((week) => ({ week, opened: 0, completed: 0 }));
type EvidenceSummary = {
  summary: { repositories_analysed?: number; feature_candidates?: number; valid_contracts?: number; validated_compatibility_tasks?: number; tests_passed?: number };
  history: { id: string; label: string; observed: number; passed: number; duration_seconds: number; status: string }[];
};

const pipelineStages = [
  ["01", "Repository analysis", "Extract typed symbols and dependency edges"],
  ["02", "Feature discovery", "Rank evidence-backed extension opportunities"],
  ["03", "Contract compilation", "Produce diagnostics, normalized AST, and typed IR"],
  ["04", "Independent verification", "Compare interpreter and implementation outcomes"],
  ["05", "Harbor validation", "Prove baseline and oracle behavior in Docker"],
] as const;

const pageContent: Record<string, { description: string; action: string; panels: [string, string, LucideIcon][] }> = {
  projects: { description: "Create and govern benchmark-generation projects with isolated ownership and provenance.", action: "Create project", panels: [["Project portfolio", "No projects have been created in this workspace.", Blocks], ["Ownership and access", "Project authorization records will appear here.", ShieldCheck]] },
  repositories: { description: "Pin source repositories, verify commits, and record reproducible baseline evidence.", action: "Add repository", panels: [["Pinned repositories", "No repository snapshots have been persisted.", GitBranch], ["Baseline health", "Build and regression evidence will appear after analysis.", FileCheck2]] },
  "repository-intelligence": { description: "Explore typed symbols, dependencies, strongly connected components, and impact paths.", action: "Analyze repository", panels: [["Semantic graph", "Run the TypeScript analyzer to populate graph nodes and edges.", Network], ["Impact analysis", "Select a graph symbol to inspect its reverse dependencies.", GitCompareArrows]] },
  "feature-discovery": { description: "Discover evidence-backed feature opportunities and track unresolved novelty uncertainty.", action: "Discover features", panels: [["Candidate pool", "No feature candidates have been generated.", Sparkles], ["Novelty evidence", "Upstream symbol, documentation, test, and history checks will appear here.", Search]] },
  "task-diversity": { description: "Compare candidates using graph, behavioural, and contract-structure similarity.", action: "Run selection", panels: [["Similarity matrix", "At least two validated candidates are required.", GitCompareArrows], ["Selection rationale", "Selected task coverage and diversity evidence will appear here.", ChartNoAxesCombined]] },
  "contract-compiler": { description: "Compile restricted behavioural contracts into diagnostics, normalized AST, and typed IR.", action: "New contract", panels: [["ACL editor", "Open or create a behavioural contract to begin compilation.", Braces], ["Compiler output", "AST, symbols, diagnostics, and typed IR will appear here.", CodeXml]] },
  "constraint-solver": { description: "Inspect SAT, UNSAT, UNKNOWN, TIMEOUT, and unsupported constraint outcomes.", action: "Solve constraints", panels: [["Constraint model", "Compile a supported contract before invoking Z3.", Atom], ["Models and boundaries", "Solver models, boundary inputs, and unsat cores will appear here.", CircleGauge]] },
  verification: { description: "Compare deterministic contract outcomes with actual implementation behavior.", action: "Start verification", panels: [["Differential runs", "No contract-to-implementation comparisons recorded.", ShieldCheck], ["Behavioural mismatches", "Counterexamples and violated rules will appear here.", GitCompareArrows]] },
  "mutation-testing": { description: "Execute contract-aware semantic mutants and inspect the real test-by-mutant matrix.", action: "Generate mutants", panels: [["Mutation matrix", "No executable mutants have been generated.", TestTubeDiagonal], ["Operator effectiveness", "Killed, survived, timeout, and invalid outcomes will appear here.", ChartNoAxesCombined]] },
  counterexamples: { description: "Track bounded distinguishing inputs, shrinking, provenance, and refinement gains.", action: "Search inputs", panels: [["Refinement timeline", "No surviving mutant has triggered counterexample search.", Zap], ["Reproduction evidence", "Seeds, inputs, expected behavior, and actual behavior will appear here.", FileText]] },
  "test-optimization": { description: "Minimize feature tests with weighted set cover while preserving required coverage.", action: "Optimize suite", panels: [["Coverage model", "Mutation and contract coverage data is required.", ChartNoAxesCombined], ["Selection decisions", "Retained, mandatory, and removed tests will appear here.", TestTubeDiagonal]] },
  "harbor-validation": { description: "Inspect baseline and oracle rewards alongside individual regression and feature outcomes.", action: "Validate package", panels: [["Validation matrix", "No Docker-backed Harbor runs have completed.", PackageCheck], ["Environment evidence", "Build logs, rewards, and individual test outcomes will appear here.", FileCheck2]] },
  executions: { description: "Monitor dependency-aware stage state, leases, attempts, logs, and artifacts.", action: "New execution", panels: [["Execution DAG", "No pipeline execution is active.", Activity], ["Worker state", "Worker heartbeats and queue leases will appear here.", CircleGauge]] },
  benchmarks: { description: "Inspect validated benchmark packages, checksums, instructions, tests, and authorized patches.", action: "Generate benchmark", panels: [["Benchmark catalog", "No complete benchmark package has been validated.", BookOpenCheck], ["Package integrity", "Artifact hashes and validation provenance will appear here.", PackageCheck]] },
  artifacts: { description: "Browse content-addressed logs, reports, patches, packages, and execution evidence.", action: "Refresh artifacts", panels: [["Artifact index", "No artifacts have been published.", Archive], ["Storage health", "SHA-256 objects and retention status will appear here.", Database]] },
  research: { description: "Run comparable baseline, repository, contract, and full-system ablation experiments.", action: "New experiment", panels: [["Experiment matrix", "No controlled experiment runs are recorded.", FlaskConical], ["Measured outcomes", "Sample sizes, runtime, cost, and quality metrics will appear here.", ChartNoAxesCombined]] },
  reports: { description: "Export technical evidence, methodology, limitations, and reproducibility records.", action: "Generate report", panels: [["Available reports", "No experiment report has been generated.", FileText], ["Reproducibility bundle", "Run manifests and exported evidence will appear here.", Archive]] },
  settings: { description: "Configure local execution limits and inspect optional integration readiness.", action: "Validate settings", panels: [["Execution settings", "Local Docker is the configured canonical backend.", Settings], ["Integration readiness", "Firebase client is configured; Admin and external provider secrets remain pending.", ShieldCheck]] },
};

export function ModuleWorkspace({ pageKey, onAction }: { pageKey: string; onAction: () => void }) {
  const content = pageContent[pageKey] ?? pageContent.settings;
  return <section className="module-workspace"><div className="module-summary dash-card"><div><span>MODULE STATUS</span><strong>Ready for measured data</strong><p>{content.description}</p></div><button className="run-button" onClick={onAction}><Zap />{content.action}</button></div><div className="module-grid">{content.panels.map(([title, copy, Icon]) => <article className="dash-card module-panel" key={title}><div className="module-icon"><Icon /></div><h3>{title}</h3><p>{copy}</p><button onClick={onAction}>View requirements <ArrowRight /></button></article>)}</div><article className="dash-card evidence-strip"><div><Activity /><span><strong>Evidence policy</strong><small>This page never substitutes demo records for measured pipeline results.</small></span></div><span className="live-label"><i /> Awaiting execution</span></article></section>;
}

export function App1({ pageKey = "overview" }: { pageKey?: string }) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [backendChecking, setBackendChecking] = useState(false);
  const [evidence, setEvidence] = useState<EvidenceSummary | null>(null);
  const activeItem = groups.flatMap((group) => group.items).find(([, slug]) => slug === pageKey);
  const pageTitle = activeItem?.[0] ?? "Engineering overview";

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
    return onAuthStateChanged(getFirebaseAuth(), async (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }
      try {
        // Force a refresh at the trust boundary so an old cached token is never
        // sent after Firebase or deployment configuration changes.
        const token = await user.getIdToken(true);
        const headers = { Authorization: `Bearer ${token}` };
        const session = await fetch(`${apiBase}/auth/session`, { cache: "no-store", headers });
        if (!session.ok) {
          const body = await session.json().catch(() => null) as { detail?: string } | null;
          throw new Error(body?.detail || `Session verification returned HTTP ${session.status}.`);
        }
        setAuthReady(true);
        fetch(`${apiBase}/evidence/summary`, { cache: "no-store", headers })
          .then((response) => response.ok ? response.json() : Promise.reject(new Error("Evidence API unavailable")))
          .then((data: EvidenceSummary) => setEvidence(data))
          .catch(() => setEvidence(null));
      } catch (error) {
        setAuthError(error instanceof Error ? error.message : "The backend could not verify this session.");
      }
    });
  }, [router]);

  const displayStats = evidence ? [
    { ...stats[0], value: String(evidence.summary.repositories_analysed ?? 0), hint: "Measured repository runs" },
    { ...stats[1], value: String(evidence.summary.feature_candidates ?? 0), hint: "Measured candidate records" },
    { ...stats[2], value: String(evidence.summary.valid_contracts ?? 0), hint: "Measured compiler results" },
    { ...stats[3], value: String(evidence.summary.validated_compatibility_tasks ?? 0), label: "Validated compatibility tasks", hint: `${evidence.summary.tests_passed ?? 0} unit tests passed` },
  ] : stats;
  const executionChart = evidence?.history.map((entry) => ({ week: entry.label, opened: entry.observed, completed: entry.passed })) ?? emptyChart;

  const checkExecutionBackend = async (context = "Execution") => {
    setBackendChecking(true);
    setNotice("");
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
      const user = getFirebaseAuth().currentUser;
      if (!user) throw new Error("Your session has expired. Sign in again.");
      const token = await user.getIdToken();
      const response = await fetch(`${apiBase}/system/readiness`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(`API readiness returned HTTP ${response.status}.`);
      const readiness = await response.json() as { ready: boolean; docker: string; docker_version?: string; detail?: string; execution_backend: string };
      if (!readiness.ready) throw new Error(readiness.detail || "Docker execution backend is unavailable.");
      const backend = readiness.execution_backend === "local_docker"
        ? `Docker ${readiness.docker_version ?? "available"}`
        : "GitHub Actions";
      setNotice(`${context} backend ready — ${backend}.`);
      if (context === "Execution") router.push("/dashboard/executions");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Execution backend readiness check failed.");
    } finally {
      setBackendChecking(false);
    }
  };

  if (authError) return <div className="dashboard-auth-loading"><ShieldCheck /><strong>Backend verification unavailable</strong><span>{authError}</span><Link href="/">Return home</Link></div>;
  if (!authReady) return <div className="dashboard-auth-loading"><Box /><strong>Securing workspace</strong><span>Verifying your Firebase session…</span></div>;

  return (
    <div className={`axiom-app ${collapsed ? "sidebar-collapsed" : ""}`}>
      {mobileOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`axiom-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand"><span><Box /></span>{!collapsed && <strong>AXIOM</strong>}<button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X /></button></div>
        {!collapsed && <button className="project-select" onClick={() => setNotice("Project switching will activate when the projects API is connected.")}><span><b>Z</b><i><strong>Zod benchmarks</strong><small>No execution running</small></i></span><ChevronDown /></button>}
        <nav className="dashboard-nav">
          {groups.map((group) => <section key={group.label}><h2>{collapsed ? "" : group.label}</h2>{group.items.map(([label, slug, Icon]) => <Link className={slug === pageKey ? "active" : ""} href={`/dashboard/${slug}`} key={label} title={collapsed ? label : undefined} onClick={() => setMobileOpen(false)}><Icon /><span>{label}</span>{!collapsed && label === "Execution monitor" && <i className="status-dot" />}</Link>)}</section>)}
        </nav>
        <div className="sidebar-footer"><Link href="/dashboard/settings"><Settings /><span>Settings</span></Link><button onClick={() => setCollapsed((value) => !value)} aria-label="Collapse navigation"><ChevronRight /></button></div>
      </aside>

      <div className="dashboard-inset">
        <header className="dashboard-header">
          <button className="menu-trigger" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu /></button>
          <div><p>Workspace / {pageTitle}</p><h1>{pageTitle}</h1></div>
          <div className="header-tools"><button aria-label="Search" onClick={() => setNotice("Search will index repositories, contracts, and artifacts once the API is online.")}><Search /></button><button aria-label="Notifications" onClick={() => setNotice("You have no execution notifications yet.")}><Bell /></button><button className="user-avatar" aria-label="User menu" onClick={() => setNotice("Account settings are available from the Settings page.")}>AX</button></div>
        </header>

        <main className="dashboard-main">
          {notice && <div className="dashboard-notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss message"><X /></button></div>}
          <section className="dashboard-intro"><div><span className="section-kicker">{pageKey === "overview" ? "AXIOM / ZOD v4.6.7" : "AXIOM WORKSPACE"}</span><h2>{pageKey === "overview" ? "Benchmark control room" : pageTitle}</h2><p>{pageKey === "overview" ? "One pinned repository. Deterministic stages. Evidence at every boundary." : `The ${pageTitle.toLowerCase()} workspace is connected to the shared execution shell and ready for its backend data source.`}</p></div><button className="run-button" disabled={backendChecking} onClick={() => checkExecutionBackend()}><Zap />{backendChecking ? "Checking backend…" : "New execution"}</button></section>

          {pageKey === "overview" ? <><section className="stat-grid">{displayStats.map((stat) => <article className="dash-card stat-card" key={stat.label}><div><span>{stat.label}</span><stat.icon /></div><strong>{stat.value}</strong><small>{stat.hint}</small></article>)}</section>

          <section className="dash-card throughput-card"><div className="card-heading"><div><h3>Measured execution evidence</h3><p>Observed checks versus successful outcomes from local runs</p></div><span className="live-label"><i /> {evidence?.history.length ?? 0} recorded runs</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={executionChart} margin={{ left: -20, right: 8, top: 12 }}><defs><linearGradient id="validatedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff" stopOpacity={.18}/><stop offset="100%" stopColor="#ffffff" stopOpacity={.01}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#242424" strokeDasharray="3 4"/><XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "#707070", fontSize: 11 }}/><YAxis axisLine={false} tickLine={false} allowDecimals={false} tick={{ fill: "#707070", fontSize: 11 }}/><Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid #303030", borderRadius: 3, color: "#f3f3f3" }}/><Area dataKey="opened" name="Observed" type="monotone" stroke="#5e5e5e" strokeDasharray="5 5" fill="none" strokeWidth={2}/><Area dataKey="completed" name="Successful" type="monotone" stroke="#ffffff" fill="url(#validatedFill)" strokeWidth={2}/></AreaChart></ResponsiveContainer>{!evidence?.history.length && <div className="chart-empty"><CircleGauge /><strong>No execution history</strong><span>Run the repository pipeline to populate this chart.</span></div>}</div></section>

          <section className="overview-lower">
            <article className="pipeline-ledger"><div className="ledger-heading"><div><span>EXECUTION PLAN</span><h3>Validation pipeline</h3></div><button onClick={() => router.push("/dashboard/executions")}>Open monitor <ArrowRight /></button></div><ol>{pipelineStages.map(([number, title, detail]) => <li key={number}><span>{number}</span><div><strong>{title}</strong><small>{detail}</small></div><i>NOT RUN</i></li>)}</ol></article>
            <article className="evidence-ledger"><div className="ledger-heading"><div><span>EVIDENCE LEDGER</span><h3>Latest records</h3></div></div><div className="ledger-table"><div className="ledger-columns"><span>Artifact</span><span>Stage</span><span>Status</span></div><div className="ledger-empty"><Archive /><strong>No artifacts published</strong><p>Checksummed contracts, patches, logs, and reports appear here after execution.</p></div></div><footer><span>Storage</span><strong>Local CAS</strong><i>0 objects</i></footer></article>
          </section></> : <DashboardPage pageKey={pageKey} onAction={(message) => void checkExecutionBackend(message)} />}
        </main>
      </div>
    </div>
  );
}

export default App1;
