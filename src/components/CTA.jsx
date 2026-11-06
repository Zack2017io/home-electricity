function CTA() {
  return (
    <section className="px-8 py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 rounded-2xl bg-[#0C4059] p-12 md:flex-row md:p-20">
        {/* CTA Content */}
        <div>
          <h2 className="text-4xl font-extrabold text-white md:text-6xl">
            Ready to Build the Impossible?
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            Consult with our lead engineers today to discuss your next
            infrastructure project. We provide end-to-end solutions from
            feasibility to commissioning.
          </p>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          className="whitespace-nowrap rounded-lg bg-[#F2994A] px-10 py-5 font-bold uppercase tracking-widest text-[#0C4059] transition-all duration-300 hover:scale-105 hover:bg-[#e68736] hover:shadow-xl"
        >
          Start Your Project
        </button>
      </div>
    </section>
  );
}

export default CTA;
