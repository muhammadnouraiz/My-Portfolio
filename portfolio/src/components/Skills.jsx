import { SKILL_GROUPS } from "../constants";
import { Reveal, SectionTitle, Term } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={5} name="skills" cmd="cat stack.config.ts" />

        <Reveal>
          <Term title="stack.config.ts" bodyClass="p-5 md:p-7 text-[13.5px] overflow-x-auto">
            <p>
              <span className="text-term-pink">export const</span> <span className="text-term-cyan">stack</span> = {"{"}
            </p>
            {SKILL_GROUPS.map((g) => (
              <div key={g.key} className="pl-5 md:pl-8 py-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
                <span className="text-term-violet">{g.key}</span>
                <span className="text-muted">: [</span>
                {g.items.map((s, i) => (
                  <span key={s}>
                    <span className="text-term-amber hover:text-term-green hover:glow transition-colors cursor-default">"{s}"</span>
                    {i < g.items.length - 1 && <span className="text-muted">,</span>}
                  </span>
                ))}
                <span className="text-muted">],</span>
              </div>
            ))}
            <p>{"};"}</p>
          </Term>
        </Reveal>
      </div>
    </section>
  );
}
