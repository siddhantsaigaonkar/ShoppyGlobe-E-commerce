import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import logo from "../assets/logo.png";
import { ShoppingCart } from "lucide-react";
import { Heart } from "lucide-react";
import { useSelector } from "react-redux";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const items = useSelector((state) => state.cart.items);
  
  console.log(items);

  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about-us",
    },
    {
      name: "All Product",
      path: "/all-product",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-2">
        {/* Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="ShoppyGlobe"
            className="h-10 w-auto transition-transform duration-300 hover:scale-105 md:h-12 lg:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative inline-block px-1 py-1 text-lg xl:text-xl transition-colors duration-300

  before:absolute before:left-0 before:top-0 before:h-[2px] before:w-full
  before:bg-[#5aa208] before:origin-left before:scale-x-0
  before:transition-transform before:duration-300

  after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-full
  after:bg-[#5aa208] after:origin-right after:scale-x-0
  after:transition-transform after:duration-300

  hover:before:scale-x-100
  hover:after:scale-x-100

  ${
    isActive
      ? "text-[#FB4B02] font-semibold "
      : "text-gray-700 hover:text-[#FB4B02]"
  }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Desktop Search */}
          <div className="relative hidden lg:block bg-[#fff7f5]">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-72 rounded-md border border-gray-300 py-2 pl-10 pr-4 outline-none transition focus:border-[#FB4B02]"
            />
          </div>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative text-2xl text-gray-700 transition hover:text-[#FB4B02]"
          >
            <ShoppingCart />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#FB4B02] text-[10px] font-semibold text-white">
            {items.length}
            </span>
          </NavLink>
          <Heart />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-gray-700 md:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 lg:hidden">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 outline-none transition focus:border-[#FB4B02] bg-[#fff7f5]"
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-4 mb-4 rounded-xl bg-white shadow-lg md:hidden">
          <ul className="flex flex-col p-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 transition ${
                      isActive
                        ? "bg-orange-50 font-semibold text-[#FB4B02]"
                        : "text-gray-700 hover:bg-gray-100 hover:text-[#FB4B02]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}

            <li>
              <NavLink
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-gray-700 transition hover:bg-gray-100 hover:text-[#FB4B02]"
              >
                🛒 Cart (0)
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;