"use client";

import { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const SilkCanvas = dynamic(() => import("./SilkCanvas"), { ssr: false });
const SplashCanvas = dynamic(() => import("./SplashCursorCanvas"), { ssr: false });

// Decorative graphics must never take down the content or navigation.
class GraphicsBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function GraphicsSurface({ effect, className = "", style, ...props }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const splash = effect === "splash";

  useEffect(() => {
    const surface = ref.current;
    const parent = surface?.parentElement;
    if (!parent) return;
    if (!("IntersectionObserver" in window)) return;
    const service = parent.matches(".services-card");
    const requiresInteraction = service || (splash && !props.intro);
    const target = parent.id === "hero"
      ? document.querySelector("[data-hero-viewport]") || parent
      : parent;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let engaged = false;
    const sync = () => setActive(visible && !document.hidden && !motion.matches && (!requiresInteraction || engaged));
    const enter = () => { engaged = true; sync(); };
    const leave = () => { if (service) { engaged = false; sync(); } };
    const focusOut = (event) => { if (!parent.contains(event.relatedTarget)) leave(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) engaged = false;
      sync();
    });
    observer.observe(target);
    parent.addEventListener("pointerenter", enter, { passive: true });
    parent.addEventListener("pointermove", enter, { passive: true });
    parent.addEventListener("touchstart", enter, { passive: true });
    parent.addEventListener("pointerleave", leave, { passive: true });
    parent.addEventListener("focusin", enter);
    parent.addEventListener("focusout", focusOut);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointermove", enter);
      parent.removeEventListener("touchstart", enter);
      parent.removeEventListener("pointerleave", leave);
      parent.removeEventListener("focusin", enter);
      parent.removeEventListener("focusout", focusOut);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [splash, props.intro]);

  const Engine = splash ? SplashCanvas : SilkCanvas;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-graphics-surface={effect}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${splash ? "" : "bg-black"} ${className}`}
      style={{
        ...(!splash && { backgroundImage: "radial-gradient(ellipse at 70% 70%, #080735 0%, #111116 45%, #090909 80%)" }),
        zIndex: props.zIndex,
        ...style,
      }}
    >
      {active ? <GraphicsBoundary><Engine {...props} contained={splash ? true : undefined} /></GraphicsBoundary> : null}
    </div>
  );
}
