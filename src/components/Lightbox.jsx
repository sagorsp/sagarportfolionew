import { useCallback, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

// Full-screen viewer. `slides` = [{ project, src }]; src may be null (shows the project's emoji instead).
export default function Lightbox({ slides, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const total = slides.length;
  const slide = slides[index];

  const go = useCallback((d) => onChange((index + d + total) % total), [index, total, onChange]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = dialogRef.current && dialogRef.current.querySelector("button");
    if (first) first.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  if (!slide) return null;
  const { project: p, src } = slide;

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      ref={dialogRef}
      onClick={onClose}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
        <button className="lb-btn lb-close" onClick={onClose} aria-label="Close"><FiX /></button>
        <div className="lb-stage">
          {src ? <img src={src} alt={p.title} /> : <div className="lb-emoji" aria-hidden="true">{p.Icon ? <p.Icon /> : p.emoji}</div>}
        </div>
        <div className="lb-caption">
          <h3>{p.title}</h3>
          <small>{p.tags.join(" · ")}</small>
          <p>{p.desc}</p>
        </div>
        {total > 1 && (
          <>
            <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous"><FiChevronLeft /></button>
            <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next"><FiChevronRight /></button>
            <div className="lb-count" aria-live="polite">{index + 1} / {total}</div>
          </>
        )}
      </div>
    </div>
  );
}
