import { useEffect, useRef } from "react";

export function useCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const rx = useRef(0), ry = useRef(0);
  const mx = useRef(0), my = useRef(0);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const onMove = (e) => { mx.current = e.clientX; my.current = e.clientY; };
    document.addEventListener("mousemove", onMove);

    let raf;
    const animate = () => {
      cursor.style.left = mx.current + "px";
      cursor.style.top = my.current + "px";
      rx.current += (mx.current - rx.current) * 0.12;
      ry.current += (my.current - ry.current) * 0.12;
      ring.style.left = rx.current + "px";
      ring.style.top = ry.current + "px";
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => { cursor.classList.add("cursor-hover"); ring.classList.add("cursor-hover"); };
    const onLeave = () => { cursor.classList.remove("cursor-hover"); ring.classList.remove("cursor-hover"); };

    const targets = document.querySelectorAll("a, button, .dark-card, .project-card");
    targets.forEach(el => { el.addEventListener("mouseenter", onEnter); el.addEventListener("mouseleave", onLeave); });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      targets.forEach(el => { el.removeEventListener("mouseenter", onEnter); el.removeEventListener("mouseleave", onLeave); });
    };
  }, []);

  return { cursorRef, ringRef };
}
