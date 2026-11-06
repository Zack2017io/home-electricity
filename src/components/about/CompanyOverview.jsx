function CompanyOverview() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        {/* Company Information */}
        <div>
          <span className="text-xs uppercase tracking-widest text-[#0C4059]">
            Company Overview
          </span>

          <h2 className="mt-4 mb-6 text-4xl font-bold leading-tight text-[#0C4059]">
            Powering Homes, Businesses & Industries with Reliable Energy
            Solutions
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-gray-600">
            H.E Electrical Company Ltd is a professional electrical and
            renewable energy company dedicated to providing high-quality
            electrical installation, maintenance, and energy solutions. We
            serve residential, commercial, and industrial clients with
            reliable, safe, and cost-effective services tailored to meet their
            specific needs.
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            Our team of skilled technicians and engineers is committed to
            delivering excellence in every project, ensuring customer
            satisfaction through quality workmanship, innovation, and adherence
            to industry standards.
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            Our services include electrical wiring, power distribution systems,
            lighting installations, solar power systems, CCTV camera
            installation, air conditioning (AC) installation and maintenance,
            electric fence systems, gate motor installation, and general
            electrical maintenance.
          </p>

          <p className="leading-relaxed text-gray-600">
            At H.E Electrical Company Ltd, we are committed to providing
            dependable, efficient, and sustainable energy and security
            solutions that enhance safety, comfort, and productivity for our
            clients. We strive to build long-term relationships through
            professionalism, integrity, and exceptional service delivery.
          </p>
        </div>

        {/* Company Image */}
        <div className="relative">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARpnIIkAQKwTEaHAArGKq6BDEOuVik0pIrkNZSdTtBndHT5R-xuLWLku1-SIqNWfwGcIvKYiydYBlyEjmEnttxKK7DoHvk2iDFmdo2Kh41rG4MGeyfbj1xly6d4DXQvYDjYJM2gneMjZT3307ymqOzwrAW_KIeE-WTjdwFtwvwXgecxhMvi8wH2-Nc-0M7tMukO4HsmfwdtV2evGYe5gENjRX3XjqOePWA2n-YSTo9HQYfeKzOKYvGxw"
            className="w-full rounded-lg object-cover shadow-xl"
            alt="Electrical engineering building"
          />

          {/* Highlight Badge */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-lg bg-[#F2994A] p-8 lg:block">
            <h3 className="font-bold text-[#0C4059]">
              Reliable Energy
              <br />
              Sustainable Solutions
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyOverview;

