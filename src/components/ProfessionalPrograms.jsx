"use client";
import React, { useRef } from "react";
import { ProgramCard } from "./Cards";
import { programs } from "../data/content";

export default function ProfessionalPrograms() {
  const scrollRef = useRef(null);

  return (
    <section className="py-12 md:py-25 overflow-hidden">
      <div className="layout-grid mb-10 md:mb-15">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <h2 className="txt-lg text-white">
            Our{" "}
            <span className="bg-primaryOrange text-white italic px-2 py-1">
              Professional
            </span>{" "}
            Programs
          </h2>
          <p className="txt-body text-white lg:max-w-[35%]">
            Structured pathways designed to transform ambitious students into
            globally competitive professionals.
          </p>
        </div>
      </div>

      {/* Horizontally scrollable program cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 md:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pl-[20px] md:pl-[max(20px,calc((100vw-1700px)/2))] pr-6"
      >
        {programs.map((program, idx) => (
          <div key={idx} className="snap-start shrink-0">
            <ProgramCard {...program} />
          </div>
        ))}
      </div>
    </section>
  );
}
