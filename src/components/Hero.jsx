import { useState, useEffect, useRef } from "react";

const SLIDES = [
  {
    eyebrow: "Global Infrastructure Leaders",
    heading: ["Engineering the", "Future of Energy."],
    body: "Delivering complex structural and electrical engineering solutions with unmatched precision and industrial reliability since 1994.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5jyTrpSOGYKEV31EQVJyO7lJKYQckYZnSA8gGQawQnAQGOUveMZ2M56lusp9YqNZ2-prpNb4HVxkPZ2_IQH2tv5so-3ldxdP9YahUSUF-BqnvV0HHO4pH3ZiRrLIAQQ3gJMwnbyU6HuylfcbofsPn8XyAfGdjGZgx97lA2wLDbFAollvfA34_jYH_tT097qSuJJslnQyDQNayRz1erBvFEkWWS42cUpGBOoAiMKYSm3aFB4TjcQqLFw",
    ctaLabel: "Explore Services",
    ctaHref: "#services",
  },
  {
    eyebrow: "Vertical Transport Division",
    heading: ["Elevating Thousands", "to Their Doors."],
    body: "A strong technical team of highly qualified engineers and technicians, dedicated to elevator installation and maintenance.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
    ctaLabel: "View Elevator Systems",
    ctaHref: "#elevators",
  },
  {
    eyebrow: "Precast Concrete Division",
    heading: ["Sustainable Concrete", "Solutions."],
    body: "Durable, efficient concrete manufacturing with a focus on long-term environmental responsibility and performance.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2400&auto=format&fit=crop",
    ctaLabel: "See Our Concrete Works",
    ctaHref: "#concrete",
  },
  {
    eyebrow: "Real Estate Division",
    heading: ["Building Excellence,", "Shaping the Future."],
    body: "Superior real estate and contracting services delivering efficiency, effectiveness, and lasting value for money.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2400&auto=format&fit=crop",
    ctaLabel: "View Our Properties",
    ctaHref: "#properties",
  },
];

const AUTOPLAY_MS = 6000;

function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = setTimeout(() => {
      setActive((a) => (a + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timerRef.current);
  }, [active, paused]);

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-[#00293d]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.heading.join(" ")}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === active ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={i !== active}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center will-change-transform ${
              i === active ? "animate-kenburns" : ""
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#00293d]/90 via-[#00293d]/40 to-transparent" />

          <div className="relative h-full flex items-center px-8 max-w-7xl mx-auto">
            <div className="max-w-2xl text-white">
              <span
                className={`inline-block text-[#F2994A] uppercase tracking-widest text-sm font-bold transition-all duration-700 delay-150 ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {slide.eyebrow}
              </span>

              <h1
                className={`text-5xl md:text-7xl font-extrabold mt-5 leading-tight transition-all duration-700 delay-300 ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {slide.heading.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </h1>

              <p
                className={`text-lg mt-6 text-gray-200 transition-all duration-700 delay-450 ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {slide.body}
              </p>

              <div
                className={`flex gap-4 mt-8 transition-all duration-700 delay-600 ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <a
                  href={slide.ctaHref}
                  className="bg-[#F2994A] text-[#00293d] px-8 py-4 rounded-lg font-bold uppercase hover:bg-[#f2a968] transition-colors"
                >
                  {slide.ctaLabel}
                </a>
                <a
                  href="#work"
                  className="border border-white/40 px-8 py-4 rounded-lg uppercase hover:bg-white/10 transition-colors"
                >
                  View Our Work
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        .animate-kenburns {
          animation: kenburns ${AUTOPLAY_MS + 1000}ms ease-out forwards;
        }
      `}</style>
    </section>
  );
}

export default Hero;