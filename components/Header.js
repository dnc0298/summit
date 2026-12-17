"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SpecularButton from "@/components/SpecularButton";
import FlipLinkText from "@/components/ui/FlipLinkText";
import { beginRouteTransition, beginSectionTransition } from "@/lib/section-transition";

export default function Header() {
  const [footerVisibility, setFooterVisibility] = useState(null);
  const pathname = usePathname();
  const footerVisible =
    footerVisibility?.pathname === pathname && footerVisibility.visible;

  useEffect(() => {
    let active = true;
    const footer = document.getElementById("footer");
    if (!footer || !("IntersectionObserver" in window)) {
      return () => {
        active = false;
      };
    }
    const rootMargin =
      pathname === "/contact" ? "0px 0px -40% 0px" : "0px 0px -20% 0px";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!active || !entry) return;

        const targetRect = entry.target.getBoundingClientRect();
        const root = entry.rootBounds;
        const currentlyIntersects = root
          ? targetRect.bottom > root.top &&
            targetRect.top < root.bottom &&
            targetRect.right > root.left &&
            targetRect.left < root.right
          : entry.isIntersecting;

        setFooterVisibility({ pathname, visible: currentlyIntersects });
      },
      { rootMargin, threshold: 0 }
    );
    observer.observe(footer);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <>
    <header
      aria-hidden={footerVisible}
      className={`site-header fixed left-[4vw] right-[4vw] top-0 z-50 grid grid-cols-[42px_1fr_auto] items-start pt-[2.2vh] text-white mix-blend-difference transition-[opacity,transform] duration-500 ease-out md:left-[5vw] md:right-[5vw] md:grid-cols-[70px_1fr_auto] md:pt-[2.6vh] lg:left-[5.6vw] lg:right-[5.6vw] lg:grid-cols-[100px_1fr_auto] lg:pt-[3.3vh] ${footerVisible ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"}`}
    >
      <Link
        href="/"
        onClick={(event) => {
          if (pathname === "/") event.preventDefault();
        }}
        aria-label="Summit. — pagina principală"
        className="inline-flex items-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <Image
          src="/summit-logo.svg"
          alt="Summit."
          width={106}
          height={93}
          priority
          data-site-logo
          className="h-[40px] w-[45px] object-contain md:h-[48px] md:w-[54px] lg:h-[58px] lg:w-[66px]"
        />
      </Link>
      <nav className="site-navigation ml-[52px] flex flex-col items-start font-hybi text-[0.8rem] font-semibold leading-[1.35] tracking-[0.02em] md:ml-[8vw] md:text-[clamp(0.95rem,1.5vw,1.15rem)] md:leading-[1.4] lg:ml-[15vw] lg:text-[1.2rem]">
        <Link href="/#proiecte" onClick={(event) => beginSectionTransition(event, "proiecte")} className="ml-[0.35rem] text-[0.85rem] transition-opacity hover:opacity-50 md:ml-2 md:text-[clamp(1rem,1.55vw,1.2rem)] lg:ml-3 lg:text-[1.28rem]"><FlipLinkText text="Proiecte" /></Link>
        <Link href="/#despre" onClick={(event) => beginSectionTransition(event, "despre")} className="ml-[0.35rem] text-[0.85rem] transition-opacity hover:opacity-50 md:ml-2 md:text-[clamp(1rem,1.55vw,1.2rem)] lg:ml-3 lg:text-[1.28rem]"><FlipLinkText text="Despre mine" /></Link>
        <Link href="/contact" onClick={(event) => beginRouteTransition(event, "/contact")} className="ml-[0.35rem] text-[0.85rem] transition-opacity hover:opacity-50 md:ml-2 md:text-[clamp(1rem,1.55vw,1.2rem)] lg:ml-3 lg:text-[1.28rem]"><FlipLinkText text="Contact" /></Link>
      </nav>
      <div aria-hidden="true" className="h-[30px] w-[118px] md:h-[38px] md:w-[145px] lg:h-[42px] lg:w-[170px]" />
    </header>
    {/* Keep the opaque CTA outside the logo/navigation blend layer. Android
        WebViews can flatten that layer and erase the button label. */}
    <div
      aria-hidden={footerVisible}
      inert={footerVisible || undefined}
      className={`fixed right-[4vw] top-[2.2vh] z-50 transition-[opacity,transform] duration-500 ease-out md:right-[5vw] md:top-[2.6vh] lg:right-[5.6vw] lg:top-[3.3vh] ${footerVisible ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"}`}
    >
        <SpecularButton
          size="sm" tint="#ffffff" tintOpacity={0.04} textColor="#ffffff" lineColor="#ffffff"
          baseColor="#525252" intensity={1} idleIntensity={0.25} thickness={1} glow={0.8}
          followMouse proximity={250}
          onClick={(event) => beginRouteTransition(event, "/contact")}
          style={{ backgroundColor: "rgba(12, 12, 12, 0.9)" }}
          className="!h-[30px] !w-[118px] !gap-0 !cursor-pointer !overflow-hidden !p-0 !text-[8px] md:!h-[38px] md:!w-[145px] md:!text-xs lg:!h-[42px] lg:!w-[170px] lg:!text-sm"
        >
          <span className="flex h-full w-full items-center justify-between px-2 md:px-3">
            <span className="whitespace-nowrap">Hai să discutăm</span>
          </span>
        </SpecularButton>
      </div>
    </>
  );
}
