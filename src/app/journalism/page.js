"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TestimonialsMarquee from "../../components/TestimonialsMarquee";
import AddTestimonialCTA from "../../components/AddTestimonialCTA";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { faqs } from "../../data/content";



import imgCareerReality from "../../assets/Rectangle-2831@2x.png";
import imgFutureWork from "../../assets/Rectangle-285@2x.png";
import imgIndustryInvestigation from "../../assets/Rectangle-283@2x.png";
import imgInternationalExposure from "../../assets/Rectangle-2851@2x.png";
import imgStudentAwareness from "../../assets/Rectangle-8@2x.png";

gsap.registerPlugin(ScrollTrigger);

const WP_BASE_URL = "http://localhost/wordpress/wp-json/wp/v2";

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
    className="group relative block aspect-[3/3] overflow-hidden bg-zinc-900 border border-white/5 transition-all duration-700 hover:border-primaryOrange/50"
  >
    <Image
      src={img}
      alt={title}
      fill
      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

    <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
      <span className="text-primaryOrange font-black text-xs uppercase tracking-[0.4em] mb-4 block group-hover:translate-x-2 transition-transform duration-500">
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
              <span className="w-1 h-1 rounded-full bg-primaryOrange shrink-0"></span>
              {p}
            </li>
          ))}
        </ul>
        <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-primaryOrange border-b border-primaryOrange/30 pb-1">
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
      <span className="bg-primaryOrange text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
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
           <span className="text-primaryOrange">{article.category}</span>
           <span className="text-white/20">|</span>
           <span className="text-white/40">{article.date}</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-medium leading-tight group-hover:text-primaryOrange transition-colors line-clamp-2">
          {article.headline}
        </h3>
        <div 
          className="text-white/40 text-sm md:text-base leading-relaxed line-clamp-2"
          dangerouslySetInnerHTML={{ __html: article.desc }}
        />
        <div className="pt-4 flex items-center gap-2 text-primaryOrange font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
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
            date: post.acf?.gallery_date || (post.date ? new Date(post.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }) : "Recent"),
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
            date: item.acf?.gallery_date || "",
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
    <div className="bg-[#0A0A0A] text-white selection:bg-primaryOrange selection:text-white min-h-screen font-figtree">
      <Header />

      <section className="relative min-h-[20vh] md:min-h-[60vh] flex flex-col justify-end overflow-hidden pb-20">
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

        <div className="layout-grid relative z-20 flex flex-col lg:flex-row items-baseline justify-between gap-12">
          <div className="flex-1 lg:max-w-[70%]">
            <h1 className="flex flex-col items-start leading-[0.8]">
              <span className="text-[18vw] md:text-[14rem] owners-heading text-white tracking-tighter">
                {hubMeta.title}
              </span>
            </h1>
          </div>
          <div className="lg:max-w-[320px] mb-8">
            <div className="mt-8 flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-[1px] bg-primaryOrange group-hover:w-20 transition-all duration-700"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 group-hover:text-white transition-colors">
                {hubMeta.subTitle}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="pb-40">
        <section className="layout-grid pb-20 reveal-section">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-primaryOrange italic">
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

        {/* ── OUR INVESTIGATIONS ─────────────────────────────────── */}
        <section className="layout-grid pb-40 border-t border-white/5 reveal-section">
          <div className="flex items-end gap-6 mb-10">
            <h2 className="txt-md md:txt-xl owners-heading text-primaryOrange tracking-tighter">
              Our Investigations
            </h2>
            <div className="h-[1px] flex-1 bg-white/10 mb-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {STATIC_VERTICALS.map((vertical) => (
              <FeatureCard key={vertical.id} {...vertical} />
            ))}
          </div>
        </section>
        {/* ── END OUR INVESTIGATIONS ─────────────────────────────── */}

        {/* ── JOURNALISM MAGAZINE GRID ─────────────────────────── */}
        {galleryPhotos.length > 0 && (
          <section className="layout-grid pb-20 border-t border-white/5 reveal-section">
            {/* Section header + category filter */}
            <div className="pt-10 mb-10">
              <div className="flex items-end justify-between mb-8">
                <h2 className="txt-md md:txt-lg owners-heading text-white tracking-tighter">
                  Latest{" "}
                  <span className="text-primaryOrange italic">Reports</span>
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
                  {filteredGallery.length} articles
                </span>
              </div>

              {/* Category pill filter */}
              <div className="flex flex-wrap gap-2">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest border transition-colors duration-200
                      ${
                        galleryFilter === cat
                          ? "bg-primaryOrange border-primaryOrange text-white"
                          : "bg-transparent border-white/20 text-white/50 hover:border-primaryOrange hover:text-white"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          
            {filteredGallery[0] && (
              <a
                href={`/journalism/article/${filteredGallery[0].slug}`}
                className="group block mb-8 relative overflow-hidden border border-white/5 hover:border-primaryOrange/30 transition-colors duration-500"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                    {filteredGallery[0].img ? (
                      <img
                        src={filteredGallery[0].img}
                        alt={filteredGallery[0].headline}
                        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-900" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0A0A]/60" />
                 
                    <span className="absolute top-4 left-4 bg-primaryOrange text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1">
                      {filteredGallery[0].category}
                    </span>
                  </div>
                 
                  <div className="p-8 md:p-12 flex flex-col justify-between bg-[#111111]">
                    <div className="space-y-4">
                      <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">
                        {filteredGallery[0].date}
                      </span>
                      <h3 className="text-2xl md:text-4xl font-medium leading-tight text-white group-hover:text-primaryOrange transition-colors line-clamp-3">
                        {filteredGallery[0].headline}
                      </h3>
                      {filteredGallery[0].desc && (
                        <p
                          className="text-white/40 text-sm md:text-base leading-relaxed line-clamp-3"
                          dangerouslySetInnerHTML={{ __html: filteredGallery[0].desc }}
                        />
                      )}
                    </div>
                    <div className="mt-8 flex items-center gap-3 text-primaryOrange font-bold text-[10px] uppercase tracking-widest">
                      <span>Read Full Report</span>
                      <span className="text-lg leading-none">→</span>
                    </div>
                  </div>
                </div>
              </a>
            )}

          
            {filteredGallery.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {filteredGallery.slice(1, 3).map((article) => (
                  <a
                    key={article.id}
                    href={`/journalism/article/${article.slug}`}
                    className="group block border border-white/5 hover:border-primaryOrange/30 transition-colors duration-500 overflow-hidden"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900">
                      {article.img ? (
                        <img
                          src={article.img}
                          alt={article.headline}
                          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-zinc-900" />
                      )}
                    </div>
                    <div className="p-6 bg-[#111111] space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-primaryOrange text-[9px] font-bold uppercase tracking-widest">
                          {article.category}
                        </span>
                        <span className="text-white/20 text-[9px]">·</span>
                        <span className="text-white/30 text-[9px] uppercase tracking-widest">
                          {article.date}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-medium leading-snug text-white group-hover:text-primaryOrange transition-colors line-clamp-2">
                        {article.headline}
                      </h3>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* 3-column grid for remaining articles */}
            {filteredGallery.length > 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGallery.slice(3).map((article) => (
                  <a
                    key={article.id}
                    href={`/journalism/article/${article.slug}`}
                    className="group block border border-white/5 hover:border-primaryOrange/30 transition-colors duration-500 overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                      {article.img ? (
                        <img
                          src={article.img}
                          alt={article.headline}
                          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1s]"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-zinc-900" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute top-3 left-3 bg-primaryOrange text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-5 bg-[#111111] space-y-2">
                      <span className="text-white/25 text-[9px] uppercase tracking-widest font-bold">
                        {article.date}
                      </span>
                      <h3 className="text-base md:text-lg font-medium leading-snug text-white group-hover:text-primaryOrange transition-colors line-clamp-2">
                        {article.headline}
                      </h3>
                      {article.desc && (
                        <p
                          className="text-white/30 text-xs leading-relaxed line-clamp-2"
                          dangerouslySetInnerHTML={{ __html: article.desc }}
                        />
                      )}
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* Empty state */}
            {!loading && filteredGallery.length === 0 && (
              <p className="text-white/20 italic text-center py-20">
                No journalism posts in &ldquo;{galleryFilter}&rdquo; yet.
              </p>
            )}
          </section>
        )}
        {/* ── END JOURNALISM MAGAZINE GRID ─────────────────────── */}
        {/* COMMENTED OUT: featured post + sidebar section removed
          <section>...</section>
        */}

      </main>


      <section className="py-12 md:py-25">
        <div className="layout-grid flex flex-col lg:flex-row gap-15">
          <div className="lg:w-[40%] ">
            <h2 className="txt-md md:txt-lg text-white">
              Frequently Asked
              <span className="bg-primaryOrange text-white italic px-2 py-1 ml-1">
                Questions
              </span>
            </h2>
          </div>

          <div className="lg:w-[60%] border-t border-white/10">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border-b border-white/10 py-6"
                open={faq.open}
              >
                <summary className="flex items-center gap-6 cursor-pointer list-none text-xl font-medium text-white transition-colors hover:text-primaryOrange">
                  <span className="flex-1">{faq.question}</span>
                  <span className="text-primaryOrange transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-4 text-white/60 leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AddTestimonialCTA />
      <TestimonialsMarquee category={testimonialCategory} />

      <Footer />
    </div>
  );
}
