import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, useInView, animate } from "motion/react";

/* ─── 3D tilt card: rotates toward the pointer, glare follows, inner layer floats ─── */

export function Tilt({ children, className = "", max = 9, style }: { children: ReactNode; className?: string; max?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const [on, setOn] = useState(false);

  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    px.set(0.5);
    py.set(0.5);
    setOn(false);
  };

  return (
    <div className="tilt-wrap" style={style}>
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
        onPointerLeave={leave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`tilt ${on ? "is-on" : ""} ${className}`}
      >
        {children}
        <motion.span
          className="tilt-glare"
          style={{ background: useTransform([gx, gy] as never, ([x, y]: string[]) => `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,.13), transparent 45%)`) }}
        />
      </motion.div>
    </div>
  );
}

/* ─── Magnetic: pulls a button toward the cursor a few px, springs back ─── */

export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });
  return (
    <motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ─── Mono label that types itself once in view, with a blinking caret ─── */

export function Label({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(children.length);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i);
      if (i >= children.length) clearInterval(id);
    }, 34);
    return () => clearInterval(id);
  }, [inView, reduce, children]);
  return (
    <p ref={ref} className="label" aria-label={`// ${children}`}>
      <span aria-hidden="true">// {children.slice(0, n)}</span>
      <i className="caret" aria-hidden="true" />
    </p>
  );
}

/* ─── Count up a number once in view ─── */

export function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.23, 1, 0.32, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ─── Reveal on scroll (opacity + small rise), once ─── */

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Giant wordmark: each letter flips up in 3D on hover ─── */

export function Wordmark({ text }: { text: string }) {
  return (
    <p className="wordmark" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" className="wm-letter">
          <span className="wm-face">{ch}</span>
          <span className="wm-face wm-back">{ch}</span>
        </span>
      ))}
    </p>
  );
}
