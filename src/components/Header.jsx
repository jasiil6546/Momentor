"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "../assets/Frame.svg";
import BtnText from "./BtnText";
import BtnBox from "./BtnBox";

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

      if (currentScroll <= 50) {
        setHide(false);
        setShadow(false);
      } else if (currentScroll > lastScroll + 10) {
        setHide(true);
        setShadow(false);
      } else if (currentScroll < lastScroll - 10) {
        setHide(false);
        setShadow(true);
      }

      if (Math.abs(currentScroll - lastScroll) > 10 || currentScroll <= 50) {
        lastScroll = currentScroll;
      }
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
      { title: "Civic Senses", href: "/services/civic-sense" },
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
            theme === "light"
              ? "bg-[#050505] border-b border-white/5 shadow-lg"
              : shadow
              ? "bg-black/80 backdrop-blur-[12px] shadow-lg"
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
                    {link.subMenu ? (
                      <button
                        type="button"
                        onClick={() => handleClick(link.subMenu)}
                        className={`px-0 py-2 transition-all duration-300 tracking-normal text-[1em] font-medium font-inter cursor-pointer bg-transparent border-none focus:outline-none ${
                          activeMenu === link.subMenu
                            ? "text-primary-orange"
                            : pathname === link.href ||
                                (link.href !== "/" &&
                                  pathname.startsWith(link.href))
                              ? "text-primary-orange"
                              : "text-white hover:text-primary-orange"
                        }`}
                      >
                        {link.title}
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className={`px-0 py-2 transition-all duration-300 tracking-normal text-[1em] font-medium font-inter ${
                          pathname === link.href ||
                          (link.href !== "/" &&
                            pathname.startsWith(link.href))
                            ? "text-primary-orange"
                            : "text-white hover:text-primary-orange"
                        }`}
                      >
                        {link.title}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* Right Section: About & CTA Button */}
              <div className="hidden lg:flex items-center justify-end gap-4 flex-1">
                <Link
                  href="/journalism"
                  className={`text-[15px] tracking-normal font-medium font-inter transition-colors duration-300 ${
                    pathname === "/journalism"
                      ? "text-primary-orange"
                      : "text-white hover:text-primary-orange"
                  }`}
                >
                  Journalism
                </Link>

                <BtnText 
                  href="/contact" 
                  variant="white" 
                  text="Create your mission"
                  arrowPos="left"
                  className="hidden md:flex" 
                />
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
        className={`fixed top-0 left-0 w-full h-[100vh] z-[9998] bg-black/40 backdrop-blur-sm overflow-hidden transition-opacity duration-500 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 right-0 w-full md:w-[400px] bg-[#1c1c1c] transform transition-transform duration-500 ease-in-out z-[9999] h-[100svh] overflow-y-auto flex flex-col ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-white/50 hover:text-white transition-colors z-50"
            aria-label="Close menu"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="p-[30px] pt-[80px] flex flex-col flex-1">
            <div className="flex flex-col gap-1">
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
                        className={`flex items-center justify-between text-[32px] md:text-[36px] font-medium transition-colors tracking-tight text-left w-full py-1 ${pathname.startsWith(link.href) ? "text-primary-orange" : "text-white hover:text-primary-orange"}`}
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
                        className={`flex flex-col gap-3 overflow-hidden transition-all duration-500 ${
                          activeMobileSubMenu === link.subMenu
                            ? "max-h-[500px] mt-2 mb-4 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        {menus[link.subMenu].map((sub, sIdx) => {
                          const subPath = sub.href.split("#")[0];
                          const isSubActive =
                            pathname === subPath ||
                            (pathname.startsWith(subPath) && subPath !== "/");
                          return (
                            <Link
                              key={sIdx}
                              href={sub.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className={`text-[20px] transition-colors pl-4 border-l-2 py-1 ${isSubActive ? "text-primary-orange border-primary-orange" : "text-white/60 hover:text-primary-orange border-white/10"}`}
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
                      className={`text-[32px] md:text-[36px] font-medium transition-colors tracking-tight py-1 ${isActive ? "text-primary-orange" : "text-white hover:text-primary-orange"}`}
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
              className={`text-[32px] md:text-[36px] font-medium transition-colors tracking-tight py-1 ${
                pathname === "/journalism"
                  ? "text-primary-orange"
                  : "text-white hover:text-primary-orange"
              }`}
            >
              Journalism
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-[32px] md:text-[36px] font-medium transition-colors tracking-tight py-1 ${
                pathname === "/contact"
                  ? "text-primary-orange"
                  : "text-white hover:text-primary-orange"
              }`}
            >
              Contact
            </Link>
            </div>

            <div className="mt-auto pt-12">
              <p className="text-white text-[14px] font-bold tracking-tight mb-4">Follow Us</p>
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/momentor_global?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#f4f4f4] rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-[#f4f4f4] rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-[#f4f4f4] rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-[#f4f4f4] rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              </div>

              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="mt-8 flex justify-between items-end w-full h-[80px] bg-[#f4f4f4] rounded-[6px] p-4 group hover:bg-white transition-colors shadow-lg">
                <span className="text-[#1a1a1a] text-[15px] font-medium tracking-tight font-inter">Student Login</span>
                <div className="text-[#1a1a1a] group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 10 20 15 15 20"></polyline>
                    <path d="M4 4v7a4 4 0 0 0 4 4h12"></path>
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
