import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiMapPin,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/solutions" },
  { name: "PM Surya Ghar", path: "/pm-surya-ghar" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  // Navigate to Contact page for free quote
  const handleQuoteClick = () => {
    setMobileOpen(false);
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Navigate to Login page
  const handleLoginClick = () => {
    setMobileOpen(false);
    navigate("/login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      {/* Top Contact Bar */}
      <div className="hidden bg-[#05291f] text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px]">
          <div className="flex items-center gap-2 text-white/80">
            <FiMapPin className="text-lime-400" />
            Shevake Complex, B.Ed. College Road, Sangamner
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:elighenergy1@gmail.com"
              className="flex items-center gap-2 transition hover:text-lime-400"
            >
              <FiMail className="text-lime-400" />
              elighenergy1@gmail.com
            </a>

            <a
              href="tel:9822869998"
              className="flex items-center gap-2 transition hover:text-lime-400"
            >
              <FiPhone className="text-lime-400" />
              9822869998 / 9309129933
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-green-100 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 md:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 48 48" className="h-12 w-12">
                <g fill="#1688db" transform="skewX(-22)">
                  <rect x="13" y="3" width="12" height="9" />
                  <rect x="28" y="3" width="12" height="9" />
                  <rect x="8" y="16" width="12" height="9" />
                  <rect x="23" y="16" width="12" height="9" />
                  <rect x="3" y="29" width="12" height="9" />
                  <rect x="18" y="29" width="12" height="9" />
                </g>
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-[#073d2c] md:text-2xl">
                Elight Energy
              </h1>

              <p className="text-[10px] italic tracking-wide text-gray-500 md:text-xs">
                The Future is Solar Powered
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative flex items-center rounded-full px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#c7f442] text-[#073d2c]"
                      : "text-gray-600 hover:bg-green-50 hover:text-[#073d2c]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Login Icon */}
            <button
              onClick={handleLoginClick}
              title="Login Portal"
              aria-label="Login Portal"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-green-50 text-[#073d2c] transition-all duration-300 hover:border-[#c7f442] hover:bg-[#c7f442] hover:shadow-md"
            >
              <FiUser
                size={20}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </button>

            {/* Free Quote Button */}
            <button
              onClick={handleQuoteClick}
              className="group flex items-center gap-3 rounded-full bg-[#073d2c] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0d5b40] hover:shadow-lg hover:shadow-green-900/20"
            >
              Get Free Quote
              <FiArrowUpRight
                size={18}
                className="transition-transform group-hover:rotate-45"
              />
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Login Icon */}
            <button
              onClick={handleLoginClick}
              title="Login Portal"
              aria-label="Login Portal"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-green-50 text-[#073d2c] transition hover:bg-[#c7f442]"
            >
              <FiUser size={20} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-xl text-[#073d2c] transition hover:bg-lime-100"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={mobileOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {mobileOpen ? <FiX /> : <FiMenu />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-green-100 bg-white lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 md:px-8">
                {links.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-5 py-3.5 text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-[#c7f442] text-[#073d2c]"
                            : "text-gray-600 hover:bg-green-50 hover:text-[#073d2c]"
                        }`
                      }
                    >
                      {link.name}
                      <FiArrowUpRight className="text-base opacity-50" />
                    </NavLink>
                  </motion.div>
                ))}

                {/* Mobile Login Link */}
                <button
                  onClick={handleLoginClick}
                  className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl border border-green-200 bg-green-50 py-4 text-sm font-bold text-[#073d2c] transition hover:bg-lime-100"
                >
                  <FiUser />
                  Login / Register
                </button>

                {/* Mobile Free Quote CTA */}
                <button
                  onClick={handleQuoteClick}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#073d2c] py-4 text-sm font-bold text-white transition hover:bg-[#0d5b40]"
                >
                  Get Free Quote
                  <FiArrowUpRight />
                </button>

                {/* Mobile Contact Details */}
                <div className="mt-3 flex flex-col gap-4 border-t border-green-100 pt-5 text-xs text-gray-500">
                  <a
                    href="tel:9822869998"
                    className="flex items-center gap-3 transition hover:text-emerald-800"
                  >
                    <FiPhone className="text-emerald-700" />
                    9822869998 / 9309129933
                  </a>

                  <a
                    href="mailto:elighenergy1@gmail.com"
                    className="flex items-center gap-3 transition hover:text-emerald-800"
                  >
                    <FiMail className="text-emerald-700" />
                    elighenergy1@gmail.com
                  </a>

                  <div className="flex items-start gap-3">
                    <FiMapPin className="mt-0.5 shrink-0 text-emerald-700" />
                    Shevake Complex, B.Ed. College Road, Sangamner
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
