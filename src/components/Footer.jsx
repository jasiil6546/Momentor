import React from "react";
import Link from "next/link";
import footerLogo from "../assets/Frame1.svg";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const Footer = () => {
  return (
    <footer className="bg-[#222222] text-white font-inter overflow-hidden w-screen relative left-[calc(-50vw+50%)]">
      <div className="w-full px-6 md:px-12 lg:px-16 flex flex-col justify-between pt-16 md:pt-10 pb-0">
        
        {/* UPPER CONTENT CONTAINER */}
        <div>
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row justify-between mb-24 md:mb-12 relative z-10">
          
          {/* Logo Column */}
          <div className="mb-16 lg:mb-0 w-full lg:w-[38%] shrink-0">
            <Link href="/" className="inline-block shrink-0">
              <img
                className="w-[140px] md:w-[200px] h-auto object-contain shrink-0"
                src={getSrc(footerLogo)}
                alt="Momentor Logo"
              />
            </Link>
          </div>

          {/* Menus & Socials Grid */}
          <div className="w-full lg:w-[62%] grid grid-cols-2 sm:grid-cols-3 gap-x-8 sm:gap-x-4 gap-y-10 md:gap-y-20">
            
            {/* Discover Column */}
            <div className="flex flex-col gap-3 md:gap-4 sm:col-start-1 sm:row-start-1">
              <h4 className="text-[15px] font-medium text-white/50 mb-1">Discover</h4>
              <ul className="flex flex-col gap-1 md:gap-1.5 text-[16px] md:text-[18px] font-medium text-white tracking-tight">
                <li><Link href="/" className="hover:text-primary-orange transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-primary-orange transition-colors">About</Link></li>
                <li><Link href="/courses" className="hover:text-primary-orange transition-colors">Courses</Link></li>
                <li><Link href="/journalism" className="hover:text-primary-orange transition-colors">Journalism</Link></li>
                <li><Link href="/gallery" className="hover:text-primary-orange transition-colors">Gallery</Link></li>
                <li><Link href="/contact" className="hover:text-primary-orange transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Legals Column */}
            <div className="flex flex-col gap-3 md:gap-4 sm:col-start-2 sm:row-start-1">
              <h4 className="text-[15px] font-medium text-white/50 mb-1">Legals</h4>
              <ul className="flex flex-col gap-1 md:gap-1.5 text-[16px] md:text-[18px] font-medium text-white tracking-tight">
                <li><Link href="/privacy-policy" className="hover:text-primary-orange transition-colors">Privacy Policy</Link></li>
                <li><Link href="/cookie-policy" className="hover:text-primary-orange transition-colors">Cookie Policy</Link></li>
                <li><Link href="/terms-conditions" className="hover:text-primary-orange transition-colors">Terms &amp; Conditions</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="flex flex-col gap-3 md:gap-4 col-span-2 sm:col-span-1 sm:col-start-1 sm:row-start-2 pt-4 sm:pt-0">
              <h4 className="text-[15px] font-medium text-white/50 mb-1">Contact</h4>
              <ul className="flex flex-col gap-1 md:gap-1.5 text-[16px] md:text-[18px] font-medium text-white tracking-tight">
                <li><a href="tel:+917306415967" className="hover:text-primary-orange transition-colors">+91 7306415967</a></li>
                <li><a href="mailto:mailmomentor@gmail.com" className="hover:text-primary-orange transition-colors">mailmomentor@gmail.com</a></li>
              </ul>
            </div>

            {/* Socials Column */}
            <div className="flex justify-start sm:justify-end gap-3 md:gap-2.5 items-start relative z-20 col-span-2 sm:col-span-1 sm:col-start-3 sm:row-start-1 pt-2 sm:pt-0">
              <a href="https://www.instagram.com/momentor_global?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0">
                <img src="https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/6909669dc77a91308606f6fc_instagram.png" alt="Instagram" className="w-[14px] h-[14px] md:w-[12px] md:h-[12px] object-contain brightness-0" />
              </a>
              <a href="#" className="w-10 h-10 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0">
                <img src="https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/6909669dd08b57dfaa285f05_linkedin.png" alt="LinkedIn" className="w-[14px] h-[14px] md:w-[12px] md:h-[12px] object-contain brightness-0" />
              </a>
              <a href="#" className="w-10 h-10 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0">
                <img src="https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/6909669dd34631d353d10b08_youtube.png" alt="YouTube" className="w-[14px] h-[14px] md:w-[12px] md:h-[12px] object-contain brightness-0" />
              </a>
              <a href="#" className="w-10 h-10 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0">
                <img src="https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/694048b7f8badf022a9e8218_fb_icon.png" alt="Facebook" className="w-[14px] h-[14px] md:w-[12px] md:h-[12px] object-contain brightness-0" />
              </a>
            </div>
            
          </div>
        </div>
        </div>

        {/* BOTTOM CONTENT CONTAINER */}
        <div className="mt-auto">
          {/* BIG MOMENTOR TEXT */}
          <div className="w-full flex justify-center items-end pb-4 md:pb-8">
            <h1 className="text-[8vw] md:text-[6vw] lg:text-[5vw] leading-[0.60] font-bold text-white/[0.08] tracking-tight whitespace-nowrap select-none font-figtree">
            Guidance Meets the Future
            </h1>
          </div>

          {/* Divider */}
          <div className="w-full h-[1px] bg-white/10"></div>

          {/* Last Line */}
          <div className="flex flex-col sm:flex-row justify-between items-center py-6 text-[18px] text-white/40 font-medium tracking-wide">
            <p className="mb-2 sm:mb-0">2026 © Momentor</p>
            <p>All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
