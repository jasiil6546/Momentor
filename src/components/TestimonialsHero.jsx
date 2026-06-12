import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const fetchTestimonialPhotos = async () => {
  try {
    const res = await fetch("http://localhost/wordpress/wp-json/wp/v2/testmonials?per_page=10", {
      next: { revalidate: 60 }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data
      .map(t => t.acf?.photo || t.acf?.upload_photo)
      .filter(Boolean)
      .slice(0, 5);
  } catch (error) {
    console.error("Error fetching testimonial photos:", error);
    return [];
  }
};

const TestimonialsHero = async () => {
  const fetchedPhotos = await fetchTestimonialPhotos();
  
  // Fallback to static photos if API fails or returns no photos
  const displayPhotos = fetchedPhotos.length > 0 ? fetchedPhotos : [
    "https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/693ed4fea2d3b87a98df777e_Tom%20Harries.avif",
    "https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/693ed4fdec705886a1a561f4_Liza%20Glanville.avif",
    "https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/693ed4fd2368cf400c682073_Dominic%20Wenner.avif",
    "https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/693ed4fd99d432a664546079_Izzy%20Beeston.avif",
    "https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/693ed4fea0fc2777406357e4_Charley%20O%E2%80%99Halloran.avif"
  ];

  return (
    <main className="relative w-full min-h-[100svh] flex flex-col justify-center pt-[120px] pb-[40px] md:pt-[150px] md:pb-[60px] overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 bg-[#050505]">
        <Image 
          src="https://cdn.prod.website-files.com/69014633b3494c3d0ef793fc/690666014ba068698bf49298_Hero%20Stop%20Poster.avif"
          alt="Hero Background"
          fill
          priority
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505]"></div>
      </div>

      {/* Content Container */}
      <div className="layout-grid relative z-10 w-full h-full flex flex-col justify-center items-center flex-grow text-center">
        
        {/* Main Content (Centered) */}
        <div className="flex flex-col items-center justify-center flex-grow max-w-4xl mt-12 md:mt-16">
          <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] font-medium leading-[1.05] tracking-tight text-white font-figtree mb-6 md:mb-8">
            The practitioners shaping the <br className="hidden md:block" /> future of functional health
          </h1>
          <div className="text-[18px] md:text-[22px] lg:text-[24px] font-normal leading-[1.5] text-white/70 font-figtree mb-10 md:mb-12 max-w-2xl mx-auto">
            Every practitioner’s journey is different — but the results speak for themselves. From confidence in complex cases to clarity in clinical direction, see how IOH has shaped thousands of careers.
          </div>
          
          <Link href="#read-stories" className="button_hero w-auto inline-flex items-center justify-between group border border-white/30 bg-white/5 backdrop-blur-md px-1 pr-1 py-1 rounded-full hover:bg-white/10 transition-colors">
            <div className="pl-6 pr-4 py-3 text-white text-[16px] md:text-[18px] font-medium font-inter tracking-widest uppercase">
              Read their stories
            </div>
            <div className="arrow_button bg-white text-black w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Link>
          
          {/* Bottom Photos Row */}
          <div className="flex flex-col items-center gap-4 mt-16 md:mt-20">
            <div className="flex -space-x-3">
              {displayPhotos.map((imgSrc, i) => (
                <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#050505] overflow-hidden bg-zinc-800 relative shadow-lg z-10 hover:z-20 hover:scale-110 transition-transform">
                  <img 
                    src={imgSrc} 
                    alt="Student Practitioner" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-white/50 text-sm md:text-base font-inter tracking-wide">
              and more...
            </div>
          </div>
          
        </div>
        
      </div>
    </main>
  );
};

export default TestimonialsHero;
