import Footer from "@/components/Footer";
import TransitionLink from "@/components/TransitionLink";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import { projects } from "@/lib/projects";
import { graphicProjects } from "@/lib/graphic-projects";

export const metadata = {
  description: "Studii de caz, proiecte digitale și identități vizuale realizate de Summit.",
};

export default function ProjectsPage() {
  return (
    <>
      <main aria-label="Proiecte și studii de caz" className="bg-black">
        {projects.map((project, index) => (
          <ProjectCaseStudy key={project.id} project={project} index={index} />
        ))}

        {graphicProjects.map((project, index) => (
          <ProjectCaseStudy key={project.id} project={project} index={projects.length + index} theme="light" />
        ))}

        <section className="mx-[6.4vw] flex flex-col items-start justify-between gap-6 border-t border-white/25 py-[8svh] sm:flex-row sm:items-center md:py-[10svh]">
          <p className="font-hybi text-base text-white/55 md:text-lg">Ai un proiect în minte?</p>
          <TransitionLink
            href="/contact"
            className="inline-flex cursor-pointer items-center gap-3 border-b border-white/55 pb-2 font-hybi text-sm text-white transition-colors hover:border-white/70 hover:text-white/65 md:text-base"
          >
            Hai să discutăm <span aria-hidden="true">↗</span>
          </TransitionLink>
        </section>
      </main>
      <Footer />
    </>
  );
}
