"use client";
import React, { useState, useEffect } from "react";
import BtnPill from "./BtnPill";
import { safeJson } from "../utils/safeJson";

export default function AddTestimonialCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", company: "", quote: "", category: "Academy" });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.lenis?.stop();
    } else {
      document.body.style.overflow = "";
      window.lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.lenis?.start();
    };
  }, [isOpen]);

  // Listen to external triggers to open the modal
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-testimonial-modal", handleOpen);
    return () => {
      window.removeEventListener("open-testimonial-modal", handleOpen);
    };
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("role", form.role);
      formData.append("company", form.company);
      formData.append("quote", form.quote);
      formData.append("category", form.category);
      if (photo) {
        formData.append("photo", photo);
      }

      const response = await fetch("/api/testimonials", {
        method: "POST",
        body: formData,
      });

      const data = await safeJson(response);

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Testimonial submit error:", err);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      handleClose();
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset form after closing
    if (submitted) {
      setSubmitted(false);
      setForm({ name: "", role: "", company: "", quote: "", category: "Academy" });
      setPhoto(null);
      setPhotoPreview(null);
      
      // Scroll to testimonials grid section
      setTimeout(() => {
        if (window.lenis) {
          window.lenis.scrollTo("#read-stories");
        } else {
          const target = document.getElementById("read-stories");
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 100);
    }
  };

  return (
    <>
      {/* Inline CTA Section on the page (Redesigned matching reference image in Momentor theme - Full Width) */}
      <section className="relative w-full bg-primary-orange overflow-hidden py-24 md:py-32 flex items-center justify-center min-h-[350px] md:min-h-[400px]">
        
        {/* Left Swirly SVG Texture */}
        <svg 
          className="absolute left-[-40px] top-[-40px] w-[260px] md:w-[450px] h-[260px] md:h-[450px] opacity-[0.18] pointer-events-none select-none text-black z-0" 
          viewBox="0 0 200 200" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5"
        >
          <path d="M 10,100 A 90,90 0 0,0 190,100" strokeDasharray="5,5" />
          <path d="M 30,100 A 70,70 0 0,0 170,100" />
          <path d="M 50,100 A 50,50 0 0,0 150,100" strokeDasharray="10,5" />
          <path d="M 70,100 A 30,30 0 0,0 130,100" />
          <path d="M 20,100 A 80,80 0 1,1 180,100" strokeWidth="0.75" />
          <path d="M 5,100 A 95,95 0 0,0 195,100" strokeDasharray="3,3" />
        </svg>

        {/* Right Swirly SVG Texture */}
        <svg 
          className="absolute right-[-60px] top-[-40px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] opacity-[0.18] pointer-events-none select-none text-black z-0" 
          viewBox="0 0 200 200" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5"
        >
          <circle cx="150" cy="50" r="30" strokeDasharray="4,4" />
          <circle cx="150" cy="50" r="60" />
          <circle cx="150" cy="50" r="90" strokeDasharray="8,4" />
          <circle cx="150" cy="50" r="120" />
          <circle cx="150" cy="50" r="150" strokeDasharray="12,6" />
          <circle cx="150" cy="50" r="180" strokeWidth="0.75" />
        </svg>

        <div className="layout-grid relative z-10 w-full flex flex-col items-center justify-center">
          {/* Centered Heading */}
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white text-center font-figtree max-w-[20ch] leading-tight mb-8 md:mb-0">
            Ready to share your success story?
          </h2>

          {/* Left Bottom Button (Positioned relative to content boundaries on desktop) */}
          <button
            onClick={() => setIsOpen(true)}
            className="z-10 md:absolute md:bottom-[-28px] md:left-6 lg:left-8 px-6 py-3 md:px-8 md:py-4 bg-black hover:bg-zinc-900 text-white font-inter text-xs md:text-sm font-bold uppercase tracking-widest rounded-[6px] transition-colors duration-300 shadow-xl cursor-pointer border-none"
          >
            Share Your Story
          </button>
        </div>
      </section>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
          className="modal-overlay fixed inset-0 z-50 overflow-y-auto flex justify-center items-start md:items-center p-4 md:p-10"
          onClick={handleOverlayClick}
        >
          {/* Modal Content Container */}
          <div 
            className="modal-container relative w-full max-w-2xl bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl z-10 my-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
              aria-label="Close modal"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {submitted ? (
              <div className="text-center py-10 flex flex-col items-center justify-center my-auto">
                <div className="w-16 h-16 bg-primary-orange/10 border border-primary-orange/30 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-primary-orange animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="modal-success-heading font-figtree">
                  Story Received!
                </h3>
                <p className="modal-success-desc">
                  Thank you for sharing your experience. Your story has been successfully saved and published directly to the testimonial feeds.
                </p>
                <BtnPill
                  asButton
                  onClick={handleClose}
                  text="Back to Site"
                  variant="dark"
                />
              </div>
            ) : (
              <>
                <div className="mb-8 pr-10 text-left">
                  <h3 className="modal-heading font-figtree">
                    Submit your testimonial
                  </h3>
                  <p className="modal-desc">
                    Fill in the details below. All fields marked as optional can be skipped.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="bg-red-950/50 border border-red-500/20 text-red-200 p-4 rounded text-left text-sm font-medium">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2 text-left">
                      <label className="modal-label">Full Name</label>
                      <input
                        required
                        disabled={submitting}
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-primary-orange/50 focus:ring-1 focus:ring-primary-orange/20 transition-colors font-medium text-base disabled:opacity-50 rounded-lg"
                      />
                    </div>
                    <div className="flex flex-col gap-2 text-left">
                      <label className="modal-label">Role <span className="modal-optional-tag">(Optional)</span></label>
                      <input
                        disabled={submitting}
                        type="text"
                        placeholder="e.g. Software Engineer / Alumna"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-primary-orange/50 focus:ring-1 focus:ring-primary-orange/20 transition-colors font-medium text-base disabled:opacity-50 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2 text-left">
                      <label className="modal-label">Company / University <span className="modal-optional-tag">(Optional)</span></label>
                      <input
                        disabled={submitting}
                        type="text"
                        placeholder="e.g. Google / IIT"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-primary-orange/50 focus:ring-1 focus:ring-primary-orange/20 transition-colors font-medium text-base disabled:opacity-50 rounded-lg"
                      />
                    </div>
                    <div className="flex flex-col gap-2 text-left">
                      <label className="modal-label">Testimonial Category</label>
                      <div className="relative w-full">
                        <select
                          disabled={submitting}
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-primary-orange/50 focus:ring-1 focus:ring-primary-orange/20 transition-colors font-medium text-base disabled:opacity-50 appearance-none cursor-pointer rounded-lg font-figtree"
                        >
                          <option value="Academy" className="bg-neutral-950 text-white">Academy</option>
                          <option value="Journalism" className="bg-neutral-950 text-white">Journalism</option>
                          <option value="Civic Senses" className="bg-neutral-950 text-white">Civic Senses</option>
                          <option value="Career Guidance" className="bg-neutral-950 text-white">Career Guidance</option>
                          <option value="Mentorship" className="bg-neutral-950 text-white">Mentorship</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-white/50">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Photo Upload Area */}
                  <div className="flex flex-col gap-2 text-left">
                    <label className="modal-label">Profile Photo <span className="modal-optional-tag">(Optional)</span></label>
                    <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10 bg-white/5 shrink-0 flex items-center justify-center relative">
                          {photoPreview ? (
                            <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <p className="modal-photo-title">Upload Photo</p>
                          <p className="modal-photo-desc">
                            {photo ? `${photo.name} (${(photo.size / 1024).toFixed(0)} KB)` : "No image selected"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          disabled={submitting}
                          type="file"
                          id="photo-upload"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="photo-upload"
                          className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-orange/50 text-white font-semibold rounded-full cursor-pointer transition-all duration-300 inline-block disabled:opacity-50"
                          style={{ fontSize: "12px" }}
                        >
                          {photo ? "Change Image" : "Add Image"}
                        </label>
                        {photo && (
                          <button
                            disabled={submitting}
                            type="button"
                            onClick={handleRemovePhoto}
                            className="px-3 py-2 text-red-400 hover:text-red-300 transition-colors font-medium"
                            style={{ fontSize: "12px" }}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label className="modal-label">Your Story</label>
                    <textarea
                      required
                      disabled={submitting}
                      rows={4}
                      placeholder="Write your story or review here..."
                      value={form.quote}
                      onChange={(e) => setForm({ ...form, quote: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-primary-orange/50 focus:ring-1 focus:ring-primary-orange/20 transition-colors font-medium text-base resize-none disabled:opacity-50 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col items-center gap-4 pt-4 border-t border-white/5">
                    <BtnPill
                      asButton
                      disabled={submitting}
                      type="submit"
                      text={submitting ? "Submitting..." : "Submit Story"}
                      variant="primary"
                      className={submitting ? "opacity-50 cursor-not-allowed w-full md:w-auto" : "w-full md:w-auto"}
                    />
                    <p className="modal-footnote">
                      Your story will be published directly to our testimonial feeds
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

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

        .modal-overlay {
          background-color: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(12px);
          overscroll-behavior: contain;
          animation: fadeIn 0.3s ease-out forwards;
        }

        .modal-container {
          animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .modal-label {
          display: block;
          font-size: 11px !important;
          color: rgba(255, 255, 255, 0.45) !important;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 700;
          font-family: 'Inter', sans-serif;
          margin-bottom: 2px;
        }

        .modal-optional-tag {
          font-size: 10px !important;
          color: rgba(255, 255, 255, 0.25) !important;
          text-transform: none;
          letter-spacing: normal;
          font-weight: 400;
        }

        .modal-heading {
          font-size: 28px !important;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .modal-desc {
          font-size: 14px !important;
          color: rgba(255, 255, 255, 0.5) !important;
          margin-top: 8px;
          font-weight: 400;
        }

        .modal-photo-title {
          font-size: 14px !important;
          font-weight: 600;
          color: #ffffff;
        }

        .modal-photo-desc {
          font-size: 12px !important;
          color: rgba(255, 255, 255, 0.4) !important;
          margin-top: 2px;
        }

        .modal-footnote {
          font-size: 10px !important;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.3) !important;
          font-weight: 700;
          margin-top: 4px;
        }

        .modal-success-heading {
          font-size: 24px !important;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .modal-success-desc {
          font-size: 14px !important;
          color: rgba(255, 255, 255, 0.6) !important;
          max-w: 440px;
          margin-bottom: 32px;
          line-height: 1.6;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </>
  );
}
