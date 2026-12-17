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

// Tailwind utilities preserve all interaction and responsive variants.
const SERVICE_STYLES = [
  "[&_.services-card_>_:not(.services-hover-silk):not(.services-hover-cursor)]:[position:relative]",
  "[&_.services-card_>_:not(.services-hover-silk):not(.services-hover-cursor)]:[z-index:1]",
  "[&_.services-card_.services-hover-silk]:[z-index:0]",
  "[&_.services-card_.services-hover-silk]:[clip-path:inset(0_0_100%_0)]",
  "[&_.services-card_.services-hover-silk]:[transition:clip-path_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card_.services-hover-silk]:[will-change:clip-path]",
  "[&_.services-card_.services-hover-cursor]:[z-index:0]",
  "[&_.services-card_.services-hover-cursor]:[clip-path:inset(0_0_100%_0)]",
  "[&_.services-card_.services-hover-cursor]:[transition:clip-path_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card_.services-hover-cursor]:[will-change:clip-path]",
  "[&_.services-card:hover_.services-hover-silk]:[clip-path:inset(0_0_0_0)]",
  "[&_.services-card:hover_.services-hover-cursor]:[clip-path:inset(0_0_0_0)]",
  "[&_.services-card:focus-within_.services-hover-silk]:[clip-path:inset(0_0_0_0)]",
  "[&_.services-card:focus-within_.services-hover-cursor]:[clip-path:inset(0_0_0_0)]",
  "[&_.services-card]:[transition:color_900ms_cubic-bezier(0.22,_1,_0.36,_1),_border-color_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card_h3]:[transition:color_900ms_cubic-bezier(0.22,_1,_0.36,_1),_border-color_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card_p]:[transition:color_900ms_cubic-bezier(0.22,_1,_0.36,_1),_border-color_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card_li]:[transition:color_900ms_cubic-bezier(0.22,_1,_0.36,_1),_border-color_900ms_cubic-bezier(0.22,_1,_0.36,_1)]",
  "[&_.services-card:hover]:[color:#fff]",
  "[&_.services-card:hover_h3]:[color:#fff]",
  "[&_.services-card:hover_p]:[color:#fff]",
  "[&_.services-card:hover_li]:[color:#fff]",
  "[&_.services-card:focus-within]:[color:#fff]",
  "[&_.services-card:focus-within_h3]:[color:#fff]",
  "[&_.services-card:focus-within_p]:[color:#fff]",
  "[&_.services-card:focus-within_li]:[color:#fff]",
  "[&_.services-card:hover_.service-included-label]:[color:rgb(255_255_255_/_55%)]",
  "[&_.services-card:focus-within_.service-included-label]:[color:rgb(255_255_255_/_55%)]",
  "[&_.services-card:hover_li]:[border-color:rgb(255_255_255_/_28%)]",
  "[&_.services-card:focus-within_li]:[border-color:rgb(255_255_255_/_28%)]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card_.services-hover-silk]:[transition-duration:1ms]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card_.services-hover-cursor]:[transition-duration:1ms]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card]:[transition-duration:1ms]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card_h3]:[transition-duration:1ms]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card_p]:[transition-duration:1ms]",
  "[@media(prefers-reduced-motion:reduce)]:[&_.services-card_li]:[transition-duration:1ms]",
  "[&_.skill-logo]:[display:inline-flex]",
  "[&_.skill-logo]:[width:30px]",
  "[&_.skill-logo]:[height:30px]",
  "[&_.skill-logo]:[align-items:center]",
  "[&_.skill-logo]:[justify-content:center]",
  "[&_.skill-logo]:[flex:0_0_auto]",
  "[&_.skill-logo]:[color:#333]",
  "[&_.skill-logo--adobe]:[border-radius:6px]",
  "[&_.skill-logo--adobe]:[background:#333]",
  "[&_.skill-logo--adobe]:[color:#fff]",
  "[&_.skill-logo--adobe]:[font:600_18px/1_Arial,_sans-serif]",
  "[&_.skill-logo--adobe]:[letter-spacing:-0.06em]",
  "[&_.skill-logo--next]:[border-radius:6px]",
  "[&_.skill-logo--next]:[background:#333]",
  "[&_.skill-logo--next]:[color:#fff]",
  "[&_.skill-logo--next]:[font:600_18px/1_Arial,_sans-serif]",
  "[&_.skill-logo--next]:[letter-spacing:-0.06em]",
  "[&_.skill-logo--figma]:[fill:currentColor]",
  "[&_.skill-logo--react]:[width:32px]",
  "[&_.skill-logo--tailwind]:[width:32px]",
  String.raw`[&_.services-logo-loop_.logoloop\_\_content]:[gap:10px]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_content]:[border-radius:9999px]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_content]:[background:#f0f0f0]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_content]:[padding:7px_15px_7px_8px]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_label]:[color:#171717]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_label]:[font-size:15px]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_label]:[font-weight:500]`,
  String.raw`[&_.services-logo-loop_.logoloop\_\_label]:[letter-spacing:0]`,
  String.raw`[@media(max-width:640px)]:[&_.services-logo-loop_.logoloop\_\_label]:[font-size:13px]`,
  String.raw`[@media(max-width:640px)]:[&_.services-logo-loop_.logoloop\_\_content]:[padding-right:12px]`,
].join(" ");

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
      className={`services-section relative z-10 w-full bg-white text-black ${SERVICE_STYLES}`}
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
    </section>
  );
}

