
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Zap,
  Sun,
  ShieldCheck,
  Lightbulb,
  ChevronRight,
} from "lucide-react";

function Footer() {
  const services = [
    {
      name: "Electrical Line & Distribution",
      href: "/services#electrical-line-distribution",
    },
    {
      name: "Building Electrical Wiring",
      href: "/services#building-electrical-wiring",
    },
    {
      name: "Solar Hybrid Systems",
      href: "/services#solar-hybrid-systems",
    },
    {
      name: "CCTV & Security Systems",
      href: "/services#security-automation",
    },
    {
      name: "Electric Fence & Gate Motors",
      href: "/services#security-automation",
    },
    {
      name: "Air Conditioning Services",
      href: "/services#air-conditioning",
    },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Contact Us", path: "/contact" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF size={16} />,
      href: "https://www.facebook.com/",
      hover: "hover:bg-blue-600",
    },
    {
      name: "Instagram",
      icon: <FaInstagram size={17} />,
      href: "https://instagram.com/home_electricity",
      hover: "hover:bg-pink-600",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn size={16} />,
      href: "https://www.linkedin.com/",
      hover: "hover:bg-blue-700",
    },
    {
      name: "Twitter",
      icon: <FaXTwitter size={16} />,
      href: "https://x.com/",
      hover: "hover:bg-[#000000]",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#00293D] text-white">
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#00B4D8]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#F5B700]/10 blur-3xl" />

      {/* Top Energy Strip */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 sm:px-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5B700]/10 text-[#F5B700]">
              <Zap size={20} className="animate-pulse" />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                Powering Your Home, Business & Future
              </p>
              <p className="text-xs text-gray-400">
                Reliable electrical & renewable energy solutions
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="group flex items-center gap-2 rounded-full border border-[#F5B700]/40 bg-[#F5B700]/10 px-5 py-2.5 text-sm font-semibold text-[#F5B700] transition-all duration-300 hover:border-[#F5B700] hover:bg-[#F5B700] hover:text-[#00293D] hover:shadow-lg hover:shadow-[#F5B700]/20"
          >
            Get a Free Consultation
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Company Information */}
          <div className="lg:col-span-4">
            <div className="group mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5B700] text-[#00293D] shadow-lg shadow-[#F5B700]/20 transition-all duration-500 group-hover:rotate-6 group-hover:scale-105">
                <Zap size={25} strokeWidth={2.5} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                  H.E
                </h2>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B700]">
                  Electrical Company Ltd
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-300">
              H.E Electrical Company Ltd is a professional electrical and
              renewable energy company delivering reliable, safe, and
              innovative electrical, solar, security, and energy solutions for
              residential, commercial, and industrial clients.
            </p>

            {/* Company Highlights */}
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B700]/30 hover:bg-white/[0.07]">
                <Zap size={18} className="mb-2 text-[#F5B700]" />
                <p className="text-xs font-semibold text-white">
                  Reliable
                </p>
                <p className="mt-1 text-[10px] text-gray-400">
                  Power Solutions
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4D8]/30 hover:bg-white/[0.07]">
                <Sun size={18} className="mb-2 text-[#00B4D8]" />
                <p className="text-xs font-semibold text-white">
                  Sustainable
                </p>
                <p className="mt-1 text-[10px] text-gray-400">
                  Solar Energy
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-white/[0.07]">
                <ShieldCheck size={18} className="mb-2 text-green-400" />
                <p className="text-xs font-semibold text-white">
                  Secure
                </p>
                <p className="mt-1 text-[10px] text-gray-400">
                  Safety Systems
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Follow Our Socials
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/6 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-transparent hover:text-white hover:shadow-lg ${social.hover}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-white">
              <span className="h-5 w-1 rounded-full bg-[#F5B700]" />
              Company
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-1.5 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#F5B700] opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-white">
              <span className="h-5 w-1 rounded-full bg-[#00B4D8]" />
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="group flex items-start gap-2 text-sm leading-5 text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <ChevronRight
                      size={14}
                      className="mt-0.5 shrink-0 text-[#00B4D8] transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-white">
              <span className="h-5 w-1 rounded-full bg-green-400" />
              Contact Us
            </h3>

            <div className="space-y-4">
              {/* Location */}
              <div className="group flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#F5B700] transition-all duration-300 group-hover:border-[#F5B700]/30 group-hover:bg-[#F5B700]/10">
                  <MapPin size={18} />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Location
                  </p>
                  <p className="mt-1 text-sm leading-6 text-gray-300">
                    Dar es Salaam,
                    <br />
                    Tanzania
                  </p>
                </div>
              </div>

              {/* Phone */}
              <a
                href="tel:+255686577658"
                className="group flex gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#00B4D8] transition-all duration-300 group-hover:border-[#00B4D8]/30 group-hover:bg-[#00B4D8]/10">
                  <Phone size={18} />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Call Us
                  </p>
                  <p className="mt-1 text-sm text-gray-300 transition-colors duration-300 group-hover:text-white">
                    +255 686 577 658
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@homeelectricity.com"
                className="group flex gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-green-400 transition-all duration-300 group-hover:border-green-400/30 group-hover:bg-green-400/10">
                  <Mail size={18} />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Email
                  </p>
                  <p className="mt-1 break-all text-sm text-gray-300 transition-colors duration-300 group-hover:text-white">
                    info@homeelectricity.com
                  </p>
                </div>
              </a>
            </div>

            {/* Mission Card */}
            <div className="mt-7 rounded-2xl border border-[#F5B700]/20 bg-linear-to-br from-[#F5B700]/10 to-transparent p-5">
              <div className="mb-3 flex items-center gap-2">
                <Lightbulb size={18} className="text-[#F5B700]" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5B700]">
                  Our Mission
                </p>
              </div>

              <p className="text-sm leading-6 text-gray-300">
                To build long-term customer relationships through professional
                workmanship, excellent service, and dependable energy
                solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="text-center text-xs text-gray-500 md:text-left">
            © {new Date().getFullYear()} H.E Electrical Company Ltd. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500 md:justify-end">
            <span className="transition-colors hover:text-gray-300">
              Professional
            </span>

            <span className="h-1 w-1 rounded-full bg-gray-600" />

            <span className="transition-colors hover:text-gray-300">
              Reliable
            </span>

            <span className="h-1 w-1 rounded-full bg-gray-600" />

            <span className="transition-colors hover:text-gray-300">
              Sustainable
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

