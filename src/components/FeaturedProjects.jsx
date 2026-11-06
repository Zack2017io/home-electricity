import { useState } from "react";
import projects from "../data/projects";
import ProjectModal from "./ProjectModal";

function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(null);

  const featuredProjects = projects.filter((project) => project.featured);

  const categoryLabel = (category) =>
    category ? category.replace("-", " ") : "Project";

  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      {/* Section Header */}
      <div className="mb-16 text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-[#F2994A]">
          PORTFOLIO
        </span>

        <h2 className="mt-3 text-4xl font-bold text-[#0C4059]">
          Our Projects
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <article
            key={project.slug}
            role="button"
            tabIndex={0}
            onClick={() => setActiveProject(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveProject(project);
              }
            }}
            className="group relative h-125 cursor-pointer overflow-hidden rounded-xl text-left"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#0C4059]/50 transition-all duration-500 group-hover:bg-[#0C4059]/70" />

            {/* Project Content */}
            <div className="absolute bottom-0 p-8 text-white">
              <span className="inline-block rounded bg-[#F2994A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0C4059]">
                {categoryLabel(project.category)}
              </span>

              <h3 className="mt-4 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-3 text-white/80">
                {project.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#F2994A] transition-all duration-300 group-hover:translate-x-2">
                View Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

export default FeaturedProjects;