"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import DepthCarousel from "@/components/ui/DepthCarousel";
import { useProjectsScrollProgress } from "@/components/projects/ProjectsScrollMask";
import { beginRouteTransition } from "@/lib/section-transition";

export default function ProjectsCarousel({ projects }) {
  const { progress: scrollProgress, scrollToProgress } = useProjectsScrollProgress();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const progressScale = useTransform(scrollProgress, [0, 1], [0, 1]);

  const syncToScroll = useCallback((progress) => {
    const bounded = Math.max(0, Math.min(1, progress));
    const next = Math.min(projects.length - 1, Math.floor(bounded * projects.length + 0.06));
    if (next !== activeIndexRef.current) {
      activeIndexRef.current = next;
      setActiveIndex(next);
    }
  }, [projects.length]);

  useMotionValueEvent(scrollProgress, "change", syncToScroll);
  useEffect(() => { syncToScroll(scrollProgress.get()); }, [scrollProgress, syncToScroll]);

  const selectProject = useCallback((index) => {
    const bounded = Math.max(0, Math.min(projects.length - 1, index));
    scrollToProgress((bounded + 0.5) / projects.length);
  }, [projects.length, scrollToProgress]);

  const activeProject = projects[activeIndex];
  const projectHref = `/proiecte#${activeProject.id}`;

  return (
    <div
      role="region"
      aria-label="Carusel proiecte dezvoltare web"
      id="project-featured-content"
      className="projects-depth-layout absolute inset-x-[5vw] bottom-[4svh] top-[25svh] grid min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_auto_auto] gap-y-4 md:inset-x-[7vw] md:bottom-[8svh] md:top-[29svh] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)_auto] md:gap-x-[clamp(2rem,4vw,6rem)] md:gap-y-6 [@media(max-height:600px)_and_(orientation:landscape)]:top-[max(38svh,calc(6svh+7.5rem))] [@media(max-height:600px)_and_(orientation:landscape)]:bottom-[5svh] [@media(max-height:600px)_and_(orientation:landscape)]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] [@media(max-height:600px)_and_(orientation:landscape)]:grid-rows-[minmax(0,1fr)_auto] [@media(max-height:600px)_and_(orientation:landscape)]:gap-x-5 [@media(max-height:600px)_and_(orientation:landscape)]:gap-y-2"
    >
      <div className="relative min-h-0 min-w-0 md:row-span-2 [@media(max-height:600px)_and_(orientation:landscape)]:row-span-2">
        <DepthCarousel
          items={projects}
          activeIndex={activeIndex}
          onSelect={selectProject}
          onOpen={(event, item) => beginRouteTransition(event, `/proiecte#${item.id}`)}
          cardWidth={420}
          cardHeight={560}
          spread={180}
          visibleCards={2}
          showIndicators={false}
          imageSizes="(max-width: 767px) 65vw, 40vw"
        />
      </div>

      <div className="min-w-0 self-center md:col-start-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activeProject.id}
            aria-label={activeProject.title}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div className="flex items-baseline gap-3 md:block [@media(max-height:600px)_and_(orientation:landscape)]:flex">
              <p className="shrink-0 font-hybi text-[clamp(1.25rem,3vw,3rem)] leading-none text-white/70">{activeProject.number}</p>
              <h3 className="font-hybi text-[clamp(1.35rem,3.2vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em] md:mt-5 [@media(max-height:600px)_and_(orientation:landscape)]:mt-0">
                <Link
                  href={projectHref}
                  onClick={(event) => beginRouteTransition(event, projectHref)}
                  className="group inline-flex items-baseline gap-[0.3em] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {activeProject.title}<span aria-hidden="true" className="text-[0.55em] text-white/60">↗</span>
                </Link>
              </h3>
            </div>
            <p className="mt-3 max-w-[35rem] font-hybi text-[clamp(0.78rem,1.2vw,1.375rem)] leading-[1.4] text-white/85 md:mt-6 [@media(max-height:600px)]:text-[clamp(0.7rem,1.5vw,0.9rem)] [@media(max-height:600px)_and_(orientation:landscape)]:mt-2 [@media(max-height:600px)_and_(orientation:landscape)]:leading-[1.3]">{activeProject.description}</p>
            <ul aria-label="Categorii" className="mt-3 flex max-w-[35rem] list-none flex-wrap gap-x-2 font-hybi text-[clamp(0.7rem,1vw,1rem)] leading-[1.4] text-white/50 md:mt-6 [@media(max-height:600px)_and_(orientation:landscape)]:mt-2">
              {activeProject.categories.map((category, index) => <li key={category}>{category}{index < activeProject.categories.length - 1 ? "," : ""}</li>)}
            </ul>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="flex min-w-0 flex-col gap-3 border-t border-white/20 pt-3 md:col-start-2 md:pb-3 [@media(max-height:600px)_and_(orientation:landscape)]:col-start-2 [@media(max-height:600px)_and_(orientation:landscape)]:gap-1 [@media(max-height:600px)_and_(orientation:landscape)]:pt-2">
        <div className="flex items-center justify-between gap-5">
          <p aria-live="polite" className="font-hybi text-xs tabular-nums text-white/55">{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
          <Link href="/proiecte" onClick={(event) => beginRouteTransition(event, "/proiecte")} className="whitespace-nowrap font-hybi text-[clamp(0.7rem,0.95vw,1rem)] underline underline-offset-4 transition-opacity hover:opacity-60">TOATE PROIECTELE <span aria-hidden="true">↗</span></Link>
        </div>
        <div aria-hidden="true" className="h-px overflow-hidden bg-white/25">
          <motion.div style={{ scaleX: progressScale, transformOrigin: "0% 50%" }} className="h-full w-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}
