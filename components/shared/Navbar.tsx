"use client";

import { useState, useEffect, useCallback, memo } from "react";
import { Menu, X, ChefHat } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" },
];

function NavbarComponent() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    let previous = false;

    const handleScroll = () => {
      const current = window.scrollY > 60;

      if (current !== previous) {
        previous = current;
        setScrolled(current);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0805]/95 backdrop-blur-md border-b border-[rgba(201,151,58,0.2)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
      style={{
        willChange: "transform, background-color",
      }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 shrink-0"
          aria-label="Prime Steak House"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9973a]/30 bg-[#111]">
            <ChefHat size={22} className="text-[#c9973a]" strokeWidth={1.75} />
          </div>

          <div>
            <span
              className="block leading-none text-[#f5ede0]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "17px",
                fontWeight: 700,
              }}
            >
              Prime
            </span>

            <span
              className="block leading-none tracking-[0.25em] text-[#c9973a]"
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "9px",
                fontWeight: 600,
              }}
            >
              STEAK HOUSE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="group relative text-[#c9b08a] transition-colors hover:text-[#c9973a]"
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                }}
              >
                {link.label.toUpperCase()}

                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c9973a] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/admin"
            className="inline-flex items-center border border-[#c9973a]/40 px-5 py-2.5 text-[#c9973a] transition-all duration-300 hover:bg-[#c9973a] hover:text-[#0a0805]"
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.15em",
            }}
          >
            ADMIN
          </a>

          <a
            href="#reservation"
            className="inline-flex items-center border border-[#c9973a] px-6 py-2.5 text-[#c9973a] transition-all duration-300 hover:bg-[#c9973a] hover:text-[#0a0805]"
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.15em",
            }}
          >
            RESERVE TABLE
          </a>
        </div>
        {/* Mobile Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={toggleMenu}
          className="lg:hidden rounded-md p-2 text-[#c9973a]"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="overflow-hidden border-t border-[rgba(201,151,58,0.15)] bg-[#0a0805]/98 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-5 px-6 py-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block text-[#c9b08a] transition-colors hover:text-[#c9973a]"
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                    }}
                  >
                    {link.label.toUpperCase()}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  onClick={closeMenu}
                  className="block text-[#c9b08a] transition-colors hover:text-[#c9973a]"
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                  }}
                >
                  ADMIN
                </a>
              </li>
              <li>
                <a
                  href="#reservation"
                  onClick={closeMenu}
                  className="block w-full border border-[#c9973a] px-6 py-3 text-center text-[#c9973a]"
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                  }}
                >
                  RESERVE TABLE
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export const Navbar = memo(NavbarComponent);
