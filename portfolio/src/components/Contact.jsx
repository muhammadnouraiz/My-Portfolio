import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { OWNER } from "../constants";
import { Reveal, SectionTitle, Term } from "./ui";
import { TypeText } from "./ui";

const WEB3FORMS_KEY = "e10bf72f-3ee4-43ac-8b52-c176bdfb4b27";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const isValid = form.name.trim().length > 1 && EMAIL_RE.test(form.email) && form.message.trim().length > 9;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || "New message from portfolio",
          message: form.message.trim(),
          from_name: "Portfolio Contact Form",
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 5000);
  };

  const field = (name, label, props = {}) => (
    <label className="block">
      <span className="text-term-cyan text-[13px]">{label}</span>
      <span className="text-muted">:</span>
      {props.rows ? (
        <textarea name={name} value={form[name]} onChange={onChange} className="input resize-none" {...props} />
      ) : (
        <input name={name} value={form[name]} onChange={onChange} className="input" {...props} />
      )}
    </label>
  );

  return (
    <section id="contact" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={7} name="contact" cmd="./send-message.sh" />

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <Reveal className="space-y-5">
            <TypeText
              as="p"
              className="block prose-text"
              text="Got a role, a project or just want to talk shop? My inbox is open — I usually reply within a day."
              delay={300}
            />
            <ul className="space-y-3 text-[13.5px]">
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-term-green" />
                <a href={`mailto:${OWNER.email}`} className="link break-all">{OWNER.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-term-green" />
                <a href={`tel:${OWNER.phone.replace(/[^\d+]/g, "")}`} className="link">{OWNER.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={15} className="text-term-green" /> {OWNER.location}
              </li>
            </ul>
            <p className="text-[13px] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-term-green animate-pulse" />
              <span className="text-term-green">status:</span> open to full-time & freelance work
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Term title="send-message.sh" bodyClass="p-6">
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {field("name", "name", { placeholder: "Jane Doe", autoComplete: "name" })}
                  {field("email", "email", { type: "email", placeholder: "jane@company.com", autoComplete: "email" })}
                </div>
                {field("subject", "subject", { placeholder: "optional" })}
                {field("message", "message", { rows: 5, placeholder: "Tell me about the role or project…" })}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" disabled={!isValid || status === "loading"} className="btn disabled:opacity-40 disabled:pointer-events-none">
                    {status === "loading" ? "sending…" : "$ send"}
                  </button>
                  {status === "success" && <span className="text-term-green text-[13px]">✓ 200 OK — message delivered.</span>}
                  {status === "error" && <span className="text-red-400 text-[13px]">✗ error — please try again or email me.</span>}
                  {status === "idle" && !isValid && <span className="text-muted text-[13px]"># name, valid email and a 10+ char message</span>}
                </div>
              </form>
            </Term>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
