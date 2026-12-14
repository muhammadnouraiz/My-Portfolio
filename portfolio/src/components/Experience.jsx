import { EXPERIENCE } from "../constants";
import { Reveal, SectionTitle } from "./ui";
import { TypeText, TypeGroup, Scramble, seq } from "./ui";

const hash = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(7, "0").slice(0, 7);
};

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={2} name="experience" cmd="git log --career" />

        <ol className="relative border-l border-line ml-2 space-y-12">
          {EXPERIENCE.map((job, i) => {
            const delays = seq([job.summary ?? "", ...job.points], 300);
            return (
            <li key={job.company} className="pl-7 relative">
              <span
                className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full border-2 ${
                  job.current ? "bg-term-green border-term-green shadow-[0_0_12px_#4ade80]" : "bg-bg border-muted"
                }`}
              />
              <Reveal delay={i * 0.05}>
                <TypeGroup>
                <p className="text-[13.5px]">
                  <span className="text-term-amber">commit {hash(job.company)}</span>
                  {job.current && <span className="text-term-cyan"> (HEAD -&gt; main)</span>}
                </p>
                <p className="text-muted text-[13.5px]">Date: {job.period} · {job.location}</p>

                <h3 className="text-lg md:text-xl text-white mt-3">
                  <Scramble text={job.role} /> <span className="text-term-green"><Scramble text={`@ ${job.company}`} delay={150} /></span>
                </h3>

                {job.summary && <TypeText as="p" text={job.summary} className="block mt-2 prose-text !text-term-violet max-w-[75ch]" delay={delays[0]} />}

                <ul className="mt-3 space-y-2.5 max-w-[80ch]">
                  {job.points.map((p, k) => (
                    <li key={p} className="flex gap-3">
                      <span className="text-term-green shrink-0">+</span>
                      <TypeText text={p} className="prose-text" delay={delays[k + 1]} />
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-4">
                  {job.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
                </TypeGroup>
              </Reveal>
            </li>
          );})}
        </ol>
      </div>
    </section>
  );
}
