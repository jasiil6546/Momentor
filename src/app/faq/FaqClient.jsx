"use client";
import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JoinCTA from "../../components/JoinCTA";
import AddTestimonialCTA from "../../components/AddTestimonialCTA";
import TestimonialsMarquee from "../../components/TestimonialsMarquee";

const faqSections = [
  {
    category: "Mentorship",
    items: [
      {
        question: "What is the format of the mentorship program at Momentor?",
        answer: "Mentorship is delivered via one-on-one sessions and small-group circles led by global industry professionals. You get direct feedback on your career roadmaps, portfolio reviews, and specific feedback on real-world projects."
      },
      {
        question: "How are the mentors selected?",
        answer: "Our mentors are verified, active practitioners and leaders in global markets (including Europe, UAE, and Southeast Asia) with years of experience in engineering, business, hospitality, and civic management."
      },
      {
        question: "Is there ongoing support between mentorship sessions?",
        answer: "Yes. Students gain 24/7 access to our private practitioner community and support forums, where they can ask questions, collaborate on projects, and receive continuous peer and mentor support."
      },
      {
        question: "Can I choose or change my mentor?",
        answer: "Yes, based on your industry track and career goals, you will be paired with the most suitable mentor. As your goals evolve, you can transition to different specialists within our mentor network."
      },
      {
        question: "Who can benefit from Momentor?",
        answer: "Any young professional or student (typically ages 18-30) looking for clarity in their career, seeking to upgrade their professional skills, or wanting global career exposure."
      },
      {
        question: "How do you prepare students for the professional world?",
        answer: "We work one-on-one with you to understand your strengths and goals, then provide a structured roadmap including skill training and industry exposure to ensure you're ready for the professional world."
      }
    ]
  },
  {
    category: "Academy",
    items: [
      {
        question: "What are the main program tracks in Momentor Academy?",
        answer: "Momentor Academy offers three core program tracks: GSRP (Global Student Readiness Program) for soft skills and academic integrity, GCRP (Global Career Readiness Program) for professional workplace skills and career mapping, and GHRT (Global Hospitality & Readiness Training) for service-sector careers."
      },
      {
        question: "What is the difference between GSRP, GCRP, and GHRT?",
        answer: "GSRP (Global Student Readiness Program) prepares students for global academic integrity and cultural adaptation. GCRP (Global Career Readiness Program) focuses on career mapping, resume building, and branding. GHRT (Global Hospitality & Readiness Training) is specifically tailored for international hospitality and service sector careers."
      },
      {
        question: "Who are these academy programs designed for?",
        answer: "These courses are designed for ambitious students, graduates, and young professionals aiming to secure international career paths, adapt to multicultural workplaces, or transition to global academic environments."
      },
      {
        question: "How long does it take to complete an Academy program?",
        answer: "Each track consists of 4 to 6 focused modules. They are completely self-paced but are designed to be completed within 8 to 12 weeks of structured learning."
      },
      {
        question: "Do I receive a credential upon completion?",
        answer: "Yes, graduates who successfully complete all modules, quizzes, and project assessments receive the certified Momentor Academy Global Readiness credential to showcase on their resumes and LinkedIn profiles."
      },
      {
        question: "Are there any prerequisites for enrolling in the Academy?",
        answer: "No prior experience is required. The programs are designed for ambitious students, recent graduates, and young professionals (typically ages 18-30) aiming to transition to global work or study environments."
      },
      {
        question: "What are 'Future Skills'?",
        answer: "These are the competencies required in the modern workplace, including AI literacy, professional etiquette, emotional intelligence, and cross-cultural communication."
      },
      {
        question: "How can I apply or enroll in the academy?",
        answer: "You can click on the 'Contact Us' button to fill out the application form. Our advisors will schedule a strategy session to assess your eligibility and guide you through enrollment."
      }
    ]
  },
  {
    category: "Career Guidance",
    items: [
      {
        question: "What is \"Education Journalism\" and how is it different from conventional counselling?",
        answer: "Education Journalism is our research-backed approach to career investigations. Conventional counselling often relies on brochures and partnership agreements. We go upstream—gathering real data, interviewing employees, analyzing visa policies, and exposing actual living/work realities so you make choices based on facts, not marketing brochures."
      },
      {
        question: "What is the Global Career Readiness Program (GCRP)?",
        answer: "The GCRP is Momentor's signature career transition program for young professionals. It combines skill development (AI literacy, global communication, business etiquette) with direct access to global internships and mentorship by international industry experts."
      },
      {
        question: "How does the program help me find international opportunities?",
        answer: "We provide structured career mapping, resume teardowns, and portfolio optimization. For GCRP students, we connect them with paid international internship opportunities in global hubs like Dubai and Vietnam."
      },
      {
        question: "Does Momentor offer international internships?",
        answer: "Yes, our GCRP program includes exposure to international internship opportunities, providing real-world experience in global hubs like Dubai and Vietnam."
      },
      {
        question: "Will I learn how to adapt to international work cultures?",
        answer: "Yes. Our modules specifically cover cross-cultural communication, international business etiquette, remote work tools, and global migration policies to ensure a smooth transition."
      },
      {
        question: "What will be my scope of employment after GSRP?",
        answer: "Graduates are trained and prepared to step into international roles in global business hubs. With training in cultural intelligence, civic sense, and digital work environments, you'll be eligible to apply for business operations, tech, client management, and hospitality internships globally."
      },
      {
        question: "Is the internship and training program certified?",
        answer: "Yes. All GCRP, GSRP, and GHRT programs include dual certification: one covering your core professional competencies and training hours, and another from our verified international internship providers verifying your global exposure."
      },
      {
        question: "Will I be able to work internationally?",
        answer: "Yes. Our curriculum is mapped directly to international hiring standards. With specialized modules on global migration, local labor regulations, and overseas interview prep, you'll have the clear path and confidence to launch and grow an international career."
      },
      {
        question: "Is job placement guaranteed?",
        answer: "While we do not offer guaranteed placement, we provide direct connections to our network of global internship providers and employer partners, as well as comprehensive preparation that significantly improves your hiring outcomes."
      }
    ]
  }
];

export default function FaqClient() {
  const [activeKey, setActiveKey] = useState(null);

  const toggleAccordion = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  return (
    <div className="bg-[#050505] text-white antialiased font-figtree flex flex-col relative overflow-x-clip">
      <Header theme="dark" />

      {/* Hero Header Section */}
      <section className="layout-grid pt-32 pb-16 md:pt-40 md:pb-20 bg-[#050505]">
        <div className="flex flex-col gap-6 max-w-4xl">
          {/* FAQ Tag */}
          <div className="w-fit px-3.5 py-1 bg-white/5 border border-white/10 rounded-[1px] text-[10px] md:text-xs tracking-[0.2em] uppercase text-primary-orange font-semibold font-inter">
            FAQ
          </div>
          {/* Headline */}
          <h1 className="text-4xl md:text-7xl font-medium tracking-tighter leading-[1.05] text-white font-figtree mt-2">
            Answers that help you <br />
            decide with confidence
          </h1>
        </div>
      </section>

      {/* FAQ Sections List */}
      <section className="bg-black py-16 md:py-28 border-t border-white/5">
        <div className="layout-grid">
          <div className="flex flex-col gap-24 md:gap-36 w-full">
            {faqSections.map((sec, secIdx) => (
              <div 
                key={secIdx} 
                className="flex flex-col lg:flex-row lg:justify-between lg:items-start w-full relative gap-8 lg:gap-0"
              >
                {/* Left: Sticky Title Column */}
                <div className="w-full lg:w-[40%] lg:pr-[6%] lg:sticky lg:top-32 lg:self-start z-10 py-2">
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white font-figtree">
                    {sec.category}
                  </h2>
                </div>

                {/* Right: Accordion List Column */}
                <div className="w-full lg:w-[50%] lg:ml-auto">
                  {sec.items.map((item, itemIdx) => {
                    const key = `${secIdx}-${itemIdx}`;
                    const isOpen = activeKey === key;
                    return (
                      <div 
                        key={itemIdx} 
                        className="border-t-2 border-white/15 border-b border-white/5 transition-all duration-300"
                      >
                        <button
                          id={`faq-btn-${key}`}
                          onClick={() => toggleAccordion(key)}
                          aria-expanded={isOpen}
                          className="w-full py-10 md:py-14 px-4 md:px-6 flex items-center justify-between text-left group transition-colors text-white/80 hover:text-white border-none bg-transparent cursor-pointer"
                        >
                          <span className="text-xl md:text-2xl font-medium tracking-tight pr-6 font-figtree leading-relaxed">
                            {item.question}
                          </span>
                          <span className={`w-9 h-9 rounded-[6px] flex items-center justify-center shrink-0 bg-white/5 text-white/60 hover:text-white transition-all duration-300 ${
                            isOpen ? "rotate-45 bg-white/10 text-white" : ""
                          }`}>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                          </span>
                        </button>

                        <div 
                          id={`faq-panel-${key}`}
                          className={`overflow-hidden transition-all duration-500 ease-in-out ${
                            isOpen ? "max-h-[500px] pb-10 md:pb-14 px-4 md:px-6 opacity-100" : "max-h-0 opacity-0"
                          }`}
                        >
                          <p className="text-base md:text-lg leading-relaxed text-zinc-400 font-light font-inter max-w-2xl">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA, Testimonials & Footer */}
      <JoinCTA />
    
      <Footer />
    </div>
  );
}
