"use client";
import React, { useState, useEffect, useRef } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import { videoTestimonials } from "../data/testimonials";

import { safeJson } from "../utils/safeJson";

const WP_BASE_URL = "http://api.momentor.in/wp-json/wp/v2";

function VideoCard({ item }) {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const videoRef = useRef(null);
  const iframeContainerRef = useRef(null);
  const playerRef = useRef(null);

  const isHtml5Video = !!item.video;

  const startVideo = async () => {
    if (isHtml5Video) {
      setIsPlaying(true);
      if (videoRef.current) {
        try {
          await videoRef.current.play();
        } catch (err) {
          console.warn("HTML5 Autoplay failed", err);
        }
      }
    } else {
      if (!window.Vimeo) return;
      if (!hasLoaded) {
        setHasLoaded(true);
        const container = iframeContainerRef.current;
        if (!container) return;

        const params = [
          "badge=0",
          "autopause=0",
          "muted=1",
          "autoplay=1",
          "controls=0",
          "byline=0",
          "title=0",
          "portrait=0",
          "background=1"
        ];
        if (item.hash) {
          params.unshift(`h=${item.hash}`);
        }

        const videoUrl = `https://player.vimeo.com/video/${item.vimeoId}?${params.join("&")}`;
        const iframe = document.createElement("iframe");
        iframe.src = videoUrl;
        iframe.setAttribute("frameborder", "0");
        iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");
        iframe.style.cssText = "position:absolute;top:0;left:0;width:105%;height:105%;top:-2.5%;left:-2.5%;pointer-events:none;transform:scale(1.05);";
        
        container.appendChild(iframe);
        
        const player = new window.Vimeo.Player(iframe);
        playerRef.current = player;

        player.on("play", () => setIsPlaying(true));
        player.on("pause", () => setIsPlaying(false));
        
        try {
          await player.ready();
          await player.setVolume(isMuted ? 0 : 1);
          await player.play();
        } catch (err) {
          console.warn("Vimeo Autoplay failed", err);
        }
      } else if (playerRef.current) {
        try {
          await playerRef.current.setVolume(isMuted ? 0 : 1);
          await playerRef.current.play();
        } catch (err) {
          console.warn("Failed to resume Vimeo play", err);
        }
      }
    }
  };

  const pauseVideo = async () => {
    if (isHtml5Video) {
      setIsPlaying(false);
      videoRef.current?.pause();
    } else {
      if (playerRef.current) {
        try {
          await playerRef.current.pause();
        } catch (err) {
          console.error("Failed to pause Vimeo video", err);
        }
      }
    }
  };

  const handleMouseEnter = () => {
    startVideo();
  };

  const handleMouseLeave = () => {
    pauseVideo();
  };

  const toggleSound = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const newMutedState = !isMuted;
    setIsMuted(newMutedState);

    if (isHtml5Video) {
      if (videoRef.current) {
        videoRef.current.muted = newMutedState;
      }
    } else {
      if (!hasLoaded) {
        await startVideo();
      }
      if (playerRef.current) {
        try {
          await playerRef.current.setVolume(newMutedState ? 0 : 1);
          await playerRef.current.play();
        } catch (err) {
          console.error("Failed to change volume / play", err);
        }
      }
    }
  };

  const avatarSrc = isHtml5Video ? item.avatar : (item.avatar || item.photo || item.thumbnail);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="box_inside relative rounded-xl overflow-hidden aspect-[3/4] bg-zinc-950 border border-white/5 cursor-pointer group"
    >
      {/* Video Content */}
      <div className="absolute inset-0 z-0 bg-black overflow-hidden transition-all duration-300">
        {isHtml5Video ? (
          <>
            {item.thumbnail && (
              <img
                src={item.thumbnail}
                alt={item.name}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-10 ${
                  isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
                loading="lazy"
              />
            )}
            <video
              ref={videoRef}
              src={item.video}
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          </>
        ) : (
          <>
            <img
              src={item.thumbnail || item.photo || "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80"}
              alt={item.name}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-10 ${
                isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              loading="lazy"
            />
            <div
              ref={iframeContainerRef}
              className={`vimeo-player-container absolute inset-0 transition-opacity duration-500 ${
                isPlaying ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}
      </div>

      {/* Sound Button (Top-Left) */}
      <button
        type="button"
        onClick={toggleSound}
        className="vimeo-sound-button absolute top-4 left-4 z-30 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-[6px] border border-white/10 flex items-center justify-center transition-all pointer-events-auto"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? (
          /* Volume Off Icon */
          <svg className="w-3.5 h-3.5 text-white opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        ) : (
          /* Volume On Icon */
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      {/* Student Banner Details (Bottom Inset White Card) */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div className="bg-white border border-white/10 rounded-xl p-3 flex items-center gap-3 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          {avatarSrc ? (
            <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-200 relative flex items-center justify-center font-bold text-zinc-800 text-xs shrink-0">
              <img
                src={avatarSrc}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-100 border border-zinc-200 relative flex items-center justify-center font-bold text-zinc-700 text-xs shrink-0">
              {item.name[0]}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h4 className="text-zinc-900 text-xs font-bold tracking-tight truncate leading-tight">{item.name}</h4>
            <p className="text-zinc-500 text-[10px] tracking-wide truncate mt-0.5 leading-tight">
              {item.role} {item.company ? `• ${item.company}` : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function filterTestimonialsByCategory(list, category) {
  if (!category || category === "All") {
    return list;
  }
  const catLower = category.toLowerCase().trim();
  const filtered = list.filter(t => {
    const roleLower = (t.role || "").toLowerCase();
    
    if (catLower === "civic-sense" || catLower === "civic senses" || catLower === "civic sense" || catLower === "civicsenses") {
      return roleLower.includes("civic");
    }
    if (catLower === "career-guidance" || catLower === "career guidance" || catLower === "carear guidance") {
      return roleLower.includes("career") || roleLower.includes("gsrp") || roleLower.includes("acceleration");
    }
    if (catLower === "academy" || catLower === "academyy") {
      return roleLower.includes("academy") || roleLower.includes("ghrt") || roleLower.includes("gcrp");
    }
    if (catLower === "mentorship") {
      return roleLower.includes("mentorship") || roleLower.includes("mentor");
    }
    if (catLower === "journalism") {
      return roleLower.includes("journalism") || roleLower.includes("journal");
    }
    return roleLower.includes(catLower);
  });
  return filtered.length > 0 ? filtered : list;
}

export default function TestimonialsMarquee({ category }) {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progressWidth, setProgressWidth] = useState("0%");
  const splideRef = useRef(null);

  // Vimeo SDK loading strategy
  useEffect(() => {
    if (window.Vimeo) return;
    const script = document.createElement("script");
    script.src = "https://player.vimeo.com/api/player.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // Fetch video testimonials from WordPress
  useEffect(() => {
    async function fetchVideoTestimonials() {
      try {
        let url = `${WP_BASE_URL}/testimonials_video?_embed&per_page=100`;

        if (category && category !== "All") {
          const catLower = category.toLowerCase().trim();
          let slug = catLower;
          if (catLower === "civic senses" || catLower === "civic sense" || catLower === "civicsenses") {
            slug = "civic-sense";
          } else if (catLower === "career guidance" || catLower === "carear guidance" || catLower === "career-guidance") {
            slug = "career-guidance";
          } else if (catLower === "academy" || catLower === "academyy") {
            slug = "academy";
          } else if (catLower === "mentorship") {
            slug = "mentorship";
          } else if (catLower === "journalism") {
            slug = "journalism";
          } else {
            slug = catLower.replace(/\s+/g, "-");
          }

          const catRes = await fetch(
            `${WP_BASE_URL}/testimonial_category?slug=${slug}`
          );
          const catData = await safeJson(catRes);
          if (Array.isArray(catData) && catData.length > 0) {
            url += `&testimonial_category=${catData[0].id}`;
          }
        }

        const res = await fetch(url);
        const data = await safeJson(res);

        let mapped = [];
        if (Array.isArray(data) && data.length > 0) {
          mapped = data.map((item) => {
            const rawVideo = item.acf?.video;
            const videoUrl = (typeof rawVideo === 'object' && rawVideo) ? (rawVideo.url || rawVideo.source_url || "") : (rawVideo || "");
            const rawAvatar = item.acf?.avatar;
            const avatarUrl = (typeof rawAvatar === 'object' && rawAvatar) ? (rawAvatar.url || rawAvatar.source_url || "") : (rawAvatar || "");
            return {
              name: item.title?.rendered || "Anonymous",
              role: item.acf?.role || "Verified Student",
              company: item.acf?.company || "",
              video: videoUrl, // Uploaded mp4 file URL
              avatar: avatarUrl || null, // Uploaded avatar image URL
              thumbnail: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
            };
          });
        }

        if (mapped.length > 0) {
          setTestimonials(filterTestimonialsByCategory(mapped, category));
        } else {
          setTestimonials(filterTestimonialsByCategory(videoTestimonials, category));
        }
      } catch (err) {
        console.error("Failed to fetch video testimonials:", err);
        setTestimonials(filterTestimonialsByCategory(videoTestimonials, category));
      } finally {
        setLoading(false);
      }
    }

    fetchVideoTestimonials();
  }, [category]);

  const handleMove = (splide) => {
    const total = testimonials.length;
    if (total <= 1) {
      setProgressWidth("100%");
      return;
    }
    const index = splide.Components.Controller.getIndex();
    const progress = Math.min(Math.max(index / (total - 1), 0), 1) * 100;
    setProgressWidth(`${progress}%`);
  };

  const goNext = () => {
    if (splideRef.current) {
      splideRef.current.go(">");
    }
  };

  const goPrev = () => {
    if (splideRef.current) {
      splideRef.current.go("<");
    }
  };

  if (loading) return null;
  if (testimonials.length === 0) return null;

  return (
    <section className="pt-12 pb-24 md:pt-24 md:pb-16 bg-[#080808] text-white border-t border-white/5 relative z-10">
      <div className="layout-grid">
        {/* Mockup Header Title (Centered) */}
        <div className="text-center mb-16 max-w-5xl mx-auto space-y-3">
          <p className="font-inter text-[13px] md:text-[14px] font-medium text-primary-orange tracking-normal mb-4">
            Despite how far away this may feel
          </p>
          <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-medium text-white leading-[1.05] tracking-tight mx-auto max-w-[850px]">
            You're one step closer becoming
            <br className="hidden md:block" />
            the practitioner both you and your
            <br className="hidden md:block" />
            clients deserve
          </h2>
        </div>

        {/* Carousel Area */}
        <div className="slider_wrap relative">
          <Splide
            ref={splideRef}
            onMove={handleMove}
            onMounted={handleMove}
            options={{
              perPage: 3.5,
              perMove: 1,
              focus: 0,
              type: "loop",
              gap: "24px",
              arrows: false,
              pagination: false,
              speed: 800,
              trimSpace: false,
              breakpoints: {
                1024: { perPage: 2, gap: "16px" },
                768: { perPage: 1, gap: "12px" }
              }
            }}
            className="splide-slider-testimonials"
          >
            {testimonials.map((item, index) => (
              <SplideSlide key={index}>
                <VideoCard item={item} />
              </SplideSlide>
            ))}
          </Splide>

          <div className="flex items-center justify-between mt-12">
            {/* Slider Progress Bar */}
            <div className="my-slider-progress w-[calc(100%-120px)] h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="my-slider-progress-bar h-full bg-primary-orange transition-all duration-300"
                style={{ width: progressWidth }}
              ></div>
            </div>

            {/* Custom Navigation Arrows (Bottom-Right aligned) */}
            <div className="flex gap-2.5">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center cursor-pointer text-white"
                aria-label="Previous Slide"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center cursor-pointer text-white"
                aria-label="Next Slide"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
