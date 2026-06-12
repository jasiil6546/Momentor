"use client";
import React, { useState } from "react";
import BtnPill from "./BtnPill";

export default function FaqSection({
  faqsList = [],
  title = "Answers that help you decide with confidence",
  subtitle = "Need help? Get in touch with our team for personalized guidance.",
  buttonText = "Contact Us",
  buttonLink = "/contact",
  onButtonClick,
  theme = "dark", // "dark" or "light"
  className = "",
  headingClassName = "",
  faqItemClassName = "",
}) {
  const [activeFaq, setActiveFaq] = useState(null);
  const isDark = theme === "dark";

  return (
    <section
      className={`py-24 md:pt-36 pb-18 border-t relative z-10 transition-colors duration-500 ${
        isDark
          ? "bg-[#080808] text-white border-white/5"
          : "bg-[#f4f4f4] text-black border-black/10"
      } ${className}`}
    >
      <div className="layout-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left FAQ Info Column */}
          <div className={`lg:col-span-6 space-y-8 ${headingClassName || "animate-fadeIn"}`}>
            <h2
              className={`text-4xl md:text-6xl font-medium tracking-tight leading-[1.1] ${
                isDark ? "text-white" : "text-black"
              }`}
            >
              {title}
            </h2>
            <div className="space-y-4">
              <p
                className={`text-sm leading-normal ${
                  isDark ? "text-white/40" : "text-black/50"
                }`}
              >
                {subtitle}
              </p>
              <BtnPill
                href={onButtonClick ? undefined : buttonLink}
                onClick={onButtonClick}
                asButton={!!onButtonClick}
                text={buttonText}
                variant="dark"
                className={
                  isDark
                    ? ""
                    : "!border-black/10 hover:!border-[#F04F35] hover:!bg-zinc-200/50"
                }
                textClassName={
                  isDark ? "" : "!text-black/70 group-hover:!text-black"
                }
              />
            </div>
          </div>

          {/* Right Accordion List Column */}
          <div className="lg:col-span-6 space-y-4">
            {faqsList.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`border-t transition-all duration-300 ${
                    isDark ? "border-white/40" : "border-black/10"
                  } ${faqItemClassName}`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className={`w-full py-6 flex items-center justify-between text-left group transition-colors ${
                      isDark
                        ? "text-white/80 hover:text-white"
                        : "text-black/80 hover:text-black"
                    }`}
                  >
                    <span className="txt-body font-medium tracking-tight pr-6">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#F04F35] group-hover:text-white transition-all ${
                        isDark ? "bg-white/5 text-white" : "bg-black/5 text-black"
                      }`}
                    >
                      {isOpen ? (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      )}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? "max-h-[300px] pb-6" : "max-h-0"
                    }`}
                  >
                    <p
                      className={`text-sm md:text-base leading-relaxed max-w-2xl font-light ${
                        isDark ? "text-white/50" : "text-black/60"
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
