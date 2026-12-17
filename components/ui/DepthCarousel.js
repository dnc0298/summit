"use client";

import { useCallback, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { animate, useMotionValue, useReducedMotion } from "motion/react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Adapted from the supplied React Bits DepthCarousel. Navigation is controlled
// by the page's scroll state; Motion replaces GSAP to reuse the existing runtime.
// No wheel capture, autoplay or wrapping: the page owns the scroll position.
export default function DepthCarousel({
  items,
  activeIndex = 0,
  onSelect,
  onOpen,
  showIndicators = true,
  imageSizes = "(max-width: 767px) 25vw, 300px",
  cardWidth = 300,
  cardHeight = 380,
  depth = 220,
  spread = 90,
  tilt = 22,
  perspective = 1400,
  visibleCards = 2,
  falloff = 0.2,
  blur = 6,
  duration = 700,
  className = "",
}) {
  const rootRef = useRef(null);
  const cardsRef = useRef([]);
  const overlaysRef = useRef([]);
  const scaleRef = useRef(1);
  const spreadRef = useRef(spread);
  const position = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const focusedIndex = clamp(activeIndex, 0, Math.max(0, items.length - 1));

  const layout = useCallback((value) => {
    const boundedPosition = clamp(value, 0, Math.max(0, items.length - 1));
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const distance = index - boundedPosition;
      const back = Math.max(0, distance);
      const opacity = Math.abs(distance) > visibleCards + 0.5 ? 0 : distance < 0 ? Math.max(0, 1 + distance) : 1;
      card.style.transform = `translate(-50%, -50%) scale(${scaleRef.current}) translateX(${spreadRef.current * distance}px) translateZ(${-depth * distance}px) rotateY(${tilt * clamp(distance, 0, 1)}deg)`;
      card.style.opacity = String(opacity);
      card.style.visibility = opacity <= 0.001 ? "hidden" : "visible";
      card.style.filter = `brightness(${Math.max(0.15, 1 - back * falloff)}) blur(${Math.min(blur, back / Math.max(1, visibleCards) * blur)}px)`;
      card.style.zIndex = String(Math.round(2000 - distance * 20));
      card.style.pointerEvents = opacity > 0.05 ? "auto" : "none";
      if (overlaysRef.current[index]) overlaysRef.current[index].style.opacity = String(clamp(back * falloff * 1.25, 0, 0.86));
    });
  }, [items.length, visibleCards, depth, tilt, falloff, blur]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = (width, height) => {
      spreadRef.current = Math.min(Math.abs(spread), width * 0.3) * Math.sign(spread);
      scaleRef.current = Math.max(0.01, Math.min(width / (cardWidth + Math.abs(spreadRef.current) * 0.65 + 24), height / (cardHeight + 24), 1));
      layout(position.get());
    };
    measure(root.clientWidth, root.clientHeight);
    const resize = new ResizeObserver(([entry]) => measure(entry.contentRect.width, entry.contentRect.height));
    resize.observe(root);
    const unsubscribe = position.on("change", layout);
    return () => { resize.disconnect(); unsubscribe(); };
  }, [cardWidth, cardHeight, spread, layout, position]);

  useLayoutEffect(() => {
    const animation = animate(position, focusedIndex, {
      duration: reducedMotion ? 0 : duration / 1000,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => animation.stop();
  }, [focusedIndex, reducedMotion, duration, position]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carusel"
      aria-label="Proiecte în perspectivă"
      tabIndex={0}
      onKeyDown={(event) => {
        const target = event.key === "ArrowLeft" ? focusedIndex - 1
          : event.key === "ArrowRight" ? focusedIndex + 1
          : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
        if (target === null) return;
        event.preventDefault();
        onSelect?.(clamp(target, 0, items.length - 1));
      }}
      className={`depth-carousel relative isolate h-full w-full touch-pan-y select-none rounded-xl outline-none [contain:layout_paint] [perspective:1400px] [perspective-origin:50%_50%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60 ${className}`}
      style={{ perspective }}
      data-loop="false"
    >
      <div className="absolute inset-0 [transform-style:preserve-3d]">
        {items.map((item, index) => (
          <button
            key={item.id || item.image}
            ref={(element) => { cardsRef.current[index] = element; }}
            type="button"
            aria-label={`${focusedIndex === index && onOpen ? "Vezi studiul de caz:" : "Selectează proiectul"} ${item.title || item.alt || index + 1}`}
            aria-pressed={focusedIndex === index}
            aria-controls="project-featured-content"
            aria-hidden={index < focusedIndex || undefined}
            tabIndex={index < focusedIndex ? -1 : 0}
            onClick={(event) => focusedIndex === index && onOpen ? onOpen(event, item) : onSelect?.(index)}
            className="absolute left-1/2 top-1/2 cursor-pointer overflow-hidden rounded-[18px] border border-white/25 bg-[#0b0d12] [backface-visibility:hidden] [transform:translate(-50%,-50%)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65),0_8px_20px_-10px_rgba(0,0,0,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ width: cardWidth, height: cardHeight, opacity: index === 0 ? 1 : 0 }}
          >
            <Image src={item.image} alt={item.imageAlt || item.alt || ""} fill sizes={imageSizes} className="pointer-events-none object-cover" draggable={false} />
            <span ref={(element) => { overlaysRef.current[index] = element; }} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#05060a] opacity-0 mix-blend-multiply" />
          </button>
        ))}
      </div>
      {showIndicators && <div className="absolute inset-x-0 bottom-0 z-[3000] flex justify-center gap-2" role="group" aria-label="Alege proiectul">
        {items.map((item, index) => (
          <button
            key={item.id || item.image}
            type="button"
            aria-label={`Afișează proiectul ${item.title || item.alt || index + 1}`}
            aria-pressed={focusedIndex === index}
            onClick={() => onSelect?.(index)}
            className="grid size-5 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
          >
            <span aria-hidden="true" className={`block size-1.5 rounded-full transition-opacity ${focusedIndex === index ? "bg-white opacity-100" : "bg-white opacity-35"}`} />
          </button>
        ))}
      </div>}
    </div>
  );
}
