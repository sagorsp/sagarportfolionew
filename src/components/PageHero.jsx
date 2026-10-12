export default function PageHero({ label, title, highlight, subtitle, orbColor = "rgba(0,245,255,0.1)" }) {
  return (
    <div className="relative z-10 pt-36 pb-16 px-6 text-center overflow-hidden">
      <div
        className="orb w-96 h-96 -top-20 left-1/2 -translate-x-1/2"
        style={{ background: `radial-gradient(circle, ${orbColor}, transparent 70%)` }}
      />
      <div className="section-label justify-center mb-4">{label}</div>
      <h1 className="font-orb font-black" style={{ fontSize: "clamp(42px,8vw,88px)" }}>
        {title} <span className="grad-text">{highlight}</span>
      </h1>
      {subtitle && (
        <p className="mt-6 max-w-lg mx-auto font-raj text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
