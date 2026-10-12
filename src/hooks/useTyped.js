import { useEffect, useState } from "react";

export function useTyped(phrases, { typeSpeed = 100, deleteSpeed = 60, pause = 1800, pauseEmpty = 300 } = {}) {
  const [text, setText] = useState("");

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false;
    let timer;

    function tick() {
      const word = phrases[pi];
      if (deleting) {
        ci--;
        setText(word.substring(0, ci));
        if (ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; timer = setTimeout(tick, pauseEmpty); return; }
        timer = setTimeout(tick, deleteSpeed);
      } else {
        ci++;
        setText(word.substring(0, ci));
        if (ci > word.length) { deleting = true; timer = setTimeout(tick, pause); return; }
        timer = setTimeout(tick, typeSpeed);
      }
    }

    timer = setTimeout(tick, typeSpeed);
    return () => clearTimeout(timer);
  }, [phrases, typeSpeed, deleteSpeed, pause, pauseEmpty]);

  return text;
}
