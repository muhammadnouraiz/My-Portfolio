import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { typeTick, initSound } from "../lib/sound";

initSound();

const REDUCED =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Global animation speed. 1 = fast, higher = slower. Tweak this one number. */
export const TYPE_SLOWDOWN = 3;

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01アイウエオカキクケコ$%&";

/** Fade/slide in once when scrolled into view. */
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** ms per character before TYPE_SLOWDOWN — every line types at this same speed. */
export const CHAR_MS = 9;
/** small offset between lines starting, so they don't move in lockstep */
export const LINE_STAGGER = 35;
/** offset between blocks (paragraphs / bullets) of the same group */
export const BLOCK_STAGGER = 60;

/** Start delays for blocks that type together, each just slightly after the previous. */
export function seq(texts, start = 0) {
  return texts.map((_, i) => start + i * BLOCK_STAGGER);
}

/** Blocks inside a TypeGroup share one clock: they start when the group scrolls into view. */
const GroupCtx = createContext(null);
export function TypeGroup({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <GroupCtx.Provider value={inView}>
      <Tag ref={ref} className={className}>{children}</Tag>
    </GroupCtx.Provider>
  );
}

// deterministic per-line jitter so every line has its own rhythm
const jitter = (i) => (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 90;

/**
 * Types `text` in with every *visual* (wrapped) line typing at the same time,
 * each line at a constant per-character speed — long lines simply take longer.
 * The untyped rest is rendered invisible, so the layout never jumps.
 */
export function TypeText({ text, delay: d = 0, className = "", cursor = true, as: Tag = "span" }) {
  const delay = d * TYPE_SLOWDOWN;
  const charMs = CHAR_MS * TYPE_SLOWDOWN;
  const ref = useRef(null);
  const group = useContext(GroupCtx);
  const selfInView = useInView(ref, { once: true, margin: "-40px" });
  const inView = group ?? selfInView;

  const tokens = text.split(/(\s+)/).filter(Boolean);
  // per token: which visual line it is on and its char offset within that line
  const [layout, setLayout] = useState(null);
  const [t, setT] = useState(REDUCED ? Infinity : -1);

  // measure wrapped lines (and re-measure on resize)
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const spans = el.querySelectorAll("[data-tok]");
      const out = [];
      let line = -1, lastTop = null, offset = 0;
      spans.forEach((sp, i) => {
        const top = sp.offsetTop;
        if (lastTop === null || Math.abs(top - lastTop) > 4) { line++; offset = 0; lastTop = top; }
        out.push({ line, offset });
        offset += tokens[i].length;
      });
      const lens = [];
      out.forEach((o, i) => { lens[o.line] = Math.max(lens[o.line] ?? 0, o.offset + tokens[i].length); });
      setLayout({ tok: out, lens });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  // one clock per block
  useEffect(() => {
    if (REDUCED) return;
    setT(-1);
    if (!inView) return;
    let raf, t0;
    const loop = (now) => {
      t0 ??= now;
      const el = now - t0;
      setT(el);
      const lens = layout?.lens ?? [text.length];
      const end = Math.max(...lens.map((len, i) => delay + i * LINE_STAGGER * TYPE_SLOWDOWN + jitter(i) + len * charMs));
      if (el >= delay && el < end) typeTick();
      if (el < end + 50) raf = requestAnimationFrame(loop);
      else setT(Infinity);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // layout intentionally not a dependency: re-measuring must not restart typing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text, delay, charMs]);

  const typedOnLine = (line) => {
    if (t === Infinity) return Infinity;
    if (t < 0) return 0;
    const start = delay + line * LINE_STAGGER * TYPE_SLOWDOWN + jitter(line);
    return Math.max(0, Math.floor((t - start) / charMs));
  };

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {tokens.map((tok, i) => {
          const pos = layout?.tok[i] ?? { line: 0, offset: tokens.slice(0, i).join("").length };
          const lineLen = layout?.lens[pos.line] ?? text.length;
          const typed = typedOnLine(pos.line);
          const visible = Math.max(0, Math.min(tok.length, typed - pos.offset));
          const caretHere =
            cursor && typed > 0 && typed < lineLen && typed >= pos.offset && typed < pos.offset + tok.length;
          return (
            <span key={i} data-tok="">
              {tok.slice(0, visible)}
              {caretHere && (
                <span className="relative inline-block w-0 h-[1em] align-[-0.15em]">
                  <span className="type-caret absolute left-0 top-0 !h-full" />
                </span>
              )}
              {visible < tok.length && <span className="opacity-0">{tok.slice(visible)}</span>}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

/** Hacker "decode" effect: random glyphs resolve into the real text. */
export function Scramble({ text, delay: d = 0, duration: dur = 650, className = "", as: Tag = "span" }) {
  const delay = d * TYPE_SLOWDOWN, duration = dur * TYPE_SLOWDOWN;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [out, setOut] = useState(REDUCED ? text : text.replace(/\S/g, " "));

  useEffect(() => {
    if (REDUCED) { setOut(text); return; }
    if (!inView) { setOut(text.replace(/\S/g, " ")); return; }
    let frame = 0, timer;
    const frames = Math.max(8, Math.round(duration / 30));
    const start = setTimeout(() => {
      timer = setInterval(() => {
        frame++;
        const solved = Math.floor((frame / frames) * text.length);
        setOut(
          text
            .split("")
            .map((c, i) => (i < solved || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join("")
        );
        if (frame >= frames) { clearInterval(timer); setOut(text); }
      }, 30);
    }, delay);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [inView, text, delay, duration]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}

/** "// 02. experience" + a typed shell command + boot log line. */
export function SectionTitle({ index, name, cmd }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const cmdMs = CHAR_MS * cmd.length + 90 / TYPE_SLOWDOWN;

  return (
    <div ref={ref} className="mb-8">
      <p className="section-title !mb-3">
        <b>{String(index).padStart(2, "0")}.</b>{" "}
        <Scramble text={`// ${name}`} duration={500} />
      </p>
      <h2 className="text-xl md:text-2xl text-white">
        <span className="text-term-green">~$</span>{" "}
        <TypeText text={cmd} delay={150} />
        {inView && <span className="cursor ml-1" />}
      </h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: ((150 + cmdMs) * TYPE_SLOWDOWN) / 1000 + 0.1, duration: 0.2 }}
        className="text-[12.5px] text-muted mt-2"
      >
        <span className="text-term-green">[ OK ]</span> loaded {name} ·{" "}
        <span className="text-term-cyan">{(Math.abs(Math.sin(index * 7.3)) * 40 + 8).toFixed(1)}ms</span>
      </motion.p>
    </div>
  );
}

/** Terminal window chrome. */
export function Term({ title = "zsh", children, className = "", bodyClass = "p-5" }) {
  return (
    <div className={`term ${className}`}>
      <div className="term-bar">
        <span className="dot bg-[#ff5f57]" />
        <span className="dot bg-[#febc2e]" />
        <span className="dot bg-[#28c840]" />
        <span className="ml-3 truncate">{title}</span>
      </div>
      <div className={bodyClass}>{children}</div>
    </div>
  );
}
