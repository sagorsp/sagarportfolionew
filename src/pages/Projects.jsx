import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Footer from "../components/Footer";
import { projects, filterCategories } from "../data/portfolio";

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

const tagStyles = {
  Branding:     { bg:"rgba(0,245,255,0.08)",  border:"rgba(0,245,255,0.2)",  text:"#00f5ff"  },
  "Social Media":{ bg:"rgba(179,71,255,0.08)",border:"rgba(179,71,255,0.2)",text:"#b347ff" },
  Photography:  { bg:"rgba(255,45,155,0.08)", border:"rgba(255,45,155,0.2)", text:"#ff2d9b" },
  Events:       { bg:"rgba(179,71,255,0.08)", border:"rgba(179,71,255,0.2)", text:"#b347ff" },
  TikTok:       { bg:"rgba(255,45,155,0.08)", border:"rgba(255,45,155,0.2)", text:"#ff2d9b" },
  Video:        { bg:"rgba(255,45,155,0.08)", border:"rgba(255,45,155,0.2)", text:"#ff2d9b" },
  Cinematic:    { bg:"rgba(179,71,255,0.08)", border:"rgba(179,71,255,0.2)", text:"#b347ff" },
  "Logo Design":{ bg:"rgba(179,71,255,0.08)", border:"rgba(179,71,255,0.2)", text:"#b347ff" },
  Strategy:     { bg:"rgba(0,245,255,0.08)",  border:"rgba(0,245,255,0.2)",  text:"#00f5ff"  },
  Growth:       { bg:"rgba(255,45,155,0.08)", border:"rgba(255,45,155,0.2)", text:"#ff2d9b" },
};

function ProjectCard({ project, delay = 0 }) {
  const ref = useReveal(delay);
  return (
    <div
      ref={ref}
      style={{
        background:"#080f1a", border:"1px solid rgba(0,245,255,0.08)", borderRadius:4,
        overflow:"hidden", opacity:0, transform:"translateY(32px)",
        transition:`opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s, border-color 0.4s, box-shadow 0.4s`,
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(0,245,255,0.28)"; e.currentTarget.style.transform="translateY(-8px)"; e.currentTarget.style.boxShadow="0 30px 80px rgba(0,0,0,.6),0 0 40px rgba(179,71,255,.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(0,245,255,0.08)"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
    >
      {/* Thumb */}
      <div className="flex items-center justify-center text-6xl relative overflow-hidden"
        style={{ height:200, background:`linear-gradient(135deg,${project.gradient.replace("from-","").replace(" to-"," , ")})`, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
        <span className="relative z-10" style={{ fontSize:64 }}>{project.emoji}</span>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,transparent 40%,rgba(8,15,26,.8) 100%)" }} />
      </div>
      {/* Body */}
      <div style={{ padding:"28px" }}>
        <div className="flex gap-2 flex-wrap mb-4">
          {project.tags.map(t => {
            const s = tagStyles[t] || tagStyles.Branding;
            return (
              <span key={t} className="text-xs font-orb tracking-widest px-3 py-1 rounded-sm"
                style={{ background:s.bg, border:`1px solid ${s.border}`, color:s.text }}>
                {t}
              </span>
            );
          })}
        </div>
        <h3 className="font-orb text-lg font-bold mb-3" style={{ color:"rgba(232,244,255,0.9)" }}>{project.title}</h3>
        <p className="text-sm leading-relaxed font-raj mb-5" style={{ color:"rgba(255,255,255,0.4)" }}>{project.desc}</p>
        <Link to="/contact" className="text-xs tracking-widest uppercase font-orb flex items-center gap-2" style={{ color:"#00f5ff" }}>
          View Work <span>→</span>
        </Link>
      </div>
    </div>
  );
}

function StatBox({ n, l, delay }) {
  const ref = useReveal(delay);
  return (
    <div ref={ref} className="text-center p-6 rounded-sm"
      style={{ background:"#080f1a", border:"1px solid rgba(255,255,255,0.05)", opacity:0, transform:"translateY(24px)", transition:`opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>
      <span className="font-orb text-3xl font-black grad-text block mb-2">{n}</span>
      <span className="text-xs tracking-widest uppercase font-raj" style={{ color:"rgba(255,255,255,0.3)" }}>{l}</span>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? projects : projects.filter(p => p.cats.includes(active));

  return (
    <div className="grid-bg" style={{ backgroundSize:"60px 60px" }}>
      <PageHero
        label="My Portfolio" title="Featured" highlight="Projects"
        subtitle="A curated selection of work spanning branding, photography, social media, and creative campaigns."
        orbColor="rgba(255,45,155,0.08)"
      />

      {/* Filter tabs */}
      <div className="relative z-10 flex flex-wrap gap-3 justify-center px-6 mb-14">
        {filterCategories.map(cat => (
          <button key={cat.id} onClick={() => setActive(cat.id)}
            className="font-orb text-xs tracking-widest px-5 py-2.5 rounded-sm border transition-all duration-300"
            style={{
              background: active===cat.id ? "rgba(0,245,255,0.06)" : "transparent",
              borderColor: active===cat.id ? "rgba(0,245,255,0.35)" : "rgba(255,255,255,0.1)",
              color: active===cat.id ? "#00f5ff" : "rgba(255,255,255,0.4)",
              boxShadow: active===cat.id ? "0 0 16px rgba(0,245,255,0.12)" : "none",
              cursor:"pointer",
            }}>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 0.08} />)}
        </div>
      </section>

      {/* Stats */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{n:"50+",l:"Total Projects"},{n:"6",l:"Service Areas"},{n:"4",l:"Social Platforms"},{n:"100%",l:"Client Satisfaction"}]
          .map((s,i) => <StatBox key={s.l} n={s.n} l={s.l} delay={i*0.08} />)}
      </div>

      {/* CTA */}
      <div className="relative z-10 text-center pb-28">
        <p className="font-raj text-lg mb-6" style={{ color:"rgba(255,255,255,0.4)" }}>Have a project in mind?</p>
        <Link to="/contact" className="btn-neon">Start a Conversation</Link>
      </div>

      <Footer />
    </div>
  );
}
