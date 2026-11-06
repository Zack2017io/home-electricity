import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  return (
    <nav className="fixed top-0 z-50 h-18 w-full border-b bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-[#0C4059]"
        >
          HOME ELECTRICITY
        </NavLink>

        {/* Desktop Menu */}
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

        <NavLink
          to="/contact"
          className="rounded-lg bg-[#0C4059] px-6 py-3 text-sm font-bold uppercase text-white transition-colors duration-300 hover:bg-[#F2994A]"
        >
          Contact Us
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;