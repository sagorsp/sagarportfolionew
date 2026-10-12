import { useEffect, useRef } from "react";
import PageHero from "../components/PageHero";
import Footer from "../components/Footer";
import { skills, tools } from "../data/portfolio";

// Self-contained skill card with its own observer
function SkillCard({ skill, delay = 0 }) {
  const cardRef = useRef(null);
  const barRef  = useRef(null);

  const colorMap = {
    cyan:   { icon: "rgba(0,245,255,0.08)",   iconBorder: "rgba(0,245,255,0.2)",   text: "#00f5ff", bar: "linear-gradient(90deg,#00f5ff,#b347ff)", tag: "rgba(0,245,255,0.08)",   tagBorder: "rgba(0,245,255,0.18)",   tagText: "#00f5ff"  },
    purple: { icon: "rgba(179,71,255,0.08)",  iconBorder: "rgba(179,71,255,0.2)",  text: "#b347ff", bar: "linear-gradient(90deg,#b347ff,#ff2d9b)", tag: "rgba(179,71,255,0.08)",  tagBorder: "rgba(179,71,255,0.18)",  tagText: "#b347ff" },
    pink:   { icon: "rgba(255,45,155,0.08)",  iconBorder: "rgba(255,45,155,0.2)",  text: "#ff2d9b", bar: "linear-gradient(90deg,#ff2d9b,#b347ff)", tag: "rgba(255,45,155,0.08)",  tagBorder: "rgba(255,45,155,0.18)",  tagText: "#ff2d9b" },
  };
  const c = colorMap[skill.color] || colorMap.cyan;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const show = () => {
      card.style.opacity  = "1";
      card.style.transform = "translateY(0)";
      // animate bar
      setTimeout(() => {
        const bar = barRef.current;
        if (bar) bar.style.width = skill.level + "%";
      }, 300);
    };

    // Already in viewport?
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }

    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { show(); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(card);
    return () => obs.disconnect();
  }, [skill.level]);

  return (
    <div
      ref={cardRef}
      style={{
        background: "#080f1a",
        border: "1px solid rgba(0,245,255,0.08)",
        borderRadius: 4,
        padding: 32,
        opacity: 0,
        transform: "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s, border-color 0.4s, box-shadow 0.4s`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(0,245,255,0.28)";
        e.currentTarget.style.transform   = "translateY(-6px)";
        e.currentTarget.style.boxShadow   = "0 20px 60px rgba(0,0,0,0.5),0 0 30px rgba(0,245,255,0.06)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "rgba(0,245,255,0.08)";
        e.currentTarget.style.transform   = "translateY(0)";
        e.currentTarget.style.boxShadow   = "none";
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-5 mb-6">
        <div className="w-14 h-14 rounded-sm flex items-center justify-center text-3xl shrink-0"
          style={{ background: c.icon, border: `1px solid ${c.iconBorder}` }}>
          {skill.icon}
        </div>
        <div>
          <h3 className="font-orb text-sm font-bold" style={{ color: "rgba(232,244,255,0.92)" }}>
            {skill.name}
          </h3>
          <p className="text-xs tracking-widest uppercase mt-1 font-raj" style={{ color: c.text }}>
            {skill.level}% Proficiency
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed font-raj mb-5" style={{ color: "rgba(255,255,255,0.42)" }}>
        {skill.desc}
      </p>

      {/* Bar */}
      <div style={{ height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden", marginTop: 14 }}>
        <div
          ref={barRef}
          style={{
            height: "100%",
            background: c.bar,
            borderRadius: 2,
            width: 0,
            transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: `0 0 10px ${c.text}99`,
          }}
        />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-5">
        {skill.tags.map(t => (
          <span key={t} className="text-xs px-3 py-1 rounded-sm font-raj"
            style={{ background: c.tag, border: `1px solid ${c.tagBorder}`, color: c.tagText }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// Self-contained tool chip
function ToolChip({ tool, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { show(); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="text-center group"
      style={{
        background: "#080f1a",
        border: "1px solid rgba(0,245,255,0.08)",
        borderRadius: 4,
        padding: "20px 16px",
        opacity: 0,
        transform: "translateY(20px)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s, border-color 0.3s`,
        cursor: "default",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.28)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.08)"; }}
    >
      <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{tool.icon}</div>
      <p className="text-xs font-raj tracking-wide" style={{ color: "rgba(255,255,255,0.5)" }}>{tool.name}</p>
    </div>
  );
}

// Section heading with its own reveal
function RevealHeading({ label, title, highlight }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { show(); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}>
      <div className="section-label mb-4">{label}</div>
      <h2 className="font-orb text-3xl font-bold mb-10">
        {title} <span className="grad-text">{highlight}</span>
      </h2>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="grid-bg" style={{ backgroundSize: "60px 60px" }}>
      <PageHero label="What I Do" title="My" highlight="Skills" orbColor="rgba(0,245,255,0.1)" />

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-24">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 0.08} />
          ))}
        </div>

        {/* Toolkit */}
        <RevealHeading label="Tools & Platforms" title="My" highlight="Toolkit" />
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 mb-20">
          {tools.map((tool, i) => (
            <ToolChip key={tool.name} tool={tool} delay={i * 0.05} />
          ))}
        </div>

        {/* Proficiency legend */}
        <div style={{ background: "#080f1a", border: "1px solid rgba(0,245,255,0.06)", borderRadius: 4, padding: 32 }}>
          <div className="section-label mb-6">Proficiency Scale</div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { range: "80–89%", label: "Advanced", color: "#b347ff", desc: "Strong professional-level skill applied in real projects." },
              { range: "90–94%", label: "Expert",   color: "#00f5ff", desc: "Deep mastery used daily across multiple client campaigns." },
              { range: "95%+",   label: "Master",   color: "#ff2d9b", desc: "Peak-level expertise, consistently delivering outstanding results." },
            ].map(lvl => (
              <div key={lvl.label} className="flex gap-4 items-start">
                <div className="w-2 self-stretch rounded-full shrink-0" style={{ background: lvl.color, boxShadow: `0 0 8px ${lvl.color}` }} />
                <div>
                  <p className="font-orb text-sm font-bold mb-1" style={{ color: lvl.color }}>{lvl.range} — {lvl.label}</p>
                  <p className="text-xs font-raj leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>{lvl.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
      <Footer />
    </div>
  );
}
