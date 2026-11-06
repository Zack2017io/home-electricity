function CoreValues() {
  const values = [
    {
      title: "Safety First",
      description:
        "We prioritize safety in every project by following professional standards and ensuring reliable electrical solutions.",
      icon: "health_and_safety",
    },
    {
      title: "Quality Workmanship",
      description:
        "We deliver high-quality installations and maintenance services through skilled technicians and attention to detail.",
      icon: "verified",
    },
    {
      title: "Innovation",
      description:
        "We embrace modern electrical and renewable energy technologies to provide efficient and sustainable solutions.",
      icon: "lightbulb",
    },
    {
      title: "Integrity",
      description:
        "We build lasting relationships with our clients through honesty, professionalism, and dependable service delivery.",
      icon: "handshake",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      {/* Section Header */}
      <div className="mb-16 text-center">
        <span className="text-xs uppercase tracking-widest text-[#0C4059]">
          Our Core Values
        </span>

        <h2 className="mt-4 text-4xl font-bold text-[#0C4059]">
          Principles That Guide Our Work
        </h2>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {values.map((value) => (
          <div
            key={value.title}
            className="group rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            {/* Icon */}
            <span className="material-symbols-outlined text-4xl text-[#F2994A] transition-transform duration-300 group-hover:scale-110">
              {value.icon}
            </span>

            {/* Title */}
            <h3 className="mt-5 mb-3 text-xl font-bold text-[#0C4059]">
              {value.title}
            </h3>

            {/* Description */}
            <p className="leading-relaxed text-gray-600">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoreValues;

