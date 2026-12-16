"use client";

import { useState } from "react";

export default function FlipLinkText({ text }) {
  const [flipCount, setFlipCount] = useState(0);

  return (
    <span className="relative inline-block whitespace-nowrap" onMouseEnter={() => setFlipCount((count) => count + 1)}>
      <span className="sr-only">{text}</span>
      <span key={flipCount} aria-hidden="true" className="relative block overflow-hidden">
        <span className={flipCount ? "flip-link__text-out block" : "block"}>{text}</span>
        {flipCount > 0 ? (
          <span className="flip-link__text-in absolute inset-0 block">{text}</span>
        ) : null}
      </span>
    </span>
  );
}
