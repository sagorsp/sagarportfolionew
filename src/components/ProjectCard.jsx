import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const tagColorMap = {
  Branding: { bg: "rgba(0,245,255,0.08)", border: "rgba(0,245,255,0.2)", text: "#00f5ff" },
  "Social Media": { bg: "rgba(179,71,255,0.08)", border: "rgba(179,71,255,0.2)", text: "#b347ff" },
  Photography: { bg: "rgba(255,45,155,0.08)", border: "rgba(255,45,155,0.2)", text: "#ff2d9b" },
  Events: { bg: "rgba(179,71,255,0.08)", border: "rgba(179,71,255,0.2)", text: "#b347ff" },
  TikTok: { bg: "rgba(255,45,155,0.08)", border: "rgba(255,45,155,0.2)", text: "#ff2d9b" },
  Video: { bg: "rgba(255,45,155,0.08)", border: "rgba(255,45,155,0.2)", text: "#ff2d9b" },
  Cinematic: { bg: "rgba(179,71,255,0.08)", border: "rgba(179,71,255,0.2)", text: "#b347ff" },
  "Logo Design": { bg: "rgba(179,71,255,0.08)", border: "rgba(179,71,255,0.2)", text: "#b347ff" },
  Strategy: { bg: "rgba(0,245,255,0.08)", border: "rgba(0,245,255,0.2)", text: "#00f5ff" },
  Growth: { bg: "rgba(255,45,155,0.08)", border: "rgba(255,45,155,0.2)", text: "#ff2d9b" },
};

const getTagStyle = (tag) => tagColorMap[tag] || tagColorMap.Branding;

export default function ProjectCard({ project, delay = 0 }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="dark-card project-card overflow-hidden group reveal" style={{ transitionDelay: `${delay}s` }}>
      {/* Thumb */}
      <div className={`h-52 flex items-center justify-center text-6xl border-b relative overflow-hidden transition-all duration-500 bg-gradient-to-br ${project.gradient}`}
        style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <span className="group-hover:scale-110 transition-transform duration-500 relative z-10">{project.emoji}</span>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080f1a]/80 to-transparent" />
      </div>
      {/* Body */}
      <div className="p-7">
        <div className="flex gap-2 flex-wrap mb-4">
          {project.tags.map(t => {
            const s = getTagStyle(t);
            return (
              <span key={t} className="text-xs font-orb tracking-widest px-3 py-1 rounded-sm"
                style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}>
                {t}
              </span>
            );
          })}
        </div>
        <h3 className="font-orb text-lg font-bold mb-3" style={{ color: "rgba(232,244,255,0.9)" }}>{project.title}</h3>
        <p className="text-sm leading-relaxed font-raj mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>{project.desc}</p>
        <Link to="/contact" className="text-xs tracking-widest uppercase font-orb flex items-center gap-2 group-hover:gap-4 transition-all"
          style={{ color: "#00f5ff" }}>
          View Work <span>→</span>
        </Link>
      </div>
    </div>
  );
}
