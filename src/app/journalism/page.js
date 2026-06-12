"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

import TestimonialsMarquee from "../../components/TestimonialsMarquee";
import JoinCTA from "../../components/JoinCTA";
import AddTestimonialCTA from "../../components/AddTestimonialCTA";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { faqs } from "../../data/content";



import imgCareerReality from "../../assets/Rectangle-2831@2x.png";
import imgFutureWork from "../../assets/Rectangle-285@2x.png";
import imgIndustryInvestigation from "../../assets/Rectangle-283@2x.jpeg";
import imgInternationalExposure from "../../assets/Rectangle-2851@2x.jpeg";
import imgStudentAwareness from "../../assets/Rectangle-8@2x.png";

gsap.registerPlugin(ScrollTrigger);

const WP_BASE_URL = "http://api.momentor.in/wp-json/wp/v2";

const getSrc = (img) => {
  if (!img) return null;
  if (typeof img === "string") return img;
  if (typeof img === "object" && img !== null) {
    return (
      img.url ||
      img.source_url ||
      img.src ||
      img.default?.src ||
      img.default ||
      null
    );
  }
  return null;
};

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  if (/^\d{8}$/.test(dateStr)) {
    return `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;
  }
  const dateObj = new Date(dateStr);
  if (!isNaN(dateObj.getTime())) {
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
  }
  return dateStr;
};

const STATIC_VERTICALS = [
  {
    id: "01",
    title: "Career Reality Stories",
    img: imgCareerReality,
    href: "/journalism/career-reality",
    points: [
      "Why students fail",
      "Where youth get stuck",
      "Misguided decisions",
      "Real case studies from Kerala youth",
    ],
  },
  {
    id: "02",
    title: "Industry Investigations",
    img: imgIndustryInvestigation,
    href: "/journalism/industry-investigations",
    points: [
      "What employers really want",
      "Job market gaps",
      "Hidden opportunities",
      "Outdated curriculum issues",
    ],
  },
  {
    id: "03",
    title: "Future of Work",
    img: imgFutureWork,
    href: "/journalism/future-of-work",
    points: [
      "AI & automation impact",
      "Future skills",
      "Global job trends",
      "New economy opportunities",
    ],
  },
  {
    id: "04",
    title: "International Exposure",
    img: imgInternationalExposure,
    href: "/journalism/international-exposure",
    points: [
      "Global culture",
      "Work ethics and expectations",
      "Cross-border opportunities",
      "Global resume standards",
    ],
  },
  {
    id: "05",
    title: "Student Awareness Series",
    img: imgStudentAwareness,
    href: "/journalism/student-awareness",
    points: [
      "The mistakes students commonly make",
      "How lack of awareness destroys careers",
      "What colleges never teach",
      "How youth can reinvent their future",
    ],
  },
];



const FeatureCard = ({ id, title, points, img, href }) => (
  <Link
    href={href || "#"}
    className="group relative block aspect-[4/3] sm:aspect-[3/3] overflow-hidden bg-zinc-900 border border-white/5 transition-all duration-700 hover:border-primary-orange/50"
  >
    <Image
      src={img}
      alt={title}
      fill
      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

    <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
      <span className="text-primary-orange font-black text-xs uppercase tracking-[0.4em] mb-4 block group-hover:translate-x-2 transition-transform duration-500">
        Investigation {id}
      </span>
      <h3 className="text-3xl md:text-4xl font-medium text-white mb-6 leading-tight owners-heading tracking-tighter">
        {title}
      </h3>

      <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
        <ul className="space-y-2 mb-6">
          {points.map((p, i) => (
            <li
              key={i}
              className="text-white/60 text-xs flex items-center gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-primary-orange shrink-0"></span>
              {p}
            </li>
          ))}
        </ul>
        <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-primary-orange border-b border-primary-orange/30 pb-1">
          Read Analysis
        </span>
      </div>
    </div>
  </Link>
);

const StoryCard = ({ story }) => (
  <div className="relative group shrink-0 w-[240px] h-[400px] md:w-[300px] md:h-[500px] overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer snap-center">
    {story.img && (
      /* Use plain <img> for runtime WordPress URLs to bypass next/image hostname checks */
      <img
        src={getSrc(story.img)}
        alt={story.title}
        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[800ms] ease-[cubic-bezier(0.33,1,0.68,1)]"
      />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

    <div className="absolute bottom-6 left-6 right-6 space-y-3 z-10 transition-transform duration-500 group-hover:-translate-y-2">
      <span className="bg-primary-orange text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
        {story.cat}
      </span>
      <h3 className="text-xl md:text-2xl font-medium leading-[1.1] text-white tracking-tight">
        {story.title}
      </h3>
    </div>
  </div>
);

const NewsCard = ({ article, isFeatured = false }) => (
  <Link href={`/journalism/article/${article.slug}`} className={`group block border-b border-white/5 pb-12 transition-all duration-500`}>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-4 relative aspect-[16/10] overflow-hidden bg-zinc-900 border border-white/5">
        <Image 
          src={getSrc(article.img)} 
          alt={article.headline || "Journalism Report"} 
          fill 
          className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-out"
        />
      </div>
      <div className="md:col-span-8 space-y-4">
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
           <span className="text-primary-orange">{article.category}</span>
           <span className="text-white/20">|</span>
           <span className="text-white/40">{article.date}</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-medium leading-tight group-hover:text-primary-orange transition-colors line-clamp-2">
          {article.headline}
        </h3>
        <div 
          className="text-white/40 text-sm md:text-base leading-relaxed line-clamp-2"
          dangerouslySetInnerHTML={{ __html: article.desc }}
        />
        <div className="pt-4 flex items-center gap-2 text-primary-orange font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
           Read Full Analysis <span>→</span>
        </div>
      </div>
    </div>
  </Link>
);

export default function JournalismHub() {
  const [visualStories, setVisualStories] = useState([]);
  const [newsPosts, setNewsPosts] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [hubMeta, setHubMeta] = useState({ title: "Journalism", subTitle: "Truth Matters" });
  const [categories, setCategories] = useState(["All"]);
  const [filter, setFilter] = useState("All");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [testimonialCategory, setTestimonialCategory] = useState("Journalism"); // Default fallback
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function fetchData() {
      try {
        const [postsRes, catsRes, storyRes, galleryRes, hubRes] = await Promise.all([
          fetch(`${WP_BASE_URL}/posts?_embed&per_page=30`),
          fetch(`${WP_BASE_URL}/categories`),
          fetch(`${WP_BASE_URL}/story?_embed&per_page=20`),
          fetch(`${WP_BASE_URL}/journalism?_embed&per_page=24`),
          fetch(`${WP_BASE_URL}/pages?slug=journalism-hub`)
        ]);

        const postsData = await postsRes.json();
        const catsData = await catsRes.json();
        const storyData = await storyRes.json();
        const galleryData = await galleryRes.json();
        const hubData = await hubRes.json();
        console.log("Story Data from API:", storyData);

        if (Array.isArray(storyData)) {
          const mappedStories = storyData.map((item) => ({
            id: item.id,
            title:
              item.acf?.story_title || item.title?.rendered || "Untitled Story",
            img:
              item.acf?.upload_story ||
              item._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
              null,
            cat: item.acf?.category || "Visual Report",
          }));
          setVisualStories(mappedStories);
        }

        if (Array.isArray(postsData)) {
          const mappedPosts = postsData.map((post) => ({
            id: post.id,
            slug: post.slug,
            headline: post.title?.rendered || "Untitled Analysis",
            desc: post.acf?.gallery_desc || post.excerpt?.rendered || "No summary available.",
            category: post.acf?.gallery_cat_ || post._embedded?.["wp:term"]?.[0]?.[0]?.name || "General",
            img: post.acf?.gallery_image || post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
            date: formatDate(post.acf?.gallery_date || post.date) || "Recent",
          }));

          setNewsPosts(mappedPosts);
        }

        if (Array.isArray(catsData)) {
          const wpCats = catsData
            .filter(
              (c) =>
                c.name !== "Uncategorized" && c.name.toLowerCase() !== "visual",
            )
            .map((c) => c.name);
          setCategories(["All", ...wpCats]);
        }

        if (Array.isArray(galleryData)) {
          setGalleryPhotos(galleryData.map(item => ({
            id: item.id,
            slug: item.slug,
            headline: item.acf?.gallery_title || item.title?.rendered,
            category: item.acf?.gallery_cat_ || "Gallery",
            cat: item.acf?.gallery_cat_ || "Gallery",
            date: formatDate(item.acf?.gallery_date || item.date) || "",
            desc: item.acf?.gallery_desc || "",
            img: item.acf?.gallery_image || item._embedded?.['wp:featuredmedia']?.[0]?.source_url || null
          })));
        }

        if (Array.isArray(hubData) && hubData.length > 0) {
          const page = hubData[0];
          setHubMeta({
            title: page.acf?.hub_hero_title || "Journalism",
            subTitle: page.acf?.hub_hero_subtitle || "Truth Matters"
          });
          if (page.testimonial_category) {
            setTestimonialCategory(page.testimonial_category);
          }
        }

      } catch (err) {
        console.error("WP Fetch failed", err);
        setNewsPosts([
          {
            id: 1,
            headline: "Connection Pending",
            desc: "Articles will appear here.",
            category: "System",
            img: null,
          },
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal-section");
    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        },
      );
    });
  }, [newsPosts]);

  const filteredNews =
    filter === "All"
      ? newsPosts
      : newsPosts.filter((n) => n.category === filter);

  // Derive unique categories from live journalism CPT data
  const galleryCategories = [
    "All",
    ...Array.from(new Set(galleryPhotos.map((p) => p.category).filter(Boolean))),
  ];

  const filteredGallery =
    galleryFilter === "All"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === galleryFilter);

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-primary-orange selection:text-white min-h-screen font-figtree">


      <section className="relative min-h-[40vh] md:min-h-[60vh] flex flex-col justify-end overflow-hidden pt-[120px] md:pt-[160px] pb-20">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.9] contrast-[1.1]"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/10 z-1"></div>

        <div className="layout-grid relative z-20 flex flex-col lg:flex-row items-baseline justify-between gap-0 md:gap-12">
          <div className="flex-1 lg:max-w-[70%]">
            <h1 className="flex flex-col items-start leading-[0.8]">
              <span className="text-[18vw] md:text-[14rem] owners-heading text-white tracking-tighter">
                {hubMeta.title}
              </span>
            </h1>
          </div>
          <div className="lg:max-w-[320px] mb-8">
            <div className="mt-8 flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-[1px] bg-primary-orange group-hover:w-20 transition-all duration-700"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 group-hover:text-white transition-colors">
                {hubMeta.subTitle}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="pb-0">
        <section className="layout-grid pb-10 reveal-section">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary-orange italic">
              Visual Reports & Momentum Stories
            </h2>
          </div>
          <div className="flex gap-6  overflow-x-auto pb-10 no-scrollbar snap-x">
            {visualStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
            {visualStories.length === 0 && !loading && (
              <p className="text-white/20 italic">
                No visual reports added yet.
              </p>
            )}
          </div>
        </section>

        {/* ── ARTICLES GRID ─────────────────────────── */}
        <section className="layout-grid pb-20">
          {/* Header */}
          <div className="pt-10 mb-12">
            <h1 className="text-[10vw] md:text-[6vw] font-medium tracking-tighter text-white mb-8">
              Articles
            </h1>
            
            {/* Filter row - horizontal slider */}
            <div className="flex flex-nowrap overflow-x-auto items-center gap-3 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryFilter(cat)}
                  className={`shrink-0 flex items-center gap-2.5 px-5 py-2.5 text-[14.5px] font-medium font-inter rounded-[6px] transition-colors duration-200 border
                    ${
                      galleryFilter === cat
                        ? "bg-[#f4f4f4] text-[#1a1a1a] border-[#f4f4f4]"
                        : "bg-zinc-900 text-white/80 border-white/10 hover:bg-zinc-800 hover:text-white"
                    }`}
                >
                  {galleryFilter === cat ? (
                    <div className="flex items-center justify-center w-[15px] h-[15px] rounded-full border-[2px] border-[#1a1a1a] bg-[#f4f4f4]">
                      <div className="w-[6px] h-[6px] bg-[#1a1a1a] rounded-full" />
                    </div>
                  ) : (
                    <div className="w-[15px] h-[15px] rounded-full border border-white/40 bg-transparent" />
                  )}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Layout (Screenshot Style, Dark Theme) */}
          <div className="md:hidden flex flex-col gap-6 w-full">
            {filteredGallery.map((article) => (
              <a
                key={article.id}
                href={`/journalism/article/${article.slug}`}
                className="group block bg-[#0f0f0f] border border-white/5 rounded-2xl p-4 shadow-lg"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-900 mb-5">
                  {article.img && (
                    <img
                      src={article.img}
                      alt={article.headline}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {/* Category Pills */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white text-black !text-[10px] md:!text-[11px] font-bold px-3 py-1.5 rounded-sm uppercase tracking-wide">
                      {article.category}
                    </span>
                    <span className="bg-white text-black !text-[10px] md:!text-[11px] font-bold px-3 py-1.5 rounded-sm uppercase tracking-wide">
                      5 min read
                    </span>
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col h-full px-1">
                  <h3 className="text-[20px] font-medium leading-[1.2] text-white mb-3 group-hover:text-primary-orange transition-colors">
                    {article.headline}
                  </h3>
                  
                  {/* Truncated description */}
                  {article.desc && (
                    <p
                      className="text-white/60 text-[14px] leading-[1.5] line-clamp-3 mb-6"
                      dangerouslySetInnerHTML={{ __html: article.desc }}
                    />
                  )}

                  {/* Footer */}
                  <div className="mt-auto">
                    <span className="text-white/40 text-[13px]">
                      {article.date}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Desktop Layout (Older Version) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filteredGallery.map((article) => (
              <a
                key={article.id}
                href={`/journalism/article/${article.slug}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900 mb-6 rounded-sm">
                  {article.img ? (
                    <img
                      src={article.img}
                      alt={article.headline}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-900" />
                  )}
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-medium leading-tight text-white group-hover:text-primary-orange transition-colors">
                    {article.headline}
                  </h3>
                  {article.desc && (
                    <p
                      className="text-white/60 text-sm md:text-[15px] leading-relaxed line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: article.desc }}
                    />
                  )}
                  <span className="block text-white/40 text-[11px] uppercase tracking-wider font-bold mt-2">
                    {article.date}
                  </span>
                </div>
              </a>
            ))}
          </div>
          
          {/* Empty state */}
          {!loading && filteredGallery.length === 0 && (
            <p className="text-white/40 italic text-center py-20">
              No articles found.
            </p>
          )}
        </section>
        {/* ── END ARTICLES GRID ─────────────────────── */}
      </main>

         {/* IOH-style Join CTA — full width, before footer */}
             <JoinCTA />
      <TestimonialsMarquee category={testimonialCategory} />


    </div>
  );
}
