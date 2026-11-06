const services = [
  {
    icon: "bolt",
    title: "Electrical Installation",
    text: "Professional electrical installation solutions for homes, offices, commercial buildings, and industrial facilities, delivered with a strong focus on safety, reliability, and quality workmanship.",
    items: [
      "Building Electrical Wiring",
      "Power Distribution Systems",
      "Lighting & Socket Installation",
    ],
  },

  {
    icon: "solar_power",
    title: "Solar Energy Solutions",
    text: "Reliable solar and hybrid energy systems designed to reduce electricity costs, improve energy independence, and provide dependable power for residential and commercial clients.",
    items: [
      "Solar Hybrid Systems",
      "Battery Backup Solutions",
      "Solar Power Installation",
    ],
  },

  {
    icon: "security",
    title: "Security & Automation",
    text: "Integrated security and automation solutions that protect your property while providing greater convenience, control, and peace of mind.",
    items: [
      "CCTV Camera Installation",
      "Electric Fence Systems",
      "Automatic Gate Motors",
    ],
  },

  {
    icon: "power",
    title: "Power Distribution",
    text: "Safe and efficient electrical power distribution solutions designed to deliver dependable electricity across residential, commercial, and industrial environments.",
    items: [
      "Electrical Power Lines",
      "Distribution Systems",
      "Backup Power Solutions",
    ],
  },

  {
    icon: "ac_unit",
    title: "Air Conditioning Services",
    text: "Professional air conditioning installation and maintenance services designed to create comfortable, efficient, and reliable indoor environments.",
    items: [
      "AC Installation",
      "Preventive Maintenance",
      "System Servicing",
    ],
  },

  {
    icon: "build",
    title: "Electrical Maintenance",
    text: "Comprehensive electrical maintenance services that help prevent failures, improve system performance, and keep your electrical infrastructure safe and dependable.",
    items: [
      "Electrical Inspections",
      "Fault Diagnosis",
      "Preventive Maintenance",
    ],
  },
];

function Services() {
  return (
    <section className="relative overflow-hidden bg-[#f6f3ed] py-24">

      {/* Background Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#F2994A]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#0C4059]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-16 max-w-3xl">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#F2994A]" />

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F2994A]">
              Core Competencies
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight text-[#0C4059] md:text-5xl">
            Electrical & Energy{" "}
            <span className="text-[#F2994A]">Solutions</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            From complete electrical installations to renewable energy,
            security, air conditioning, and maintenance solutions, H.E
            Electrical Company Ltd delivers dependable services designed
            around safety, efficiency, and long-term performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F2994A]/40 hover:shadow-2xl"
            >

              {/* Animated Top Border */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-[#F2994A] transition-all duration-500 group-hover:w-full" />

              {/* Service Number */}
              <div className="absolute right-7 top-7 text-sm font-bold text-gray-200 transition-colors duration-300 group-hover:text-[#F2994A]/30">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0C4059]/5 transition-all duration-500 group-hover:scale-110 group-hover:bg-[#0C4059]">
                <span className="material-symbols-outlined text-3xl text-[#0C4059] transition-colors duration-500 group-hover:text-[#F2994A]">
                  {service.icon}
                </span>
              </div>

              {/* Service Title */}
              <h3 className="mt-7 text-2xl font-bold text-[#0C4059] transition-colors duration-300 group-hover:text-[#F2994A]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-7 text-gray-600">
                {service.text}
              </p>

              {/* Service Items */}
              <ul className="mt-7 space-y-3 border-t border-gray-100 pt-6">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-[#0C4059]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2994A]/10 text-xs font-bold text-[#F2994A] transition-all duration-300 group-hover:bg-[#F2994A] group-hover:text-white">
                      ✓
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Animated Line */}
              <div className="mt-8 h-px w-full bg-gray-100">
                <div className="h-full w-0 bg-[#F2994A] transition-all duration-500 group-hover:w-full" />
              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#0C4059] px-8 py-8 md:flex-row md:px-10">

          <div>
            <h3 className="text-2xl font-bold text-white">
              Need a reliable electrical solution?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-300">
              Talk to our team about your residential, commercial, or
              industrial project.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#F2994A] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e88b35] hover:shadow-lg hover:shadow-[#F2994A]/20"
          >
            Get in Touch

            <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
              arrow_forward
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Services;
