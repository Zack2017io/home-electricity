function MissionVision() {
  return (
    <section className="bg-[#f6f3ed] py-24">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Mission */}
          <div className="flex flex-col justify-center rounded-xl bg-[#0C4059] p-12 text-white transition-all duration-300 hover:shadow-xl md:col-span-7">
            <span className="mb-6 text-xs uppercase tracking-widest text-[#F2994A]">
              Our Mission
            </span>

            <h3 className="mb-6 text-4xl font-extrabold">
              Delivering reliable and sustainable energy solutions.
            </h3>

            <p className="text-lg leading-relaxed opacity-90">
              To build long-term customer relationships by delivering
              professional workmanship, excellent customer service, and
              dependable electrical and solar energy solutions. We are committed
              to providing safe, efficient, and innovative services that meet
              the needs of residential, commercial, and industrial clients.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-xl border border-gray-200 bg-white p-12 transition-all duration-300 hover:shadow-xl md:col-span-5">
            <span className="text-xs uppercase tracking-widest text-[#0C4059]">
              Our Vision
            </span>

            <h3 className="my-6 text-3xl font-bold text-[#0C4059]">
              Leading provider of innovative electrical and renewable energy
              solutions.
            </h3>

            <p className="leading-relaxed text-gray-600">
              To promote sustainable energy through innovative solar and
              electrical services that are efficient, affordable, and
              environmentally friendly while becoming a trusted company known
              for quality, reliability, and professionalism.
            </p>

            {/* Vision Icon */}
            <div className="mt-8 border-t border-gray-200 pt-8">
              <span className="material-symbols-outlined text-5xl text-[#F2994A]">
                bolt
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
