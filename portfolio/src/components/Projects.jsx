import { Github, ExternalLink, KeyRound } from "lucide-react";
import { PROJECTS } from "../constants";
import { Reveal, SectionTitle, Term } from "./ui";
import { Scramble } from "./ui";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={4} name="personal projects" cmd="ls ~/side-projects" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <Term
                title={p.title.toLowerCase().replace(/\s+—\s+|\s+/g, "-")}
                className="h-full flex flex-col group hover:border-term-green/40 transition-colors"
                bodyClass="flex flex-col flex-1"
              >
                <div className="scanlines relative overflow-hidden border-b border-line">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full aspect-video object-cover object-top grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition duration-500"
                  />
                </div>
                {/* every block has a fixed height so all cards match */}
                <div className="p-5 flex flex-col">
                  <Scramble as="h3" text={p.title} className="block text-white truncate" delay={i * 120} />
                  <p
                    title={p.description}
                    className="prose-text !text-[15px] !leading-[26px] !text-[#b4bfcc] mt-2 h-[78px] line-clamp-3"
                  >
                    {p.description}
                  </p>

                  <div className="mt-3 h-[40px] overflow-hidden">
                    {p.adminNote && (
                      <p className="text-[12.5px] leading-5 text-term-amber flex gap-2">
                        <KeyRound size={13} className="shrink-0 mt-0.5" />
                        <span>demo: {p.adminNote}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3 h-[24px] overflow-hidden">
                    {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>

                  <div className="flex gap-4 mt-4 text-[13px]">
                    <a href={p.githubUrl} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                      <Github size={14} /> source
                    </a>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                        <ExternalLink size={14} /> live
                      </a>
                    )}
                  </div>
                </div>
              </Term>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
