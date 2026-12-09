import { useEffect, useRef } from "react";
import Tilt from "./Tilt";

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Vertical timeline whose line fills in as you scroll; each dot lights up when reached.
export default function ExperienceTimeline({ items }) {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const nodes = Array.from(el.querySelectorAll(".tl-item"));

    if (reduce() || typeof IntersectionObserver === "undefined") {
      el.style.setProperty("--tl", "100%");
      nodes.forEach((n) => n.classList.add("in", "lit"));
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const y = window.innerHeight * 0.6 - r.top;
      const p = Math.max(0, Math.min(1, y / r.height));
      el.style.setProperty("--tl", `${(p * 100).toFixed(1)}%`);
      nodes.forEach((n) => n.classList.toggle("lit", y >= n.offsetTop + 30));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    nodes.forEach((n) => io.observe(n));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  return (
    <div className="tl" ref={wrap}>
      <div className="tl-rail" aria-hidden="true"><div className="tl-fill" /></div>
      {items.map((e, i) => (
        <div className="tl-item" key={`${e.company}-${e.period}`}>
          <span className="tl-dot" aria-hidden="true" />
          <Tilt as="article" className="experience-card glass-soft">
            <div className="experience-card-top">
              <div className="experience-index">{String(i + 1).padStart(2, "0")}</div>
              <div className="experience-period"><span>{e.period}</span><b>{e.duration}</b></div>
              {e.current && <span className="current-badge">CURRENT</span>}
            </div>
            <div className="experience-content"><h3>{e.role}</h3><h4>{e.company}</h4><p>{e.desc}</p></div>
            <div className="tags experience-tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </Tilt>
        </div>
      ))}
    </div>
  );
}
