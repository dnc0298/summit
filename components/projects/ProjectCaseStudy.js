import Image from "next/image";

function getServices(project) {
  return project.categories?.join(" · ");
}

function ProjectMetadata({ project }) {
  const rows = [
    ["Servicii", getServices(project)],
    ["An", project.year],
    [project.timelineEstimated ? "Durată estimată" : "Durată", project.timeline],
    ["Site web", project.website],
  ].filter(([, value]) => value);

  return (
    <dl className="mt-6 border-t border-[rgb(var(--case-ink)/0.2)] pt-4 font-hybi text-xs leading-relaxed sm:text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-1.5 sm:grid-cols-[6rem_1fr]">
          <dt className="text-[rgb(var(--case-ink)/0.45)]">{label}</dt>
          <dd className="min-w-0 text-[rgb(var(--case-ink)/0.75)]">
            {label === "Site web" ? (
              <a
                href={value}
                target="_blank"
                rel="noreferrer"
                className="break-all underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                {value.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
              </a>
            ) : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectCaseStudy({ project, index, theme = "dark" }) {
  const light = theme === "light";
  const titleWords = project.title.trim().split(/\s+/);
  const titleLead = titleWords.slice(0, -1).join(" ") || project.title;
  const titleAccent = titleWords.length > 1 ? titleWords.at(-1) : null;
  const Title = index === 0 ? "h1" : "h2";

  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      style={{ "--case-ink": light ? "0 0 0" : "255 255 255" }}
      className={`scroll-mt-0 ${light ? "bg-white text-black" : "bg-black text-white"} ${index ? "border-t border-[rgb(var(--case-ink)/0.15)]" : ""}`}
    >
      <header className="project-case-header px-[6.4vw] pb-[7svh] pt-[18svh] sm:pt-[20svh] lg:pt-[23svh]">
        <div className="grid items-end gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(19rem,0.65fr)] lg:gap-[8vw]">
          <div>
            <Title
              id={`${project.id}-title`}
              className="font-hybi text-[clamp(4rem,10vw,11rem)] font-medium leading-[0.78] tracking-[-0.035em]"
            >
              <span className="block">{titleLead}</span>
              {titleAccent && <span className="mt-[0.12em] block text-[rgb(var(--case-ink)/0.55)]">{titleAccent}</span>}
            </Title>
          </div>

          <div className="max-w-[34rem] pb-1">
            <p className="font-hybi text-base leading-[1.55] text-[rgb(var(--case-ink)/0.75)] md:text-lg">
              {project.description}
            </p>
            <ProjectMetadata project={project} />
          </div>
        </div>
      </header>

      <figure className={`relative w-full overflow-hidden ${light ? "bg-neutral-100" : "bg-neutral-900"}`}>
        <Image
          src={project.heroImage}
          alt={project.imageAlt}
          width={project.heroWidth}
          height={project.heroHeight}
          quality={95}
          priority={index === 0}
          sizes="100vw"
          className="h-auto w-full"
        />
      </figure>

      <section
        aria-label={`Prezentarea proiectului și galeria pentru ${project.title}`}
        className="px-[6.4vw] pb-[12svh] pt-[8svh] md:pb-[16svh] md:pt-[10svh]"
      >
        <div className="mx-auto grid max-w-[108rem] grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(18rem,0.7fr)_minmax(0,1.3fr)] lg:gap-[7vw]">
          <aside className="lg:sticky lg:top-[20svh] lg:self-start">
            <p className="font-hybi text-xs font-semibold tracking-[0.1em] text-[rgb(var(--case-ink)/0.45)] sm:text-sm">
              PREZENTAREA PROIECTULUI
            </p>
            <div className="mt-7 border-b border-[rgb(var(--case-ink)/0.25)] pb-7 md:mt-9 md:pb-9">
              <h3 className="font-hybi text-[clamp(1.5rem,2.4vw,2.4rem)] leading-tight tracking-[-0.015em]">
                Pe scurt
              </h3>
              <p className="mt-4 max-w-[34rem] font-hybi text-base leading-[1.55] text-[rgb(var(--case-ink)/0.65)] md:text-lg">
                {project.description}
              </p>
            </div>

            <dl className="divide-y divide-[rgb(var(--case-ink)/0.2)] font-hybi">
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 md:grid-cols-[8rem_1fr] md:py-5">
                <dt className="text-sm text-[rgb(var(--case-ink)/0.45)] md:text-base">Servicii</dt>
                <dd className="text-sm leading-relaxed md:text-base">
                  {getServices(project)}
                </dd>
              </div>
              {project.year && (
                <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 md:grid-cols-[8rem_1fr] md:py-5">
                  <dt className="text-sm text-[rgb(var(--case-ink)/0.45)] md:text-base">An</dt>
                  <dd className="text-sm md:text-base">{project.year}</dd>
                </div>
              )}
              {project.timeline && (
                <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 md:grid-cols-[8rem_1fr] md:py-5">
                  <dt className="text-sm text-[rgb(var(--case-ink)/0.45)] md:text-base">{project.timelineEstimated ? "Durată estimată" : "Durată"}</dt>
                  <dd className="text-sm md:text-base">{project.timeline}</dd>
                </div>
              )}
              {project.website && (
                <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 md:grid-cols-[8rem_1fr] md:py-5">
                  <dt className="text-sm text-[rgb(var(--case-ink)/0.45)] md:text-base">Site web</dt>
                  <dd className="min-w-0 text-sm md:text-base">
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all underline underline-offset-4 transition-opacity hover:opacity-60"
                    >
                      {project.website.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          <div aria-label={`Galerie proiect ${project.title}`} className="space-y-[4svh] md:space-y-[6svh]">
            {project.gallery?.map((image) => (
              <figure key={image.src} className="overflow-hidden bg-white">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 1023px) 87vw, 58vw"
                  className="h-auto w-full"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
