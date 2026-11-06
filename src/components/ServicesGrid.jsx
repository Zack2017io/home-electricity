import ServiceCard from "./ServiceCard";

const services = [
  {
    slug: "electrical-line-distribution",
    icon: "bolt",
    category: "Electrical Systems",
    title: "Electrical Line & Distribution Installation",
    text: "Professional installation of electrical power lines and distribution systems for residential, commercial, and industrial projects, ensuring safe, reliable, and efficient power supply.",
    items: [
      "Power Distribution",
      "Electrical Power Lines",
      "Industrial Systems",
      "Safety & Compliance",
    ],
    featured: true,
  },

  {
    slug: "building-electrical-wiring",
    icon: "home",
    category: "Building Services",
    title: "Building Electrical Wiring",
    text: "Complete electrical wiring solutions for homes, offices, apartments, and commercial buildings, covering lighting, sockets, electrical equipment, and organized power systems.",
    items: [
      "Complete Building Wiring",
      "Lighting Installation",
      "Socket & Equipment Wiring",
    ],
  },

  {
    slug: "solar-hybrid-systems",
    icon: "solar_power",
    category: "Renewable Energy",
    title: "Solar Hybrid System Installation",
    text: "Design and installation of solar hybrid systems combining solar energy, batteries, and grid power to provide reliable electricity, reduce energy costs, and promote sustainable power usage.",
    items: [
      "Solar Panel Systems",
      "Battery Storage",
      "Grid Integration",
    ],
  },

  {
    slug: "security-automation",
    icon: "security",
    category: "Security Solutions",
    title: "CCTV, Electric Fence & Gate Motor Installation",
    text: "Professional security and automation installations designed to enhance safety, protection, and convenience for residential, commercial, and industrial properties.",
    items: [
      "CCTV Surveillance",
      "Electric Fence Systems",
      "Automatic Gate Motors",
      "Security Integration",
    ],
  },

  {
    slug: "air-conditioning",
    icon: "ac_unit",
    category: "Climate Solutions",
    title: "Air Conditioning Installation & Maintenance",
    text: "Reliable air conditioning installation, servicing, and maintenance solutions designed to provide comfortable, efficient, and well-controlled indoor environments.",
    items: [
      "AC Installation",
      "System Servicing",
      "Preventive Maintenance",
    ],
  },

  {
    slug: "electrical-maintenance",
    icon: "build",
    category: "Maintenance",
    title: "General Electrical Maintenance",
    text: "Professional electrical maintenance services focused on keeping electrical systems safe, efficient, and dependable while reducing downtime and preventing costly failures.",
    items: [
      "Electrical Inspections",
      "Fault Diagnosis",
      "Preventive Maintenance",
    ],
  },
];

function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-[#f6f3ed] py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#F2994A]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#0C4059]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-16 max-w-3xl">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#F2994A]" />

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F2994A]">
              Core Competencies
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight text-[#0C4059] md:text-5xl">
            Electrical & Energy{" "}
            <span className="text-[#F2994A]">
              Solutions
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            We provide professional electrical, renewable energy, security,
            climate control, and maintenance solutions designed to deliver
            safety, reliability, efficiency, and long-term value.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}

        </div>

        {/* Bottom Statement */}
        <div className="mt-16 border-t border-gray-200 pt-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div>
              <p className="text-sm font-semibold text-[#0C4059]">
                Reliable. Safe. Sustainable.
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Professional electrical and renewable energy solutions for
                homes, businesses, and industries.
              </p>
            </div>

            <a
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#0C4059] transition-colors duration-300 hover:text-[#F2994A]"
            >
              Discuss Your Project

              <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default ServicesGrid;
