import React from 'react';
import TestimonialsHero from '../../components/TestimonialsHero';
import TestimonialsSlider from '../../components/TestimonialsSlider';
import TestimonialsGrid from '../../components/TestimonialsGrid';
import TestimonialsFAQ from '../../components/TestimonialsFAQ';
import JoinCTA from '../../components/JoinCTA';

async function fetchGridTestimonials() {
  try {
    const res = await fetch("http://localhost/wordpress/wp-json/wp/v2/testmonials?per_page=50", {
      next: { revalidate: 60 }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(t => ({
      name: t.acf?.author || t.acf?.enter_your_name || "Anonymous",
      quote: t.acf?.quote || t.acf?.your_story || "",
      role: t.acf?.role || t.acf?.role__designation || "",
      company: t.acf?.company || "", 
      avatar: t.acf?.photo || t.acf?.upload_photo || ""
    }));
  } catch (error) {
    console.error("Error fetching grid testimonials:", error);
    return [];
  }
}

const TestimonialsPage = async () => {
  const fetchedTestimonials = await fetchGridTestimonials();

  return (
    <div className="min-h-screen text-white bg-[#050505] flex flex-col relative z-20">
      
      {/* Main Hero Section */}
      <TestimonialsHero />

      {/* Main Testimonials Slider Component */}
      <TestimonialsSlider />

      {/* Masonry Grid Testimonials */}
      <TestimonialsGrid testimonials={fetchedTestimonials} />

      {/* FAQ Section */}
      <TestimonialsFAQ />

      {/* Final Call to Action */}
      <JoinCTA />

    </div>
  );
};

export default TestimonialsPage;