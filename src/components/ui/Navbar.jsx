import logo from "/ktane-logo.png";
import { Link } from "react-router";

export default function Navbar() {
  const navbarButtons = [
    { title: "How It Works", path: "/" },
    { title: "Modules", path: "/" },
    { title: "About", path: "/" },
    { title: "User Manual", path: "/user-manual" },
  ];

  return (
    <div className="px-20 max-lg:collapse bg-base-100 border border-r-0 border-l-0 border-t-base-content/25 border-b-base-content/25 shadow-sm">
      <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
      <label
        htmlFor="navbar-1-toggle"
        className="fixed inset-0 hidden max-lg:peer-checked:block"
      ></label>
      <div className="collapse-title navbar">
        <div className="navbar-start">
          <div className="flex flex-row justify-center items-center hover:scale-105 transition-all hover:cursor-default">
            <img
              src={logo}
              alt="KTANE Logo"
              className="w-[30px] mr-2 drop-shadow-[0_0_8px_rgba(34,197,94,0.85)]"
            />
            <h1 className="text-xl font-bold leading-loose">KTANE</h1>
          </div>
        </div>
        <div className="navbar-end flex flex-row gap-10">
          {navbarButtons.map((item, index) => {
            return (
              <Link to={item.path} className="flex">
                <button key={index} className="btn btn-ghost">
                  <h3 className="text-base-content/75">{item.title}</h3>
                </button>
              </Link>
            );
          })}
          <Link to="/get-started" className="flex">
            <button className="btn btn-outline border-2 btn-primary transition-all">
              Get Started
            </button>
          </Link>
        </div>
      </div>

      <div className="collapse-content lg:hidden z-1">
        <ul className="menu">
          <li>
            <button>Item 1</button>
          </li>
          <li>
            <button>Parent</button>
            <ul>
              <li>
                <button>Submenu 1</button>
              </li>
              <li>
                <button>Submenu 2</button>
              </li>
            </ul>
          </li>
          <li>
            <button>Item 3</button>
          </li>
        </ul>
      </div>
    </div>
  );
}
