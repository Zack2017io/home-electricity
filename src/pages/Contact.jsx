import { useState } from "react";
import {
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiArrowRight,
  FiCheckCircle,
  FiInstagram,
  FiZap,
} from "react-icons/fi";

const contactInfo = [
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+255 686 577 658",
    link: "tel:+255686577658",
  },
  {
    icon: FiInstagram,
    title: "Instagram",
    value: "@home_electricity",
    link: "https://instagram.com/home_electricity",
  },
  {
    icon: FiMapPin,
    title: "Service Area",
    value: "Tanzania",
    link: null,
  },
  {
    icon: FiClock,
    title: "Working Hours",
    value: "Mon - Sat | 8:00 AM - 6:00 PM",
    link: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace this with your backend/API submission later.
    console.log("Contact Form:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0] pt-18 text-[#1c1c18]">
      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#062C3A]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(
                circle at 100% 0%,
                rgba(244, 185, 66, 0.10),
                transparent 35%
              ),
              radial-gradient(
                circle at 0% 100%,
                rgba(14, 165, 168, 0.10),
                transparent 35%
              )
            `,
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <FiZap className="text-[#F4B942]" />
              Home Electricity
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s Power Your
              <span className="block text-[#F4B942]">
                Next Project.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Whether you need electrical installation, solar energy
              solutions, security systems, or ongoing maintenance, our team
              is ready to help you with reliable and professional solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F4B942] px-6 py-3 font-semibold text-[#062C3A] transition hover:bg-[#f7ca67]"
              >
                Get In Touch
                <FiArrowRight />
              </a>

              <a
                href="tel:+255686577658"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
              >
                <FiPhone />
                +255 686 577 658
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT INFORMATION
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;

            const content = (
              <div className="flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#062C3A] text-[#F4B942]">
                  <Icon size={22} />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>

                  <p className="mt-1 font-semibold text-[#1c1c18]">
                    {item.value}
                  </p>
                </div>
              </div>
            );

            return item.link ? (
              <a
                key={item.title}
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {content}
              </a>
            ) : (
              <div key={item.title}>{content}</div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          CONTACT FORM + COMPANY INTRO
      ========================================================= */}
      <section
        id="contact-form"
        className="mx-auto max-w-7xl px-6 pb-20 lg:px-8"
      >
        <div className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div className="bg-[#062C3A] p-8 text-white sm:p-12">
            <div className="max-w-xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4B942]">
                Contact Home Electricity
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Professional solutions for every electrical need.
              </h2>

              <p className="mt-6 leading-7 text-white/70">
                Home Electricity is a professional electrical and renewable
                energy company dedicated to providing high-quality electrical
                installation, maintenance, solar energy, and security
                solutions.
              </p>

              <p className="mt-4 leading-7 text-white/70">
                Our skilled technicians and engineers are committed to
                delivering safe, reliable, cost-effective, and sustainable
                solutions for residential, commercial, and industrial clients.
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-4">
                  <FiCheckCircle className="mt-1 shrink-0 text-[#F4B942]" />
                  <div>
                    <h3 className="font-semibold">
                      Professional Workmanship
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      Quality installations carried out by skilled
                      professionals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FiCheckCircle className="mt-1 shrink-0 text-[#F4B942]" />
                  <div>
                    <h3 className="font-semibold">
                      Safe & Reliable Solutions
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      Solutions designed with safety, reliability, and
                      efficiency in mind.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FiCheckCircle className="mt-1 shrink-0 text-[#F4B942]" />
                  <div>
                    <h3 className="font-semibold">
                      Sustainable Energy
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      Innovative solar and renewable energy solutions for a
                      better future.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-sm text-white/50">
                  Powering your home, business, and future with excellence!
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="p-8 sm:p-12">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0B7285]">
                Send Us A Message
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Tell us what you need.
              </h2>

              <p className="mt-3 text-gray-500">
                Fill in the form below and our team will get back to you.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
                <FiCheckCircle className="mt-0.5 shrink-0" />

                <div>
                  <p className="font-semibold">Message submitted!</p>
                  <p className="mt-1 text-sm">
                    Thank you for contacting Home Electricity. We&apos;ll get
                    back to you soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0B7285] focus:ring-2 focus:ring-[#0B7285]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0B7285] focus:ring-2 focus:ring-[#0B7285]/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+255..."
                    className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0B7285] focus:ring-2 focus:ring-[#0B7285]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Service Required
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0B7285] focus:ring-2 focus:ring-[#0B7285]/10"
                  >
                    <option value="">Select a service</option>
                    <option value="Electrical Wiring">
                      Electrical Wiring
                    </option>
                    <option value="Power Distribution">
                      Power Distribution
                    </option>
                    <option value="Solar Installation">
                      Solar Installation
                    </option>
                    <option value="CCTV Installation">
                      CCTV Installation
                    </option>
                    <option value="Electric Fence">
                      Electric Fence
                    </option>
                    <option value="Gate Motor">
                      Gate Motor
                    </option>
                    <option value="AC Installation">
                      AC Installation & Maintenance
                    </option>
                    <option value="General Maintenance">
                      General Electrical Maintenance
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or electrical requirements..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0B7285] focus:ring-2 focus:ring-[#0B7285]/10"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#062C3A] px-6 py-4 font-semibold text-white transition hover:bg-[#0B7285]"
              >
                Send Message
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#062C3A] px-8 py-14 text-center sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F4B942]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#0B7285]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4B942]">
              Home Electricity
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Powering your home, business, and future with excellence.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/65">
              Get in touch with our team today and let&apos;s create a safe,
              reliable, efficient, and sustainable solution for your project.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="tel:+255686577658"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F4B942] px-6 py-3 font-bold text-[#062C3A] transition hover:bg-[#f7ca67]"
              >
                <FiPhone />
                Call Us Now
              </a>

              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-bold text-white transition hover:bg-white/20"
              >
                Request a Service
                <FiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}