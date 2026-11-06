import {
  Zap,
  Sun,
  ShieldCheck,
  Snowflake,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";

const points = [
  {
    icon: Zap,
    title: "Professional Electrical Installation",
    text: "Complete wiring, power distribution, and lighting for homes, offices, and industrial facilities — installed safely by certified technicians.",
  },
  {
    icon: Sun,
    title: "Reliable Solar & Renewable Energy",
    text: "Solar hybrid systems with battery storage that lower your electricity costs and keep your power running, day and night.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Automation",
    text: "CCTV, electric fences, and automatic gate motors that protect your property and give you total peace of mind.",
  },
  {
    icon: Snowflake,
    title: "Air Conditioning & Climate Comfort",
    text: "Installation and maintenance that keep every room cool, comfortable, and efficient — whatever the season.",
  },
  {
    icon: HeartHandshake,
    title: "Safe, On-Time, Customer-First Service",
    text: "Strict safety standards, reliable timelines, and honest communication on every project — with lasting support after handover.",
  },
];

function AboutWhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#0C4059] py-24">
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#F2994A]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#00B4D8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F2994A]">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            A Partner You Can Trust With Your Power
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-200">
            Home Electricity is a professional electrical and renewable energy
            company built around safety, quality, and long-term customer
            relationships. Here&apos;s what you can expect when you work with
            us.
          </p>
        </div>

        {/* Key Points */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {points.map((point) => {
            const Icon = point.icon;

            return (
              <div
                key={point.title}
                className="group flex items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2994A]/40 hover:bg-white/[0.10]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F2994A] text-[#0C4059] shadow-lg shadow-[#F2994A]/20 transition-transform duration-300 group-hover:scale-105">
                  <Icon size={26} />
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                    <CheckCircle2
                      size={18}
                      className="text-[#F2994A]"
                    />
                    {point.title}
                  </h3>

                  <p className="mt-2 leading-7 text-gray-300">
                    {point.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutWhyChooseUs;