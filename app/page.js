import Silk from "@/components/ui/honest-silk";
import SplashCursor from "@/components/ui/SplashCursor";
import WhatWeDo from "@/components/WhatWeDo";
import Services from "@/components/Services";
import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import SelectedProjects from "@/components/SelectedProjects";
import GraphicDesign from "@/components/GraphicDesign";

export default function Home() {
  return (
    <>
      <div aria-hidden="true" data-hero-viewport className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] min-h-[560px]" />
      <main
        id="hero"
        className="hero-section sticky top-0 z-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-black text-white"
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
          zIndex={1}
        />
        <div data-hero-copy className="absolute inset-0 z-10">
          <div className="hero-description absolute left-[4vw] top-[42%] z-10 max-w-[310px] font-hybi text-[clamp(0.875rem,3.6vw,1.05rem)] font-normal leading-[1.2] tracking-[0.005em] md:left-[5vw] md:top-[39%] md:max-w-[360px] md:text-[clamp(1.05rem,2vw,1.25rem)] lg:left-[5.6vw] lg:top-[36.5%] lg:max-w-[490px] lg:text-[clamp(1rem,1.35vw,1.5rem)]">
            Product Designer care lucrează la experiențe digitale, produse AI și
            sisteme inteligente.
          </div>
          <div className="hero-wordmark absolute bottom-[2.5%] left-0 z-10 flex w-full justify-center px-[4vw] md:px-[5vw] lg:px-[5.6vw]">
            <h1 className="w-full whitespace-nowrap text-center font-futura text-[clamp(2.25rem,17.8vw,7rem)] font-bold leading-[0.85] tracking-[0.08em] md:text-[clamp(8rem,17.15vw,14rem)] md:tracking-[0.065em] lg:text-[clamp(9rem,18.5vw,34rem)] lg:tracking-[0.1em]">
              Summit.
            </h1>
          </div>
        </div>
      </main>
      <WhatWeDo />
      <SelectedProjects />
      <GraphicDesign />
      <Services />
      <AboutMe />
      <Footer />
    </>
  );
}
