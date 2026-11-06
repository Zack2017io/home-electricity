
function FlagshipProjects() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-sm uppercase tracking-widest text-[#0C4059] opacity-60">
            Premium Execution
          </span>

          <h2 className="mt-3 text-4xl font-bold text-[#0C4059]">
            Flagship Projects
          </h2>
        </div>

        <p className="hidden max-w-xs text-right italic text-gray-600 md:block">
          Showcasing our most technically demanding and visually significant
          achievements.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 md:grid-cols-12">
        {/* Large Project */}
        <div className="group relative h-125 overflow-hidden rounded-lg md:col-span-8">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD6KS6SIHTO8UuFb0bchidGXgDNqWCFtoHVkuEG5ExWgFfw0hbqbkLD-ievU2h5-GrGHihrzQu1aHQZpIkTYhfCUBfgt11FlwJiddjHNnvsUw9q17yTSvXUeq-lRh2wraPTzalXTcxmnCiHfW7q3M95t_mL3Jjgj2tgkGVaSgo_gTODVdXj7X7fnpjqFTQg9mHqZ7y_3Yc8dZeweMoowiuRwli9yzYIgWOB--Ad380p4FISDeYfoGZ_A"
            alt="The Apex Plaza"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-[#0C4059] via-[#0C4059]/40 to-transparent" />

          {/* Project Content */}
          <div className="absolute bottom-0 p-10 text-white">
            <span className="inline-block rounded bg-[#F2994A] px-3 py-1 text-xs font-bold text-[#0C4059]">
              CONSTRUCTION
            </span>

            <h3 className="mt-4 text-3xl font-bold">
              The Apex Plaza
            </h3>

            <p className="mt-3 max-w-lg text-gray-200">
              A structural marvel of glass and reinforced steel, housing the
              new global headquarters.
            </p>
          </div>
        </div>

        {/* Small Project */}
        <div className="group relative h-125 overflow-hidden rounded-lg md:col-span-4">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRwbf_tsigIDZ2HzMNJZZThVAjpT8o8mgLKHcJhMN7mSfcD47z2mXvZDbd_veoCY3Z8yl71wMJb3Dyqzhtqem4-ID6M3XqPi1HgmAx2FFZuOvUHJAPcsZZjheoax3ouAYGtnSBIUm8jqWSbuuD9BAiCYcacPtdExoWY_4K4yQ_egGrMlyYpjaq8YHOQ7G5EWMhvmfLpge7BlbzZNb7iOzbW3C1k7y1Kyd0XO353c7m8vWVQC5NFAAGLA"
            alt="Nordic Grid Substation"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-[#0C4059] via-[#0C4059]/40 to-transparent" />

          {/* Project Content */}
          <div className="absolute bottom-0 p-8 text-white">
            <span className="inline-block rounded bg-[#F2994A] px-3 py-1 text-xs font-bold text-[#0C4059]">
              ELECTRICAL
            </span>

            <h3 className="mt-4 text-2xl font-bold">
              Nordic Grid Substation
            </h3>

            <p className="mt-3 text-gray-200">
              Electrical infrastructure overhaul for a regional power
              authority.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FlagshipProjects;

