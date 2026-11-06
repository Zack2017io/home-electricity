
import { useState } from "react";
import ProjectModal from "./ProjectModal";

function ProjectCard({ project, index = 0 }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryLabel = project.category
    ? project.category.replace("-", " ")
    : "Project";

  return (
    <article
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#F2994A]/30
        hover:shadow-2xl
      "
    >
      {/* =========================================================
          IMAGE
      ========================================================= */}
      <div className="relative h-64 overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            ease-out
            group-hover:scale-110
          "
        />

        {/* Dark Image Overlay */}
        <div
          className="
            absolute
            inset-0
            bg-linear-to-t
            from-[#00293D]/80
            via-[#00293D]/10
            to-transparent
            opacity-70
            transition-opacity
            duration-500
            group-hover:opacity-90
          "
        />

        {/* Category */}
        <div className="absolute left-5 top-5">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-white/20
              bg-[#0C4059]/90
              px-3
              py-1.5
              text-[10px]
              font-bold
              uppercase
              tracking-[0.15em]
              text-white
              shadow-lg
              backdrop-blur-sm
            "
          >
            {categoryLabel}
          </span>
        </div>

        {/* Project Number */}
        <div className="absolute bottom-5 right-5">

          <span
            className="
              text-4xl
              font-black
              leading-none
              text-white/20
              transition-colors
              duration-500
              group-hover:text-[#F2994A]/60
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>

        </div>

      </div>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <div className="p-7">

        {/* Location */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">

          <span className="material-symbols-outlined text-base text-[#F2994A]">
            location_on
          </span>

          <span>{project.location}</span>

        </div>

        {/* Title */}
        <h3
          className="
            mt-4
            text-xl
            font-bold
            leading-tight
            text-[#0C4059]
            transition-colors
            duration-300
            group-hover:text-[#F2994A]
            md:text-2xl
          "
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-4 text-sm leading-6 text-gray-600">
          {project.description}
        </p>

        {/* Action */}
        <div className="mt-7 flex items-center justify-between">

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="
              group/action
              inline-flex
              items-center
              gap-2
              text-xs
              font-bold
              uppercase
              tracking-[0.15em]
              text-[#0C4059]
              transition-colors
              duration-300
              hover:text-[#F2994A]
            "
          >
            View Project

            <span
              className="
                material-symbols-outlined
                text-lg
                transition-transform
                duration-300
                group-hover/action:translate-x-1
              "
            >
              arrow_forward
            </span>
          </button>

          {/* Status Indicator */}
          <span
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              bg-[#0C4059]/5
              text-[#0C4059]
              transition-all
              duration-300
              group-hover:bg-[#F2994A]
              group-hover:text-white
            "
          >
            <span className="material-symbols-outlined text-base">
              east
            </span>
          </span>

        </div>

      </div>

      {/* Bottom Accent */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-[#F2994A]
          transition-all
          duration-500
          group-hover:w-full
        "
      />

      <ProjectModal
        project={isModalOpen ? project : null}
        onClose={() => setIsModalOpen(false)}
      />

    </article>
  );
}

export default ProjectCard;
