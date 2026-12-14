import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowRight } from "lucide-react";
import { OWNER, SOCIAL_LINKS, STATS } from "../constants";
import { Term } from "./ui";

/** Types `text` one char at a time, then calls onDone. */
function Typed({ text, speed = 45, onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) { onDone?.(); return; }
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, speed, onDone]);
  return <>{text.slice(0, n)}</>;
}

const LINES = [
  { cmd: "whoami",            out: "name" },
  { cmd: "cat role.txt",      out: "role" },
  { cmd: "echo $CURRENT_JOB", out: "job"  },
];

export default function Hero() {
  const [step, setStep] = useState(0);
  const github = SOCIAL_LINKS.find((s) => s.icon === "github")?.href;
  const linkedin = SOCIAL_LINKS.find((s) => s.icon === "linkedin")?.href;

  const output = {
    name: (
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight glow">
        {OWNER.fullName}
      </h1>
    ),
    role: (
      <p className="text-lg md:text-2xl text-term-green">
        {OWNER.role} <span className="text-muted">— full-stack · web · mobile</span>
      </p>
    ),
    job: (
      <p className="text-term-amber">
        {OWNER.status} <span className="text-muted">· {OWNER.location}</span>
      </p>
    ),
  };

  return (
    <section id="home" className="section min-h-screen flex items-center pt-24">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Term title={`${OWNER.handle}@portfolio: ~ — zsh`} bodyClass="p-5 md:p-8 space-y-4 min-h-[340px]">
            {LINES.map((l, i) =>
              i <= step ? (
                <div key={l.cmd} className="space-y-2">
                  <p className="prompt text-white">
                    {i === step ? <Typed text={l.cmd} onDone={() => setTimeout(() => setStep(i + 1), 250)} /> : l.cmd}
                  </p>
                  {i < step && output[l.out]}
                </div>
              ) : null
            )}

            {step >= LINES.length && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-2">
                <p className="text-[#b4bfcc] text-base md:text-lg max-w-2xl"># {OWNER.tagline}</p>
                <div className="flex flex-wrap gap-3">
                  <a href="#work" className="btn">view my work <ArrowRight size={15} /></a>
                  <a href={OWNER.resume} download className="btn btn-ghost"><Download size={15} /> resume.pdf</a>
                  <a href={github} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label="GitHub"><Github size={15} /></a>
                  <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label="LinkedIn"><Linkedin size={15} /></a>
                </div>
                <p className="prompt"><span className="cursor" /></p>
              </motion.div>
            )}
          </Term>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-6 bg-line border border-line rounded-lg overflow-hidden">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-panel p-5"
            >
              <p className="text-2xl md:text-3xl text-term-green font-bold">{s.value}</p>
              <p className="text-muted text-[13px] mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
