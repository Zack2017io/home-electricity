import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";
import projects from "../data/projects";
import ProjectModal from "./ProjectModal";

function SelectedProjects() {
  const [activeProject, setActiveProject] = useState(null);

  const selected = projects
    .filter((project) => project.slug !== "meridian-harbor-bridge")
    .slice(0, 4);

  return (
    <section className="bg-[#f6f3ed] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#F2994A]">
              A CLOSER LOOK
            </span>

            <h2 className="mt-3 text-4xl font-bold text-[#0C4059]">
              Selected Projects
            </h2>

            <p className="mt-4 max-w-xl text-gray-600">
              A selection of the installations and solutions we have delivered
              for our residential, commercial, and industrial clients.
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0C4059] transition-colors duration-300 hover:text-[#F2994A]"
          >
            View All Projects
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Selected Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {selected.map((project) => (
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
              className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#0C4059]/70 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                  <MapPin size={14} className="text-[#F2994A]" />
                  {project.location}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold leading-snug text-[#0C4059] transition-colors duration-300 group-hover:text-[#F2994A]">
                  {project.title}
                </h3>

                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0C4059] transition-colors duration-300 group-hover:text-[#F2994A]">
                  View Project
                  <span className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

export default SelectedProjects;