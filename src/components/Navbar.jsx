import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 z-50 h-18 w-full border-b border-[#0C4059]/10 bg-white shadow-sm md:bg-white/90 md:backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <NavLink
          to="/"
          onClick={closeMenu}
          className="shrink-0 whitespace-nowrap text-lg font-bold text-[#0C4059] sm:text-2xl"
        >
          HOME ELECTRICITY
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative uppercase text-sm font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-[#F2994A]"
                    : "text-[#0C4059] hover:text-[#F2994A]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-0.5 rounded-full bg-[#F2994A] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/contact"
            className="hidden rounded-lg bg-[#0C4059] px-6 py-3 text-sm font-bold uppercase text-white transition-colors duration-300 hover:bg-[#F2994A] md:block"
          >
            Contact Us
          </NavLink>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0C4059]/20 text-[#0C4059] transition-colors hover:bg-[#0C4059]/5 md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${isMenuOpen ? "block" : "hidden"} absolute top-full left-0 w-full border-b bg-white shadow-lg md:hidden`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-bold uppercase transition-colors ${
                  isActive
                    ? "bg-[#F2994A]/10 text-[#F2994A]"
                    : "text-[#0C4059] hover:bg-[#0C4059]/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="mt-2 rounded-lg bg-[#0C4059] px-4 py-3 text-center text-sm font-bold uppercase text-white transition-colors hover:bg-[#F2994A]"
          >
            Contact Us
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
