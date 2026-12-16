"use client";

import LogoLoop from "@/components/ui/LogoLoop";
import Silk from "@/components/ui/honest-silk";
import SplashCursor from "@/components/ui/SplashCursor";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Fragment, useRef } from "react";
import {
  Code2,
  Compass,
  Fingerprint,
  Gauge,
  Layers3,
  Monitor,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

const skillLogos = [
  {
    node: <span className="skill-logo skill-logo--adobe">Ps</span>,
    title: "Photoshop",
  },
  {
    node: <span className="skill-logo skill-logo--adobe">Ai</span>,
    title: "Illustrator",
  },
  {
    node: <span className="skill-logo skill-logo--adobe">Cd</span>,
    title: "CorelDRAW",
  },
  {
    node: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="skill-logo skill-logo--figma"
      >
        <circle cx="8" cy="5" r="3.5" />
        <circle cx="16" cy="5" r="3.5" />
        <circle cx="8" cy="12" r="3.5" />
        <circle cx="16" cy="12" r="3.5" />
        <circle cx="8" cy="19" r="3.5" />
      </svg>
    ),
    title: "Figma",
  },
  {
    node: <span className="skill-logo skill-logo--next">N</span>,
    title: "Next.js",
  },
  {
    node: (
      <svg
        viewBox="0 0 32 24"
        aria-hidden="true"
        className="skill-logo skill-logo--react"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="16" cy="12" rx="14" ry="5" />
          <ellipse
            cx="16"
            cy="12"
            rx="14"
            ry="5"
            transform="rotate(60 16 12)"
          />
          <ellipse
            cx="16"
            cy="12"
            rx="14"
            ry="5"
            transform="rotate(120 16 12)"
          />
        </g>
        <circle cx="16" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    title: "React",
  },
  {
    node: (
      <svg
        viewBox="0 0 32 24"
        aria-hidden="true"
        className="skill-logo skill-logo--tailwind"
      >
        <path d="M16 5c-4.2 0-6.8 2.1-8 6.3 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.4 3.4 7.3 3.4 4.2 0 6.8-2.1 8-6.3-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2C21.7 6.8 19.9 5 16 5ZM8 14.5c-4.2 0-6.8 2.1-8 6.3 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.4 3.4 7.3 3.4 4.2 0 6.8-2.1 8-6.3-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2-1.6-1.6-3.4-3.4-7.3-3.4Z" />
      </svg>
    ),
    title: "Tailwind CSS",
  },
];

const serviceItemIcons = {
  "Design web": Monitor,
  "Direcție artistică": Compass,
  Animații: Sparkles,
  Redesign: RefreshCw,
  "Logo & simbol": PenTool,
  "Identitate de brand": Fingerprint,
  "Design grafic": Palette,
  "Materiale digitale & print": Layers3,
  "Next.js": Code2,
  Performanță: Gauge,
  "SEO tehnic": Search,
  "E-commerce": ShoppingCart,
};

const services = [
  {
    title: "Logo, identitate și design grafic",
    description:
      "Creez logo-uri și identități de brand coerente, apoi le duc mai departe în materiale grafice pentru digital și print.",
    items: ["Logo & simbol", "Identitate de brand", "Design grafic", "Materiale digitale & print"],
  },
  {
    title: "Dezvoltare web",
    description:
      "Soluții web personalizate, rapide și optimizate pentru performanță și vizibilitate în căutări, de la pagini simple la magazine online.",
    items: ["Next.js", "Performanță", "SEO tehnic", "E-commerce"],
  },
];

function ServicesIntroTitle() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const title =
    "Fiecare proiect este construit din lucruri care contează: claritate, utilitate și o experiență plăcută de utilizare.";
  const words = title.split(" ");
  let characterIndex = 0;

  return (
    <h2
      ref={titleRef}
      id="services-title"
      className="max-w-[72rem] font-hybi text-[clamp(2rem,4.2vw,4.1rem)] font-normal leading-[1.08] tracking-[-0.02em]"
      aria-label={title}
    >
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(word).map((character) => {
              const index = characterIndex++;
              return (
                <motion.span
                  key={`${character}-${index}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22, filter: "blur(7px)" }}
                  animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.55,
                          delay: index * 0.014,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="inline-block"
                >
                  {character}
                </motion.span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h2>
  );
}

export default function Services() {
  return (
    <section
      id="servicii"
      aria-labelledby="services-title"
      className="services-section relative z-10 w-full bg-white text-black"
    >
      <div className="services-intro grid grid-cols-1 gap-y-7 px-[6.4vw] pb-10 pt-[15svh] md:grid-cols-[24%_1fr] md:gap-y-0 md:pb-12 md:pt-[17svh]">
        <p className="font-hybi text-[0.8rem] font-semibold tracking-[0.08em] sm:text-sm md:text-base lg:text-lg">
          [ SERVICII ]
        </p>
        <div className="min-w-0">
          <ServicesIntroTitle />
          <div className="mt-7 h-[66px] sm:mt-8 sm:h-[76px]">
            <LogoLoop
              logos={skillLogos}
              speed={34}
              direction="left"
              logoHeight={30}
              gap={30}
              hoverSpeed={0}
              fadeOut
              fadeOutWidth={0.06}
              labels="inline"
              intro={false}
              draggable={false}
              ariaLabel="Programe și tehnologii utilizate"
              className="services-logo-loop font-hybi"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 border-y border-black/25 md:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={service.title}
            className={`services-card relative isolate flex min-h-[410px] flex-col px-[6.4vw] py-10 md:min-h-[470px] md:px-[5vw] md:py-12 lg:min-h-[520px] lg:px-[5.1vw] lg:py-[4.5rem] ${
              index === 0
                ? "border-b border-black/25 md:border-b-0 md:border-r"
                : ""
            }`}
          >
            <Silk
              className="services-hover-silk"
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
              className="services-hover-cursor"
            />
            <h3 className="font-hybi text-[clamp(1.8rem,3.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
              {service.title}
            </h3>
            <p className="mt-5 max-w-[42rem] font-hybi text-[clamp(1rem,1.35vw,1.35rem)] leading-[1.4] tracking-[0.005em]">
              {service.description}
            </p>

            <div className="mt-auto pt-12">
              <p className="service-included-label mb-2 font-hybi text-[clamp(0.9rem,1.1vw,1.15rem)] tracking-[0.01em] text-black/50">
                Include
              </p>
              <ul className="list-none">
                {service.items.map((item) => {
                  const Icon = serviceItemIcons[item];
                  return (
                    <li
                      key={item}
                      className="group flex items-center gap-3 border-t border-black/25 py-2.5 font-hybi text-[clamp(1rem,1.25vw,1.25rem)] leading-[1.35] tracking-[0.005em] last:border-b"
                    >
                      <Icon
                        aria-hidden="true"
                        size={18}
                        strokeWidth={1.7}
                        className="shrink-0 opacity-55 transition-opacity group-hover:opacity-100"
                      />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        :global(
          .services-card
            > :not(.services-hover-silk):not(.services-hover-cursor)
        ) {
          position: relative;
          z-index: 1;
        }
        :global(.services-card .services-hover-silk),
        :global(.services-card .services-hover-cursor) {
          z-index: 0;
          clip-path: inset(0 0 100% 0);
          transition: clip-path 900ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: clip-path;
        }
        :global(.services-card:hover .services-hover-silk),
        :global(.services-card:hover .services-hover-cursor),
        :global(.services-card:focus-within .services-hover-silk),
        :global(.services-card:focus-within .services-hover-cursor) {
          clip-path: inset(0 0 0 0);
        }
        :global(.services-card),
        :global(.services-card h3),
        :global(.services-card p),
        :global(.services-card li) {
          transition:
            color 900ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        :global(.services-card:hover),
        :global(.services-card:hover h3),
        :global(.services-card:hover p),
        :global(.services-card:hover li),
        :global(.services-card:focus-within),
        :global(.services-card:focus-within h3),
        :global(.services-card:focus-within p),
        :global(.services-card:focus-within li) {
          color: #fff;
        }
        :global(.services-card:hover .service-included-label),
        :global(.services-card:focus-within .service-included-label) {
          color: rgb(255 255 255 / 55%);
        }
        :global(.services-card:hover li),
        :global(.services-card:focus-within li) {
          border-color: rgb(255 255 255 / 28%);
        }
        @media (prefers-reduced-motion: reduce) {
          :global(.services-card .services-hover-silk),
          :global(.services-card .services-hover-cursor),
          :global(.services-card),
          :global(.services-card h3),
          :global(.services-card p),
          :global(.services-card li) {
            transition-duration: 1ms;
          }
        }
        :global(.skill-logo) {
          display: inline-flex;
          width: 30px;
          height: 30px;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
          color: #333;
        }
        :global(.skill-logo--adobe),
        :global(.skill-logo--next) {
          border-radius: 6px;
          background: #333;
          color: #fff;
          font:
            600 18px/1 Arial,
            sans-serif;
          letter-spacing: -0.06em;
        }
        :global(.skill-logo--figma) {
          fill: currentColor;
        }
        :global(.skill-logo--react),
        :global(.skill-logo--tailwind) {
          width: 32px;
        }
        :global(.services-logo-loop .logoloop__content) {
          gap: 10px;
          border-radius: 9999px;
          background: #f0f0f0;
          padding: 7px 15px 7px 8px;
        }
        :global(.services-logo-loop .logoloop__label) {
          color: #171717;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0;
        }
        @media (max-width: 640px) {
          :global(.services-logo-loop .logoloop__label) {
            font-size: 13px;
          }
          :global(.services-logo-loop .logoloop__content) {
            padding-right: 12px;
          }
        }
      `}</style>
    </section>
  );
}

