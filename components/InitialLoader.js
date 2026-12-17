"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";


const PHOTOS = [
  "/loader/night-forest.webp",
  "/loader/alpine-lake.webp",
  "/loader/sunset.webp",
  "/loader/blood-moon.webp",
  "/loader/everest.webp",
  "/loader/city-dusk.webp",
];

const PROGRESS_DURATION_MS = 2200;
const FAILSAFE_MS = 6500;

export default function InitialLoader() {
  const [progress, setProgress] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);
  const [loadedPhotos, setLoadedPhotos] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [inFlight, setInFlight] = useState(false);
  const [flightTransform, setFlightTransform] = useState("");
  const photoCount = useRef(new Set());
  const logoRef = useRef(null);

  useEffect(() => {
    const startedAt = Date.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    const progressDuration = compact ? 900 : PROGRESS_DURATION_MS;
    const flightDuration = compact ? 600 : 900;
    const fadeDuration = compact ? 300 : 480;
    logoRef.current?.closest('[role="status"]')?.style.setProperty("--loader-flight", `${flightDuration}ms`);
    logoRef.current?.closest('[role="status"]')?.style.setProperty("--loader-fade", `${fadeDuration}ms`);
    let disposed = false;
    let resourcesReady = false;
    let completionStarted = false;
    let animationTimer = 0;
    let progressTimer = 0;
    let flightTimer = 0;
    let fadeTimer = 0;
    let failSafeTimer = 0;

    const beginFlight = () => {
      if (disposed) return;
      window.clearInterval(animationTimer);
      const loaderLogo = logoRef.current;
      const headerLogo = document.querySelector("[data-site-logo]");

      if (!reducedMotion && loaderLogo && headerLogo) {
        const from = loaderLogo.getBoundingClientRect();
        const to = headerLogo.getBoundingClientRect();
        setFlightTransform(
          `translate3d(${to.left - from.left}px, ${to.top - from.top}px, 0) scale(${to.width / from.width}, ${to.height / from.height})`
        );
        setInFlight(true);
        flightTimer = window.setTimeout(() => setLeaving(true), flightDuration);
        fadeTimer = window.setTimeout(() => setReady(true), flightDuration + fadeDuration);
        return;
      }

      setLeaving(true);
      fadeTimer = window.setTimeout(() => setReady(true), 50);
    };

    const completeWhenReady = () => {
      if (disposed || completionStarted || !(resourcesReady || photoCount.current.has(0))) return;
      if (Date.now() - startedAt < progressDuration) return;
      completionStarted = true;
      window.clearInterval(progressTimer);
      setProgress(100);
      flightTimer = window.setTimeout(beginFlight, compact ? 0 : 120);
    };

    if (!reducedMotion) {
      animationTimer = window.setInterval(() => {
        setActivePhoto((index) => (index + 1) % PHOTOS.length);
      }, 145);
    }

    progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const next = Math.min(95, Math.floor((elapsed / progressDuration) * 95));
      setProgress((current) => Math.max(current, next));
      completeWhenReady();
    }, 32);

    // The first displayed image is enough to start the handoff. Do not fetch
    // originals a second time or hold the page for unrelated below-fold assets.
    failSafeTimer = window.setTimeout(() => {
      resourcesReady = true;
      completeWhenReady();
    }, FAILSAFE_MS);

    return () => {
      disposed = true;
      window.clearInterval(animationTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(flightTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(failSafeTimer);
    };
  }, []);

  if (ready) return null;

  const markPhotoLoaded = (index) => {
    if (photoCount.current.has(index)) return;
    photoCount.current.add(index);
    setLoadedPhotos(photoCount.current.size);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] grid place-items-center overflow-hidden text-[#151515] [transition:background-color_var(--loader-flight,900ms)_cubic-bezier(0.76,0,0.24,1),opacity_var(--loader-fade,480ms)_cubic-bezier(0.22,1,0.36,1),visibility_var(--loader-fade,480ms)] motion-reduce:duration-[50ms] ${inFlight ? "bg-transparent" : "bg-white"} ${leaving ? "invisible pointer-events-none opacity-0" : "visible opacity-100"}`}
      role="status"
      aria-label="Se încarcă site-ul"
      aria-live="off"
      aria-busy="true"
    >
      <div className="flex -translate-y-[1.5vh] flex-col items-center gap-[clamp(16px,2.4vh,24px)]">
        <div
          ref={logoRef}
          className={`relative isolate aspect-[4196.39/3655.42] w-[min(390px,72vw)] [mask-image:url('/summit-logo.svg')] [-webkit-mask-image:url('/summit-logo.svg')] [mask-position:center] [-webkit-mask-position:center] [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-size:contain] ${inFlight ? "origin-top-left [transition:transform_var(--loader-flight,900ms)_cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none" : ""}`}
          style={inFlight ? { transform: flightTransform } : undefined}
          aria-hidden="true"
        >
          {PHOTOS.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="(max-width: 640px) 72vw, 390px"
              loading="eager"
              fetchPriority={index === 0 ? "high" : "low"}
              onLoad={() => markPhotoLoaded(index)}
              onError={() => markPhotoLoaded(index)}
              className={`scale-[1.035] object-cover [transition:opacity_110ms_linear] motion-reduce:transition-none ${index === activePhoto ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <p
          className={`m-0 font-futura text-[clamp(20px,2vw,27px)] font-bold leading-none tracking-[0.015em] tabular-nums [transition:opacity_180ms_ease-out,transform_180ms_ease-out] motion-reduce:transition-none ${inFlight ? "[transform:translateY(-8px)] opacity-0" : "[transform:translateY(0)] opacity-100"}`}
          role="progressbar"
          aria-label="Progresul încărcării"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.floor(progress)}
        >
          {Math.floor(progress)}%
        </p>
        <span className="sr-only">{loadedPhotos} din {PHOTOS.length} imagini pregătite</span>
      </div>
    </div>
  );
}
