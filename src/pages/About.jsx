import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import PageHero from "../components/PageHero";
import Footer from "../components/Footer";
import { personalInfo, values } from "../data/portfolio";

/* ── reusable reveal hook ── */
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

const colorMap = {
  cyan: { bg: "rgba(0,245,255,0.1)", border: "rgba(0,245,255,0.2)" },
  purple: { bg: "rgba(179,71,255,0.1)", border: "rgba(179,71,255,0.2)" },
  pink: { bg: "rgba(255,45,155,0.1)", border: "rgba(255,45,155,0.2)" },
};

/* ── value card ── */
function ValueCard({ v, delay }) {
  const ref = useReveal(delay);
  const c = colorMap[v.color] || colorMap.cyan;
  return (
    <div
      ref={ref}
      style={{
        background: "#080f1a", border: "1px solid rgba(0,245,255,0.08)", borderRadius: 4, padding: 32,
        opacity: 0, transform: "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s, border-color 0.4s, box-shadow 0.4s`,
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.28)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,.5)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div className="w-12 h-12 rounded-sm flex items-center justify-center text-2xl mb-5"
        style={{ background: c.bg, border: `1px solid ${c.border}` }}>
        {v.icon}
      </div>
      <h3 className="font-orb text-base font-bold mb-3" style={{ color: "rgba(232,244,255,0.9)" }}>{v.title}</h3>
      <p className="text-sm leading-relaxed font-raj" style={{ color: "rgba(255,255,255,0.4)" }}>{v.desc}</p>
    </div>
  );
}

/* ── stat box ── */
function StatBox({ n, l, delay }) {
  const ref = useReveal(delay);
  return (
    <div ref={ref} className="text-center p-6 rounded-sm"
      style={{ background: "#080f1a", border: "1px solid rgba(255,255,255,0.05)", opacity: 0, transform: "translateY(24px)", transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>
      <span className="font-orb text-4xl font-black grad-text block mb-2">{n}</span>
      <span className="text-xs tracking-widest uppercase font-raj" style={{ color: "rgba(255,255,255,0.3)" }}>{l}</span>
    </div>
  );
}

export default function About() {
  /* individual section refs */
  const photoRef = useReveal(0);
  const textRef = useReveal(0.1);
  const valHead = useReveal(0);
  const ctaRef = useReveal(0);

  return (
    <div className="grid-bg" style={{ backgroundSize: "60px 60px" }}>
      <PageHero label="Get to Know Me" title="About" highlight="Me" orbColor="rgba(179,71,255,0.1)" />

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-10 pb-28">

        {/* ── BIO GRID ── */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">

          {/* Photo Frame */}
          <div
            ref={photoRef}
            style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}
          >
            {/* Outer frame — border + corner decorations */}
            <div style={{ position: "relative", padding: 8 }}>

              {/* Neon border frame */}
              <div style={{
                position: "relative",
                border: "1px solid rgba(0,245,255,0.2)",
                borderRadius: 6,
                overflow: "hidden",
                background: "#020408",
              }}>
                {/* Shimmer top line */}
                <div className="shimmer-bar" />

                {/* ── PHOTO — fills the entire frame ── */}
                {/* 👇 Replace /photo.jpg with your actual image file name */}
                <img
                  src="/photo.png"
                  alt="Ahamed Sagar"
                  style={{
                    width: "100%",
                    display: "block",
                    aspectRatio: "4/5",
                    objectFit: "cover",
                    objectPosition: "center top",
                  }}
                  onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                />

                {/* Fallback shown only if photo.jpg is missing */}
                <div style={{
                  display: "none",
                  aspectRatio: "4/5",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 16,
                  background: "linear-gradient(135deg,rgba(0,245,255,.04),rgba(179,71,255,.04))",
                }}>
                  <div style={{
                    width: 120, height: 120, borderRadius: "50%",
                    border: "2px solid rgba(0,245,255,0.3)",
                    background: "linear-gradient(135deg,rgba(0,245,255,0.1),rgba(179,71,255,0.1))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span className="font-orb text-5xl font-black grad-text">AS</span>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <p className="font-orb text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>ADD YOUR PHOTO</p>
                    <p className="font-raj text-xs mt-1" style={{ color: "rgba(255,255,255,0.15)" }}>Put photo.jpg in /public folder</p>
                  </div>
                </div>

                {/* Bottom gradient overlay for style */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
                  background: "linear-gradient(to top, rgba(2,4,8,0.5), transparent)",
                  pointerEvents: "none",
                }} />
              </div>

              {/* Corner decorations — outside the border */}
              <div style={{ position: "absolute", top: 0, left: 0, width: 28, height: 28, borderTop: "2px solid #00f5ff", borderLeft: "2px solid #00f5ff", boxShadow: "0 0 10px rgba(0,245,255,0.6)" }} />
              <div style={{ position: "absolute", top: 0, right: 0, width: 28, height: 28, borderTop: "2px solid #00f5ff", borderRight: "2px solid #00f5ff", boxShadow: "0 0 10px rgba(0,245,255,0.6)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, width: 28, height: 28, borderBottom: "2px solid #00f5ff", borderLeft: "2px solid #00f5ff", boxShadow: "0 0 10px rgba(0,245,255,0.6)" }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderBottom: "2px solid #00f5ff", borderRight: "2px solid #00f5ff", boxShadow: "0 0 10px rgba(0,245,255,0.6)" }} />

              {/* Neon dot accent */}
              <div style={{
                position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)",
                width: 6, height: 6, borderRadius: "50%",
                background: "#00f5ff", boxShadow: "0 0 12px #00f5ff, 0 0 30px rgba(0,245,255,0.5)",
              }} />
            </div>
          </div>

          {/* Bio Text */}
          <div
            ref={textRef}
            style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s" }}
          >
            <div className="section-label mb-3">Who I Am</div>
            <h2 className="font-orb text-3xl md:text-4xl font-bold mb-6">
              Creative Mind,<br />
              <span className="grad-text">Visual Storyteller</span>
            </h2>

            {personalInfo.bio.map((p, i) => (
              <p key={i} className="font-raj leading-relaxed mb-5"
                style={{ fontSize: 17, color: i === 0 ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.38)" }}>
                {p}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 mt-8">
              <span className="text-sm font-raj px-4 py-2 rounded-sm"
                style={{ border: "1px solid rgba(0,245,255,0.18)", color: "#00f5ff" }}>
                📍 {personalInfo.location}
              </span>
              <span className="text-sm font-raj px-4 py-2 rounded-sm"
                style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
                🕐 5+ Years Experience
              </span>
              <span className="text-sm font-raj px-4 py-2 rounded-sm"
                style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
                💼 Available for Hire
              </span>
            </div>
          </div>
        </div>

        {/* ── VALUES ── */}
        <div className="mb-24">
          <div
            ref={valHead}
            className="text-center mb-12"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
          >
            <div className="section-label justify-center mb-2">My Values</div>
            <h2 className="font-orb text-3xl md:text-4xl font-bold">
              What Drives <span className="grad-text">Me</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => <ValueCard key={v.title} v={v} delay={i * 0.1} />)}
          </div>
        </div>

        {/* ── QUICK STATS ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {[
            { n: "5+", l: "Years Active" },
            { n: "20+", l: "Projects" },
            { n: "4", l: "Platforms" },
            { n: "∞", l: "Creativity" },
          ].map((s, i) => <StatBox key={s.l} n={s.n} l={s.l} delay={i * 0.08} />)}
        </div>

        {/* ── CTA ── */}
        <div
          ref={ctaRef}
          className="text-center"
          style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
        >
          <p className="font-raj text-lg mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>
            Ready to work together?
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-neon">Start a Project</Link>
            <Link to="/experience" className="btn-neon-outline">My Journey</Link>
          </div>
        </div>

      </section>
      <Footer />
    </div>
  );
}
