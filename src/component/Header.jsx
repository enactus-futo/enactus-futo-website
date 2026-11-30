import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo1 from "../assets/logo1.png";
import Logo2 from "../assets/logo2.png";
import { motion, AnimatePresence } from "framer-motion";

// Items with `children` render a dropdown. Edit the routes to match your app.
const navLinks = [
  { label: "Home", to: "/" },
  {
    label: "About us",
    children: [
      { label: "Who we are", to: "/about" },
      { label: "Team", to: "/team" },
    ],
  },
  { label: "Achievements", to: "/achievements" },
  {
    label: "News & more",
    children: [
      { label: "News", to: "/news" },
      { label: "Gallery", to: "/gallery" },
    ],
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // desktop
  const [openMobileGroup, setOpenMobileGroup] = useState(null); // mobile
  const [hovered, setHovered] = useState(null); // key of the hovered desktop item
  const navRef = useRef(null);
  const location = useLocation();

  // Close everything on route change
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  }, [location.pathname]);

  // Scroll: switch header style + close mobile menu
  useEffect(() => {
    let lastY = window.scrollY;
    setScrolled(lastY > 20);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y !== lastY) setMenuOpen(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const isGroupActive = (item) =>
    item.children?.some((c) => location.pathname === c.to);

  const itemKey = (item) => item.to ?? item.label;
  const isItemActive = (item) =>
    item.children
      ? isGroupActive(item)
      : item.to === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.to);

  // The orange pill sits on the hovered item, or falls back to the active one
  const activeItem = navLinks.find(isItemActive);
  const highlighted = hovered ?? (activeItem ? itemKey(activeItem) : null);

  const Pill = () => (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 rounded-full bg-[#F5A623]"
      transition={{ type: "spring", stiffness: 400, damping: 32 }}
    />
  );

  const idleText = scrolled ? "text-[#1a1a1a]" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[#FBF8F2] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-14">
        <div className="relative flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 h-12 md:h-14">
            <img
              src={`${scrolled ? Logo2 : Logo1}`}
              alt="Enactus Logo"
              className="h-full w-auto"
            />
          </Link>

          {/* Desktop pill nav (centered) */}
          <nav
            ref={navRef}
            onMouseLeave={() => setHovered(null)}
            className={`hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 rounded-full p-1 transition-colors duration-300 ${
              scrolled ? "bg-[#EDE8DF]" : "bg-[#2b3340]/70 backdrop-blur-md"
            }`}
          >
            {navLinks.map((item) => {
              const key = itemKey(item);
              const on = highlighted === key;
              const textClass = on ? "text-[#1B1464]" : idleText;

              return item.children ? (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => {
                    setHovered(key);
                    setOpenDropdown(item.label);
                  }}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.label ? null : item.label,
                      )
                    }
                    aria-expanded={openDropdown === item.label}
                    className={`relative flex items-center gap-1 px-4 py-2.5 rounded-full text-base font-semibold whitespace-nowrap transition-colors duration-200 font-sans ${textClass}`}
                  >
                    {on && <Pill />}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full pt-3"
                      >
                        <div
                          className={`min-w-48 rounded-2xl p-2 shadow-xl ${
                            scrolled
                              ? "bg-[#EDE8DF]"
                              : "bg-[#2b3340]/90 backdrop-blur-md"
                          }`}
                        >
                          {item.children.map((child) => (
                            <NavLink
                              key={child.to}
                              to={child.to}
                              className={({ isActive }) =>
                                `block px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
                                  isActive
                                    ? "bg-[#F5A623] text-[#1B1464]"
                                    : `${idleText} hover:bg-[#F5A623] hover:text-[#1B1464]`
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={key}
                  to={item.to}
                  end={item.to === "/"}
                  onMouseEnter={() => setHovered(key)}
                  className={`relative px-4 py-2.5 rounded-full text-base font-semibold whitespace-nowrap transition-colors duration-200 font-sans ${textClass}`}
                >
                  {on && <Pill />}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Contact button */}
          <Link
            to="/contact"
            className={`hidden md:inline-flex items-center px-6 py-3 rounded-full text-base font-semibold font-sans transition-colors duration-300 ${
              scrolled
                ? "bg-[#1a1511] text-white hover:bg-[#F5A623] hover:text-[#1B1464]"
                : "bg-[#F5A623] text-[#1B1464] hover:brightness-95"
            }`}
          >
            Contact us
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className={`md:hidden p-2 rounded-full transition-colors duration-300 ${
              scrolled
                ? "bg-[#EDE8DF] text-[#1a1a1a]"
                : "bg-[#2b3340]/70 backdrop-blur-md text-white"
            }`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
          >
            <nav
              className={`mx-4 mb-4  p-3 flex flex-col gap-1 ${
                scrolled ? "bg-[#EDE8DF]" : "bg-[#2b3340]/90 backdrop-blur-md"
              }`}
            >
              {navLinks.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <button
                      onClick={() =>
                        setOpenMobileGroup(
                          openMobileGroup === item.label ? null : item.label,
                        )
                      }
                      className={`w-full flex items-center justify-between px-5 py-3 rounded-full text-base font-semibold ${
                        isGroupActive(item)
                          ? "bg-[#F5A623] text-[#1B1464]"
                          : idleText
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          openMobileGroup === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileGroup === item.label && (
                      <div className="flex flex-col gap-1 pl-4 pt-1">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            className={({ isActive }) =>
                              `px-5 py-2.5 rounded-full text-sm font-semibold ${
                                isActive
                                  ? "bg-[#F5A623] text-[#1B1464]"
                                  : idleText
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `px-5 py-3 rounded-full text-base font-semibold ${
                        isActive ? "bg-[#F5A623] text-[#1B1464]" : idleText
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
              <Link
                to="/contact"
                className={`mt-2 text-center px-5 py-3 rounded-full text-base font-semibold ${
                  scrolled
                    ? "bg-[#1a1511] text-white"
                    : "bg-[#F5A623] text-[#1B1464]"
                }`}
              >
                Contact us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
