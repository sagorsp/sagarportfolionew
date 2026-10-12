import { useScrollReveal } from "../hooks/useScrollReveal";

const dotColors = {
  cyan: { dot: "#00f5ff", shadow: "rgba(0,245,255,0.5)", ring: "rgba(0,245,255,0.15)", border: "rgba(0,245,255,0.25)", period: "#00f5ff", role: "rgba(255,255,255,0.5)", badge: "rgba(0,245,255,0.05)", badgeBorder: "rgba(0,245,255,0.25)", badgeText: "rgba(0,245,255,0.8)", tagBg: "rgba(0,245,255,0.05)", tagBorder: "rgba(0,245,255,0.12)", tagText: "rgba(0,245,255,0.6)" },
  purple: { dot: "#b347ff", shadow: "rgba(179,71,255,0.5)", ring: "rgba(179,71,255,0.15)", border: "rgba(179,71,255,0.25)", period: "#b347ff", role: "rgba(255,255,255,0.5)", badge: "rgba(179,71,255,0.05)", badgeBorder: "rgba(179,71,255,0.25)", badgeText: "rgba(179,71,255,0.8)", tagBg: "rgba(179,71,255,0.05)", tagBorder: "rgba(179,71,255,0.15)", tagText: "rgba(179,71,255,0.6)" },
  pink: { dot: "#ff2d9b", shadow: "rgba(255,45,155,0.5)", ring: "rgba(255,45,155,0.15)", border: "rgba(255,45,155,0.25)", period: "#ff2d9b", role: "rgba(255,255,255,0.5)", badge: "rgba(255,45,155,0.05)", badgeBorder: "rgba(255,45,155,0.25)", badgeText: "rgba(255,45,155,0.8)", tagBg: "rgba(255,45,155,0.05)", tagBorder: "rgba(255,45,155,0.15)", tagText: "rgba(255,45,155,0.6)" },
  muted: { dot: "rgba(255,255,255,0.3)", shadow: "rgba(255,255,255,0)", ring: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.08)", period: "rgba(255,255,255,0.3)", role: "rgba(255,255,255,0.35)", badge: "rgba(255,255,255,0.03)", badgeBorder: "rgba(255,255,255,0.12)", badgeText: "rgba(255,255,255,0.3)", tagBg: "rgba(255,255,255,0.02)", tagBorder: "rgba(255,255,255,0.08)", tagText: "rgba(255,255,255,0.25)" },
};

export default function TimelineItem({ item, delay = 0 }) {
  const ref = useScrollReveal();
  const c = dotColors[item.color] || dotColors.cyan;

  return (
    <div ref={ref} className="reveal mb-14 relative" style={{ transitionDelay: `${delay}s` }}>
      {/* Dot */}
      <div className="timeline-dot" style={{ background: c.dot, boxShadow: `0 0 0 4px ${c.ring}, 0 0 20px ${c.shadow}` }} />

      {/* Card */}
      <div className="bg-[#080f1a] border rounded-sm p-8 border-l-2 transition-all duration-300 hover:border-l-[3px]"
        style={{ borderColor: "rgba(255,255,255,0.05)", borderLeftColor: c.border }}>

        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <div className="font-orb text-xs tracking-widest mb-2" style={{ color: c.period }}>{item.period}</div>
            <h3 className="font-orb text-xl font-bold mb-1" style={{ color: "rgba(232,244,255,0.95)" }}>{item.company}</h3>
            <p className="font-raj text-base font-semibold tracking-wide" style={{ color: item.current ? "#b347ff" : c.role }}>{item.role}</p>
          </div>
          {item.current ? (
            <div className="neon-badge text-xs shrink-0">
              <span className="badge-dot" />
              Current Role
            </div>
          ) : (
            <span className="text-xs border rounded-sm px-4 py-1.5 font-orb tracking-widest shrink-0"
              style={{ background: c.badge, borderColor: c.badgeBorder, color: c.badgeText }}>
              {item.duration}
            </span>
          )}
        </div>

        <p className="font-raj text-base leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>{item.desc}</p>

        <div className="flex flex-wrap gap-2">
          {item.tags.map(t => (
            <span key={t} className="text-xs px-3 py-1 rounded-sm font-raj border"
              style={{ background: c.tagBg, borderColor: c.tagBorder, color: c.tagText }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
