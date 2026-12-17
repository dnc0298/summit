"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";

// React Bits AccordionGallery, adapted from the supplied source: the same GSAP
// flex-grow, tilt, media drift, grayscale and staggered caption animations.
// The parent supplies selection from page scroll instead of a separate hover state.
export default function AccordionGallery({
  items,
  activeIndex = 0,
  onSelect,
  onOpen,
  expandRatio = 0.58,
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  grayscale = true,
  className = "",
}) {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const firstRunRef = useRef(true);
  const reducedMotion = useReducedMotion();
  const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
  const grow = items.length > 1 ? ratio * (items.length - 1) / (1 - ratio) : 1;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let timeline;
    let previousWidth = -1;
    let previousHeight = -1;

    const applyLayout = (animate) => {
      // Geometry is read together, once per selection or resize, never per frame.
      const vertical = getComputedStyle(root).flexDirection === "column";
      const width = root.clientWidth;
      const height = root.clientHeight;
      const gap = parseFloat(getComputedStyle(root).gap) || 10;
      const usable = Math.max((vertical ? height : width) - gap * (items.length - 1), 120);
      const mediaSize = Math.max(140, usable * ratio * 1.22);
      root.style.setProperty("--ag-media-size", `${mediaSize}px`);
      previousWidth = width;
      previousHeight = height;
      timeline?.kill();
      const time = animate && !reducedMotion ? duration : 0;
      timeline = gsap.timeline();

      panelRefs.current.forEach((panel, index) => {
        if (!panel) return;
        const selected = index === activeIndex;
        const rotation = selected || reducedMotion ? 0 : index < activeIndex ? tilt : -tilt;
        timeline.to(panel, {
          flexGrow: selected ? grow : 1,
          rotateX: vertical ? -rotation : 0,
          rotateY: vertical ? 0 : rotation,
          "--ag-dim": selected ? 0 : 0.35,
          duration: time, ease,
        }, 0);

        const drift = Math.max(-1.5, Math.min(1.5, activeIndex - index));
        const shift = selected || reducedMotion ? 0 : drift * parallax * mediaSize * 0.06;
        timeline.to(mediaRefs.current[index], {
          xPercent: -50, yPercent: -50,
          x: vertical ? 0 : shift,
          y: vertical ? shift : 0,
          "--ag-gray": grayscale && !selected ? 1 : 0,
          duration: time, ease,
        }, 0);
        timeline.to([barRefs.current[index], textRefs.current[index]], {
          opacity: selected ? 1 : 0,
          x: selected ? 0 : -14,
          duration: selected ? time : time * 0.6,
          ease, stagger: selected && !reducedMotion ? stagger : 0,
        }, 0);
      });
    };

    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
    const resize = new ResizeObserver(() => {
      if (root.clientWidth !== previousWidth || root.clientHeight !== previousHeight) applyLayout(false);
    });
    resize.observe(root);
    return () => { resize.disconnect(); timeline?.kill(); };
  }, [activeIndex, items.length, ratio, grow, duration, ease, parallax, tilt, stagger, grayscale, reducedMotion]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Galerie acordeon Graphic Design"
      className={`accordion-gallery flex h-full min-h-0 w-full max-w-full gap-2 [perspective:1400px] [perspective-origin:50%_50%] min-[521px]:gap-[10px] [@media(max-width:900px)_and_(orientation:portrait)]:flex-col [@media(max-height:600px)_and_(orientation:landscape)]:flex-row ${className}`}
    >
      {items.map((item, index) => {
        const selected = index === activeIndex;
        const Panel = item.href ? Link : "button";
        return (
          <Panel
            key={item.id}
            ref={(element) => { panelRefs.current[index] = element; }}
            href={item.href}
            type={item.href ? undefined : "button"}
            aria-label={`${item.href ? "Vezi proiectul" : "Afișează"} ${item.label}`}
            aria-pressed={item.href ? undefined : selected}
            data-active={selected}
            aria-controls="graphic-design-caption"
            onClick={(event) => item.href ? onOpen?.(event, item) : onSelect?.(index)}
            onKeyDown={(event) => {
              const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? index + 1
                : event.key === "ArrowLeft" || event.key === "ArrowUp" ? index - 1
                  : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
              if (next === null) return;
              event.preventDefault();
              const bounded = Math.max(0, Math.min(items.length - 1, next));
              panelRefs.current[bounded]?.focus({ preventScroll: true });
              onSelect?.(bounded);
            }}
            className="relative block min-h-0 min-w-0 basis-0 shrink cursor-pointer overflow-hidden rounded-2xl bg-[#0a0713] text-left outline-none [transform-style:preserve-3d] [transform-origin:center_center] [-webkit-tap-highlight-color:transparent] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 motion-safe:will-change-[flex-grow,transform]"
            style={{ flexGrow: index === 0 ? grow : 1, "--ag-dim": index === 0 ? 0 : 0.35 }}
          >
            <span className="absolute inset-0 overflow-hidden rounded-[inherit]">
              <span
                ref={(element) => { mediaRefs.current[index] = element; }}
                className="absolute left-1/2 top-1/2 h-full w-[var(--ag-media-size,70vw)] [filter:grayscale(var(--ag-gray))] motion-safe:will-change-[transform,filter] [@media(max-width:900px)_and_(orientation:portrait)]:h-[var(--ag-media-size,70vw)] [@media(max-width:900px)_and_(orientation:portrait)]:w-full [@media(max-height:600px)_and_(orientation:landscape)]:h-full [@media(max-height:600px)_and_(orientation:landscape)]:w-[var(--ag-media-size,70vw)]"
                style={{ transform: "translate(-50%, -50%)", "--ag-gray": grayscale && index !== 0 ? 1 : 0 }}
              >
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 100vw, 75vw" draggable={false} className="pointer-events-none select-none object-cover" />
              </span>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,11,12,0.78)_100%)]" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0b0b0c] opacity-[var(--ag-dim)]" />
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-4 z-[2] flex items-center gap-3 md:inset-x-5 md:bottom-5">
              <span ref={(element) => { barRefs.current[index] = element; }} className="h-[26px] w-[3px] shrink-0 rounded-[3px] bg-white opacity-0 shadow-[0_0_12px_rgba(255,255,255,0.6)]" />
              <span ref={(element) => { textRefs.current[index] = element; }} className="overflow-hidden text-ellipsis whitespace-nowrap font-hybi text-[clamp(1rem,1.4vw,1.4rem)] font-semibold tracking-[0.01em] text-white opacity-0 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]">{item.label}</span>
            </span>
          </Panel>
        );
      })}
    </div>
  );
}
