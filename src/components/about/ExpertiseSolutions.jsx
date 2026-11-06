function ExpertiseSolutions() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      {/* Section Header */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-xs uppercase tracking-widest text-[#0C4059]">
          Our Expertise
        </span>

        <h2 className="mt-4 mb-6 text-4xl font-bold text-[#0C4059]">
          Electrical Solutions Designed For Every Need
        </h2>

        <p className="text-lg leading-relaxed text-gray-600">
          H.E Electrical Company Ltd provides reliable electrical and energy
          solutions designed to meet the needs of residential, commercial, and
          industrial clients. Our services combine safety, innovation, and
          efficiency to deliver dependable solutions.
        </p>
      </div>

      {/* Expertise Cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Residential Services */}
        <div className="group rounded-xl bg-[#0C4059] p-10 text-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6">
            <span className="material-symbols-outlined text-5xl text-[#F2994A] transition-transform duration-300 group-hover:scale-110">
              home
            </span>
          </div>

          <h3 className="mb-6 text-3xl font-bold">
            Residential Electrical Services
          </h3>

          <ul className="space-y-4 text-lg opacity-90">
            <li>✓ Complete home wiring and rewiring</li>

            <li>✓ Smart home automation and lighting control</li>

            <li>✓ Energy efficiency audits and optimization</li>

            <li>✓ Solar power installation and maintenance</li>
          </ul>
        </div>

        {/* Commercial & Industrial Services */}
        <div className="group rounded-xl border border-gray-100 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6">
            <span className="material-symbols-outlined text-5xl text-[#F2994A] transition-transform duration-300 group-hover:scale-110">
              factory
            </span>
          </div>

          <h3 className="mb-6 text-3xl font-bold text-[#0C4059]">
            Commercial & Industrial Solutions
          </h3>

          <ul className="space-y-4 text-lg text-gray-600">
            <li>✓ Power distribution systems</li>

            <li>✓ Backup generator solutions</li>

            <li>✓ Electrical installation and maintenance</li>

            <li>✓ Security and energy management solutions</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ExpertiseSolutions;
