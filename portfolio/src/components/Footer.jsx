import { Github, Linkedin, Instagram, Twitter } from "lucide-react";
import { OWNER, SOCIAL_LINKS } from "../constants";

const ICONS = { github: Github, linkedin: Linkedin, instagram: Instagram, twitter: Twitter };

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-muted">
        <p>
          <span className="text-term-green">©</span> {new Date().getFullYear()} {OWNER.fullName} · built with React & Tailwind
        </p>
        <div className="flex gap-4">
          {SOCIAL_LINKS.map(({ label, href, icon }) => {
            const Icon = ICONS[icon];
            return (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-term-green transition-colors">
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
