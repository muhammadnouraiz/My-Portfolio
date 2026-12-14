import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Eye, X, ExternalLink, Download } from "lucide-react";
import { CERTIFICATIONS } from "../constants";
import { Reveal, SectionTitle } from "./ui";

const fileName = (path) => path?.split("/").pop() ?? "";
const isPdf = (path) => /\.pdf$/i.test(path ?? "");

/** Full-screen terminal-style viewer for one certificate. */
function CertViewer({ cert, onClose }) {
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-8 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <motion.div
        className="term w-full max-w-5xl max-h-full flex flex-col overflow-hidden"
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="term-bar">
          <button onClick={onClose} aria-label="Close" className="dot bg-[#ff5f57] hover:brightness-125" />
          <span className="dot bg-[#febc2e]" />
          <span className="dot bg-[#28c840]" />
          <span className="ml-3 truncate">~/certs/{fileName(cert.file)}</span>
          <div className="ml-auto flex items-center gap-3 shrink-0">
            {cert.url && (
              <a href={cert.url} target="_blank" rel="noreferrer" className="hover:text-term-cyan" aria-label="Verify credential">
                <ExternalLink size={15} />
              </a>
            )}
            {!missing && (
              <a href={cert.file} download className="hover:text-term-cyan" aria-label="Download">
                <Download size={15} />
              </a>
            )}
            <button onClick={onClose} className="hover:text-white" aria-label="Close">
              <X size={17} />
            </button>
          </div>
        </div>

        <div className="px-5 py-3 border-b border-line text-[13.5px]">
          <span className="text-term-green">❯</span> open {fileName(cert.file)}
          <span className="text-muted"> — {cert.title} · {cert.issuer}{cert.year && ` · ${cert.year}`}</span>
        </div>

        <div className="flex-1 min-h-0 overflow-auto bg-bg/60 p-3 sm:p-5 flex items-center justify-center">
          {missing || !cert.file ? (
            <div className="text-[13.5px] py-16 text-center">
              <p className="text-red-400">open: {cert.file || "(no file)"}: No such file or directory</p>
              <p className="text-muted mt-2"># add the certificate to public/certs/ and set its path in constants/index.js</p>
            </div>
          ) : isPdf(cert.file) ? (
            <iframe src={`${cert.file}#toolbar=0&navpanes=0&view=FitH`} title={cert.title} className="w-full h-[75vh] rounded border border-line bg-white" />
          ) : (
            <img
              src={cert.file}
              alt={`${cert.title} certificate`}
              onError={() => setMissing(true)}
              className="max-w-full max-h-[75vh] object-contain rounded border border-line"
            />
          )}
        </div>

        <div className="px-5 py-2 border-t border-line text-[12.5px] text-muted flex justify-between">
          <span>-- VIEW --</span>
          <span>esc to close</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Certifications() {
  const [open, setOpen] = useState(null);

  return (
    <section id="certs" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={6} name="certifications" cmd="ls -la ~/certs" />

        <Reveal>
          <p className="text-muted text-[13.5px] mb-3">total {CERTIFICATIONS.length}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <button
                type="button"
                onClick={() => setOpen(c)}
                className="group relative term w-full text-left p-5 flex gap-4 items-start h-[120px] hover:border-term-green/50 transition-colors"
              >
                <Award size={20} className="text-term-amber shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-white leading-snug">{c.title}</p>
                  <p className="text-muted text-[13px]">
                    {c.issuer}{c.year && ` · ${c.year}`}
                  </p>
                </div>
                <span className="absolute right-4 bottom-3 flex items-center gap-1.5 text-[12.5px] text-term-green opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition">
                  <Eye size={14} /> click to preview
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>{open && <CertViewer key={open.title} cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>,
        document.body
      )}
    </section>
  );
}
