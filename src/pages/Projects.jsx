import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const filters = [
    { value: "all", label: "All Projects" },
    { value: "electrical", label: "Electrical" },
    { value: "residential", label: "Residential" },
    { value: "commercial", label: "Commercial" },
    { value: "security", label: "Security" },
    { value: "solar", label: "Solar" },
    { value: "maintenance", label: "Maintenance" },
    { value: "infrastructure", label: "Infrastructure" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9F6F0]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#0C4059] pt-32 pb-28">

        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#F2994A]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#00B4D8]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

          {/* Label */}
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#F2994A]" />

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F2994A]">
              Our Projects
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            Powering
            <br />
            <span className="text-[#F2994A]">
              Real-World Projects.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-7 text-gray-300 md:text-lg">
            Explore selected electrical, renewable energy, security, and
            maintenance projects delivered by H.E Electrical Company Ltd for
            residential, commercial, and industrial clients.
          </p>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">

            <div>
              <p className="text-3xl font-bold text-white">8+</p>
              <p className="mt-1 text-sm text-gray-400">
                Project Categories
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="mt-1 text-sm text-gray-400">
                Professional Service
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">TZ</p>
              <p className="mt-1 text-sm text-gray-400">
                Based in Tanzania
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          PROJECTS
      ========================================================= */}
      <section className="py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Header */}
          <div className="mb-12">

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

              <div>

                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#F2994A]" />

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                    Our Work
                  </span>
                </div>

                <h2 className="text-4xl font-bold text-[#0C4059] md:text-5xl">
                  Selected Projects
                </h2>

                <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
                  A selection of projects and solutions representing our
                  commitment to professional workmanship, safety, reliability,
                  and customer satisfaction.
                </p>

              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">

                {filters.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    className={`
                      rounded-full
                      border
                      px-4
                      py-2
                      text-xs
                      font-bold
                      uppercase
                      tracking-wider
                      transition-all
                      duration-300

                      ${
                        filter === item.value
                          ? "border-[#F2994A] bg-[#F2994A] text-white shadow-md shadow-[#F2994A]/20"
                          : "border-gray-200 bg-white text-[#0C4059] hover:border-[#F2994A] hover:text-[#F2994A]"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                ))}

              </div>

            </div>

          </div>

          {/* Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {filteredProjects.map((project, index) => (
                <div
                  key={`${project.title}-${index}`}
                  className="animate-[fadeInUp_0.5s_ease-out]"
                >
                  <ProjectCard project={project} />
                </div>
              ))}

            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
              <span className="material-symbols-outlined text-5xl text-gray-300">
                construction
              </span>

              <h3 className="mt-4 text-xl font-bold text-[#0C4059]">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                We are currently updating this category.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="px-6 pb-24 lg:px-8">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0C4059] px-8 py-14 text-center md:px-12">

          {/* CTA Decorative Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#F2994A]/10 blur-3xl" />

          <div className="relative">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2994A]/10 text-[#F2994A]">
              <span className="material-symbols-outlined text-3xl">
                electrical_services
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-bold text-white md:text-4xl">
              Have an electrical project in mind?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
              Whether you need electrical installation, solar energy,
              security systems, or maintenance, our team is ready to help
              you find the right solution.
            </p>

            <a
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#F2994A] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e88b35] hover:shadow-xl hover:shadow-[#F2994A]/20"
            >
              Start a Conversation

              <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Projects;

