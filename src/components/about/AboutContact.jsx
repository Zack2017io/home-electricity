import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

function AboutContact() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-[#0C4059] via-[#145B7A] to-[#0C4059] py-24">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#F2994A]/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center text-white">
          <span className="text-sm uppercase tracking-[0.3em] text-[#F2994A]">
            Let's Work Together
          </span>

          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Ready to Power Your Next Project?
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-200">
            Whether you need electrical installations, solar energy
            solutions, CCTV security systems, or electrical maintenance,
            H.E Electrical Company Ltd is ready to provide safe, reliable,
            and professional services.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {/* Phone */}
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <Phone
              className="mx-auto text-[#F2994A]"
              size={34}
            />

            <h3 className="mt-5 font-semibold text-white">
              Call Us
            </h3>

            <p className="mt-2 text-gray-300">
              +255 686 577 658
            </p>
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <Mail
              className="mx-auto text-[#F2994A]"
              size={34}
            />

            <h3 className="mt-5 font-semibold text-white">
              Email
            </h3>

            <p className="mt-2 wrap-break-word text-gray-300">
              info@heelectrical.co.tz
            </p>
          </div>

          {/* Instagram */}
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <FaInstagram
             className="mx-auto text-[#F2994A]"
             size={34}
            />

            <h3 className="mt-5 font-semibold text-white">
              Instagram
            </h3>

            <p className="mt-2 text-gray-300">
              @home_electricity
            </p>
          </div>

          {/* Location */}
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <MapPin
              className="mx-auto text-[#F2994A]"
              size={34}
            />

            <h3 className="mt-5 font-semibold text-white">
              Location
            </h3>

            <p className="mt-2 text-gray-300">
              Tanzania
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-16 text-center">
          <button
            type="button"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F2994A] px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#e68736]"
          >
            Contact Us Today

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutContact;
