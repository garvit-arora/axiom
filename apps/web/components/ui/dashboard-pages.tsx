"use client";

import {
  Activity, Archive, ArrowRight, Atom, Blocks, BookOpenCheck, Box,
  ChartNoAxesCombined, Check, CircleDashed, CodeXml, Database, FileCode2,
  FileText, FlaskConical, GitBranch, GitCompareArrows, Network,
  PackageCheck, Play, Search, Settings, ShieldCheck, Sparkles,
  TriangleAlert, Upload, X,
  type LucideIcon,
} from "lucide-react";

type Props = { pageKey: string; onAction: (message: string) => void };

const Button = ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => <button className="mono-action" onClick={onClick}>{children}<ArrowRight /></button>;
const Empty = ({ icon: Icon, title, copy }: { icon: typeof Activity; title: string; copy: string }) => <div className="mono-empty"><Icon/><strong>{title}</strong><p>{copy}</p></div>;
const discoveryColumns: [string, string, LucideIcon][] = [["PROPOSED","Model-generated ideas awaiting evidence",Sparkles],["NOVELTY CHECK","Symbol, history, test, and documentation search",Search],["ACCEPTED","Candidates inside the supported contract domain",Check],["REJECTED","Existing, cosmetic, bug-fix, or unsupported",X]];
const reportTypes: [string, string, LucideIcon][] = [["Experiment report","PDF + Markdown",FlaskConical],["Reproducibility manifest","JSON",FileCode2],["Benchmark evidence bundle","ZIP",Archive],["Research measurements","CSV",Database]];

export function DashboardPage({ pageKey, onAction }: Props) {
  const act = (label: string) => () => onAction(`${label} requires its FastAPI stage and execution worker to be online.`);

  switch (pageKey) {
    case "projects":
      return <div className="projects-view"><header><div><span>PROJECT INDEX</span><h3>Benchmark workspaces</h3></div><Button onClick={act("Project creation")}>New project</Button></header><div className="project-columns"><section><b>ACTIVE / 00</b><Empty icon={Blocks} title="No active projects" copy="Create a project to bind repository evidence, contracts, executions, and artifacts."/></section><section><b>ARCHIVED / 00</b><Empty icon={Archive} title="Archive is empty" copy="Completed or paused research projects will remain reproducible here."/></section></div></div>;

    case "repositories":
      return <div className="repo-view"><div className="repo-toolbar"><div className="repo-search"><Search/><span>Filter repositories…</span></div><Button onClick={act("Repository import")}>Add repository</Button></div><div className="repo-table"><div className="repo-row repo-head"><span>Repository</span><span>Revision</span><span>License</span><span>Analysis</span><span/></div><div className="repo-row"><span className="repo-name"><b>ZO</b><i><strong>colinhacks/zod</strong><small>Official benchmark source</small></i></span><code>b500a2e</code><span>MIT</span><span className="plain-status">NOT RUN</span><button onClick={act("Repository analysis")}><Play/> Analyze</button></div></div><footer className="repo-foot"><span>1 pinned source</span><span>Full commit: b500a2ee95134f81d74da7911d7378dd2853d042</span></footer></div>;

    case "repository-intelligence":
      return <div className="graph-view"><aside><span>GRAPH FILTERS</span>{["Files","Modules","Public APIs","Functions","Types","Tests"].map((x)=><label key={x}><input type="checkbox" defaultChecked/>{x}<i>0</i></label>)}<hr/><b>RELATIONSHIPS</b>{["Imports","Calls","References","Covered by"].map(x=><label key={x}><input type="checkbox" defaultChecked/>{x}</label>)}</aside><section className="graph-canvas"><div className="graph-axis x"/><div className="graph-axis y"/><div className="graph-node root"><Network/><strong>colinhacks/zod</strong><small>PINNED SOURCE</small></div><div className="graph-prompt"><span>SEMANTIC GRAPH NOT EXTRACTED</span><Button onClick={act("Graph extraction")}>Run analyzer</Button></div><div className="graph-controls"><button>+</button><button>−</button><button>⌖</button></div></section></div>;

    case "feature-discovery":
      return <div className="discovery-view"><header><div><span>OPPORTUNITY PIPELINE</span><h3>Feature candidate board</h3></div><Button onClick={act("Feature discovery")}>Discover candidates</Button></header><div className="discovery-board">{discoveryColumns.map(([title,copy,Icon])=><section key={title}><div><Icon/><b>{title}</b><span>00</span></div><p>{copy}</p><div className="drop-zone">NO CANDIDATES</div></section>)}</div></div>;

    case "task-diversity":
      return <div className="matrix-view"><header><div><span>PAIRWISE SIMILARITY</span><h3>Task diversity matrix</h3></div><Button onClick={act("Diversity selection")}>Select tasks</Button></header><div className="matrix-shell"><aside><b>WEIGHTS</b><label>Graph overlap <span>35%</span></label><label>Behaviour <span>30%</span></label><label>Contract <span>20%</span></label><label>API surface <span>15%</span></label></aside><section><div className="matrix-placeholder"><GitCompareArrows/><strong>Candidate pool required</strong><p>The pairwise heatmap will render after two or more validated candidates exist.</p></div></section></div></div>;

    case "contract-compiler":
      return <div className="compiler-view"><header><div className="file-tab"><FileCode2/>untitled.acl <i>UNSAVED</i></div><div><button>Format</button><button className="compile-button" onClick={act("Contract compilation")}><Play/> Compile</button></div></header><main><section className="code-editor"><div className="line-numbers">1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8</div><pre><span>feature</span> Untitled {`{`}<br/>  target: <em>Unknown</em><br/><br/>  requires {`{`}<br/>    <i>{"// define preconditions"}</i><br/>  {`}`}<br/>{`}`}</pre></section><aside><nav><button className="selected">DIAGNOSTICS <i>1</i></button><button>AST</button><button>IR</button></nav><div className="diagnostic"><TriangleAlert/><span><strong>E101</strong> Target symbol is required</span><code>2:11</code></div></aside></main><footer><span>ACL 0.1</span><span>UTF-8</span><span>Not compiled</span></footer></div>;

    case "constraint-solver":
      return <div className="solver-view"><section className="formula-pane"><header><span>CONSTRAINT SET</span><button onClick={act("Constraint solving")}><Play/> Solve</button></header><div className="formula-empty"><Atom/><strong>No compiled constraints</strong><p>Compile an ACL contract to inspect its SMT representation.</p></div></section><aside><div className="solver-status"><span>RESULT</span><strong>—</strong><small>NOT EXECUTED</small></div>{["Solver","Z3","Timeout","5,000 ms","Domain","Bounded"].map((x,i)=>i%2===0?<div className="solver-pair" key={x}><span>{x}</span><b>{["Z3","5,000 ms","Bounded"][i/2]}</b></div>:null)}<hr/><span className="aside-label">MODEL</span><pre>{"// no model available"}</pre></aside></div>;

    case "verification":
      return <div className="verification-view"><header><span>DIFFERENTIAL VERIFICATION</span><Button onClick={act("Verification")}>Start run</Button></header><div className="compare-head"><div><i>A</i><span><b>Contract interpreter</b><small>Deterministic expected behavior</small></span></div><GitCompareArrows/><div><i>B</i><span><b>Zod implementation</b><small>Containerized actual behavior</small></span></div></div><div className="compare-body"><section><CodeXml/><span>Awaiting compiled contract</span></section><section><Box/><span>Awaiting reference patch</span></section></div><footer><ShieldCheck/>Only contract-defined observable properties are compared.</footer></div>;

    case "mutation-testing":
      return <div className="mutation-view"><header><div><span>MUTATION MATRIX</span><h3>Tests × semantic mutants</h3></div><Button onClick={act("Mutation generation")}>Generate mutants</Button></header><div className="mutation-toolbar"><button>All operators <span>⌄</span></button><button>All statuses <span>⌄</span></button><div><span className="killed"/>Killed<span className="survived"/>Survived<span className="unknown"/>Not run</div></div><div className="mutation-grid"><div className="mutation-corner">TEST / MUTANT</div>{[1,2,3,4,5,6,7,8].map(x=><div className="mutant-head" key={x}>M{x}</div>)}{[1,2,3,4,5].flatMap(row=>[<div className="test-head" key={`t${row}`}>Feature test {row}</div>,...[1,2,3,4,5,6,7,8].map(col=><div className="matrix-cell" key={`${row}-${col}`}>·</div> )])}</div><footer>No execution outcomes recorded. Matrix cells remain neutral until mutants run.</footer></div>;

    case "counterexamples":
      return <div className="counter-view"><header><div><span>REFINEMENT HISTORY</span><h3>Counterexample timeline</h3></div><Button onClick={act("Counterexample search")}>Search survivors</Button></header><div className="counter-timeline"><i/><div className="timeline-origin"><span>0</span><div><b>Initial test suite</b><p>No refinement run has started.</p></div></div><Empty icon={CircleDashed} title="No counterexamples discovered" copy="Surviving distinguishable mutants will create bounded, shrinkable inputs here."/></div></div>;

    case "test-optimization":
      return <div className="optimize-view"><header><span>WEIGHTED SET COVER</span><Button onClick={act("Test optimization")}>Optimize suite</Button></header><div className="optimize-stats"><section><small>INPUT TESTS</small><strong>—</strong></section><ArrowRight/><section><small>SELECTED TESTS</small><strong>—</strong></section><section className="preservation"><ShieldCheck/><span><b>Coverage guard</b><small>Optimization is rejected if required coverage falls.</small></span></section></div><div className="cost-chart"><div className="axis-label">MARGINAL COVERAGE / MEASURED COST</div><Empty icon={ChartNoAxesCombined} title="No coverage matrix" copy="Execute feature tests against mutants before optimization."/></div></div>;

    case "harbor-validation":
      return <div className="harbor-view"><header><div><PackageCheck/><span><b>Harbor 0.25.0</b><small>Task schema 1.4</small></span></div><Button onClick={act("Harbor validation")}>Run validation</Button></header><div className="harbor-table"><div className="harbor-row heading"><span>Task</span><span>Regression</span><span>Baseline</span><span>Oracle</span><span>Duration</span><span>Status</span></div><div className="harbor-row"><span><b>harbor-smoke</b><small>Compatibility proof · measured locally</small></span><span>PASS</span><span>0.0</span><span>1.0</span><span>29.44s</span><i>VALIDATED</i></div></div><div className="harbor-warning"><Check/><span><b>Baseline and oracle matrix completed</b><small>2 trials, 0 exceptions. This validates infrastructure compatibility, not an official Zod submission task.</small></span></div></div>;

    case "executions":
      return <div className="execution-view"><header><div><span>DEPENDENCY DAG</span><h3>Execution monitor</h3></div><Button onClick={act("Execution submission")}>New execution</Button></header><div className="dag-canvas"><div className="dag-line l1"/><div className="dag-line l2"/>{[["Repository","QUEUED",10,48],["Discovery","WAITING",32,24],["Compiler","WAITING",32,70],["Verification","WAITING",56,24],["Mutation","WAITING",56,70],["Harbor","WAITING",80,48]].map(([name,status,x,y])=><div className="dag-node" key={String(name)} style={{left:`${x}%`,top:`${y}%`}}><i/><span><b>{name}</b><small>{status}</small></span></div>)}</div><footer><span><i/> Running 0</span><span><i/> Queued 0</span><span><i/> Failed 0</span><b>Backend: local_docker</b></footer></div>;

    case "benchmarks":
      return <div className="benchmark-view"><header><div><span>BENCHMARK CATALOG</span><h3>Validated task packages</h3></div><div><button><Search/></button><Button onClick={act("Benchmark generation")}>Generate</Button></div></header><div className="benchmark-shelf"><article className="benchmark-draft"><span>VALIDATED</span><PackageCheck/><h4>Harbor compatibility smoke</h4><p>Baseline 0.0 · Oracle 1.0 · 0 exceptions. Infrastructure proof; not a submitted Zod feature task.</p><footer><code>Harbor 0.25 / schema 1.4</code><button onClick={act("Package inspection")}>Inspect <ArrowRight/></button></footer></article><Empty icon={BookOpenCheck} title="Official Zod task set not generated" copy="Contract, reference patch, feature tests, mutation, and novelty stages must complete before publishing submission tasks."/></div></div>;

    case "artifacts":
      return <div className="artifact-view"><aside><button className="active"><Archive/>All artifacts <span>0</span></button><button><FileCode2/>Contracts <span>0</span></button><button><GitBranch/>Patches <span>0</span></button><button><FileText/>Reports <span>0</span></button><button><Box/>Packages <span>0</span></button></aside><section><header><div className="artifact-path">artifacts / <b>sha256</b></div><button onClick={act("Artifact import")}><Upload/>Import</button></header><div className="file-head"><span>Name</span><span>Type</span><span>Size</span><span>Created</span></div><Empty icon={Archive} title="Artifact store is empty" copy="Immutable content-addressed objects will appear after pipeline stages publish evidence."/></section></div>;

    case "research":
      return <div className="research-view"><header><div><span>CONTROLLED ABLATIONS</span><h3>Experiment comparison</h3></div><Button onClick={act("Experiment execution")}>Run experiment</Button></header><div className="experiment-layout"><aside>{["A / Conventional baseline","B / Repository intelligence","C / Contract-driven","D / Full Axiom"].map((x,i)=><button className={i===3?"active":""} key={x}><span>{x}</span><i>NOT RUN</i></button>)}</aside><section className="experiment-chart"><div className="chart-y">QUALITY</div>{["A","B","C","D"].map(x=><div className="empty-bar" key={x}><i/><span>{x}</span></div>)}<div className="chart-x">METHOD</div></section></div></div>;

    case "reports":
      return <div className="reports-view"><header><div><span>TECHNICAL OUTPUT</span><h3>Reports and exports</h3></div><Button onClick={act("Report generation")}>Generate report</Button></header><div className="report-list">{reportTypes.map(([name,type,Icon])=><article key={name}><Icon/><span><b>{name}</b><small>{type}</small></span><i>NOT GENERATED</i><button onClick={act(name)}>Prepare</button></article>)}</div></div>;

    case "settings":
      return <div className="settings-view"><nav>{["Execution","Authentication","Database","Model provider","GitHub Actions","Retention"].map((x,i)=><button className={i===0?"active":""} key={x}>{x}</button>)}</nav><section><header><span>LOCAL EXECUTION</span><h3>Worker limits</h3><p>These defaults are loaded from the ignored root environment file.</p></header><div className="settings-form"><label><span>Execution backend</span><select defaultValue="local_docker"><option>local_docker</option><option disabled>github_actions</option></select></label><label><span>Concurrent jobs</span><input value="2" readOnly/></label><label><span>Job timeout</span><div><input value="1800" readOnly/><i>seconds</i></div></label><label><span>Solver timeout</span><div><input value="5000" readOnly/><i>ms</i></div></label></div><footer><span><CircleDashed/>Docker daemon status not verified</span><button onClick={act("Settings validation")}>Validate environment</button></footer></section></div>;

    default:
      return <Empty icon={Settings} title="Unknown workspace" copy="Choose a dashboard module from the navigation."/>;
  }
}
