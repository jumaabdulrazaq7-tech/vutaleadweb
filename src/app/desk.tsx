import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";

/* A 3D desk: monitor with code that types itself, a keyboard whose keys light
   up on hover (and flash as the code is typed), and a mouse. */

const CODE: [string, string?][][] = [
  [["export ", "k"], ["const ", "k"], ["stack", "v"], [" = {"]],
  [["  web", "p"], [":       ["], ['"React"', "s"], [", "], ['"Next.js"', "s"], [", "], ['"Tailwind"', "s"], ["],"]],
  [["  data", "p"], [":      ["], ['"Supabase"', "s"], [", "], ['"Postgres"', "s"], ["],"]],
  [["  hosting", "p"], [":   ["], ['"Vercel"', "s"], ["],"]],
  [["  agents", "p"], [":    ["], ['"n8n"', "s"], [", "], ['"WhatsApp API"', "s"], ["],"]],
  [["  growth", "p"], [":    ["], ['"Google Ads"', "s"], [", "], ['"Meta Ads"', "s"], ["],"]],
  [["  languages", "p"], [": ["], ['"sw"', "s"], [", "], ['"en"', "s"], ["],"]],
  [["};"]],
];
const FLAT = CODE.map((l) => l.map(([t]) => t).join("")).join("\n");

const ROWS: { k: string; w?: number }[][] = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="].map((k) => ({ k })).concat([{ k: "⌫", w: 1.6 }]),
  [{ k: "tab", w: 1.4 }, ..."qwertyuiop[]".split("").map((k) => ({ k })), { k: "\\", w: 1.2 }],
  [{ k: "caps", w: 1.7 }, ..."asdfghjkl;'".split("").map((k) => ({ k })), { k: "⏎", w: 1.9 }],
  [{ k: "shift", w: 2.2 }, ..."zxcvbnm,./".split("").map((k) => ({ k })), { k: "shift", w: 2.4 }],
  [{ k: "fn" }, { k: "ctrl" }, { k: "alt" }, { k: "⌘", w: 1.3 }, { k: " ", w: 6.2 }, { k: "⌘", w: 1.3 }, { k: "alt" }, { k: "←" }, { k: "→" }],
];

function keyFor(ch: string) {
  const c = ch.toLowerCase();
  if (c === "\n") return "⏎";
  if (c === '"') return "'";
  if (c === ":") return ";";
  if (c === "{" || c === "}") return c === "{" ? "[" : "]";
  return c;
}

export function Desk() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(FLAT.length);
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setN(i);
      setFlash(keyFor(FLAT[Math.min(i, FLAT.length) - 1] ?? ""));
      if (i >= FLAT.length) {
        clearInterval(id);
        setTimeout(() => setFlash(null), 160);
      }
    }, 22);
    return () => clearInterval(id);
  }, [inView, reduce]);

  // render the typed slice with syntax colours
  let left = n;
  const lines: ReactNode[] = CODE.map((line, li) => {
    if (left <= 0) return null;
    const parts: ReactNode[] = [];
    for (const [i, [txt, cls]] of line.entries()) {
      if (left <= 0) break;
      const take = txt.slice(0, left);
      left -= take.length;
      parts.push(<span key={i} className={cls ? `c-${cls}` : undefined}>{take}</span>);
    }
    left -= 1; // newline
    return <div key={li}>{parts}{left < 0 && <i className="code-caret" />}</div>;
  });

  return (
    <div ref={ref} className="desk" aria-label="A desktop computer showing VutaLead's stack in code, with a keyboard and mouse">
      <div className="desk-glow" />
      {/* monitor */}
      <div className="monitor">
        <div className="monitor-bezel">
          <div className="monitor-screen">
            <div className="frame-bar"><i /><i /><i /><span className="ml-2 mono text-[11px] text-[var(--dim)]">vutalead / stack.ts</span></div>
            <pre className="code">{lines}</pre>
            <span className="screen-glare" />
          </div>
          <span className="monitor-led" />
        </div>
        <div className="monitor-neck" />
        <div className="monitor-foot" />
      </div>
      {/* keyboard + mouse on the desk plane */}
      <div className="desk-plane">
        <div className="keyboard">
          {ROWS.map((row, ri) => (
            <div key={ri} className="kb-row">
              {row.map(({ k, w = 1 }, ki) => (
                <span key={ki} className={`key ${flash === k ? "is-hit" : ""}`} style={{ flexGrow: w }}>
                  <span className="key-cap">{k.trim()}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mouse">
          <span className="mouse-btn mouse-l" />
          <span className="mouse-btn mouse-r" />
          <span className="mouse-wheel" />
        </div>
      </div>
    </div>
  );
}
