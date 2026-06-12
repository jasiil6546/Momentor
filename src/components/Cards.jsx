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
    className="relative group aspect-square lg:w-[30%] md:w-[60%] w-[85%] shrink-0 overflow-hidden bg-zinc-950 border border-white/10 rounded-2xl flex items-center justify-center p-12 text-center cursor-pointer focus:outline-none transition-all duration-300 hover:border-primary-orange/20 shadow-lg hover:shadow-primary-orange/5"
  >
    <Image
      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 group-hover:opacity-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
      src={getSrc(img)}
      alt={`Momentor Feature: ${title} ${highlight}`}
      fill
    />
    <h3 className="relative z-10 text-2xl md:text-3xl font-medium tracking-tight text-white group-hover:opacity-0 group-hover:scale-95 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
      {title}{" "}
      <span className="text-primary-orange font-semibold">{highlight}</span>
    </h3>
    {/* Reveal Overlay */}
    <div className="absolute inset-0 bg-primary-orange/90 backdrop-blur-md p-10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] flex items-center justify-center z-20">
      <p className="text-white text-left text-lg md:text-xl font-medium leading-relaxed font-inter">
        {description}
      </p>
    </div>
  </div>
);

export const ProgramCard = ({ title, highlight, suffix, description, img, idx }) => {
  const units = idx === 0 ? "24 Units" : idx === 1 ? "16 Units" : "20 Units";
  return (
    <div className="relative aspect-square w-[80vw] md:w-[40vw] lg:w-[30vw] overflow-hidden group shrink-0 bg-white border border-black/5 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300">
      <Image
        src={getSrc(img)}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 grayscale brightness-[0.95] contrast-[1.02] group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-90"
        alt={`Momentor Program: ${title} ${highlight}`}
        fill
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 via-transparent to-transparent"></div>
      
      {/* Floating Count Badge */}
      <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md border border-black/5 shadow-sm px-4 py-1.5 rounded-full text-[10px] font-black text-primary-orange uppercase tracking-widest font-inter">
        {units}
      </div>

      {/* Floating Card Panel */}
      <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-[12px] p-6 md:p-8 border border-black/5 rounded-2xl flex flex-col justify-between items-start gap-4 shadow-lg transition-colors group-hover:bg-white z-20">
        <h3 className="text-xl md:text-2xl font-bold leading-[1.2] text-zinc-950 tracking-tight font-inter">
          {title}{" "}
          <span className="bg-primary-orange px-2 py-0.5 rounded-sm italic text-white whitespace-nowrap font-semibold">
            {highlight}
          </span>{" "}
          <br /> {suffix}
        </h3>
        <p className="text-zinc-600 font-inter text-xs md:text-sm font-medium leading-relaxed">
          {description}
        </p>
        <button className="bg-zinc-950 text-white hover:bg-primary-orange hover:text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 uppercase tracking-wider font-inter">
          learn more
        </button>
      </div>
    </div>
  );
};

