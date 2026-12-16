"use client";

import { useEffect, useRef, useState } from "react";

export default function ShinyText({
  text,
  children,
  color = "#ffffff",
  shineColor = "#a5b4fc",
  speed = 2,
  delay = 4.5,
  angle = 120,
  shineWidth = 12,
  className = "",
  style,
}) {
  const textRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={textRef}
      className={`shiny-text${isVisible ? " is-shining" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--shiny-color": color,
        "--shiny-highlight": shineColor,
        "--shiny-angle": `${angle}deg`,
        "--shiny-duration": `${speed}s`,
        "--shiny-delay": `${delay}s`,
        "--shiny-cycle": `${speed + delay}s`,
        "--shiny-width": `${shineWidth}%`,
        ...style,
      }}
    >
      {children ?? text}
    </span>
  );
}
