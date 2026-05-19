"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Header from "../../../../components/Header";
import Footer from "../../../../components/Footer";
import Image from "next/image";
import Link from "next/link";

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

export default function JournalismArticle() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticle() {
      try {
        const res = await fetch(`${WP_BASE_URL}/journalism?slug=${slug}&_embed`);
        const data = await res.json();
        
        if (data && data.length > 0) {
          const item = data[0];
          setArticle({
            id: item.id,
            title: item.acf?.gallery_title || item.title?.rendered || "Untitled",
            date: item.acf?.gallery_date || (item.date ? new Date(item.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            }) : ""),
            description: item.acf?.gallery_desc || item.content?.rendered || "",
            category: item.acf?.gallery_cat_ || "Journalism",
            image: item.acf?.gallery_image || item._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
          });
        }
      } catch (err) {
        console.error("Failed to fetch article", err);
      } finally {
        setLoading(false);
      }
    }

    if (slug) fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-[#0A0A0A] min-h-screen text-white flex items-center justify-center">
        <div className="w-12 h-[1px] bg-primaryOrange animate-pulse"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="bg-[#0A0A0A] min-h-screen text-white flex flex-col items-center justify-center space-y-8">
        <h1 className="text-4xl owners-heading">Article Not Found</h1>
        <Link href="/journalism" className="text-xs uppercase tracking-widest text-primaryOrange border-b border-primaryOrange/30 pb-1">
          Back to Journalism
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-primaryOrange selection:text-white min-h-screen font-figtree">
      <Header />

      <main className="pt-32 pb-48">
        <article className="layout-grid">
          {/* Header Section */}
          <div className="max-w-4xl mb-20 space-y-8">
            <div className="flex items-center gap-4">
              <span className="text-primaryOrange text-[10px] font-bold uppercase tracking-[0.4em]">
                {article.category}
              </span>
              <span className="w-8 h-[1px] bg-white/10"></span>
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.4em]">
                {article.date}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl owners-heading leading-[0.95] tracking-tighter">
              {article.title}
            </h1>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-zinc-900 border border-white/5 mb-24">
            {article.image ? (
              <img
                src={getSrc(article.image)}
                alt={article.title}
                className="w-full h-full object-cover grayscale brightness-75"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-white/10 owners-heading text-4xl">
                No Image Available
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
          </div>

          {/* Content Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div 
                className="prose prose-invert prose-orange max-w-none 
                text-gray-400 text-lg md:text-xl leading-relaxed space-y-8
                [&>p]:leading-relaxed [&>h2]:owners-heading [&>h2]:text-white [&>h2]:text-3xl [&>h2]:mt-12"
                dangerouslySetInnerHTML={{ __html: article.description }}
              />
            </div>
            
            <aside className="lg:col-span-4 space-y-12">
              <div className="border-t border-white/10 pt-8 space-y-6">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Share Analysis</p>
                <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-white/60">
                  <button className="hover:text-primaryOrange transition-colors">X / Twitter</button>
                  <button className="hover:text-primaryOrange transition-colors">LinkedIn</button>
                </div>
              </div>

              <div className="bg-[#111111] p-10 border border-white/5 space-y-6">
                <h4 className="owners-heading text-2xl">The Truth Matters</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Momentor is committed to exposing the realities of the modern workforce. 
                  We believe clarity is the first step to success.
                </p>
                <Link href="/journalism" className="block text-[10px] font-bold uppercase tracking-[0.3em] text-primaryOrange border-b border-primaryOrange/30 w-fit pb-1">
                  View All Reports
                </Link>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
