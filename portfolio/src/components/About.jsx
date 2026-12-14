import { Download } from "lucide-react";
import { OWNER, EDUCATION } from "../constants";
import avatarImg from "../assets/profile/profile.jpg";
import { Reveal, SectionTitle, Term } from "./ui";
import { TypeText, TypeGroup, seq } from "./ui";

const ABOUT_DELAYS = seq(["# About me", ...OWNER.bio], 200);

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={1} name="about" cmd="cat about.md" />

        <div className="grid md:grid-cols-[260px_1fr] gap-8 items-start">
          <Reveal>
            <Term title="profile.jpg" bodyClass="p-3">
              <div className="scanlines group relative rounded overflow-hidden">
                <img
                  src={avatarImg}
                  alt={OWNER.fullName}
                  className="w-full aspect-[4/5] object-cover object-top grayscale group-hover:grayscale-0 transition duration-500"
                />
              </div>
            </Term>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <TypeGroup className="space-y-4 prose-text max-w-[68ch]">
              <TypeText as="p" text="# About me" className="text-term-violet text-[15px] block" delay={ABOUT_DELAYS[0]} />
              {OWNER.bio.map((p, i) => (
                <TypeText as="p" key={p} text={p} className="block" delay={ABOUT_DELAYS[i + 1]} />
              ))}
            </TypeGroup>

            <Term title="profile.json" bodyClass="p-5 text-[13px] overflow-x-auto">
              <pre className="leading-6">
{`{
  `}<K>"location"</K>{`:  `}<S>"{OWNER.location}"</S>{`,
  `}<K>"education"</K>{`: {
    `}<K>"school"</K>{`:    `}<S>"{EDUCATION.school}"</S>{`,
    `}<K>"degree"</K>{`:    `}<S>"{EDUCATION.degree}"</S>{`,
    `}<K>"cgpa"</K>{`:      `}<S>"{EDUCATION.cgpa}"</S>{`,
    `}<K>"completed"</K>{`: `}<S>"{EDUCATION.completed}"</S>{`
  },
  `}<K>"email"</K>{`:     `}<a href={`mailto:${OWNER.email}`} className="link">"{OWNER.email}"</a>{`,
  `}<K>"open_to"</K>{`:   [`}<S>"full-time"</S>{`, `}<S>"freelance"</S>{`]
}`}
              </pre>
            </Term>

            <a href={OWNER.resume} download className="btn">
              <Download size={15} /> download resume.pdf
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const K = ({ children }) => <span className="text-term-cyan">{children}</span>;
const S = ({ children }) => <span className="text-term-amber">{children}</span>;
