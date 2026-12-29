function AboutHero() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-linear-to-br from-[#00293d] to-[#0c4059] pt-24 md:h-[60vh] md:min-h-0 md:pt-0">
      {/* Background Decorative Elements */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 0% 0%,
              rgba(242, 153, 74, 0.10),
              transparent 35%
            ),
            radial-gradient(
              circle at 100% 100%,
              rgba(242, 153, 74, 0.10),
              transparent 35%
            )
          `,
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-8 text-white">
        <span className="mb-4 block text-xs font-semibold uppercase tracking-widest text-[#F2994A]">
          Engineering Excellence
        </span>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Powering your home, business and future with excellence!
        </h1>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#00293d]/40 to-transparent" />
    </section>
  );
}

export default AboutHero;
