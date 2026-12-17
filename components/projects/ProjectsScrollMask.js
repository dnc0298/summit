"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const ProjectsScrollProgressContext = createContext(null);
const MASK_SETTLE_PROGRESS = 0.84;
const MASK_FEATHER = 14;
const CONTENT_READY_RADIUS = 100 + MASK_FEATHER;
const MASK_ZOOM = 1.14;
const ORIGINAL_SECTION_HEIGHT_VH = 270;
const STICKY_VIEWPORT_HEIGHT_VH = 100;
const ORIGINAL_SCROLL_RUNWAY_VH =
  ORIGINAL_SECTION_HEIGHT_VH - STICKY_VIEWPORT_HEIGHT_VH;
const MASK_SCROLL_DISTANCE_VH =
  ORIGINAL_SCROLL_RUNWAY_VH * MASK_SETTLE_PROGRESS;
const HANDOFF_SCROLL_DISTANCE_VH = 18;
const CAROUSEL_SCROLL_DISTANCE_VH = ORIGINAL_SCROLL_RUNWAY_VH;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function useProjectsScrollProgress() {
  return useContext(ProjectsScrollProgressContext);
}

export default function ProjectsScrollMask({ children }) {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const motionReduced = reduceMotion === true;
  const maskScrollDistance = motionReduced ? 0 : MASK_SCROLL_DISTANCE_VH;
  const handoffScrollDistance = motionReduced ? 0 : HANDOFF_SCROLL_DISTANCE_VH;
  const totalScrollDistance =
    maskScrollDistance + handoffScrollDistance + CAROUSEL_SCROLL_DISTANCE_VH;
  const sectionHeight = STICKY_VIEWPORT_HEIGHT_VH + totalScrollDistance;
  const maskEndProgress = maskScrollDistance / totalScrollDistance;
  const navigationStartProgress =
    (maskScrollDistance + handoffScrollDistance) / totalScrollDistance;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const scrollToProgress = useCallback(
    (progress) => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = Math.max(0, section.offsetHeight - window.innerHeight);
      const targetProgress = clamp(progress, 0, 1);
      const navigationStart = scrollDistance * navigationStartProgress;
      const navigationDistance = scrollDistance - navigationStart;

      window.scrollTo({
        top: sectionTop + navigationStart + navigationDistance * targetProgress,
        behavior: motionReduced ? "auto" : "smooth",
      });
    },
    [motionReduced, navigationStartProgress]
  );

  // Only the scroll range after the mask and handoff is exposed to the carousel.
  const navigationProgress = useTransform(
    scrollYProgress,
    [navigationStartProgress, 1],
    [0, 1]
  );
  const contextValue = useMemo(
    () => ({ progress: navigationProgress, scrollToProgress }),
    [navigationProgress, scrollToProgress]
  );

  // Map the reveal stage to the same physical scroll distance as before so the
  // mask keeps its current appearance and speed while the carousel stays at 0.
  const revealProgress = useTransform(
    scrollYProgress,
    [0, maskEndProgress || 1],
    [0, MASK_SETTLE_PROGRESS]
  );
  // Keep the reveal in lockstep with scroll; a lagging spring left the mask
  // partially closed over carousel images after fast scrolling from above.
  const maskProgress = revealProgress;
  const maskRadius = useTransform(maskProgress, [0, MASK_SETTLE_PROGRESS], [0, 150]);
  const initialReady = motionReduced || maskRadius.get() >= CONTENT_READY_RADIUS;
  const readyRef = useRef(initialReady);
  const [isReady, setIsReady] = useState(initialReady);
  const irisMask = useTransform(maskRadius, (radius) => {
    if (radius <= MASK_FEATHER) {
      return "radial-gradient(circle at 50% 50%, transparent 0%, transparent 100%)";
    }

    return `radial-gradient(circle at 50% 50%, #000 0%, #000 ${radius - MASK_FEATHER}%, transparent ${radius}%)`;
  });
  // Mobile browsers often repaint the full masked layer while scrolling. Drive
  // a simple circular clip there instead; keep the feathered mask on desktop.
  const mobileRevealClip = useTransform(
    maskRadius,
    (radius) => `circle(${radius}% at 50% 50%)`
  );
  // Snap the completed reveal to exact values. Fractional scale/opacity on a
  // sticky ancestor can leave Chromium compositing the 3D cards with text.
  const contentOpacity = useTransform(maskProgress, (value) =>
    value >= MASK_SETTLE_PROGRESS - 0.001 ? 1 : clamp(value / MASK_SETTLE_PROGRESS, 0, 1)
  );
  // Keep the zoom in sync with scroll so fast entry from above cannot leave
  // carousel images scaled and clipped after the reveal has settled.
  const contentScale = useTransform(revealProgress, (value) =>
    value >= MASK_SETTLE_PROGRESS - 0.001 ? 1 : MASK_ZOOM - (MASK_ZOOM - 1) * clamp(value / MASK_SETTLE_PROGRESS, 0, 1)
  );


  useMotionValueEvent(maskRadius, "change", (radius) => {
    const nextReady = motionReduced || radius >= CONTENT_READY_RADIUS;
    if (nextReady === readyRef.current) return;

    readyRef.current = nextReady;
    setIsReady(nextReady);
  });

  const contentReady = isReady || motionReduced;

  return (
    <ProjectsScrollProgressContext.Provider value={contextValue}>
      <div
        id="proiecte"
        data-transition-reveal-vh={maskScrollDistance}
        ref={sectionRef}
        style={{ height: `${sectionHeight}svh` }}
        className="relative w-full bg-white"
      >
        <div className="projects-scroll-sticky sticky top-0 h-[100svh] min-h-0 w-full overflow-hidden bg-white md:min-h-[640px]">
          <motion.div
            aria-hidden={!contentReady}
            inert={!contentReady}
            style={{
              maskImage: contentReady ? "none" : irisMask,
              WebkitMaskImage: contentReady ? "none" : irisMask,
              "--mobile-reveal-clip": contentReady ? "none" : mobileRevealClip,
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
            className="projects-scroll-reveal absolute inset-0 bg-black"
          >
            <motion.div
              style={{
                opacity: motionReduced ? 1 : contentOpacity,
                scale: motionReduced ? 1 : contentScale,
              }}
              className="absolute inset-0"
            >
              {children}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </ProjectsScrollProgressContext.Provider>
  );
}

