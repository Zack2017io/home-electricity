import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  X,
  MapPin,
  Briefcase,
  Calendar,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const categoryLabel = project.category
    ? project.category.replace("-", " ")
    : "Project";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#00293D]/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative my-8 w-full max-w-5xl overflow-hidden rounded-3xl bg-[#F9F6F0] shadow-2xl animate-[fadeInUp_0.35s_ease-out]"
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0C4059] shadow-lg transition-all duration-300 hover:rotate-90 hover:bg-[#F2994A] hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="relative h-64 overflow-hidden sm:h-80">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#00293D] via-[#00293D]/40 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
            <span className="inline-block rounded-full bg-[#F2994A] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0C4059]">
              {categoryLabel}
            </span>

            <h2
              id="project-modal-title"
              className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl"
            >
              {project.title}
            </h2>

            <p className="mt-3 flex items-center gap-2 text-sm text-gray-200">
              <MapPin size={16} className="text-[#F2994A]" />
              {project.location}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
              Project Overview
            </span>

            <h3 className="mt-3 text-xl font-bold leading-snug text-[#0C4059] sm:text-2xl">
              {project.description}
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              {project.overview}
            </p>

            <div className="mt-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                Scope of Work
              </span>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.scope?.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#F2994A]"
                    />

                    <span className="text-sm font-semibold leading-6 text-[#0C4059]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                  Gallery
                </span>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {project.gallery.map((image, index) => (
                    <div
                      key={`${project.slug}-modal-gallery-${index}`}
                      className="overflow-hidden rounded-xl"
                    >
                      <img
                        src={image}
                        alt={`${project.title} ${index + 1}`}
                        loading="lazy"
                        className="h-24 w-full object-cover transition-transform duration-700 hover:scale-110 sm:h-28"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#0C4059]">
                Project Details
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <Briefcase size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Client
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0C4059]">
                      {project.client}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0C4059]">
                      {project.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <Calendar size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Year
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0C4059]">
                      {project.year}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <CheckCircle2 size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Status
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0C4059]">
                      {project.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#0C4059] p-6 text-white">
              <h3 className="text-xl font-bold">
                Have a similar project in mind?
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-300">
                Talk to our team today and let&apos;s power your next project
                together.
              </p>

              <Link
                to="/contact"
                onClick={onClose}
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F2994A] px-5 py-3 text-sm font-bold text-[#0C4059] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Start a Conversation
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ProjectModal;
