import ProjectsCarousel from "@/components/projects/ProjectsCarousel";
import ProjectsScrollMask from "@/components/projects/ProjectsScrollMask";
import { projects } from "@/lib/projects";

export default function SelectedProjects() {
  return (
    <ProjectsScrollMask>
      <section
        aria-labelledby="selected-projects-title"
        className="projects-section relative h-[100svh] min-h-0 w-full overflow-hidden bg-black text-white md:min-h-[640px]"
      >
        <header className="projects-section-header absolute left-[5vw] right-[5vw] top-[14svh] z-10 flex flex-col gap-3 md:left-[4.5vw] md:right-[4.5vw] md:top-[16svh] md:flex-row md:items-end md:justify-between">
          <p className="order-1 self-start whitespace-nowrap font-hybi text-[0.8rem] font-semibold tracking-[0.08em] text-white/90 sm:text-sm md:order-2 md:mb-[1.2rem] md:self-end md:text-base lg:text-lg">
            [ DESIGN & DEVELOPMENT ]
          </p>
          <h2
            id="selected-projects-title"
            className="projects-section-title order-2 max-w-full font-hybi text-[clamp(2.2rem,5.2vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.005em] md:order-1 md:whitespace-nowrap"
          >
            DEZVOLTARE WEB
          </h2>
        </header>

        <ProjectsCarousel projects={projects} />
      </section>
    </ProjectsScrollMask>
  );
}



