import React from "react";
import Image from "next/image";
import Button from "./Button";
import Header from "./Header";

import heroBg from "../assets/Rectangle-3@2x.png";
import user1 from "../assets/Frame-8@2x.png";
import user2 from "../assets/Frame-9@2x.png";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const Hero = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      <Image
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-[1]"
        src={getSrc(heroBg)}
        alt="Momentor - India's First Journalism Driven Career Truth Platform"
        fill
        priority
      />

      <header className="relative z-[9999]">
        <Header />
      </header>

      <section className="relative z-20 pb-16 md:pb-20 w-full">
        <div className="layout-grid flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12">
          <div className="max-w-4xl">
            <div className="relative inline-block">
              <h1 className="txt-xl text-white">
                India’s First{" "}
                <span className="italic bg-primaryOrange md:text-white px-3 py-1 inline-block">
                  Journalism
                </span>{" "}
                <br />
                Driven Career Truth Platform
              </h1>
            </div>

            <div className="mt-10">
              <Button
                text="Get Started"
                bg="bg-white/15 backdrop-blur-md border-none"
                hover="hover:bg-white/25 hover:-translate-y-1"
              />
            </div>
          </div>

          {/* <div className="hidden sm:flex bg-white/10 backdrop-blur-xl rounded-[5PX] border-white/20 p-8 flex-col gap-6 shrink-0 w-full sm:w-auto btn-round">
          <div className="flex -space-x-4">
            <div className="relative w-14 h-14 border-2 border-white rounded-full overflow-hidden">
              <Image
                fill
                className="object-cover"
                src={getSrc(user1)}
                alt="User 1"
              />
            </div>
            <div className="relative w-14 h-14 border-2 border-white rounded-full overflow-hidden">
              <Image
                fill
                className="object-cover"
                src={getSrc(user2)}
                alt="User 2"
              />
            </div>
            <div className="relative w-14 h-14 border-2 border-white rounded-full overflow-hidden">
              <Image
                fill
                className="object-cover"
                src={getSrc(user1)}
                alt="User 3"
              />
            </div>
          </div>
          <div>
            <h3 className="txt-sm m-0 text-white font-bold text-xl font-figtree">
              10K+
            </h3>
            <p className="txt-body text-gray-400">job seekers</p>
          </div>
        </div> */}
        </div>
      </section>
    </div>
  );
};

export default Hero;
