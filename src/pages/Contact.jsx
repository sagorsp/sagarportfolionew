import { useState, useEffect, useRef } from "react";
import PageHero from "../components/PageHero";
import Footer from "../components/Footer";
import { personalInfo } from "../data/portfolio";
import { FiMail, FiMessageCircle, FiFacebook, FiInstagram, FiLinkedin, FiSend, FiAlertCircle, FiLoader } from "react-icons/fi";

// ✅ STEP 1: Go to https://formspree.io → sign up with your Gmail
// ✅ STEP 2: Create a new form, copy your Form ID
// ✅ STEP 3: Replace YOUR_FORM_ID below with your actual ID (e.g. "xpwzgkla")
const FORMSPREE_ID = "mojynzlp";

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); obs.disconnect(); } }, { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const serviceOptions = ["Select a service…", "Social Media Management", "Photography", "Video Editing", "Logo & Graphic Design", "Content Creation", "Other"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const leftRef = useReveal(0);
  const rightRef = useReveal(0.15);

  const c = personalInfo.contact;
  const socials = [
    { Icon: FiMail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { Icon: FiMessageCircle, label: "WhatsApp", value: c.whatsapp, href: c.whatsappLink },
    { Icon: FiFacebook, label: "Facebook", value: c.facebook, href: c.facebookLink },
    { Icon: FiInstagram, label: "Instagram", value: c.instagram, href: c.instagramLink },
    { Icon: FiLinkedin, label: "LinkedIn", value: c.linkedin, href: c.linkedinLink },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    // Guard: remind developer to set the Form ID
    if (FORMSPREE_ID === "mojynzlp") {
      setStatus("error");
      setErrorMsg("⚠️ Please set your Formspree Form ID in Contact.jsx (see line 8).");
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: form.service,
          subject: form.subject,
          message: form.message,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", service: "", subject: "", message: "" });
        // Reset back to idle after 6 seconds
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        // Formspree returns errors array
        const msg = data?.errors?.map(err => err.message).join(", ") || "Something went wrong. Please try again.";
        setErrorMsg(msg);
        setStatus("error");
      }
    } catch (err) {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <div className="grid-bg" style={{ backgroundSize: "60px 60px" }}>
      <PageHero label="Get In Touch" title="Let's" highlight="Connect"
        subtitle="Have a project in mind? Let's create something amazing together."
        orbColor="rgba(0,245,255,0.1)" />

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <div ref={leftRef} style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}>
            <h2 className="font-orb text-2xl font-bold mb-4">
              Ready to create <span className="grad-text">something amazing?</span>
            </h2>
            <p className="font-raj mb-10 leading-relaxed text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
              Whether you need stunning visuals, a powerful social media presence, or creative content that converts — I'm here to bring your vision to life.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {socials.map(({ Icon, label, value, href }) => (
                <a key={label} href={href} target={href.startsWith("mailto") ? "_self" : "_blank"} rel="noreferrer"
                  className="flex items-center gap-5 rounded-sm p-5 transition-all duration-300"
                  style={{ background: "#080f1a", border: "1px solid rgba(255,255,255,0.06)", textDecoration: "none" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.25)"; e.currentTarget.style.background = "rgba(0,245,255,0.03)"; e.currentTarget.style.transform = "translateX(6px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "#080f1a"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  <div className="w-12 h-12 rounded-sm flex items-center justify-center shrink-0"
                    style={{ background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.2)" }}>
                    <Icon size={18} color="#00f5ff" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs tracking-widest uppercase font-orb mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</p>
                    <p className="font-raj text-base truncate" style={{ color: "rgba(255,255,255,0.7)" }}>{value}</p>
                  </div>
                  <span className="ml-auto" style={{ color: "rgba(255,255,255,0.2)" }}>→</span>
                </a>
              ))}
            </div>

            <div className="neon-badge" style={{ width: "fit-content" }}>
              <span className="badge-dot" />
              Available for new projects
            </div>
          </div>

          {/* RIGHT — Form */}
          <div ref={rightRef} className="relative overflow-hidden rounded-sm p-10"
            style={{ background: "#080f1a", border: "1px solid rgba(255,255,255,0.06)", opacity: 0, transform: "translateY(32px)", transition: "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s" }}>
            <div className="shimmer-bar" />
            <h3 className="font-orb text-xl font-bold mb-8">Send a <span className="grad-text">Message</span></h3>

            {status === "success" ? (
              /* ── SUCCESS STATE ── */
              <div className="flex flex-col items-center justify-center py-16 gap-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.3)" }}>
                  <FiSend size={32} color="#00f5ff" />
                </div>
                <div className="text-center">
                  <p className="font-orb text-lg font-bold grad-text mb-2">Message Sent! 🎉</p>
                  <p className="font-raj text-sm mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                    Your message has been delivered to my Gmail.
                  </p>
                  <p className="font-raj text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                    I'll get back to you as soon as possible!
                  </p>
                </div>
              </div>
            ) : (
              /* ── FORM STATE ── */
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Error banner */}
                {status === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-sm"
                    style={{ background: "rgba(255,45,155,0.08)", border: "1px solid rgba(255,45,155,0.25)" }}>
                    <FiAlertCircle size={18} color="#ff2d9b" style={{ marginTop: 2, flexShrink: 0 }} />
                    <p className="font-raj text-sm" style={{ color: "rgba(255,45,155,0.9)" }}>{errorMsg}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {[{ name: "name", label: "Name", placeholder: "Your Name", type: "text" }, { name: "email", label: "Email", placeholder: "your@email.com", type: "email" }].map(f => (
                    <div key={f.name}>
                      <label className="form-label">{f.label}</label>
                      <input type={f.type} className="neon-input" placeholder={f.placeholder}
                        required={f.name === "name" || f.name === "email"}
                        value={form[f.name]}
                        onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))} />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="form-label">Service Needed</label>
                  <select className="neon-input" value={form.service}
                    onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                    style={{ background: "#080f1a", color: form.service ? "#e8f4ff" : "rgba(255,255,255,0.2)" }}>
                    {serviceOptions.map(o => (
                      <option key={o} value={o === "Select a service…" ? "" : o}
                        style={{ background: "#080f1a", color: "#e8f4ff" }}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Subject</label>
                  <input className="neon-input" placeholder="Project title or topic"
                    value={form.subject}
                    onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">Message</label>
                  <textarea className="neon-input" style={{ minHeight: 140, resize: "vertical" }}
                    placeholder="Tell me about your project, timeline, and goals..."
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    required />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-neon w-full justify-center py-4"
                  style={{ fontSize: 13, opacity: status === "sending" ? 0.75 : 1, cursor: status === "sending" ? "not-allowed" : "pointer" }}
                >
                  {status === "sending" ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" style={{ marginRight: 8, animation: "spin 1s linear infinite" }}>
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      <FiSend size={16} style={{ marginRight: 8 }} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center text-xs font-raj" style={{ color: "rgba(255,255,255,0.25)" }}>
                  📨 Powered by Sagar · Your message goes directly to my Gmail
                </p>

              </form>
            )}
          </div>

        </div>
      </section>
      <Footer />
    </div>
  );
}
