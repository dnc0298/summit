"use client";

import Silk from "@/components/ui/honest-silk";
import SplashCursor from "@/components/ui/SplashCursor";
import SpecularButton from "@/components/SpecularButton";
import Link from "next/link";
import {
  beginRouteTransition,
  beginSectionTransition,
} from "@/lib/section-transition";

const footerGroups = [
  {
    title: "Meniu",
    links: [
      { label: "Proiecte", href: "/#proiecte" },
      { label: "Despre mine", href: "/#despre" },
      { label: "Servicii", href: "/#servicii" },
    ],
  },
  {
    title: "Social",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/dnc0298",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/daniel-cheta-396773184/",
        external: true,
      },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      aria-labelledby="footer-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-black px-[6.4vw] pb-[2vh] pt-[9svh] text-white md:pt-[10svh] "
    >
      <Silk
        className="z-0"
        color="#000000"
        secondaryColor="#171717"
        sheenColor="#0006A6"
        sheen={0.24}
        scale={1}
        depth={0.5}
        softness={0.65}
        angle={20}
        speed={6}
      />
      <SplashCursor
        contained
        rainbow
        size={0.45}
        force={0.35}
        swirl={3}
        trail={1.15}
        clickSplash
        colorSpeed={2}
        intensity={0.55}
        momentum={4.2}
        shading={0.87}
        glow={0.14}
        quality="medium"
        intro={false}
        theme="dark"
        zIndex={0}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
          <h2
            id="footer-title"
            className="max-w-[52rem] font-hybi text-[clamp(2.2rem,5vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.03em] lg:pr-8"
          >
            Hai să construim împreună ceva memorabil.
          </h2>
          <SpecularButton
            size="sm"
            tint="#ffffff"
            tintOpacity={0.04}
            textColor="#ffffff"
            lineColor="#ffffff"
            baseColor="#525252"
            intensity={1}
            idleIntensity={0.25}
            thickness={1}
            glow={0.8}
            followMouse
            proximity={250}
            onClick={(event) => beginRouteTransition(event, "/contact")}
            className="!h-[36px] !w-[138px] !gap-0 !cursor-pointer !overflow-hidden !p-0 !text-xs md:!h-[39px] md:!w-[160px] md:!text-sm"
          >
            <span className="flex h-full w-full items-center justify-between px-2 md:px-3">
              <span className="whitespace-nowrap">Hai să discutăm</span>
            </span>
          </SpecularButton>
        </div>

        <div className="mt-[7svh] grid grid-cols-2 gap-x-8 gap-y-10 font-hybi md:grid-cols-3 md:gap-x-[5vw]">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 text-[clamp(0.9rem,1.1vw,1.2rem)] tracking-[0.005em] text-white/65">
                {group.title}
              </p>
              <ul className="list-none space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={(event) => {
                          const id = link.href.startsWith("/#")
                            ? link.href.slice(2)
                            : link.href.slice(1);
                          if (
                            [
                              "proiecte",
                              "despre",
                              "servicii",
                              "contact",
                            ].includes(id)
                          )
                            beginSectionTransition(event, id);
                        }}
                        className="text-[clamp(1rem,1.25vw,1.35rem)] font-medium tracking-[0.005em] transition-opacity hover:opacity-55"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span className="text-[clamp(1rem,1.25vw,1.35rem)] font-medium tracking-[0.005em]">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <p className="mb-3 text-[clamp(0.9rem,1.1vw,1.2rem)] tracking-[0.005em] text-white/65">
              Contact
            </p>
            <div className="flex flex-col items-start gap-2">
              <a
                href="mailto:daniel.cheta@yahoo.com"
                className="text-[clamp(1rem,1.25vw,1.35rem)] font-medium tracking-[0.005em] transition-opacity hover:opacity-55"
              >
                daniel.cheta@yahoo.com
              </a>
              <a
                href="tel:+40761307143"
                className="text-[clamp(1rem,1.25vw,1.35rem)] font-medium tracking-[0.005em] transition-opacity hover:opacity-55"
              >
                0761 307 143
              </a>
              <Link
                href="/politica-de-confidentialitate"
                className="mt-2 text-sm text-white/55 underline underline-offset-4 transition-colors hover:text-white md:text-base"
              >
                Politica de confidențialitate
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-[4svh] text-center">
          <p
            aria-label="Summit."
            className="footer-wordmark w-full whitespace-nowrap px-[1vw] font-futura text-[clamp(2.8rem,13.5vw,16.5rem)] font-bold leading-[1.04] tracking-[-0.055em] lg:tracking-[0.1em]"
          >
            Summit.
          </p>
          <p className="mt-4 font-hybi text-[0.85rem] tracking-[0.01em] text-white/75 md:mt-5 md:text-base ">
            © {year} Summit.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer-wordmark {
          background-image: linear-gradient(
            112deg,
            #765f55 0%,
            #f5dfcc 16%,
            #b8927e 30%,
            #fff1df 43%,
            #8d6c5e 55%,
            #e8cbb5 70%,
            #fff4e8 82%,
            #806357 100%
          );
          background-size: 220% 100%;
          background-position: 0% 50%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 1px 0 rgb(255 242 226 / 32%))
            drop-shadow(0 14px 34px rgb(179 134 109 / 12%));
          animation: footer-metal-sweep 16s ease-in-out infinite alternate;
        }
        @keyframes footer-metal-sweep {
          from {
            background-position: 0% 50%;
          }
          to {
            background-position: 100% 50%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-wordmark {
            animation: none;
          }
        }
      `}</style>
    </footer>
  );
}
