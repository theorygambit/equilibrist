import { useEffect, useRef, useState } from "react";
import { HeroRenderer } from "../hero/HeroRenderer";

/**
 * The home hero (from Gambit 13): a canvas that plays the story of the book on a 136 BPM clock. The title, the
 * hypergame levels and the synthetic theories are drawn by src/ui/hero/scene.ts; this component only owns the
 * element and the renderer's lifetime. Colours come from src/styles/tokens.css, read by HeroRenderer.
 *
 * The canvas is created inside the effect, not in JSX. A canvas that has already given out a WebGL context can never
 * give out a 2D one, and React in development mounts, unmounts and mounts again, so reusing one element made the
 * second mount throw "No canvas context". If a renderer still cannot start, a plain typographic hero is shown so the
 * page never breaks.
 */
export function Hero() {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    host.appendChild(cv);
    let r: HeroRenderer | null = null;
    try {
      r = new HeroRenderer(cv, host);
    } catch {
      cv.remove();
      setFailed(true);
    }
    return () => {
      r?.dispose();
      cv.remove();
    };
  }, []);
  return (
    <div className={`hero${failed ? " is-plain" : ""}`} ref={box}>
      <h1 className="sr">Equilibrist. A reading companion to game theory, with games to play on Theory Gambit.</h1>
      {failed && (
        <div className="hero-plain" aria-hidden="true">
          <span className="eyebrow">Equilibrist</span>
          <span className="display">
            Read it here. <em>Play</em> it there.
          </span>
        </div>
      )}
    </div>
  );
}
