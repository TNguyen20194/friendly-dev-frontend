import { useState } from "react";
import { NavLink } from "react-router";
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const base = "transition hover:text-blue-400";
  const active = "text-blue-400 font-semibold";

  const navLinks = [
    {
      title: "Home",
      to: "/",
    },
    {
      title: "Projects",
      to: "/projects",
    },
    {
      title: "Blog",
      to: "/blog",
    },
    {
      title: "About",
      to: "/about",
    },
    {
      title: "Contact",
      to: "/contact",
    },
  ];

  return (
    <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>The Friendly Developer</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            {navLinks.map((nav) => (
              <NavLink
                key={nav.title}
                to={nav.to}
                className={({ isActive }) => (isActive ? active : base)}
              >
                {" "}
                {nav.title}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            className="text-blue-400 text-xl cursor-pointer"
            title="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 border-t boder-gray-700 px-6 py-4 space-y-2 space-x-4 text-center">
          {navLinks.map((nav) => (
            <NavLink
              key={nav.title}
              to={nav.to}
              className={({ isActive }) => (isActive ? active : base)}
              onClick={() => setMenuOpen(false)}
            >
              {" "}
              {nav.title}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
