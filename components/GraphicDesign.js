"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import AccordionGallery from "@/components/ui/AccordionGallery";
import FadeContent from "@/components/ui/FadeContent";
import { beginRouteTransition } from "@/lib/section-transition";
import { graphicProjects } from "@/lib/graphic-projects";

const projects = graphicProjects.map(({ id, title, image, imageAlt }) => ({
  id, label: title, image, alt: imageAlt,
  category: "Identitate vizuală · Logo design",
  href: `/proiecte#${id}`,
}));

export default function GraphicDesign() {
  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const syncToScroll = useCallback((value) => {
    const index = Math.min(projects.length - 1, Math.floor(Math.max(0, Math.min(1, value)) * projects.length));
    if (index === activeRef.current) return;
    activeRef.current = index;
    setActiveIndex(index);
  }, []);
  useMotionValueEvent(scrollYProgress, "change", syncToScroll);
  useEffect(() => { syncToScroll(scrollYProgress.get()); }, [scrollYProgress, syncToScroll]);

  const selectProject = useCallback((index) => {
    const section = sectionRef.current;
    if (!section) return;
    const bounded = Math.max(0, Math.min(projects.length - 1, index));
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    // The sticky stage owns its height, including short landscape screens.
    const stage = section.firstElementChild;
    const distance = Math.max(0, section.offsetHeight - stage.offsetHeight);
    window.scrollTo({ top: sectionTop + distance * (bounded + 0.5) / projects.length, behavior: reducedMotion ? "auto" : "smooth" });
  }, [reducedMotion]);

  const current = projects[activeIndex];
  return (
    <section id="graphic-design" ref={sectionRef} aria-labelledby="graphic-design-title" className="relative h-[280svh] bg-white text-black">
      <div className="sticky top-0 h-[100svh] min-h-[480px] overflow-hidden bg-white px-[5vw] pb-[4svh] pt-[max(14svh,6.5rem)] md:px-[4.5vw] md:pb-[6svh] md:pt-[max(16svh,8rem)] [@media(max-height:600px)_and_(orientation:landscape)]:min-h-[300px] [@media(max-height:600px)_and_(orientation:landscape)]:pb-4 [@media(max-height:600px)_and_(orientation:landscape)]:pt-[4.5rem]">
        <FadeContent effect="mist" duration={1.8} ease="power2.out" stagger={0.1} threshold={0.1} className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-6 md:gap-8 [@media(max-height:600px)_and_(orientation:landscape)]:gap-3">
        <header className="flex min-w-0 flex-col items-start gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
          <p className="order-1 whitespace-nowrap font-hybi text-[0.8rem] font-semibold tracking-[0.08em] text-black/90 sm:text-sm md:order-2 md:mb-[1.2rem] md:text-base lg:text-lg">[ BRAND IDENTITY ]</p>
          <h2 id="graphic-design-title" className="order-2 max-w-full font-hybi text-[clamp(2.2rem,5.2vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.005em] md:order-1 md:whitespace-nowrap">GRAPHIC DESIGN.</h2>
        </header>

        <div className="min-h-0 min-w-0">
          <AccordionGallery items={projects} activeIndex={activeIndex} onSelect={selectProject} onOpen={(event, item) => beginRouteTransition(event, item.href, { returnSection: "graphic-design" })} />
        </div>

        <div className="flex min-w-0 items-center justify-between gap-4 border-t border-black/25 pt-4 font-hybi [@media(max-height:600px)_and_(orientation:landscape)]:pt-2">
          <div id="graphic-design-caption" aria-live="polite" aria-atomic="true" className="min-w-0">
            <p className="text-[clamp(1rem,1.6vw,1.75rem)] leading-tight">
              {String(activeIndex + 1).padStart(2, "0")} — <Link href={current.href} onClick={(event) => beginRouteTransition(event, current.href, { returnSection: "graphic-design" })} className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">{current.label} <span aria-hidden="true" className="text-[0.6em] text-black/55">↗</span></Link>
            </p>
            <p className="mt-1 text-[clamp(0.7rem,1.05vw,1.1rem)] leading-snug text-black/55 [@media(max-height:600px)_and_(orientation:landscape)]:hidden">{current.category}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <div className="flex items-center gap-3 md:gap-6">
            <span className="text-xs tabular-nums text-black/60 md:text-sm">{String(activeIndex + 1).padStart(2, "0")} / 03</span>
            <div className="flex gap-1.5 md:gap-2" role="group" aria-label="Selectează proiectul de graphic design">
              {projects.map((project, index) => <button key={project.id} type="button" onClick={() => selectProject(index)} aria-label={`Selectează ${project.label}`} aria-pressed={activeIndex === index} className="flex h-8 w-5 cursor-pointer items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-black md:w-10">
                <span aria-hidden="true" className={`h-[3px] w-full rounded-full transition-colors motion-reduce:transition-none ${activeIndex === index ? "bg-black" : "bg-black/20"}`} />
              </button>)}
            </div>
            <span aria-hidden="true" className="hidden text-xl text-black/60 sm:block">↓</span>
            </div>
            <Link
              href={projects[0].href}
              onClick={(event) => beginRouteTransition(event, projects[0].href, { returnSection: "graphic-design" })}
              className="whitespace-nowrap text-[clamp(0.7rem,0.95vw,1rem)] underline underline-offset-4 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              TOATE PROIECTELE <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        </FadeContent>
      </div>
    </section>
  );
}
