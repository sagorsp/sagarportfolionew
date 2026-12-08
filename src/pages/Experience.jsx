import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import PageHero from "../components/PageHero";
import Footer from "../components/Footer";
import { experience } from "../data/portfolio";

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => { el.style.opacity = "1"; el.style.transform = "translateX(0)"; };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { show(); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); obs.disconnect(); } }, { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const dotColors = {
  cyan:   { dot:"#00f5ff", shadow:"rgba(0,245,255,0.5)",   ring:"rgba(0,245,255,0.15)",   border:"rgba(0,245,255,0.25)",   period:"#00f5ff",  badge:"rgba(0,245,255,0.05)",   badgeBorder:"rgba(0,245,255,0.25)",   badgeText:"rgba(0,245,255,0.8)",   tagBg:"rgba(0,245,255,0.05)",   tagBorder:"rgba(0,245,255,0.12)",   tagText:"rgba(0,245,255,0.6)"   },
  purple: { dot:"#b347ff", shadow:"rgba(179,71,255,0.5)",  ring:"rgba(179,71,255,0.15)",  border:"rgba(179,71,255,0.25)",  period:"#b347ff", badge:"rgba(179,71,255,0.05)",  badgeBorder:"rgba(179,71,255,0.25)",  badgeText:"rgba(179,71,255,0.8)",  tagBg:"rgba(179,71,255,0.05)",  tagBorder:"rgba(179,71,255,0.15)",  tagText:"rgba(179,71,255,0.6)"  },
  pink:   { dot:"#ff2d9b", shadow:"rgba(255,45,155,0.5)",  ring:"rgba(255,45,155,0.15)",  border:"rgba(255,45,155,0.25)",  period:"#ff2d9b", badge:"rgba(255,45,155,0.05)",  badgeBorder:"rgba(255,45,155,0.25)",  badgeText:"rgba(255,45,155,0.8)",  tagBg:"rgba(255,45,155,0.05)",  tagBorder:"rgba(255,45,155,0.15)",  tagText:"rgba(255,45,155,0.6)"  },
  muted:  { dot:"rgba(255,255,255,0.3)", shadow:"transparent", ring:"rgba(255,255,255,0.05)", border:"rgba(255,255,255,0.08)", period:"rgba(255,255,255,0.3)", badge:"rgba(255,255,255,0.03)", badgeBorder:"rgba(255,255,255,0.12)", badgeText:"rgba(255,255,255,0.3)", tagBg:"rgba(255,255,255,0.02)", tagBorder:"rgba(255,255,255,0.08)", tagText:"rgba(255,255,255,0.25)" },
};

function TimelineCard({ item, delay }) {
  const ref = useReveal(delay);
  const c = dotColors[item.color] || dotColors.cyan;
  return (
    <div ref={ref} className="mb-14 relative"
      style={{ opacity:0, transform:"translateX(-20px)", transition:`opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>
      {/* dot */}
      <div style={{ position:"absolute", left:-47, top:6, width:14, height:14, borderRadius:"50%", background:c.dot, boxShadow:`0 0 0 4px ${c.ring}, 0 0 20px ${c.shadow}` }} />
      {/* card */}
      <div style={{ background:"#080f1a", border:`1px solid rgba(255,255,255,0.05)`, borderLeft:`2px solid ${c.border}`, borderRadius:4, padding:32, transition:"border-left-color 0.3s" }}>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <div className="font-orb text-xs tracking-widest mb-2" style={{ color:c.period }}>{item.period}</div>
            <h3 className="font-orb text-xl font-bold mb-1" style={{ color:"rgba(232,244,255,0.95)" }}>{item.company}</h3>
            <p className="font-raj text-base font-semibold tracking-wide" style={{ color:item.current?"#b347ff":"rgba(255,255,255,0.5)" }}>{item.role}</p>
          </div>
          {item.current ? (
            <div className="neon-badge text-xs shrink-0"><span className="badge-dot" />Current Role</div>
          ) : (
            <span className="text-xs border rounded-sm px-4 py-1.5 font-orb tracking-widest shrink-0"
              style={{ background:c.badge, borderColor:c.badgeBorder, color:c.badgeText }}>{item.duration}</span>
          )}
        </div>
        <p className="font-raj text-base leading-relaxed mb-5" style={{ color:"rgba(255,255,255,0.45)" }}>{item.desc}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map(t => (
            <span key={t} className="text-xs px-3 py-1 rounded-sm font-raj border"
              style={{ background:c.tagBg, borderColor:c.tagBorder, color:c.tagText }}>{t}</span>
          ))}
        </div>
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

export default function Experience() {
  const ctaRef = useReveal(0);

  return (
    <div className="grid-bg" style={{ backgroundSize:"60px 60px" }}>
      <PageHero label="Career Journey" title="My" highlight="Experience" orbColor="rgba(179,71,255,0.1)" />

      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-28">
        {/* Timeline */}
        <div style={{ position:"relative", paddingLeft:40 }}>
          <div style={{ position:"absolute", left:0, top:0, bottom:0, width:1, background:"linear-gradient(180deg,#00f5ff,#b347ff,transparent)" }} />
          {experience.map((item, i) => <TimelineCard key={item.period} item={item} delay={i*0.1} />)}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-5">
          {[{n:"5+",l:"Years Experience"},{n:"6",l:"Roles Held"},{n:"3+",l:"Industries"}]
            .map((s,i) => <StatBox key={s.l} n={s.n} l={s.l} delay={i*0.08} />)}
        </div>

        {/* Growth callout */}
        <div className="mt-10 p-8 rounded-sm relative overflow-hidden"
          style={{ background:"#080f1a", border:"1px solid rgba(0,245,255,0.08)" }}>
          <div className="shimmer-bar" />
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label mb-3">Growth Summary</div>
              <h3 className="font-orb text-2xl font-bold mb-4">From operator to <span className="grad-text">manager</span></h3>
              <p className="font-raj text-base leading-relaxed" style={{ color:"rgba(255,255,255,0.45)" }}>
                A journey spanning tech support, creative photography, social media management, and leadership — each role building the skills that define my work today.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[{label:"Leadership & Management",pct:90,color:"#00f5ff"},{label:"Creative Production",pct:95,color:"#b347ff"},{label:"Digital Marketing",pct:88,color:"#ff2d9b"}]
                .map(bar => (
                  <div key={bar.label}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-raj tracking-wide" style={{ color:"rgba(255,255,255,0.5)" }}>{bar.label}</span>
                      <span className="text-xs font-orb" style={{ color:bar.color }}>{bar.pct}%</span>
                    </div>
                    <div style={{ height:3, background:"rgba(255,255,255,0.05)", borderRadius:2, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${bar.pct}%`, background:bar.color, boxShadow:`0 0 8px ${bar.color}`, borderRadius:2 }} />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="text-center mt-16"
          style={{ opacity:0, transform:"translateY(24px)", transition:"opacity 0.7s ease, transform 0.7s ease" }}>
          <Link to="/contact" className="btn-neon">Work With Me</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
