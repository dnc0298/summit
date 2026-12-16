"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./InitialLoader.module.css";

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
        flightTimer = window.setTimeout(() => setLeaving(true), 900);
        fadeTimer = window.setTimeout(() => setReady(true), 1380);
        return;
      }

      setLeaving(true);
      fadeTimer = window.setTimeout(() => setReady(true), 50);
    };

    const completeWhenReady = () => {
      if (disposed || completionStarted || !resourcesReady) return;
      if (Date.now() - startedAt < PROGRESS_DURATION_MS) return;
      completionStarted = true;
      window.clearInterval(progressTimer);
      setProgress(100);
      flightTimer = window.setTimeout(beginFlight, 120);
    };

    if (!reducedMotion) {
      animationTimer = window.setInterval(() => {
        setActivePhoto((index) => (index + 1) % PHOTOS.length);
      }, 145);
    }

    progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const next = Math.min(95, Math.floor((elapsed / PROGRESS_DURATION_MS) * 95));
      setProgress((current) => Math.max(current, next));
      completeWhenReady();
    }, 32);

    const assetsReady = Promise.all([
      Promise.all(PHOTOS.map((source) => new Promise((resolve) => {
        const image = new window.Image();
        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);
        image.src = source;
      }))),
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener("load", resolve, { once: true })),
    ]);

    assetsReady.then(() => {
      resourcesReady = true;
      completeWhenReady();
    });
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
      className={`${styles.screen} ${inFlight ? styles.inFlight : ""} ${leaving ? styles.leaving : ""}`}
      role="status"
      aria-label="Se încarcă site-ul"
      aria-live="off"
      aria-busy="true"
    >
      <div className={styles.content}>
        <div
          ref={logoRef}
          className={`${styles.logo} ${inFlight ? styles.logoFlight : ""}`}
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
              unoptimized
              loading="eager"
              onLoad={() => markPhotoLoaded(index)}
              onError={() => markPhotoLoaded(index)}
              className={`${styles.photo} ${index === activePhoto ? styles.active : ""}`}
            />
          ))}
        </div>
        <p
          className={styles.progress}
          role="progressbar"
          aria-label="Progresul încărcării"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.floor(progress)}
        >
          {Math.floor(progress)}%
        </p>
        <span className={styles.srOnly}>{loadedPhotos} din {PHOTOS.length} imagini pregătite</span>
      </div>
    </div>
  );
}
