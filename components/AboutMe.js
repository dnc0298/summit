"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import ShinyText from "@/components/ui/ShinyText";

const lifePhotos = [
  {
    src: "/images/about/life-01.jpeg",
    alt: "Daniel și soția sa într-o vacanță la mare",
  },
  {
    src: "/images/about/life-02.jpeg",
    alt: "Waffles degustate într-o călătorie",
  },
  {
    src: "/images/about/life-03.jpeg",
    alt: "Daniel explorând un oraș european",
  },
  {
    src: "/images/about/life-04.jpeg",
    alt: "Priveliște de vacanță la piscină",
  },
];

function PhotoGroup({ duplicate = false }) {
  return (
    <div
      className="flex shrink-0 gap-[1.2rem] pr-[1.2rem]"
      aria-hidden={duplicate || undefined}
    >
      {lifePhotos.map((photo, index) => (
        <div
          key={`${duplicate ? "copy-" : ""}${photo.src}`}
          className="relative aspect-[0.78] w-[min(68vw,21rem)] shrink-0 overflow-hidden rounded-[0.7rem] bg-neutral-800 md:w-[clamp(13rem,19vw,22rem)] md:rounded-[0.85rem]"
        >
          <Image
            src={photo.src}
            alt={duplicate ? "" : photo.alt}
            fill
            sizes="(max-width: 767px) 68vw, 19vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default function AboutMe() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="despre"
      aria-labelledby="about-title"
      className="about-section relative z-10 w-full overflow-hidden bg-black px-[6.4vw] pt-[18svh] pb-[12svh] text-white md:pt-[20svh] md:pb-[14svh]"
    >
      <h2
        id="about-title"
        className="max-w-[72rem] font-hybi text-[clamp(2rem,4.6vw,4.8rem)] font-medium leading-[1.05] tracking-[-0.025em]"
      >
        <ShinyText
          className="shiny-text--block"
          color="#ffffff"
          shineColor="#9b8cff"
          speed={2.4}
          shineWidth={10}
        >
          Sunt Daniel, Product Designer cu peste 10 ani de experiență în crearea
          de produse digitale.
        </ShinyText>
      </h2>

      <div className="mt-[10svh] grid grid-cols-1 gap-y-7 md:grid-cols-[24%_1fr_1.25fr] md:gap-x-[3vw]">
        <p className="order-1 font-hybi text-[0.8rem] font-semibold tracking-[0.08em] sm:text-sm md:order-none md:text-base lg:text-lg">
          <ShinyText
            color="#ffffff"
            shineColor="#9b8cff"
            speed={1.8}
            shineWidth={18}
          >
            [ ÎNCEPUTUL MEU ]
          </ShinyText>
        </p>

        <div className="order-3 relative mx-auto aspect-[0.78] w-full max-w-[22rem] overflow-hidden rounded-[0.7rem] bg-neutral-800 md:order-none md:max-w-[28rem] md:rounded-[0.85rem]">
          <Image
            src="/images/about/daniel-portret.jpg"
            alt="Portretul lui Daniel"
            fill
            priority={false}
            sizes="(max-width: 767px) 80vw, 26vw"
            className="scale-[1.04] object-cover object-[50%_46%]"
          />
        </div>

        <div className="order-2 flex flex-col gap-6 font-hybi text-[clamp(1rem,1.25vw,1.35rem)] leading-[1.42] tracking-[0.005em] text-white/90 md:order-none md:pl-[1.5vw]">
          <p>
            <ShinyText
              className="shiny-text--block"
              color="rgba(255,255,255,0.9)"
              shineColor="#9b8cff"
              speed={2.8}
              shineWidth={8}
            >
              Călătoria mea a început mai devreme decât majoritatea, construind
              website-uri și design pentru coperte de albume ale unor trupe, la
              nivel internațional, în perioada Fireworks și Dreamweaver. Această
              combinație de muzică, cultură și creație mi-a format modul în care
              privesc designul astăzi.
            </ShinyText>
          </p>
          <p>
            <ShinyText
              className="shiny-text--block"
              color="rgba(255,255,255,0.9)"
              shineColor="#9b8cff"
              speed={2.8}
              shineWidth={8}
            >
              În prezent, proiectez o platformă de training în securitate
              cibernetică, folosită de peste 1 milion de utilizatori, colaborând
              cu echipe de Product, Engineering și Business, de la descoperire
              până la implementare. Mă concentrez pe sisteme de design, fluxuri
              complexe și folosirea AI-ului pentru prototipare și explorare mai
              rapidă.
            </ShinyText>
          </p>
        </div>
      </div>

      <div className="mt-[13svh] grid grid-cols-1 gap-y-7 md:grid-cols-[24%_1fr] md:gap-x-[3vw]">
        <div>
          <p className="font-hybi text-[0.8rem] font-semibold tracking-[0.08em] sm:text-sm md:text-base lg:text-lg">
            <ShinyText
              color="#ffffff"
              shineColor="#9b8cff"
              speed={1.8}
              shineWidth={18}
            >
              [ DIN VIAȚA MEA ]
            </ShinyText>
          </p>
          <p className="mt-8 max-w-[25rem] font-hybi text-[clamp(1rem,1.2vw,1.3rem)] leading-[1.42] tracking-[0.005em] text-white/90">
            <ShinyText
              className="shiny-text--block"
              color="rgba(255,255,255,0.9)"
              shineColor="#9b8cff"
              speed={2.8}
              shineWidth={8}
            >
              În afara muncii, călătoresc cât mai mult împreună cu soția mea,
              descoperind culturi și perspective diferite. Îmi place timpul
              petrecut cu prietenii, mesele lungi și jocurile de societate care
              nu se termină niciodată la timp.
            </ShinyText>
          </p>
        </div>

        <div
          role="region"
          aria-label="Fotografii din viața mea"
          className="relative min-w-0 overflow-hidden"
        >
          <motion.div
            className="flex w-max"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 52, ease: "linear", repeat: Infinity }
            }
          >
            <PhotoGroup />
            <PhotoGroup duplicate />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
