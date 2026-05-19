"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "./Button";
import logo from "../assets/Frame.svg";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const Header = ({ theme = "dark" }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubMenu, setActiveMobileSubMenu] = useState(null);

  const [hide, setHide] = useState(false);
  const [shadow, setShadow] = useState(false);
  const timeoutRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    let lastScroll = 0;
    let ticking = false;

    const scrollHandler = () => {
      const currentScroll = window.scrollY;

      if (currentScroll <= 0) {
        setHide(false);
        setShadow(false);
      } else if (currentScroll > lastScroll) {
        setHide(true);
        setShadow(false);
      } else if (currentScroll < lastScroll) {
        setHide(false);
        setShadow(true);
      }

      lastScroll = currentScroll;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          scrollHandler();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleClick = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 300);
  };

  const toggleMobileSubMenu = (menu) => {
    setActiveMobileSubMenu(activeMobileSubMenu === menu ? null : menu);
  };

  const menus = {
    about: [
      { title: "About Us", href: "/about#careers" },
      { title: "Team", href: "/about#team" },
      { title: "Updates", href: "/journalism" },
      { title: "Contact", href: "/contact" },
    ],
    services: [
      { title: "Mentorship", href: "/services/mentorship" },
      { title: "Career Guidance", href: "/services/career-guidance" },
      { title: "Academy", href: "/services/academy" },
    ],
  };

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Services", href: "/services", subMenu: "services" },
    { title: "Testimonials", href: "/testimonials" },
    { title: "FAQ", href: "/faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ease-in-out
        ${hide ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          className={`transition-all duration-300 ease-in-out ${
            shadow
              ? "bg-black/80 backdrop-blur-[12px]  shadow-lg"
              : "bg-transparent"
          }`}
        >
          <div className="layout-grid">
            <div
              className={`flex items-center justify-between transition-all duration-300 ${
                shadow ? "py-3 md:py-4" : "py-[20px] md:py-[18px]"
              }`}
            >
              {/* Logo - Left */}
              <div className="flex-1">
                <Link href="/" className="relative w-36 md:w-44 h-8 block">
                  <Image
                    src={getSrc(logo)}
                    alt="Logo"
                    fill
                    className="object-contain object-left"
                  />
                </Link>
              </div>

              {/* Desktop Navigation - Center */}
              <div className="hidden lg:flex items-center justify-center gap-4 flex-1">
                {navLinks.map((link, idx) => (
                  <div
                    key={idx}
                    className="relative"
                    onMouseEnter={() =>
                      link.subMenu && handleMouseEnter(link.subMenu)
                    }
                    onMouseLeave={() => link.subMenu && handleMouseLeave()}
                  >
                    <Link
                      href={link.href}
                      className={`px-0 py-2 transition-all duration-300 tracking-normal text-[1em] font-medium font-inter ${
                        activeMenu === link.subMenu
                          ? "text-primaryOrange"
                          : pathname === link.href ||
                              (link.href !== "/" &&
                                pathname.startsWith(link.href))
                            ? "text-primaryOrange"
                            : "text-white hover:text-primaryOrange"
                      }`}
                    >
                      {link.title}
                    </Link>
                  </div>
                ))}
              </div>

              {/* Right Section: About & CTA Button */}
              <div className="hidden lg:flex items-center justify-end gap-4 flex-1">
                <Link
                  href="/journalism"
                  className={`text-[15px] tracking-normal font-medium font-inter transition-colors duration-300 ${
                    pathname === "/journalism"
                      ? "text-primaryOrange"
                      : "text-white hover:text-primaryOrange"
                  }`}
                >
                  Journalism
                </Link>

                <Link
                  href="/contact"
                  className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 text-[15px] font-medium tracking-normal hover:bg-white/20 transition-all duration-300 rounded-md font-inter"
                >
                  <span className="text-[14px] font-normal">↳</span> Create your
                  mission
                </Link>
              </div>

              <button
                type="button"
                onClick={toggleMobileMenu}
                className={`relative cursor-pointer lg:hidden flex flex-col items-end justify-center gap-1.5 w-12 h-12 group z-[10000]`}
                aria-label="Toggle Menu"
              >
                <span
                  className={`h-0.5 bg-white transition-all duration-300 origin-right ${
                    isMobileMenuOpen
                      ? "w-8 -rotate-45 -translate-y-[1px]"
                      : "w-8"
                  }`}
                ></span>
                <span
                  className={`h-0.5 bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? "w-0 opacity-0" : "w-6"
                  }`}
                ></span>
                <span
                  className={`h-0.5 bg-white transition-all duration-300 origin-right ${
                    isMobileMenuOpen ? "w-8 rotate-45 translate-y-[1px]" : "w-4"
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu implementation based on user's structure without GSAP */}
        <div
          onMouseEnter={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
          }}
          onMouseLeave={() => setActiveMenu(null)}
          className={`absolute top-full left-0 w-full bg-gradient-to-b from-[#121212] to-black border-t border-white/10 overflow-hidden z-[50] transition-all duration-500 ease-in-out ${
            activeMenu
              ? "pointer-events-auto opacity-100 max-h-[600px]"
              : "pointer-events-none opacity-0 max-h-0"
          }`}
        >
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 p-10">
            {activeMenu &&
              menus[activeMenu].map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className={`flex flex-col justify-end p-8 min-h-[280px] group transition-all duration-300 bg-white/15 backdrop-blur-[12px] border border-white/30 hover:bg-white/25 hover:-translate-y-1`}
                  onClick={() => setActiveMenu(null)}
                >
                  <h3 className="text-lg md:text-xl font-medium text-white group-hover:text-white tracking-tight mb-5 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-center w-10 h-10 border border-white/30 rounded-md bg-white/20 group-hover:border-white group-hover:bg-white/40 transition-all duration-300 shadow-sm">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 18L15 12L9 6"
                        stroke="currentColor"
                        className="text-white group-hover:text-white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </header>

      <nav
        onClick={(e) => {
          setIsMobileMenuOpen(false);
          e.stopPropagation();
        }}
        className={`fixed top-0 left-0 w-full h-[100vh] z-[9998] bg-black/30 overflow-hidden transition-opacity duration-500 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 right-0 w-full md:w-[400px] bg-black transform transition-transform duration-500 ease-in-out z-[9999] h-[100svh] overflow-y-auto ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-[30px] pt-24 flex flex-col gap-6">
            {navLinks.map((link, idx) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <div key={idx} className="flex flex-col w-full">
                  {link.subMenu ? (
                    <>
                      <button
                        onClick={() => toggleMobileSubMenu(link.subMenu)}
                        className={`flex items-center justify-between text-3xl font-medium transition-colors tracking-tight text-left w-full py-2 ${pathname.startsWith(link.href) ? "text-primaryOrange" : "text-white hover:text-primaryOrange"}`}
                      >
                        {link.title}
                        <span
                          className={`text-2xl transition-transform duration-300 ${
                            activeMobileSubMenu === link.subMenu
                              ? "rotate-45"
                              : ""
                          }`}
                        >
                          +
                        </span>
                      </button>
                      <div
                        className={`flex flex-col gap-4 overflow-hidden transition-all duration-500 ${
                          activeMobileSubMenu === link.subMenu
                            ? "max-h-[500px] mt-4 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        {menus[link.subMenu].map((sub, sIdx) => {
                          // Extract base path to handle anchor tags accurately
                          const subPath = sub.href.split("#")[0];
                          const isSubActive =
                            pathname === subPath ||
                            (pathname.startsWith(subPath) && subPath !== "/");
                          return (
                            <Link
                              key={sIdx}
                              href={sub.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className={`text-xl transition-colors pl-4 border-l py-1 ${isSubActive ? "text-primaryOrange border-primaryOrange" : "text-zinc-400 hover:text-primaryOrange border-white/10"}`}
                            >
                              {sub.title}
                            </Link>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-3xl font-medium transition-colors tracking-tight py-2 ${isActive ? "text-primaryOrange" : "text-white hover:text-primaryOrange"}`}
                    >
                      {link.title}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* Added Journalism & Contact explicitly to the Mobile Menu */}
            <Link
              href="/journalism"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-3xl font-medium transition-colors tracking-tight py-2 ${
                pathname === "/journalism"
                  ? "text-primaryOrange"
                  : "text-white hover:text-primaryOrange"
              }`}
            >
              Journalism
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-3xl font-medium transition-colors tracking-tight py-2 ${
                pathname === "/contact"
                  ? "text-primaryOrange"
                  : "text-white hover:text-primaryOrange"
              }`}
            >
              Contact
            </Link>

            <div className="mt-8 flex flex-col gap-8">
              <Button
                text="Get Started"
                className="w-full justify-center py-4"
              />

              <div className="flex justify-between items-center border-t border-white/10 pt-6 opacity-50">
                <p className="text-xs uppercase tracking-[0.3em] text-white">
                  Momentor
                </p>
                <p className="text-xs text-white">© 2026</p>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
