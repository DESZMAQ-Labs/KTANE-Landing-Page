import { useState } from "react";
import { Link } from "react-router";
import logo from "/ktane-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navbarButtons = [
    { title: "How It Works", path: "/" },
    { title: "Modules", path: "/" },
    { title: "About", path: "/" },
    { title: "User Manual", path: "/user-manual" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="relative z-50 bg-base-100 border-y border-base-content/25 shadow-sm px-4 sm:px-8 lg:px-20">
      <div className="navbar min-h-16 px-0">
        {/* Brand */}
        <div className="navbar-start">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center hover:scale-105 transition-transform"
          >
            <img
              src={logo}
              alt="KTANE Logo"
              className="w-[30px] mr-2 drop-shadow-[0_0_8px_rgba(34,197,94,0.85)]"
            />
            <span className="text-xl font-bold">KTANE</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-end hidden lg:flex gap-6 xl:gap-10">
          {navbarButtons.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className="btn btn-ghost text-base-content/75 font-semibold"
            >
              {item.title}
            </Link>
          ))}

          <Link
            to="/get-started"
            className="btn btn-outline border-2 btn-primary"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="navbar-end lg:hidden">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="btn btn-ghost btn-square"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        id="mobile-navigation"
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden min-h-0">
          <ul className="menu w-full gap-1 px-0 pt-2 pb-4 border-t border-base-content/10">
            {navbarButtons.map((item) => (
              <li key={item.title}>
                <Link
                  to={item.path}
                  onClick={closeMenu}
                  tabIndex={isOpen ? 0 : -1}
                  className="text-base-content/80 font-medium py-3"
                >
                  {item.title}
                </Link>
              </li>
            ))}

            <li className="mt-2">
              <Link
                to="/get-started"
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                className="btn btn-outline border-2 btn-primary w-full"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
