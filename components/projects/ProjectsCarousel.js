"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useProjectsScrollProgress } from "@/components/projects/ProjectsScrollMask";
import { beginRouteTransition } from "@/lib/section-transition";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ProjectsCarousel({ projects }) {
  const { progress: scrollProgress, scrollToProgress } = useProjectsScrollProgress();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null);
  const categoriesRef = useRef(null);
  const thumbnailCarouselRef = useRef(null);
  const allProjectsRef = useRef(null);
  const activeIndexRef = useRef(0);
  const thumbnailX = useMotionValue(0);
  const animatedThumbnailX = useSpring(thumbnailX, {
    stiffness: 500,
    damping: 45,
    mass: 0.45,
  });
  const thumbnailTrackRef = useRef(null);
  const thumbnailStepRef = useRef(0);
  const progressOffset = useTransform(scrollProgress, [0, 1], ["0%", "354.5%"]);

  const syncToScroll = useCallback(
    (progress) => {
      const normalizedProgress = Math.max(0, Math.min(1, progress));
      const step = thumbnailStepRef.current;
      const nextIndex = Math.min(
        projects.length - 1,
        Math.floor(normalizedProgress * projects.length + 0.06)
      );

      if (step > 0) thumbnailX.set(-step * nextIndex);
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    },
    [projects.length, thumbnailX]
  );

  useMotionValueEvent(scrollProgress, "change", syncToScroll);

  useEffect(() => {
    syncToScroll(scrollProgress.get());
  }, [scrollProgress, syncToScroll]);

  useIsomorphicLayoutEffect(() => {
    const track = thumbnailTrackRef.current;
    if (!track || track.children.length < 2) return;

    const measureStep = () => {
      const first = track.children[0];
      const second = track.children[1];
      if (!first || !second) return;

      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (!Number.isFinite(step) || step <= 0) return;
      thumbnailStepRef.current = step;

      thumbnailX.set(-step * activeIndexRef.current);
    };

    measureStep();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measureStep);
    observer?.observe(track);

    return () => observer?.disconnect();
  }, [projects.length, scrollProgress, thumbnailX]);

  const selectProject = useCallback(
    (index) => {
      scrollToProgress((index + 0.5) / projects.length);
    },
    [projects.length, scrollToProgress]
  );

  useIsomorphicLayoutEffect(() => {
    const updateAllProjectsPosition = () => {
      const content = contentRef.current;
      const categories = categoriesRef.current;
      const carousel = thumbnailCarouselRef.current;
      const allProjects = allProjectsRef.current;
      if (!content || !categories || !carousel || !allProjects) return;

      const contentRect = content.getBoundingClientRect();
      const scale = contentRect.height / content.clientHeight || 1;
      const categoriesBottom =
        (categories.getBoundingClientRect().bottom - contentRect.top) / scale;
      const carouselTop =
        (carousel.getBoundingClientRect().top - contentRect.top) / scale;
      const midpoint = (categoriesBottom + carouselTop) / 2;
      allProjects.style.top = `${midpoint - allProjects.offsetHeight / 2}px`;
    };

    updateAllProjectsPosition();
    let updateFrame = null;
    let onScreen = false;
    const schedulePositionUpdate = () => {
      if (!onScreen || updateFrame !== null) return;
      updateFrame = window.requestAnimationFrame(() => {
        updateFrame = null;
        updateAllProjectsPosition();
      });
    };
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) schedulePositionUpdate();
    });
    if (contentRef.current) visibility.observe(contentRef.current);
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(schedulePositionUpdate);
    [
      contentRef.current,
      categoriesRef.current,
      thumbnailCarouselRef.current,
      allProjectsRef.current,
    ]
      .filter(Boolean)
      .forEach((element) => observer?.observe(element));
    window.addEventListener("resize", schedulePositionUpdate);
    window.addEventListener("scroll", schedulePositionUpdate, { passive: true });

    return () => {
      observer?.disconnect();
      visibility.disconnect();
      if (updateFrame !== null) window.cancelAnimationFrame(updateFrame);
      window.removeEventListener("resize", schedulePositionUpdate);
      window.removeEventListener("scroll", schedulePositionUpdate);
    };
  }, [activeIndex]);

  const activeProject = projects[activeIndex];
  const projectHref = `/proiecte#${activeProject.id}`;

  return (
    <div
      role="region"
      aria-label="Carusel proiecte selectate"
      id="project-featured-content"
      ref={contentRef}
      className="absolute inset-0 overflow-hidden"
    >
      <div className="projects-featured-card absolute inset-x-[5vw] top-[26svh] bottom-[17svh] sm:inset-x-[7vw] md:inset-x-[10vw] md:top-[28svh] md:bottom-[30svh] lg:left-1/2 lg:right-auto lg:w-[75vw] lg:max-w-[1525px] lg:-translate-x-1/2">
        <AnimatePresence mode="sync" initial={false}>
          <motion.article
            key={activeProject.id}
            aria-label={activeProject.title}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="projects-featured-article absolute inset-0 grid h-full min-h-0 grid-cols-1 content-start items-start gap-y-3 md:grid-cols-[auto_minmax(0,1fr)] md:content-normal md:gap-x-[clamp(2.5rem,5.5vw,7rem)] md:gap-y-0 md:h-[42svh]"
          >
            <Link
              href={projectHref}
              onClick={(event) => beginRouteTransition(event, projectHref)}
              aria-label={`Vezi studiul de caz: ${activeProject.title}`}
              className="projects-featured-image group relative mx-auto aspect-[3/4] w-[min(56vw,13rem,clamp(8rem,calc(55svh_-_14.5rem),13rem))] self-center overflow-hidden rounded-[1.15rem] bg-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-white sm:rounded-[1.5rem] md:mx-0 md:h-[38svh] md:w-[min(28.5svh,30vw)] md:aspect-auto md:self-center md:rounded-[1.8rem]"
            >
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 767px) 40vw, (max-width: 1279px) 25vw, 20vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                style={{ objectFit: "contain" }}
              />
              <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-black/75 font-hybi text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:bottom-4 md:right-4">
                ↗
              </span>
            </Link>

            <div className="projects-featured-info flex h-auto min-w-0 flex-col justify-start py-1 md:h-full md:justify-between md:py-2">
              <div className="projects-featured-details min-w-0">
                <div className="flex items-baseline gap-3 md:block">
                  <p className="shrink-0 font-hybi text-[clamp(1.5rem,3.2vw,3.75rem)] font-normal leading-none tracking-[-0.015em]">
                    {activeProject.number}
                  </p>
                  <h3 className="font-hybi text-[clamp(1.3rem,3.1vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.015em] md:mt-[2.7vh]">
                    <Link
                      href={projectHref}
                      onClick={(event) => beginRouteTransition(event, projectHref)}
                      className="group inline-flex items-baseline gap-[0.3em] transition-opacity hover:opacity-65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {activeProject.title}
                      <span aria-hidden="true" className="text-[0.55em] opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                    </Link>
                  </h3>
                </div>
                <p className="projects-featured-description mt-[1.8vh] max-w-[34rem] font-hybi text-[clamp(0.8rem,1.2vw,1.375rem)] leading-[1.35] tracking-[0.005em] text-white/85 md:mt-[2.6vh]">
                  {activeProject.description}
                </p>
              </div>

              <ul
                aria-label="Categorii"
                ref={categoriesRef}
                className="projects-featured-categories mt-3 flex max-w-[25rem] list-none flex-wrap gap-x-2 font-hybi text-[clamp(0.75rem,1vw,1.2rem)] leading-[1.35] tracking-[0.005em] text-white/50 md:mt-0 md:max-w-[32rem]"
              >
                {activeProject.categories.map((category, index) => (
                  <li key={category}>
                    {category}
                    {index < activeProject.categories.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div
        id="proiecte-lista"
        ref={thumbnailCarouselRef}
        className="projects-featured-thumbnails absolute bottom-[3svh] left-1/2 z-10 w-[calc(var(--thumbnail-width)_+_var(--thumbnail-width)_+_var(--thumbnail-width)_+_2.4vw)] -translate-x-1/2 overflow-hidden [--thumbnail-width:clamp(3.5rem,8vw,4.5rem)] md:bottom-[3.5svh] md:[--thumbnail-width:clamp(7rem,9.5vw,12rem)]"
      >
        <motion.div
          ref={thumbnailTrackRef}
          style={{ x: animatedThumbnailX }}
          className="flex w-max items-end gap-[1.2vw]"
        >
          <div
            aria-hidden="true"
            className="relative aspect-[3/4] w-[var(--thumbnail-width)] shrink-0"
          />
          {projects.map((project, projectIndex) => {
            const isActive = projectIndex === activeIndex;
            return (
              <motion.button
                key={project.id}
                type="button"
                aria-label={"Selectează proiectul " + project.title}
                aria-pressed={isActive}
                aria-controls="project-featured-content"
                onClick={() => selectProject(projectIndex)}
                animate={{ scale: isActive ? 1 : 0.97, opacity: isActive ? 0.95 : 0.55 }}
                whileHover={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
                transition={{
                  scale: { duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: reduceMotion ? 0 : 0.3 },
                }}
                className={
                  "relative block aspect-[3/4] w-[var(--thumbnail-width)] shrink-0 overflow-hidden rounded-[0.9rem] border md:rounded-[1.15rem] " +
                  (isActive
                    ? "border-white/50"
                    : "border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white")
                }
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 18vw, 14vw"
                  className="object-contain"
                  style={{ objectFit: "contain" }}
                />
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div
        ref={allProjectsRef}
        className="projects-featured-cta absolute right-[4.5vw] top-[70%] z-20 flex w-[clamp(8rem,15vw,18rem)] flex-col items-end gap-2"
      >
        <Link
          href="/proiecte"
          onClick={(event) => beginRouteTransition(event, "/proiecte")}
          className="whitespace-nowrap font-hybi text-[clamp(0.7rem,0.95vw,1.1rem)] leading-none tracking-[0.02em] text-white underline underline-offset-4 transition-opacity hover:opacity-60"
        >
          TOATE PROIECTELE <span aria-hidden="true">→</span>
        </Link>

        <div
          aria-hidden="true"
          className="relative h-px w-full overflow-hidden bg-white/35"
        >
          <motion.div
            style={{ x: progressOffset }}
            className="absolute inset-y-0 left-0 w-[22%] bg-white/80"
          />
        </div>
      </div>
    </div>
  );
}
