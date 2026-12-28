"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { BrainCircuit, Expand, Pause, Play, Sparkles } from "lucide-react";

const NeuralScene = dynamic(() => import("./neural-scene"), {
  ssr: false,
  loading: StaticGlobe,
});
const subscribeMotion = (cb: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", cb);
  return () => query.removeEventListener("change", cb);
};
const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function StaticGlobe() {
  return (
    <div className="static-globe" aria-hidden="true">
      <div />
      <div />
      <div />
      <span />
    </div>
  );
}

export function HeroVisual() {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const hidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px" },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const stopped = paused || reduced || hidden || !inView;
  return (
    <div
      className="hero-art"
      ref={host}
      role="group"
      aria-label="Interactive violet neural network globe representing connected data and ideas"
    >
      <div className="orbital-grid" aria-hidden="true" />
      <div className="art-coordinate coordinate-top" aria-hidden="true">
        FIG. 01 — CONNECTED INTELLIGENCE
      </div>
      <div className="scene-host">
        {reduced || failed ? (
          <StaticGlobe />
        ) : (
          <SceneBoundary
            fallback={<StaticGlobe />}
            onFailure={() => setFailed(true)}
          >
            <NeuralScene paused={stopped} onFailure={() => setFailed(true)} />
          </SceneBoundary>
        )}
      </div>
      <div className="floating-label label-top">
        <span className="label-icon">
          <BrainCircuit size={19} />
        </span>
        <div>
          <span className="tiny-label">THE MINDSET</span>
          <strong>Curiosity meets code.</strong>
        </div>
        <span className="live-dot" />
      </div>
      <div className="floating-label label-bottom">
        <span className="label-icon cyan">
          <Sparkles size={18} />
        </span>
        <div>
          <span className="tiny-label">THE POSSIBILITIES</span>
          <strong>From patterns to purpose.</strong>
        </div>
      </div>
      <div className="visual-bottom">
        <span>
          <Expand size={12} />{" "}
          {reduced || failed
            ? "A NETWORK OF POSSIBILITIES"
            : "MOVE YOUR CURSOR TO EXPLORE"}
        </span>
        {!reduced && !failed && (
          <button
            type="button"
            className="animation-toggle"
            aria-label={
              paused ? "Play globe animation" : "Pause globe animation"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </div>
  );
}
