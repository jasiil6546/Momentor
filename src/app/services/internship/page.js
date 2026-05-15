'use client';
import React from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

export default function InternshipPage() {
  return (
    <main className="bg-black text-white font-figtree selection:bg-[#F04F35] selection:text-white">
      <Header theme="light" />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="layout-grid">
          <div className="max-w-3xl">
            <h1 className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-sm mb-6">Overseas Internships</h1>
            <h2 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8">
              Experience The World <br /> While You <span className="text-zinc-500">Learn.</span>
            </h2>
            <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed">
              Step out of the classroom and into global business hubs. Our flagship internship programs bridge the gap between education and industry.
            </p>
          </div>
        </div>
      </section>

      {/* CORE PROGRAM — GCRP */}
      <section className="py-24 border-y border-zinc-900 bg-zinc-950/50">
        <div className="layout-grid grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
          <div className="sticky top-10">
            <h3 className="text-sm font-bold text-[#F04F35] uppercase mb-4">Flagship Program</h3>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">GCRP: Global Career Readiness Program</h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              Our unique program combines structured career skill training with paid international internship exposure in prime destinations.
            </p>
            <div className="space-y-6">
              {[
                  "3-6 months international placement",
                  "Industry readiness certification",
                  "Personalised mentor guidance",
                  "Direct corporate networking"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 border-b border-zinc-800 pb-4">
                  <span className="text-[#F04F35] font-mono text-xl">0{i+1}</span>
                  <span className="text-lg text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8">
             <div className="aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden relative border border-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-10">
                   <h4 className="text-2xl font-bold mb-2">Dubai Internships</h4>
                   <p className="text-zinc-400">Join the business capital of the Middle East and gain experience in retail, logistics, or tech.</p>
                </div>
             </div>
             <div className="aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden relative border border-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-10">
                   <h4 className="text-2xl font-bold mb-2">Vietnam Internships</h4>
                   <p className="text-zinc-400">Explore the vibrant manufacturing and digital hub of South East Asia with our startup network.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* VALUE STATEMENT */}
      <section className="py-32">
        <div className="layout-grid">
           <div className="p-16 md:p-24 bg-[#F04F35] rounded-[4rem] text-center space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                Not just an internship. <br /> A career launchpad.
              </h2>
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
                We ensure your international stint is meaningful, structured, and adds significant value to your CV.
              </p>
              <div className="pt-8">
                <button className="bg-black text-white px-12 py-5 rounded-full text-lg font-semibold hover:bg-zinc-900 transition-colors">
                  Apply for GCRP
                </button>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
