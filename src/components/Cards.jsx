import React from "react";
import Image from "next/image";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

export const FeatureCard = ({ title, highlight, description, img }) => (
  <div
    tabIndex={0}
    onClick={() => {}}
    className="relative group aspect-square lg:w-[30%] md:w-[60%] w-[85%] shrink-0 overflow-hidden bg-zinc-900 border border-white/5 flex items-center justify-center p-12  text-center cursor-pointer focus:outline-none"
  >
    <Image
      className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 group-hover:opacity-0 transition-all duration-250 ease-[cubic-bezier(0.33,1,0.68,1)]"
      src={getSrc(img)}
      alt={`Momentor Feature: ${title} ${highlight}`}
      fill
    />
    <h3 className="relative z-10 text-2xl md:text-4xl font-bold text-white group-hover:opacity-0 group-hover:scale-95 transition-all duration-250 ease-[cubic-bezier(0.33,1,0.68,1)]">
      {title} <span className="text-primaryOrange">{highlight}</span>
    </h3>
    {/* Reveal Overlay */}
    <div className="absolute inset-0 bg-primaryOrange p-10 translate-y-full group-hover:translate-y-0 transition-transform duration-250 ease-[cubic-bezier(0.33,1,0.68,1)] flex items-center justify-center z-20">
      <p className="text-white text-left text-body md:text-2xl font-medium leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

export const ProgramCard = ({ title, highlight, suffix, description, img }) => (
  <div className="relative aspect-square w-[80vw] md:w-[40vw] lg:w-[30vw] overflow-hidden group shrink-0 border border-white/5">
    <Image
      src={getSrc(img)}
      className="absolute inset-0 w-full h-full object-cover transition-all duration-300 brightness-75 group-hover:brightness-100"
      alt={`Momentor Program: ${title} ${highlight}`}
      fill
    />
    <div className="absolute inset-0 bg-black/20"></div>
    <div className="absolute top-1/2 -translate-y-1/2 left-6 md:left-8 lg:left-10 w-[90%] md:w-[75%] lg:w-[80%] bg-[#222222]/90 backdrop-blur-sm p-6 md:p-8 lg:p-10 border border-white/5 flex flex-col justify-between items-start gap-4 md:gap-6">
      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight text-white font-inter">
        {title}{" "}
        <span className="bg-primaryOrange px-2 italic text-white whitespace-nowrap">
          {highlight}
        </span>{" "}
        <br /> {suffix}
      </h3>
      <p className="txt-body text-white font-inter text-sm md:text-base leading-relaxed opacity-90">
        {description}
      </p>
      <button className="bg-primaryOrange text-white px-8 py-4 rounded-md text-sm font-bold hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wide">
        learn more
      </button>
    </div>
  </div>
);
