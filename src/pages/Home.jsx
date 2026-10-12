import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useTyped } from "../hooks/useTyped";
import { personalInfo } from "../data/portfolio";

/* ── tiny hook: show element when it enters viewport ── */
function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); obs.disconnect(); } }, { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

/* ── stat counter card ── */
function StatCard({ stat }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const num = el.querySelector(".count");
    let cur = 0;
    const step = Math.ceil(stat.number / 60);
    const iv = setInterval(() => {
      cur = Math.min(cur + step, stat.number);
      if (num) num.textContent = cur + stat.suffix;
      if (cur >= stat.number) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [stat]);

  return (
    <div ref={ref} className="text-center">
      <span className="font-orb text-5xl font-black grad-text block count">{stat.number}{stat.suffix}</span>
      <span className="text-xs tracking-widest uppercase mt-2 block font-raj" style={{ color: "rgba(255,255,255,0.4)" }}>{stat.label}</span>
    </div>
  );
}

/* ── preview card ── */
function PreviewCard({ emoji, title, desc, to, delay }) {
  const ref = useReveal(delay);
  return (
    <Link
      ref={ref}
      to={to}
      className="group block"
      style={{
        background: "#080f1a",
        border: "1px solid rgba(0,245,255,0.08)",
        borderRadius: 4,
        padding: 32,
        opacity: 0,
        transform: "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s, border-color 0.4s, box-shadow 0.4s`,
        textDecoration: "none",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.28)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,.5),0 0 30px rgba(0,245,255,.06)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">{emoji}</div>
      <h3 className="font-orb text-lg font-bold mb-3" style={{ color: "rgba(232,244,255,0.9)" }}>{title}</h3>
      <p className="text-sm leading-relaxed font-raj" style={{ color: "rgba(255,255,255,0.4)" }}>{desc}</p>
      <div className="mt-6 text-xs tracking-widest uppercase font-orb flex items-center gap-2 group-hover:gap-4 transition-all" style={{ color: "#00f5ff" }}>
        View Work <span>→</span>
      </div>
    </Link>
  );
}

const marqueeItems = ["Graphic Design","✦","Photography","✦","Social Media","✦","Video Editing","✦","Content Creation","✦","Brand Identity","✦"];

export default function Home() {
  const typed  = useTyped(personalInfo.taglines);
  const bioRef = useReveal(0);

  return (
    <div className="grid-bg" style={{ backgroundSize: "60px 60px" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-28 pb-20 text-center">
        <div className="orb" style={{ width:600,height:600,top:-160,left:-160, background:"radial-gradient(circle,rgba(0,245,255,.12),transparent 70%)" }} />
        <div className="orb" style={{ width:500,height:500,bottom:-80,right:-100,animationDelay:"-4s", background:"radial-gradient(circle,rgba(179,71,255,.12),transparent 70%)" }} />
        <div className="orb" style={{ width:300,height:300,top:"50%",left:"50%",transform:"translate(-50%,-50%)",animationDelay:"-2s", background:"radial-gradient(circle,rgba(255,45,155,.06),transparent 70%)" }} />

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          {/* Badge */}
          <div className="neon-badge mb-8 mx-auto" style={{ width:"fit-content" }}>
            <span className="badge-dot" />
            Available for Freelance Projects
          </div>

          {/* Name */}
          <h1 className="font-orb font-black leading-none mb-6" style={{ fontSize:"clamp(52px,9vw,110px)" }}>
            <span className="block" style={{ color:"rgba(232,244,255,.95)" }}>Ahamed</span>
            <span className="block grad-text-full">Sagor</span>
          </h1>

          {/* Typed */}
          <p className="font-raj font-light tracking-wide mb-12" style={{ fontSize:"clamp(18px,2.5vw,24px)", color:"rgba(255,255,255,0.5)" }}>
            I am a&nbsp;<span className="typed-cursor font-semibold" style={{ color:"#00f5ff" }}>{typed}</span>
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 justify-center mb-24">
            <Link to="/projects" className="btn-neon">View My Work</Link>
            <Link to="/contact"  className="btn-neon-outline">Get In Touch</Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-12 md:gap-20 justify-center border-t pt-12" style={{ borderColor:"rgba(255,255,255,0.05)" }}>
            {personalInfo.stats.map(s => <StatCard key={s.label} stat={s} />)}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="w-px h-8" style={{ background:"linear-gradient(to bottom,#00f5ff,transparent)" }} />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="relative z-10 border-y overflow-hidden py-5" style={{ borderColor:"rgba(255,255,255,0.05)", background:"rgba(8,15,26,0.6)" }}>
        <div className="marquee-inner">
          {[...marqueeItems,...marqueeItems].map((item, i) => (
            <span key={i} className="mx-8 text-sm tracking-widest uppercase font-raj shrink-0"
              style={{ color: item==="✦" ? "rgba(0,245,255,0.5)" : "rgba(255,255,255,0.2)" }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── WHAT I CREATE ── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-28">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-3">Explore</div>
          <h2 className="font-orb text-4xl md:text-5xl font-bold">What I <span className="grad-text">Create</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <PreviewCard emoji="📸" title="Photography"    desc="Capturing life's most powerful moments through a creative lens."     to="/projects" delay={0}    />
          <PreviewCard emoji="🎨" title="Graphic Design" desc="Brand identities, logos, and visuals that make lasting impressions." to="/projects" delay={0.12} />
          <PreviewCard emoji="📱" title="Social Media"   desc="Strategic content that builds brands and grows audiences online."    to="/projects" delay={0.24} />
        </div>
      </section>

      {/* ── BIO STRIP ── */}
      <section className="relative z-10 border-t border-b py-20 px-6" style={{ borderColor:"rgba(255,255,255,0.05)", background:"rgba(8,15,26,0.4)" }}>
        <div
          ref={bioRef}
          className="max-w-4xl mx-auto text-center"
          style={{ opacity:0, transform:"translateY(32px)", transition:"opacity 0.7s ease, transform 0.7s ease" }}
        >
          <div className="section-label justify-center mb-4">Who I Am</div>
          <p className="font-raj leading-relaxed mb-8" style={{ fontSize:"clamp(16px,2vw,20px)", color:"rgba(255,255,255,0.5)" }}>
            {personalInfo.bio[0]}
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {["Graphic Design","Photography","Social Media","Video Editing","Copywriting","Logo Design"].map(tag => (
              <span key={tag} className="text-sm font-raj px-4 py-2 rounded-sm"
                style={{ border:"1px solid rgba(0,245,255,0.15)", color:"#00f5ff", background:"rgba(0,245,255,0.04)" }}>
                {tag}
              </span>
            ))}
          </div>
          <Link to="/about" className="btn-neon-outline">Learn More About Me</Link>
        </div>
      </section>

    </div>
  );
}
