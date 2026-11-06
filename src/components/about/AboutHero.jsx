function AboutHero() {
  return (
    <section className="relative flex h-[60vh] items-center overflow-hidden bg-linear-to-br from-[#00293d] to-[#0c4059]">
      {/* Background Decorative Elements */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#F2994A]/10 blur-3xl" />

      <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#F2994A]/10 blur-3xl" />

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
