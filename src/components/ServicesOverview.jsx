import { Link } from "react-router-dom";

const services = [
  {
    title: "Electrical Installation",
    description:
      "Professional electrical installation for homes, offices, commercial buildings, and industrial facilities, delivered with safety and quality at the core.",
    icon: "bolt",
  },
  {
    title: "Solar Energy Solutions",
    description:
      "Reliable solar and hybrid energy systems designed to reduce energy costs, improve power reliability, and support a more sustainable future.",
    icon: "solar_power",
  },
  {
    title: "Security & Automation",
    description:
      "Integrated CCTV, electric fence, and automatic gate motor solutions designed to improve safety, protection, and convenience.",
    icon: "security",
  },
  {
    title: "Electrical Maintenance",
    description:
      "Professional inspection, fault diagnosis, repair, and preventive maintenance to keep your electrical systems safe and dependable.",
    icon: "build",
  },
];

function ServicesOverview() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">

      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#F2994A]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#0C4059]/5 blur-3xl" />

      <div className="relative container mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#F2994A]" />

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F2994A]">
              What We Do
            </span>

            <span className="h-px w-10 bg-[#F2994A]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#0C4059] md:text-4xl lg:text-5xl">
            Our{" "}
            <span className="text-[#F2994A]">
              Services
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            From electrical installation and renewable energy to security and
            maintenance, H.E Electrical Company Ltd provides reliable solutions
            designed for homes, businesses, and industries.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => (
            <div
              key={service.title}
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-gray-200
                bg-white
                p-7
                shadow-sm
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#F2994A]/40
                hover:shadow-xl
              "
            >

              {/* Top Animated Border */}
              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-1
                  w-0
                  bg-[#F2994A]
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />

              {/* Service Number */}
              <div
                className="
                  absolute
                  right-6
                  top-6
                  text-3xl
                  font-black
                  text-gray-100
                  transition-colors
                  duration-500
                  group-hover:text-[#F2994A]/20
                "
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#0C4059]/5
                  text-[#0C4059]
                  transition-all
                  duration-500
                  group-hover:scale-110
                  group-hover:bg-[#0C4059]
                  group-hover:text-[#F2994A]
                "
              >
                <span className="material-symbols-outlined text-3xl">
                  {service.icon}
                </span>
              </div>

              {/* Title */}
              <h3
                className="
                  mt-7
                  text-xl
                  font-bold
                  text-[#0C4059]
                  transition-colors
                  duration-300
                  group-hover:text-[#F2994A]
                "
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-6 text-gray-600">
                {service.description}
              </p>

              {/* Learn More */}
              <Link
                to="/services"
                className="
                  group/link
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-bold
                  text-[#0C4059]
                  transition-colors
                  duration-300
                  hover:text-[#F2994A]
                "
              >
                Learn More

                <span
                  className="
                    material-symbols-outlined
                    text-lg
                    transition-transform
                    duration-300
                    group-hover/link:translate-x-1
                  "
                >
                  arrow_forward
                </span>
              </Link>

              {/* Bottom Hover Line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F2994A] transition-all duration-500 group-hover:w-full" />

            </div>
          ))}

        </div>

        {/* View All Services */}
        <div className="mt-12 text-center">

          <Link
            to="/services"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-[#0C4059]
              px-7
              py-3.5
              text-sm
              font-bold
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-[#F2994A]
              hover:shadow-lg
            "
          >
            Explore All Services

            <span
              className="
                material-symbols-outlined
                text-lg
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              arrow_forward
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}

export default ServicesOverview;

