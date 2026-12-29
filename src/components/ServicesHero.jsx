
function ServicesHero() {
  return (
    <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#0C4059]">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">

        <img
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85"
          alt="Electrical power infrastructure"
          className="
            h-full
            w-full
            object-cover
            scale-105
            animate-[pulse_12s_ease-in-out_infinite]
          "
        />

        {/* Main Dark Overlay */}
        <div className="absolute inset-0 bg-[#00293D]/75" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#00293D] via-[#00293D]/80 to-[#00293D]/30" />

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#00293D] to-transparent" />

      </div>

      {/* Decorative Background Gradients */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `
            radial-gradient(
              circle at 90% 20%,
              rgba(242, 153, 74, 0.10),
              transparent 35%
            ),
            radial-gradient(
              circle at 10% 90%,
              rgba(0, 180, 216, 0.10),
              transparent 35%
            )
          `,
        }}
      />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">

        {/* Label */}
        <div
          className="
            mb-6
            flex
            items-center
            gap-3
            animate-[fadeInUp_0.8s_ease-out]
          "
        >
          <span className="h-px w-10 bg-[#F2994A]" />

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F2994A]">
            Our Services
          </span>
        </div>

        {/* Heading */}
        <h1
          className="
            max-w-4xl
            text-4xl
            font-extrabold
            leading-[1.05]
            tracking-tight
            text-white
            md:text-6xl
            lg:text-7xl
            animate-[fadeInUp_1s_ease-out]
          "
        >
          Powering Homes,
          <br />

          <span className="text-[#F2994A]">
            Businesses &amp; Industry.
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-7
            max-w-2xl
            text-base
            leading-7
            text-gray-200
            md:text-lg
            animate-[fadeInUp_1.2s_ease-out]
          "
        >
          H.E Electrical Company Ltd delivers professional electrical,
          renewable energy, security, air conditioning, and maintenance
          solutions built around safety, reliability, efficiency, and
          long-term performance.
        </p>

        {/* CTA Buttons */}
        <div
          className="
            mt-9
            flex
            flex-col
            gap-4
            sm:flex-row
            animate-[fadeInUp_1.4s_ease-out]
          "
        >

          <a
            href="/contact"
            className="
              group
              inline-flex
              items-center
              justify-center
              gap-3
              rounded-full
              bg-[#F2994A]
              px-7
              py-3.5
              text-sm
              font-bold
              text-white
              shadow-lg
              shadow-[#F2994A]/20
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-[#e88b35]
              hover:shadow-xl
            "
          >
            Request a Service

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
          </a>

          <a
            href="tel:+255686577658"
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              rounded-full
              border
              border-white/30
              bg-white/5
              px-7
              py-3.5
              text-sm
              font-bold
              text-white
              backdrop-blur-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-white
              hover:bg-white
              hover:text-[#0C4059]
            "
          >
            <span className="material-symbols-outlined text-lg">
              phone
            </span>

            +255 686 577 658
          </a>

        </div>

        {/* Trust Indicators */}
        <div
          className="
            mt-12
            flex
            flex-wrap
            gap-x-8
            gap-y-4
            border-t
            border-white/15
            pt-6
            animate-[fadeInUp_1.6s_ease-out]
          "
        >

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="material-symbols-outlined text-lg text-[#F2994A]">
              verified
            </span>
            Professional Workmanship
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="material-symbols-outlined text-lg text-[#F2994A]">
              solar_power
            </span>
            Sustainable Energy
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="material-symbols-outlined text-lg text-[#F2994A]">
              shield
            </span>
            Safety First
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex">

        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Explore
        </span>

        <span className="material-symbols-outlined animate-bounce text-lg">
          keyboard_arrow_down
        </span>

      </div>

    </section>
  );
}

export default ServicesHero;
