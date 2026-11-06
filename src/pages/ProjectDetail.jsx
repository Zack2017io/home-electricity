import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Briefcase,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import projects from "../data/projects";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const categoryLabel = (category) =>
  category ? category.replace("-", " ") : "Project";

function ProjectDetail() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#F9F6F0]">
        <Navbar />

        <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-extrabold text-[#0C4059]">
            Project Not Found
          </h1>

          <p className="mt-4 max-w-md text-gray-600">
            The project you are looking for does not exist or may have been
            moved.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0C4059] px-7 py-3.5 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2994A]"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </section>

        <Footer />
      </div>
    );
  }

  const relatedProjects = projects
    .filter(
      (item) => item.category === project.category && item.slug !== project.slug
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9F6F0]">
      <Navbar />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#0C4059] pt-32 pb-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#F2994A]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#00B4D8]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition-colors duration-300 hover:text-[#F2994A]"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="mt-8">
            <span className="inline-block rounded-full bg-[#F2994A] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0C4059]">
              {categoryLabel(project.category)}
            </span>

            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 flex items-center gap-2 text-base text-gray-300">
              <MapPin size={18} className="text-[#F2994A]" />
              {project.location}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Left: Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={project.image}
                alt={project.title}
                className="h-80 w-full object-cover md:h-125"
              />
            </div>

            {/* Overview */}
            <div className="mt-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                Project Overview
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0C4059] md:text-4xl">
                {project.description}
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                {project.overview}
              </p>
            </div>

            {/* Scope of Work */}
            <div className="mt-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                Scope of Work
              </span>

              <h3 className="mt-4 text-2xl font-bold text-[#0C4059]">
                What We Delivered
              </h3>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#F2994A]"
                    />

                    <span className="text-sm font-semibold leading-6 text-[#0C4059]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Sidebar */}
          <aside className="space-y-8">
            {/* Project Facts */}
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-[#0C4059]">
                Project Details
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <Briefcase size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Client
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0C4059]">
                      {project.client}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0C4059]">
                      {project.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <Calendar size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Year
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0C4059]">
                      {project.year}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C4059]/5 text-[#F2994A]">
                    <CheckCircle2 size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Status
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0C4059]">
                      {project.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="overflow-hidden rounded-3xl bg-[#0C4059] p-8 text-white">
              <h3 className="text-2xl font-bold">
                Have a similar project in mind?
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-300">
                Talk to our team today and let&apos;s power your next project
                together with safe, reliable electrical solutions.
              </p>

              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#F2994A] px-6 py-3.5 text-sm font-bold text-[#0C4059] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
      </section>

      {/* =========================================================
          GALLERY
      ========================================================= */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
                Gallery
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#0C4059]">
                Project Highlights
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {project.gallery.map((image, index) => (
              <div
                key={`${project.slug}-gallery-${index}`}
                className="group overflow-hidden rounded-2xl shadow-sm"
              >
                <img
                  src={image}
                  alt={`${project.title} ${index + 1}`}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================
          RELATED PROJECTS
      ========================================================= */}
      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2994A]">
              More Like This
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#0C4059]">
              Related Projects
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {relatedProjects.map((related) => (
              <Link
                key={related.slug}
                to={`/projects/${related.slug}`}
                className="group relative h-72 overflow-hidden rounded-2xl"
              >
                <img
                  src={related.image}
                  alt={related.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#0C4059] via-[#0C4059]/30 to-transparent" />

                <div className="absolute bottom-0 p-6 text-white">
                  <span className="inline-block rounded bg-[#F2994A] px-3 py-1 text-xs font-bold uppercase text-[#0C4059]">
                    {categoryLabel(related.category)}
                  </span>

                  <h3 className="mt-3 text-xl font-bold">
                    {related.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default ProjectDetail;