"use client";

import Link from "next/link";
import { beginRouteTransition } from "@/lib/section-transition";

export default function TransitionLink({ href, onClick, ...props }) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) beginRouteTransition(event, href);
      }}
      {...props}
    />
  );
}
