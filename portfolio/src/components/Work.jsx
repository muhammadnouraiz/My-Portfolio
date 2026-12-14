import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WORK } from "../constants";
import { Reveal, SectionTitle, Term } from "./ui";
import { TypeText, TypeGroup, Scramble, seq } from "./ui";

export default function Work() {
  const [sel, setSel] = useState(0);
  const p = WORK[sel];
  // "## What I built" header sits between description and highlights; give it a beat
  const delays = seq([p.description, ...p.highlights], 250).map((d, k) => (k ? d + 150 : d));

  return (
    <section id="work" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={3} name="professional work" cmd="ls ~/work" />

        <Reveal>
          <Term title="~/work — client projects (private repos)" bodyClass="grid md:grid-cols-[230px_1fr] min-h-[420px]">
            <ul className="border-b md:border-b-0 md:border-r border-line p-3 flex md:block overflow-x-auto gap-1">
              {WORK.map((w, i) => (
                <li key={w.name}>
                  <button
                    onClick={() => setSel(i)}
                    className={`w-full text-left whitespace-nowrap px-3 py-2 rounded text-[13px] transition-colors ${
                      i === sel ? "bg-term-green/10 text-term-green" : "text-muted hover:text-white"
                    }`}
                  >
                    {i === sel ? "▸ " : "  "}{w.name}/
                  </button>
                </li>
              ))}
            </ul>

            <AnimatePresence mode="wait">
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="p-6 md:p-8"
              >
                <p className="text-muted text-[13.5px]">$ cat {p.name}/README.md</p>
                <Scramble as="h3" text={p.title} className="block text-2xl text-white mt-3" />
                <p className="text-term-amber text-[13px] mt-1">{p.kind}</p>
                <TypeText as="p" text={p.description} className="block mt-4 prose-text max-w-[70ch]" delay={delays[0]} />

                <p className="text-term-violet mt-6 mb-2">## What I built</p>
                <ul className="space-y-2">
                  {p.highlights.map((h, k) => (
                    <li key={h} className="flex gap-3">
                      <span className="text-term-green shrink-0">✓</span>
                      <TypeText text={h} className="prose-text" delay={delays[k + 1]} />
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </motion.div>
            </AnimatePresence>
          </Term>
        </Reveal>
        <p className="text-muted text-[13px] mt-3"># client code is under NDA — happy to walk through it in an interview.</p>
      </div>
    </section>
  );
}
