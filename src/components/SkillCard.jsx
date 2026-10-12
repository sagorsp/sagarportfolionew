import { useSkillBarReveal } from "../hooks/useScrollReveal";

const colorMap = {
  cyan: { dot: "#00f5ff", tag: "rgba(0,245,255,0.08)", tagBorder: "rgba(0,245,255,0.2)", tagText: "#00f5ff", bar: "linear-gradient(90deg,#00f5ff,#b347ff)", pct: "#00f5ff" },
  purple: { dot: "#b347ff", tag: "rgba(179,71,255,0.08)", tagBorder: "rgba(179,71,255,0.2)", tagText: "#b347ff", bar: "linear-gradient(90deg,#b347ff,#ff2d9b)", pct: "#b347ff" },
  pink: { dot: "#ff2d9b", tag: "rgba(255,45,155,0.08)", tagBorder: "rgba(255,45,155,0.2)", tagText: "#ff2d9b", bar: "linear-gradient(90deg,#ff2d9b,#b347ff)", pct: "#ff2d9b" },
};

export default function SkillCard({ skill, delay = 0 }) {
  const ref = useSkillBarReveal();
  const c = colorMap[skill.color] || colorMap.cyan;

  return (
    <div ref={ref} className="dark-card p-8 reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="flex items-center gap-5 mb-6">
        <div className="w-14 h-14 rounded-sm flex items-center justify-center text-3xl shrink-0 text-3xl"
          style={{ background: c.tag, border: `1px solid ${c.tagBorder}` }}>
          {skill.icon}
        </div>
        <div>
          <h3 className="font-orb text-sm font-bold" style={{ color: "rgba(232,244,255,0.9)" }}>{skill.name}</h3>
          <p className="text-xs tracking-widest uppercase mt-1 font-raj" style={{ color: c.pct }}>{skill.level}% Proficiency</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed font-raj mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>{skill.desc}</p>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" data-width={skill.level} style={{ background: c.bar }} />
      </div>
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
