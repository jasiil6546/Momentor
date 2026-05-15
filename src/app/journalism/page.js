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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [postsRes, catsRes, storyRes, galleryRes, hubRes] = await Promise.all([
          fetch(`${WP_BASE_URL}/posts?_embed&per_page=30`),
          fetch(`${WP_BASE_URL}/categories`),
          fetch(`${WP_BASE_URL}/story?_embed&per_page=20`),
          fetch(`${WP_BASE_URL}/journalism?_embed&per_page=12`),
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

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-primaryOrange selection:text-white min-h-screen font-figtree">
      <Header />

      <section className="relative min-h-[20vh] md:min-h-[60vh] flex flex-col justify-end overflow-hidden pb-20">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 grayscale"
        >
          <source src="/journalism_hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A] z-1"></div>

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

        {/* {!loading && filteredNews.length > 0 && (
          <section className="layout-grid mb-40 reveal-section">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              <div className="lg:col-span-8 flex flex-col gap-6 group cursor-pointer">
                <div className="relative aspect-[16/9] overflow-hidden border border-white/5">
                  <Image 
                    src={getSrc(filteredNews[0].img)} 
                    alt={filteredNews[0].headline} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]" 
                    priority 
                  />
                  <div className="absolute top-6 left-6 block">
                    <span className="bg-[#E10600] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 flex items-center gap-2">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                      BREAKING
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight group-hover:text-primaryOrange transition-colors decoration-primaryOrange/30 underline-offset-8 group-hover:underline">
                    {filteredNews[0].headline}
                  </h1>
                  <div 
                    className="text-white/50 leading-relaxed text-xl line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: filteredNews[0].desc }}
                  />
                </div>
              </div> */}

        {/* <div className="lg:col-span-4 space-y-8 border-l border-white/5 lg:pl-10">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Latest Investigations</h4>
                <div className="space-y-8">
                  {filteredNews.slice(1, 5).map(art => (
                    <div key={art.id} className="group cursor-pointer space-y-2 pb-6 border-b border-white/5 last:border-0">
                      <h3 className="text-xl font-medium leading-snug group-hover:text-primaryOrange transition-colors line-clamp-2">{art.headline}</h3>
                      <div className="flex items-center justify-between text-[9px] text-white/30 uppercase font-bold tracking-widest">
                        <span>{art.date}</span>
                        <span>{art.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )} */}

        <section className="layout-grid pb-20 border-t border-white/5 reveal-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 relative">
            <div className="lg:col-span-8 space-y-24">
              <nav className="flex items-center gap-10 border-b border-white/5 overflow-x-auto no-scrollbar scroll-smooth">
                {categories.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`text-[13px] md:text-[16px] font-bold uppercase tracking-[0.3em] pb-8 border-b-2 transition-all duration-500 whitespace-nowrap
                      ${filter === f ? "border-primaryOrange text-white" : "border-transparent text-white/40 hover:text-white"}`}
                  >
                    {f}
                  </button>
                ))}
              </nav>

              <div className="flex flex-col gap-16">
                {galleryPhotos.map((news) => (
                  <NewsCard key={news.id} article={news} />
                ))}
                {filteredNews.length <= 5 && !loading && (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-white/20 text-lg italic uppercase tracking-widest">
                      No more news in {filter} yet.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <aside className="lg:col-span-4 lg:pl-10">
              <div className="lg:sticky lg:top-32 space-y-20">
                <div className="space-y-10">
                  <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-white">
                    What's{" "}
                    <span className="bg-primaryOrange italic px-2">
                      Trending
                    </span>
                  </h2>
                  <div className="space-y-12">
                    {newsPosts.slice(0, 5).map((n, i) => (
                      <div
                        key={n.id}
                        className="group cursor-pointer flex gap-8 items-start"
                      >
                        <span className="text-4xl font-light text-white/5 group-hover:text-primaryOrange transition-colors">
                          0{i + 1}
                        </span>
                        <div className="space-y-2">
                          <span className="text-[9px] font-bold text-primaryOrange uppercase tracking-widest">
                            {n.category}
                          </span>
                          <h4 className="text-lg font-medium leading-tight text-white/80 group-hover:text-white transition-colors line-clamp-2">
                            {n.headline}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-10 bg-[#121212] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primaryOrange/10 blur-3xl group-hover:bg-primaryOrange/20 transition-all"></div>
                  <div className="relative z-10 space-y-6">
                    <h3 className="text-2xl font-bold leading-tight uppercase tracking-tighter italic">
                      The Career{" "}
                      <span className="text-primaryOrange">Blackbox</span>
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed">
                      Hidden trends, salary leaks, and the cold truths of 2026
                      hiring delivered direct.
                    </p>
                    <button className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-widest hover:bg-primaryOrange hover:text-white transition-all">
                      Join The Network
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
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
      <TestimonialsMarquee category="Journalism" />
      <Footer />
    </div>
  );
}
