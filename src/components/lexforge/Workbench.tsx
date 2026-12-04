import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle, CheckCircle2, ChevronRight, Download, FileCode2, Lock, Network, Play, Search,
  ShieldAlert, ShieldCheck, Syringe, X, XCircle, Loader2, Scale, Cpu,
} from "lucide-react";
import {
  AGENTS, AMENDMENTS, CORPUS, FABRICATED, LAYERS, LOCKED_RIGHTS, SCENARIOS, corpusById,
  type Amendment, type SpecLine,
} from "@/lib/lexforge-data";

type AgentState = "idle" | "running" | "done";

export function Workbench() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0]!.id);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]!;
  const [agentStates, setAgentStates] = useState<AgentState[]>(AGENTS.map(() => "idle"));
  const [logs, setLogs] = useState<string[][]>(AGENTS.map(() => []));
  const [complete, setComplete] = useState(false);
  const [running, setRunning] = useState(false);
  const [amendments, setAmendments] = useState<Amendment[]>([]);
  const [reevaluating, setReevaluating] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [guardrail, setGuardrail] = useState(false);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"arch" | "spec">("arch");
  const [specFormat, setSpecFormat] = useState<"md" | "json">("md");
  const timers = useRef<number[]>([]);

  const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => clearTimers, []);

  const reset = () => {
    clearTimers();
    setAgentStates(AGENTS.map(() => "idle")); setLogs(AGENTS.map(() => []));
    setComplete(false); setRunning(false); setAmendments([]); setReevaluating(null);
  };

  const run = () => {
    reset();
    setRunning(true);
    let t = 200;
    AGENTS.forEach((agent, i) => {
      timers.current.push(window.setTimeout(() => setAgentStates((s) => s.map((v, j) => (j === i ? "running" : v))), t));
      agent.logs.forEach((line, k) => {
        t += 550;
        const text = k === agent.logs.length - 1 && i === 1 ? `Mapped ${scenario.dataFlows.length} flows across jurisdictions.` : k === agent.logs.length - 1 && i === 2 ? `${scenario.conflicts.length} mutually exclusive clause pairs proven.` : line;
        timers.current.push(window.setTimeout(() => setLogs((l) => l.map((v, j) => (j === i ? [...v, text] : v))), t));
      });
      t += 300;
      timers.current.push(window.setTimeout(() => setAgentStates((s) => s.map((v, j) => (j === i ? "done" : v))), t));
    });
    timers.current.push(window.setTimeout(() => { setComplete(true); setRunning(false); }, t + 100));
  };

  const inject = (a: Amendment) => {
    setModalOpen(false);
    if (amendments.some((x) => x.id === a.id)) return;
    setReevaluating(a.id);
    setAgentStates((s) => s.map((v, i) => (i >= 2 ? "running" : v)));
    setLogs((l) => l.map((v, i) => (i === 0 ? [...v, `⚠ AMENDMENT INGESTED: ${corpusById(a.cite)?.label}`] : i === 2 ? [...v, `Re-evaluating matrix against ${a.name}…`] : i === 3 ? [...v, "Re-synthesising affected nodes…"] : v)));
    timers.current.push(window.setTimeout(() => {
      setAmendments((x) => [...x, a]);
      setAgentStates((s) => s.map(() => "done"));
      setReevaluating(null);
      setHighlight(a.cite);
    }, 2400));
  };

  const amendedCites = amendments.map((a) => a.cite);
  const conflicts = [...scenario.conflicts, ...amendments.map((a) => a.conflict)];
  const brokenNodes = new Set(scenario.nodes.filter((n) => n.breaksOn?.some((c) => amendedCites.includes(c))).map((n) => n.id));

  const specDiff = useMemo(() => {
    const lines: (SpecLine & { status: "same" | "removed" | "added" | "fabricated" })[] = scenario.spec.map((l) => ({ ...l, status: amendments.some((a) => a.removeCite === l.cite) ? "removed" : "same" }));
    amendments.forEach((a) => lines.push({ ...a.addSpec, status: "added" }));
    if (guardrail) lines.splice(2, 0, { text: "Erasure MAY be suspended where commercial interests so require.", cite: FABRICATED.id, status: "fabricated" });
    return lines;
  }, [scenario, amendments, guardrail]);

  const visibleCorpus = CORPUS.filter((s) => (!s.simulated || amendedCites.includes(s.id)) && `${s.label} ${s.title} ${s.quote}`.toLowerCase().includes(query.toLowerCase()));

  const focusCite = (id: string) => {
    setHighlight(id); setQuery("");
    window.setTimeout(() => document.getElementById(`cite-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const download = () => {
    const ok = specDiff.filter((l) => l.status !== "removed" && l.status !== "fabricated");
    const body = specFormat === "json"
      ? JSON.stringify({ feature: scenario.name, disclaimer: "COMPLIANCE-ENGINEERING DRAFT ONLY — NOT FORMAL LEGAL COUNSEL", lockedRights: LOCKED_RIGHTS, requirements: ok.map((l) => ({ text: l.text, verified: l.cite, quote: corpusById(l.cite)?.quote })) }, null, 2)
      : `# ${scenario.name} — Policy & Engineering Spec\n\n> COMPLIANCE-ENGINEERING DRAFT ONLY — NOT FORMAL LEGAL COUNSEL. Mandatory statutory rights are locked against modification.\n\n## Locked Statutory Invariants\n${LOCKED_RIGHTS.map((r) => `- 🔒 ${r.name} [${r.cites.join(" / ")}]`).join("\n")}\n\n## Requirements\n${ok.map((l, i) => `${i + 1}. ${l.text} [VERIFIED: ${l.cite}]\n   > "${corpusById(l.cite)?.quote}"`).join("\n")}\n`;
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = `lexforge-spec-${scenario.id}.${specFormat}`; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen flex-col text-foreground">
      {/* Non-dismissible disclaimer — no control can hide it */}
      <div role="alert" className="sticky top-0 z-40 flex items-center justify-center gap-2 border-b border-caution/40 bg-caution/15 px-4 py-2 text-center font-mono text-xs font-semibold tracking-wide text-caution backdrop-blur">
        <ShieldAlert className="size-4 shrink-0" />
        COMPLIANCE-ENGINEERING DRAFT ONLY — NOT FORMAL LEGAL COUNSEL. Mandatory statutory rights are locked against modification.
      </div>

      <header className="flex flex-wrap items-center gap-3 border-b border-border bg-panel/80 px-5 py-3">
        <div className="mr-4 flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-md bg-primary/20 text-workaround"><Scale className="size-4" /></div>
          <div>
            <div className="text-sm font-bold tracking-tight">LexForge <span className="text-workaround">AI</span></div>
            <div className="font-mono text-[10px] text-muted-foreground">Multi-Agent Legal-Engineering Workbench</div>
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          Product feature
          <select aria-label="Product feature" value={scenarioId} onChange={(e) => { setScenarioId(e.target.value); reset(); }} disabled={running} className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground">
            {SCENARIOS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <button onClick={run} disabled={running} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_-4px_var(--workaround)] transition hover:bg-primary/90 disabled:opacity-60">
          {running ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />} Run Multi-Agent Analysis
        </button>
        <button onClick={() => setModalOpen(true)} disabled={!complete && !running} className="inline-flex items-center gap-2 rounded-md border border-conflict/50 bg-conflict/10 px-4 py-1.5 text-sm font-semibold text-conflict transition hover:bg-conflict/20 disabled:opacity-40">
          <Syringe className="size-4" /> Inject Regulatory Amendment (Mid-Run)
        </button>
        <div className="ml-auto max-w-md text-xs text-muted-foreground">{scenario.summary}</div>
      </header>

      <main className="grid flex-1 gap-3 p-3 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,26rem)]">
        {/* LEFT */}
        <section className="flex min-h-0 flex-col gap-3">
          <Panel title="Agent Orchestration" icon={<Cpu className="size-4" />}>
            <ol className="space-y-2">
              {AGENTS.map((a, i) => (
                <li key={a.name}>
                  <div className={`rounded-md border p-2.5 transition ${agentStates[i] === "running" ? "border-workaround/70 bg-workaround/10" : agentStates[i] === "done" ? "border-verified/40" : "border-border"}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold"><span className="font-mono text-muted-foreground">0{i + 1} </span>{a.name}</span>
                      <StatusBadge s={agentStates[i] ?? "idle"} />
                    </div>
                    {(logs[i]?.length ?? 0) > 0 && (
                      <div className="mt-2 space-y-0.5 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
                        {logs[i]!.map((l, k) => <div key={k} className={l.startsWith("⚠") ? "text-conflict" : ""}>› {l}</div>)}
                      </div>
                    )}
                  </div>
                  {i < AGENTS.length - 1 && (
                    <div className={`ml-4 flex items-center gap-1 py-0.5 font-mono text-[10px] ${agentStates[i] === "done" ? "text-verified" : "text-muted-foreground/50"}`}>
                      <ChevronRight className="size-3" /> handoff {agentStates[i] === "done" ? "✓ grounded payload" : "pending"}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Panel>

          <Panel title="Corpus Citation Verifier" icon={<ShieldCheck className="size-4" />}
            extra={<label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-muted-foreground">
              <input type="checkbox" checked={guardrail} onChange={(e) => setGuardrail(e.target.checked)} className="accent-[var(--conflict)]" />Test Citation Guardrail
            </label>}>
            <div className="relative mb-2">
              <Search className="absolute left-2 top-2 size-3.5 text-muted-foreground" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search statutes…" className="w-full rounded-md border border-border bg-background py-1.5 pl-7 pr-2 text-xs" />
            </div>
            {guardrail && (
              <div className="mb-2 rounded-md border border-conflict/60 bg-conflict/10 p-2 font-mono text-[11px] text-conflict">
                <div className="flex items-center gap-1 font-bold"><XCircle className="size-3.5" /> HARD FAIL — FABRICATED CITATION REJECTED</div>
                <div className="mt-1 text-conflict/80">"{FABRICATED.label}" has no verbatim span in the grounded corpus (hash lookup: ∅). Sentence quarantined; export blocked.</div>
              </div>
            )}
            <ul className="max-h-[26rem] space-y-1.5 overflow-y-auto pr-1">
              {visibleCorpus.map((s) => (
                <li key={s.id} id={`cite-${s.id}`} onClick={() => setHighlight(s.id)} className={`cursor-pointer rounded-md border p-2 transition ${highlight === s.id ? "border-verified bg-verified/10 ring-1 ring-verified/60" : "border-border hover:border-verified/40"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] font-semibold ${s.simulated ? "text-conflict" : "text-verified"}`}>{s.label}</span>
                    <span className="rounded border border-border px-1 font-mono text-[9px] text-muted-foreground">{s.simulated ? "AMENDMENT" : s.jurisdiction}</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground">{s.title}</div>
                  {highlight === s.id && <blockquote className="mt-1.5 border-l-2 border-verified pl-2 font-mono text-[10.5px] leading-relaxed text-foreground/90">“{s.quote}”</blockquote>}
                </li>
              ))}
            </ul>
          </Panel>
        </section>

        {/* CENTER */}
        <section className="flex min-h-0 flex-col gap-3">
          <Panel title="Mandatory Statutory Rights Lock" icon={<Lock className="size-4" />} extra={<span className="font-mono text-[10px] text-verified">IMMUTABLE · NOT CONFIGURABLE</span>}>
            <div className="grid gap-2 sm:grid-cols-2">
              {LOCKED_RIGHTS.map((r) => (
                <div key={r.name} className="flex items-start gap-2 rounded-md border border-verified/30 bg-verified/5 p-2.5">
                  <Lock className="mt-0.5 size-4 shrink-0 text-verified" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">{r.name}</div>
                    <div className="mt-1 flex flex-wrap gap-1">{r.cites.map((c) => <Pill key={c} id={c} onClick={focusCite} />)}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Formal Conflict Matrix" icon={<AlertTriangle className="size-4" />} extra={complete && <span className="font-mono text-[11px] text-conflict">{conflicts.length} conflicts proven</span>}>
            {!complete && !reevaluating ? (
              <Empty running={running} />
            ) : (
              <div className="relative overflow-x-auto">
                {reevaluating && <Reeval />}
                <table className="w-full min-w-[56rem] border-separate border-spacing-0 text-left text-xs">
                  <thead className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <tr>{["Conflict ID", "Clause A", "Clause B", "Proof of Conflict", "Technical Workaround"].map((h) => <th key={h} className="border-b border-border px-2 py-2 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {conflicts.map((c) => (
                      <tr key={c.id} className={`align-top ${c.isNew ? "animate-in fade-in bg-conflict/10" : ""}`}>
                        <td className="border-b border-border px-2 py-3">
                          <div className="font-mono font-semibold text-conflict">{c.id}</div>
                          {c.isNew && <span className="mt-1 inline-block rounded bg-conflict px-1 font-mono text-[9px] font-bold text-destructive-foreground">NEW</span>}
                          <div className="mt-1 text-[11px] text-muted-foreground">{c.title}</div>
                        </td>
                        {[c.a, c.b].map((id) => (
                          <td key={id} className="w-56 border-b border-border px-2 py-3">
                            <Pill id={id} onClick={focusCite} />
                            <p className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-foreground/80">“{corpusById(id)?.quote.slice(0, 150)}…”</p>
                          </td>
                        ))}
                        <td className="w-60 border-b border-border px-2 py-3"><p className="border-l-2 border-caution pl-2 text-[11px] leading-relaxed text-caution/90">{c.proof}</p></td>
                        <td className="w-64 border-b border-border px-2 py-3"><p className="rounded-md border border-workaround/40 bg-workaround/10 p-2 text-[11px] leading-relaxed">{c.workaround}</p></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </section>

        {/* RIGHT */}
        <section className="flex min-h-0 flex-col">
          <div className="glass flex flex-1 flex-col rounded-lg">
            <div className="flex border-b border-border">
              {([["arch", "System Architecture Blueprint", Network], ["spec", "Policy & Engineering Spec", FileCode2]] as const).map(([k, label, Icon]) => (
                <button key={k} onClick={() => setTab(k)} className={`flex flex-1 items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition ${tab === k ? "border-b-2 border-workaround text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  <Icon className="size-3.5" />{label}
                </button>
              ))}
            </div>
            <div className="relative flex-1 p-3">
              {reevaluating && <Reeval />}
              {!complete && !reevaluating ? <Empty running={running} /> : tab === "arch" ? (
                <div className="space-y-3">
                  {LAYERS.map((layer, li) => (
                    <div key={layer}>
                      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">┌─ L{li} · {layer}</div>
                      <div className="grid gap-2 border-l border-dashed border-border pl-3">
                        {scenario.nodes.filter((n) => n.layer === li).map((n) => {
                          const broken = brokenNodes.has(n.id);
                          return (
                            <div key={n.id} className={`rounded-md border p-2 transition ${broken ? "animate-pulse border-conflict bg-conflict/10" : "border-border bg-background/60"}`}>
                              <div className="flex items-center justify-between gap-2">
                                <span className={`font-mono text-[11px] font-semibold ${broken ? "text-conflict line-through" : ""}`}>[{n.name}]</span>
                                {broken ? <span className="font-mono text-[9px] font-bold text-conflict">✕ BROKEN</span> : <span className="font-mono text-[9px] text-verified">✓ COMPLIANT</span>}
                              </div>
                              <div className="font-mono text-[10px] text-muted-foreground">{n.detail}</div>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {n.cites.map((c) => <Pill key={c} id={c} onClick={focusCite} />)}
                                {broken && n.breaksOn?.filter((c) => amendedCites.includes(c)).map((c) => <Pill key={c} id={c} onClick={focusCite} />)}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {li < LAYERS.length - 1 && <div className="pl-1 font-mono text-[10px] text-workaround">│ ▼ encrypted channel</div>}
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex rounded-md border border-border p-0.5 font-mono text-[10px]">
                      {(["md", "json"] as const).map((f) => <button key={f} onClick={() => setSpecFormat(f)} className={`rounded px-2 py-0.5 ${specFormat === f ? "bg-accent text-foreground" : "text-muted-foreground"}`}>{f === "md" ? "Markdown" : "JSON"}</button>)}
                    </div>
                    <button onClick={download} disabled={guardrail} title={guardrail ? "Export blocked: fabricated citation detected" : ""} className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40">
                      <Download className="size-3.5" /> Download spec
                    </button>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] leading-relaxed">
                    <div className="text-muted-foreground"># {scenario.name}</div>
                    <div className="mb-2 text-caution">&gt; DRAFT — NOT FORMAL LEGAL COUNSEL</div>
                    {specDiff.map((l, i) => (
                      <div key={i} className={`rounded px-1.5 py-1 ${l.status === "removed" ? "bg-conflict/10 text-conflict line-through" : l.status === "added" ? "bg-verified/10 text-verified" : l.status === "fabricated" ? "bg-conflict/20 text-conflict" : ""}`}>
                        <span className="mr-1 text-muted-foreground">{l.status === "removed" ? "−" : l.status === "added" ? "+" : `${i + 1}.`}</span>
                        {l.text}{" "}
                        {l.status === "fabricated"
                          ? <span className="inline-flex items-center gap-1 rounded border border-conflict px-1 text-[9.5px] font-bold no-underline"><XCircle className="size-3" />REJECTED: {FABRICATED.label}</span>
                          : <Pill id={l.cite} onClick={focusCite} verified />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm" onClick={() => setModalOpen(false)}>
          <div role="dialog" aria-label="Inject regulatory amendment" className="glass w-full max-w-lg rounded-lg p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold"><Syringe className="size-4 text-conflict" />Inject Regulatory Amendment</h2>
              <button aria-label="Close" onClick={() => setModalOpen(false)}><X className="size-4" /></button>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">Simulated amendments are ingested by the Grounding Agent and trigger live re-evaluation of the matrix, architecture and spec.</p>
            <div className="space-y-2">
              {AMENDMENTS.map((a) => {
                const done = amendments.some((x) => x.id === a.id);
                return (
                  <button key={a.id} disabled={done} onClick={() => inject(a)} className="w-full rounded-md border border-border p-3 text-left transition hover:border-conflict/60 hover:bg-conflict/5 disabled:opacity-40">
                    <div className="font-mono text-xs font-semibold text-conflict">{a.name}{done && " — injected"}</div>
                    <div className="mt-0.5 text-xs">{a.description}</div>
                    <div className="mt-1 font-mono text-[10px] text-muted-foreground">{corpusById(a.cite)?.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Panel({ title, icon, extra, children }: { title: string; icon: React.ReactNode; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="glass rounded-lg">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
        <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><span className="text-workaround">{icon}</span>{title}</h2>
        {extra}
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function Pill({ id, onClick, verified }: { id: string; onClick: (id: string) => void; verified?: boolean }) {
  const s = corpusById(id);
  const sim = s?.simulated;
  return (
    <button onClick={() => onClick(id)} className={`inline-flex items-center gap-1 rounded border px-1.5 py-px font-mono text-[9.5px] font-semibold transition ${sim ? "border-conflict/50 bg-conflict/10 text-conflict hover:bg-conflict/20" : "border-verified/50 bg-verified/10 text-verified hover:bg-verified/20"}`}>
      <CheckCircle2 className="size-2.5" />{verified ? `VERIFIED: ${id}` : s?.label ?? id}
    </button>
  );
}

function StatusBadge({ s }: { s: AgentState }) {
  const map = { idle: "border-border text-muted-foreground", running: "border-workaround text-workaround", done: "border-verified/60 text-verified" };
  return <span className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 font-mono text-[9px] uppercase ${map[s]}`}>{s === "running" && <Loader2 className="size-2.5 animate-spin" />}{s}</span>;
}

function Empty({ running }: { running: boolean }) {
  return (
    <div className="grid place-items-center py-16 text-center text-xs text-muted-foreground">
      {running ? <><Loader2 className="mb-2 size-5 animate-spin text-workaround" />Agents executing pipeline…</> : <>Select a product feature and press <span className="font-semibold text-foreground">Run Multi-Agent Analysis</span>.</>}
    </div>
  );
}

function Reeval() {
  return (
    <div className="absolute inset-0 z-10 grid place-items-center rounded-md bg-background/70 backdrop-blur-sm">
      <div className="flex items-center gap-2 font-mono text-xs text-conflict"><Loader2 className="size-4 animate-spin" />RE-EVALUATING AGAINST AMENDMENT…</div>
    </div>
  );
}
