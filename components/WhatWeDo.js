"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const serviceDescription =
  "Produse digitale și website-uri, create pentru companii care acordă atenție fiecărui detaliu.";

function FadeRow({ progress, start, end, children }) {
  const opacity = useTransform(progress, [start, end], [1, 0]);
  const blur = useTransform(progress, [start, end], ["blur(0px)", "blur(5px)"]);

  return (
    <motion.span
      aria-hidden="true"
      style={{
        opacity,
        filter: blur,
        willChange: "opacity, filter",
      }}
      className="block"
    >
      {children}
    </motion.span>
  );
}

const mobileRows = [
  "Produse digitale",
  "și website-uri,",
  "create pentru",
  "companii care",
  "acordă atenție",
  "fiecărui detaliu.",
];

const tabletRows = [
  "Produse digitale și",
  "website-uri,",
  "create pentru companii",
  "care acordă atenție",
  "fiecărui detaliu.",
];

const desktopRows = [
  "Produse digitale și",
  "website-uri, create pentru",
  "companii care acordă",
  "atenție fiecărui detaliu.",
];

function AnimatedRows({ rows, progress, startAt, step, duration }) {
  return rows.map((row, index) => {
    const start = startAt + index * step;
    return (
      <FadeRow key={row} progress={progress} start={start} end={start + duration}>
        {row}
      </FadeRow>
    );
  });
}

export default function WhatWeDo() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const labelOpacity = useTransform(scrollYProgress, [0.34, 0.56], [1, 0]);
  const labelBlur = useTransform(
    scrollYProgress,
    [0.34, 0.56],
    ["blur(0px)", "blur(5px)"]
  );
  const subtitleOpacity = useTransform(scrollYProgress, [0.87, 1], [1, 0]);
  const subtitleBlur = useTransform(
    scrollYProgress,
    [0.87, 1],
    ["blur(0px)", "blur(5px)"]
  );

  return (
    <div ref={sectionRef} className="what-we-do-runway relative z-10 h-[220svh] w-full shrink-0">
      <section
        id="ce-fac"
        aria-labelledby="ce-fac-title"
        className="what-we-do-section sticky top-0 flex h-[100svh] min-h-[560px] w-full items-start bg-white px-[8vw] pt-[12svh] pb-28 text-black sm:px-[6vw] md:px-[5.5vw] md:pt-[14svh] md:pb-32 lg:px-[6.4vw] lg:pt-[18svh] lg:pb-[16vh]"
      >
        <div className="what-we-do-layout grid w-full grid-cols-1 gap-y-8 md:grid-cols-[40%_60%] md:gap-y-0">
          <motion.p
            style={{
              opacity: labelOpacity,
              filter: labelBlur,
              willChange: "opacity, filter",
            }}
            className="pt-1 font-hybi text-[0.8rem] font-semibold tracking-[0.08em] sm:text-sm md:text-base lg:text-lg"
          >
            [ CE FAC ]
          </motion.p>

          <div className="max-w-[900px]">
            <h2
              id="ce-fac-title"
              aria-label={serviceDescription}
              className="what-we-do-title font-hybi text-[clamp(2rem,8vw,3rem)] font-normal leading-[1.04] tracking-[-0.015em] md:text-[clamp(2.4rem,4vw,3.8rem)] lg:text-[clamp(3.2rem,4vw,5.5rem)]"
            >
              <span className="block md:hidden">
                <AnimatedRows
                  rows={mobileRows}
                  progress={scrollYProgress}
                  startAt={0.34}
                  step={0.06}
                  duration={0.22}
                />
              </span>
              <span className="hidden md:block lg:hidden">
                <AnimatedRows
                  rows={tabletRows}
                  progress={scrollYProgress}
                  startAt={0.34}
                  step={0.07}
                  duration={0.22}
                />
              </span>
              <span className="hidden lg:block">
                <AnimatedRows
                  rows={desktopRows}
                  progress={scrollYProgress}
                  startAt={0.34}
                  step={0.08}
                  duration={0.22}
                />
              </span>
            </h2>

            <motion.p
              style={{
                opacity: subtitleOpacity,
                filter: subtitleBlur,
                willChange: "opacity, filter",
              }}
              className="mt-5 max-w-[52rem] font-hybi text-[clamp(1rem,1.55vw,1.5rem)] leading-[1.35] tracking-[0.005em] md:mt-6"
            >
              De la concept și design până la dezvoltare și experiența finală.
            </motion.p>
          </div>
        </div>
      </section>
    </div>
  );
}



