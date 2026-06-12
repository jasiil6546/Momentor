"use client";
import React from "react";
import Link from "next/link";

const tags = ["Real Impact", "Quiet Leaders", "Build Differently"];

export default function ManifestoBanner() {
  return (
    <section
      className="bg-dark-bg border-t border-b border-white/[0.07] w-full"
    >
      <div className="layout-grid mx-auto w-full">
        <div
          className="flex flex-col lg:flex-row w-full min-h-auto md:min-h-[300px]"
        >
          {/* ── Left column ── */}
          <div
            className="flex-1 flex flex-col justify-between pt-10 pb-4 lg:pr-14 lg:border-r border-b lg:border-b-0 border-white/[0.07] min-h-[220px] md:min-h-[400px]"
          >
            {/* Headline — top */}
            <h2
              className="text-white txt-lg font-medium leading-[1.1] tracking-tight max-w-full"
              style={{
                fontFamily: "Figtree",

              }}
            >
              Built for the ones who care
              <br />
              too much to settle.
            </h2>

            {/* Tags — bottom */}
            <div className="flex flex-nowrap overflow-hidden gap-1.5 md:gap-2.5 mt-10 lg:mt-auto pb-1 w-full justify-start">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="whitespace-nowrap flex-shrink-0 inline-flex items-center justify-center bg-[#222] border border-white/5 text-white/90 text-[0.75rem] min-[390px]:text-[0.7rem] sm:text-[0.8rem] md:text-[0.9rem] lg:text-[0.95rem] font-medium font-inter tracking-tight px-2 md:px-4 py-1.5 md:py-2.5 rounded-md cursor-default transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right column ── */}
          <div
            className="flex-1 flex flex-col justify-between pt-10 pb-5 lg:pl-14 min-h-[auto] md:min-h-[280px]"
          >
            {/* Description — top */}
            <p
              className="text-white/80 txt-body font-[500] leading-[1.2] max-w-full"
              style={{
                fontFamily: "Figtree",

              }}
            >
              We don&apos;t just guide you we build your future with you.
              Momentor is India&apos;s first Education Journalism platform, a
              future skills academy, and a global mentorship ecosystem. Because
              students don&apos;t fail due to lack of talent they fail due to
              lack of awareness.
            </p>

            {/* CTA Button — bottom (IOH solid dark style) */}
            <div className="mt-10 flex">
              <Link
                href="#programs"
                className="group flex flex-col justify-between bg-[#222] hover:bg-[#333] transition-colors rounded-lg w-full w-full sm:w-[340px] lg:w-[380px] h-[84px] p-5 border border-white/5"
              >
                <span className="text-white text-[16px] md:text-[17px] font-figtree font-medium tracking-wide text-left">
                  Our Programs
                </span>
                <div className="flex justify-end w-full">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                  >
                    <path
                      d="M9 5v6a2 2 0 0 0 2 2h8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15 9l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
