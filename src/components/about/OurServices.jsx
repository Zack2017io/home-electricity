function OurServices() {
  const services = [
    {
      number: "01",
      title: "Electrical Line & Distribution Installation",
      description:
        "We provide professional installation of electrical power lines and distribution systems for residential, commercial, and industrial projects. Our services ensure a safe, reliable, and efficient power supply that meets industry standards.",
      icon: "electric_bolt",
    },
    {
      number: "02",
      title: "Building Electrical Wiring",
      description:
        "We specialize in complete electrical wiring for homes, offices, apartments, and commercial buildings. Our team ensures safe, organized, and high-quality wiring installations for lighting, sockets, and electrical equipment.",
      icon: "cable",
    },
    {
      number: "03",
      title: "CCTV Camera, Electric Fence & Gate Motor Installation",
      description:
        "We provide security and automation solutions including CCTV surveillance systems, electric fences, and automatic gate motors. Our installations enhance safety, security, and convenience for homes and businesses.",
      icon: "security",
    },
    {
      number: "04",
      title: "Solar Hybrid System Installation",
      description:
        "We design and install solar hybrid systems that combine solar energy, batteries, and grid power to provide reliable and uninterrupted electricity. Our solutions help reduce energy costs and promote sustainable power usage.",
      icon: "solar_power",
    },
  ];

  return (
    <section className="bg-[#f6f3ed] px-8 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-xs uppercase tracking-widest text-[#0C4059]">
            Our Services
          </span>

          <h2 className="mt-4 mb-6 text-4xl font-bold text-[#0C4059]">
            Professional Electrical & Energy Solutions
          </h2>

          <p className="text-lg leading-relaxed text-gray-600">
            H.E Electrical Company Ltd delivers reliable electrical,
            renewable energy, and security solutions designed to meet the needs
            of residential, commercial, and industrial clients.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.number}
              className="group rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Number & Icon */}
              <div className="mb-6 flex items-center gap-5">
                <span className="text-4xl font-bold text-[#F2994A]">
                  {service.number}
                </span>

                <span className="material-symbols-outlined text-4xl text-[#0C4059] transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </span>
              </div>

              {/* Service Title */}
              <h3 className="mb-4 text-2xl font-bold text-[#0C4059]">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="leading-relaxed text-gray-600">
                {service.description}
              </p>

              {/* Decorative Line */}
              <div className="mt-6 h-1 w-12 rounded-full bg-[#F2994A] transition-all duration-300 group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurServices;

