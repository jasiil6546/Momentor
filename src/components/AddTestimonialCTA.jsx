"use client";
import React, { useState } from "react";

export default function AddTestimonialCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", quote: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder — hook to API when ready
    setSubmitted(true);
  };

  return (
    <section className="relative py-24 md:py-40 overflow-hidden bg-black">
      {/* Background Grid Vortex Effect */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,87,34,0.1)_0%,transparent_70%)]"></div>
        <div className="vortex-grid"></div>
      </div>

      <div className="layout-grid relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo/Icon placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="w-12 h-12 flex flex-col gap-1 items-center justify-center border-2 border-primaryOrange/50 rounded-lg">
              <div className="w-6 h-1 bg-primaryOrange"></div>
              <div className="w-6 h-1 bg-primaryOrange opacity-80"></div>
              <div className="w-6 h-1 bg-primaryOrange opacity-60"></div>
            </div>
          </div>

          <h2 className="text-[12vw] md:text-8xl font-medium tracking-tighter leading-[0.9] text-white mb-12 owners-heading">
            Share your <br />
            <span className="italic text-primaryOrange">Momentor Story</span>
          </h2>

          {submitted ? (
            <div className="max-w-xl mx-auto bg-primaryOrange text-black p-10 clip-path-button">
              <p className="text-2xl font-bold tracking-tight">
                Submission Received.
              </p>
              <p className="text-black/70 font-medium mt-2">
                We'll review and publish your story soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 text-white px-6 py-5 focus:outline-none focus:border-primaryOrange/50 transition-colors font-medium text-lg"
                />
                <input
                  type="text"
                  placeholder="Your Role (optional)"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 text-white px-6 py-5 focus:outline-none focus:border-primaryOrange/50 transition-colors font-medium text-lg"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Write your story here..."
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                className="w-full bg-white/5 border border-white/10 text-white px-6 py-5 focus:outline-none focus:border-primaryOrange/50 transition-colors font-medium text-lg resize-none"
              />

              <div className="flex flex-col items-center gap-4">
                <button
                  type="submit"
                  className="group relative bg-primaryOrange text-black px-12 py-5 font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:scale-105 active:scale-95 clip-path-button"
                >
                  Submit Story{" "}
                  <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">
                    ↵
                  </span>
                </button>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold">
                  Approved stories will be featured in the marquee
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      <style jsx>{`
        .vortex-grid {
          width: 100%;
          height: 100%;
          background-image:
            linear-gradient(
              to right,
              rgba(255, 87, 34, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(255, 87, 34, 0.1) 1px,
              transparent 1px
            );
          background-size: 40px 40px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          transform: perspective(1000px) rotateX(60deg) scale(2);
          transform-origin: center top;
          animation: grid-scroll 20s linear infinite;
        }

        @keyframes grid-scroll {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 40px;
          }
        }

        .clip-path-button {
          clip-path: polygon(0 0, 100% 0, 100% 70%, 95% 100%, 0 100%);
        }
      `}</style>
    </section>
  );
}
