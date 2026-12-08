import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/* An n8n-style workflow that runs on a loop: a WhatsApp message triggers the
   AI agent, which calls its model / memory / tool, a switch routes the intent,
   and one of three outputs fires. Packets travel along the wires. */

type Status = "idle" | "run" | "ok";
type NodeDef = { id: string; x: number; y: number; w: number; h: number; label: string; sub?: string; icon: string; round?: boolean };

const NODES: NodeDef[] = [
  { id: "wa", x: 40, y: 170, w: 96, h: 96, label: "WhatsApp Trigger", sub: "on message", icon: "wa" },
  { id: "ag", x: 230, y: 170, w: 230, h: 96, label: "AI Agent", sub: "VutaLead Sales Assistant", icon: "bot" },
  { id: "md", x: 222, y: 360, w: 64, h: 64, label: "Gemini", sub: "Chat model", icon: "spark", round: true },
  { id: "mm", x: 313, y: 360, w: 64, h: 64, label: "Memory", sub: "Window buffer", icon: "db", round: true },
  { id: "tl", x: 404, y: 360, w: 64, h: 64, label: "Price list", sub: "Tool", icon: "tool", round: true },
  { id: "sw", x: 560, y: 170, w: 96, h: 96, label: "Switch", sub: "intent", icon: "switch" },
  { id: "o1", x: 780, y: 20, w: 96, h: 96, label: "Reply", sub: "WhatsApp", icon: "send" },
  { id: "o2", x: 780, y: 180, w: 96, h: 96, label: "Save lead", sub: "Google Sheets", icon: "sheet" },
  { id: "o3", x: 780, y: 340, w: 96, h: 96, label: "Notify team", sub: "Email", icon: "mail" },
];
const N = Object.fromEntries(NODES.map((n) => [n.id, n]));
const outR = (n: NodeDef) => [n.x + n.w, n.y + n.h / 2];
const inL = (n: NodeDef) => [n.x, n.y + n.h / 2];
const wire = (a: string, b: string) => {
  const [x1, y1] = outR(N[a]);
  const [x2, y2] = inL(N[b]);
  const dx = Math.max(40, (x2 - x1) * 0.5);
  return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
};
const subWire = (b: string) => {
  const ag = N.ag, s = N[b];
  const x1 = s.x + s.w / 2, y1 = s.y;
  const x2 = x1, y2 = ag.y + ag.h;
  return `M${x1},${y1} C${x1},${y1 - 40} ${x2},${y2 + 40} ${x2},${y2}`;
};
const WIRES: Record<string, string> = {
  "wa-ag": wire("wa", "ag"),
  "ag-sw": wire("ag", "sw"),
  "sw-o1": wire("sw", "o1"),
  "sw-o2": wire("sw", "o2"),
  "sw-o3": wire("sw", "o3"),
  "md-ag": subWire("md"),
  "mm-ag": subWire("mm"),
  "tl-ag": subWire("tl"),
};

const RUNS = [
  { msg: "Habari, website ya biashara ni bei gani?", out: "o1", reply: "Inaanzia TSh 800,000. Ungependa ya lugha mbili?" },
  { msg: "I run a school in Arusha, need a portal", out: "o2", reply: "Lead saved: School · Arusha · Portal" },
  { msg: "Tunataka booking system ya dispensary", out: "o3", reply: "Sales team notified · Hospital package" },
];

function Icon({ k }: { k: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (k) {
    case "wa": return <g {...s}><path d="M-10 9l2-6a10 10 0 1 1 4 4z" /><path d="M-3-3c0 4 3 7 7 7" /></g>;
    case "bot": return <g {...s}><rect x="-11" y="-7" width="22" height="16" rx="5" /><path d="M0-7v-5" /><circle cx="0" cy="-13" r="1.6" /><circle cx="-4.5" cy="1" r="1.6" fill="currentColor" /><circle cx="4.5" cy="1" r="1.6" fill="currentColor" /></g>;
    case "spark": return <g {...s}><path d="M0-10l2.5 7.5L10 0l-7.5 2.5L0 10l-2.5-7.5L-10 0l7.5-2.5z" /></g>;
    case "db": return <g {...s}><ellipse cx="0" cy="-6" rx="8" ry="3" /><path d="M-8-6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V-6" /><path d="M-8 0c0 1.7 3.6 3 8 3s8-1.3 8-3" /></g>;
    case "tool": return <g {...s}><path d="M5-9a5 5 0 0 0-6 6l-8 8 3 3 8-8a5 5 0 0 0 6-6l-3 3-3-3z" /></g>;
    case "switch": return <g {...s}><path d="M-10 0h6l6-8h8M2 0h8M-4 0l6 8h8" /></g>;
    case "send": return <g {...s}><path d="M-9 0l18-8-6 18-3-7z" /></g>;
    case "sheet": return <g {...s}><rect x="-8" y="-10" width="16" height="20" rx="2" /><path d="M-8-3h16M-8 4h16M-1-10v20" /></g>;
    case "mail": return <g {...s}><rect x="-10" y="-7" width="20" height="14" rx="2" /><path d="M-10-5l10 7 10-7" /></g>;
    default: return null;
  }
}

export function AgentFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [st, setSt] = useState<Record<string, Status>>({});
  const [live, setLive] = useState<string[]>([]); // wires with a packet in flight
  const [lit, setLit] = useState<string[]>([]); // wires that carried data this run
  const [run, setRun] = useState(0);
  const [execs, setExecs] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    if (!inView) return;
    const r = RUNS[run % RUNS.length];
    if (reduce) {
      setSt(Object.fromEntries(["wa", "ag", "md", "mm", "tl", "sw", r.out].map((k) => [k, "ok"])));
      setLit(["wa-ag", "ag-sw", `sw-${r.out}`, "md-ag", "mm-ag", "tl-ag"]);
      setLog([`→ ${r.msg}`, `← ${r.reply}`]);
      return;
    }
    const T: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, f: () => void) => T.push(setTimeout(f, ms));
    const set = (id: string, s: Status) => {
      setSt((p) => ({ ...p, [id]: s }));
      const sc = scroller.current;
      if (s === "run" && sc && sc.scrollWidth > sc.clientWidth + 4) {
        const n = N[id];
        const scale = sc.scrollWidth / 920;
        sc.scrollTo({ left: Math.max(0, (n.x + n.w / 2) * scale - sc.clientWidth / 2), behavior: "smooth" });
      }
    };
    const fly = (w: string, ms: number, start: number) => {
      at(start, () => { setLive((l) => [...l, w]); setLit((l) => [...l, w]); });
      at(start + ms, () => setLive((l) => l.filter((x) => x !== w)));
    };
    setSt({}); setLit([]); setLive([]);
    at(0, () => { set("wa", "run"); setLog([`→ ${r.msg}`]); });
    at(500, () => set("wa", "ok"));
    fly("wa-ag", 700, 520);
    at(1220, () => set("ag", "run"));
    fly("md-ag", 600, 1400); at(1400, () => set("md", "run")); at(2000, () => set("md", "ok"));
    fly("mm-ag", 600, 1900); at(1900, () => set("mm", "run")); at(2500, () => set("mm", "ok"));
    fly("tl-ag", 600, 2400); at(2400, () => set("tl", "run")); at(3000, () => set("tl", "ok"));
    at(3300, () => set("ag", "ok"));
    fly("ag-sw", 650, 3320);
    at(3970, () => set("sw", "run"));
    at(4350, () => set("sw", "ok"));
    fly(`sw-${r.out}`, 700, 4370);
    at(5070, () => set(r.out, "run"));
    at(5500, () => { set(r.out, "ok"); setLog((l) => [...l, `← ${r.reply}`]); setExecs((e) => e + 1); });
    at(7600, () => setRun((x) => x + 1));
    return () => T.forEach(clearTimeout);
  }, [inView, run, reduce]);

  return (
    <div ref={ref} className="flow-wrap">
      <div className="flow-board">
        <div className="flow-top">
          <span className="flex items-center gap-2"><i className="flow-dot" /> VutaLead AI Agent · WhatsApp / Instagram / Facebook</span>
          <span className="mono">executions: <b className="text-[var(--ink)]">{execs}</b></span>
        </div>
        <div className="flow-scroll" ref={scroller}>
          <svg viewBox="0 0 920 500" className="flow-svg" role="img" aria-label="An AI agent workflow: a WhatsApp message triggers the agent, which uses Gemini, memory and a price-list tool, then a switch replies, saves the lead or notifies the team.">
            <defs>
              <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#2a3038" /></pattern>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <rect width="920" height="500" fill="url(#grid)" />
            {Object.entries(WIRES).map(([k, d]) => {
              const sub = k.endsWith("-ag") && k !== "wa-ag";
              const on = lit.includes(k);
              return (
                <g key={k}>
                  <path d={d} className={`wire ${sub ? "wire-sub" : ""} ${on ? "wire-on" : ""}`} />
                  {live.includes(k) && (
                    <circle r="5" className="packet" filter="url(#glow)">
                      <animateMotion dur={sub ? "0.6s" : "0.68s"} path={d} fill="freeze" keyPoints={sub ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear" />
                    </circle>
                  )}
                  {on && !sub && !live.includes(k) && (
                    <text className="wire-label" x={(outR(N[k.split("-")[0]])[0] + inL(N[k.split("-")[1]])[0]) / 2} y={(outR(N[k.split("-")[0]])[1] + inL(N[k.split("-")[1]])[1]) / 2 - 8} textAnchor="middle">1 item</text>
                  )}
                </g>
              );
            })}
            {/* sub-node connector labels */}
            {["Chat Model", "Memory", "Tool"].map((t, i) => (
              <text key={t} className="port-label" x={N.ag.x + 25 + i * 91 + 7} y={N.ag.y + N.ag.h + 16} textAnchor="middle">{t}</text>
            ))}
            {NODES.map((n) => {
              const s = st[n.id] ?? "idle";
              const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
              return (
                <g key={n.id} className={`fnode fnode-${s}`} tabIndex={-1}>
                  {n.round ? (
                    <circle cx={cx} cy={cy} r={n.w / 2} className="fnode-box" />
                  ) : (
                    <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={14} className="fnode-box" />
                  )}
                  {s === "run" && (n.round
                    ? <circle cx={cx} cy={cy} r={n.w / 2 + 5} className="fnode-ring" />
                    : <rect x={n.x - 5} y={n.y - 5} width={n.w + 10} height={n.h + 10} rx={18} className="fnode-ring" />)}
                  <g transform={`translate(${n.id === "ag" ? n.x + 40 : cx},${cy}) scale(${n.round ? 1.1 : 1.5})`} className="fnode-icon"><Icon k={n.icon} /></g>
                  {n.id === "ag" ? (
                    <>
                      <text x={n.x + 78} y={cy - 4} className="fnode-title">{n.label}</text>
                      <text x={n.x + 78} y={cy + 16} className="fnode-sub">{n.sub}</text>
                    </>
                  ) : (
                    <>
                      <text x={cx} y={n.y + n.h + (n.round ? 18 : 22)} textAnchor="middle" className="fnode-title">{n.label}</text>
                      <text x={cx} y={n.y + n.h + (n.round ? 34 : 40)} textAnchor="middle" className="fnode-sub">{n.sub}</text>
                    </>
                  )}
                  {s === "ok" && (
                    <g transform={`translate(${n.round ? cx + n.w / 2 - 8 : n.x + n.w - 4},${n.round ? n.y + 6 : n.y + 4})`} className="fnode-check">
                      <circle r="9" />
                      <path d="M-4 0l3 3 5-6" />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="flow-log">
          {log.map((l, i) => (
            <p key={i + l} className={l.startsWith("→") ? "text-[#cfd5dc]" : "text-[var(--accent)]"}>{l}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
