import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { NAV_LINKS, OWNER } from "../constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Active section = the last one whose top has passed the navbar line.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      const line = 120;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // at the very bottom, the last section wins even if it's short
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/85 backdrop-blur border-b border-line">
      <nav className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between text-[13px]">
        <a href="#home" className="text-white flex items-center gap-2">
          <img src="/logo-n.svg" alt="" aria-hidden="true" className="w-9 h-[27px] shrink-0" style={{ imageRendering: "pixelated" }} />
          <span>
          <span className="text-term-green">{OWNER.handle}</span>
          <span className="text-muted">@portfolio</span>
          <span className="text-term-cyan">:~</span>
          <span className="cursor" />
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setActive(l.href.slice(1))}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative block px-3 py-1.5 rounded transition-colors duration-200 ${
                    isActive
                      ? "!bg-[#4ade80] !text-black font-bold shadow-[0_0_16px_rgba(74,222,128,0.5)]"
                      : "text-muted hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="relative">
                    <span className={`transition-colors ${isActive ? "text-black" : "text-term-green/0 group-hover:text-term-green"}`}>./</span>
                    {l.label}
                  </span>
                  <span
                    className={`absolute left-3 right-3 -bottom-[11px] h-[2px] bg-term-green origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-0" : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={OWNER.resume}
            download
            className="nav-resume !hidden md:!inline-flex"
          >
            <Download size={14} /> resume
          </a>

          <button
            className="md:hidden text-muted hover:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-line px-5 py-3 space-y-1 bg-bg">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => { setOpen(false); setActive(l.href.slice(1)); }} className={`block py-1.5 hover:text-term-green ${active === l.href.slice(1) ? "text-term-green" : "text-muted"}`}>
                <span className="text-term-green">❯</span> cd {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={OWNER.resume} download className="block py-1.5 text-term-green">
              <span>❯</span> download resume.pdf
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
