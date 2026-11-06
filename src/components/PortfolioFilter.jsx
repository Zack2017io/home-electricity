import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

const filters = [
  "all",
  "electrical",
  "construction",
  "infrastructure",
];

function PortfolioFilter() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center justify-between md:flex-row">
          <h2 className="text-4xl font-bold text-[#0C4059]">
            Complete Portfolio
          </h2>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-0">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-6 py-3 font-semibold uppercase transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-[#F2994A] text-[#0C4059] shadow-md"
                    : "bg-white text-[#0C4059] hover:bg-orange-100"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg text-gray-500">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default PortfolioFilter;
