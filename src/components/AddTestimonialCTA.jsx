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
    <section className="py-16 md:py-24 border-t border-white/5">
      <div className="layout-grid">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="txt-lg text-white">
            Share Your{" "}
            <span className="bg-primaryOrange text-white italic px-2 py-1">
              Story
            </span>
          </h2>
          <p className="txt-body text-white/60">
            Have you been impacted by our journalism or programs? We'd love to
            hear from you.
          </p>

          {submitted ? (
            <div className="bg-primaryOrange/10 border border-primaryOrange/30 px-8 py-10 text-white">
              <p className="text-lg font-semibold">
                Thank you! Your testimonial has been received.
              </p>
              <p className="text-white/50 text-sm mt-2">
                We review submissions and publish approved ones shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5 text-left mt-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-[#111] border border-white/10 text-white px-5 py-4 placeholder:text-white/30 focus:outline-none focus:border-primaryOrange transition-colors"
                />
                <input
                  type="text"
                  placeholder="Your Role / Program (optional)"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="bg-[#111] border border-white/10 text-white px-5 py-4 placeholder:text-white/30 focus:outline-none focus:border-primaryOrange transition-colors"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Your testimonial..."
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                className="bg-[#111] border border-white/10 text-white px-5 py-4 placeholder:text-white/30 focus:outline-none focus:border-primaryOrange transition-colors resize-none"
              />
              <button
                type="submit"
                className="self-start bg-primaryOrange text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300"
              >
                Submit Testimonial
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
