import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Hero from "../component/Hero";
import Picture6 from "../assets/gallery/pics6.webp";
import GallerySection from "../component/Gallery";
import ExecutivesSection from "../component/executiveCard";
import FacultyAdvisor from "../component/FacultyAdvisor";
import SEO from "../component/SEO.jsx";
import LazyImage from "../component/LazyImage";

const Team = () => {
  return (
    <>
      <SEO
        title="Our Team"
        description="Meet the 2025/2026 Enactus FUTO executive team and members driving innovation and social impact at Federal University of Technology Owerri."
        url="https://enactusfuto.org/team"
      />

      <main className="w-full bg-[#FBF6EA]">
        {/* HERO */}
        <section className="relative h-[250px] sm:h-[300px] overflow-hidden">
        
                  <img
                    src={Picture6}
                    alt="Enactus FUTO community"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
        
                  <div className="absolute inset-0 bg-black/65" />
        
                  <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 h-full flex flex-col justify-end pb-10">
        
                    <div className="flex items-center gap-2 text-xs sm:text-sm mb-4 font-medium">
                      <Link
                        to="/"
                        className="text-white/75 hover:text-[#F5A623] transition-colors"
                      >
                        Home
                      </Link>
        
                      <span className="text-white/50">/</span>
        
                      <span className="text-[#F5A623]">Team</span>
                    </div>
        
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold tracking-tight">
                      Team
                    </h1>
        
                  </div>
                </section>

        {/* FACULTY ADVISOR */}
        <section className="px-6 sm:px-8 py-20 sm:py-24">
          <FacultyAdvisor />
        </section>

        {/* EXECUTIVE TEAM */}
        <section className="bg-[#FFFDF7] py-20 sm:py-24 px-6 sm:px-8">
          <ExecutivesSection />
        </section>

        {/* TEAM GALLERY */}
        <section className="py-20 sm:py-24">
          <GallerySection />
        </section>

        {/* GLOBAL MOVEMENT */}
        <section className="px-6 sm:px-8 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[28px] bg-[#173F32]">
              {/* IMAGE */}
              <div className="min-h-[280px] sm:min-h-[380px]">
                <LazyImage
                  src={Picture6}
                  alt="Enactus global movement"
                  className="w-full h-full min-h-[280px] sm:min-h-[380px] object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                <p className="text-[#F5A623] text-xs font-bold uppercase tracking-[0.2em] mb-5">
                  Beyond FUTO
                </p>

                <h2 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-7">
                  Be Part of a
                  <span className="block text-[#F5A623]">Global Movement</span>
                </h2>

                <div className="space-y-4 mb-9">
                  <p className="text-white/75 text-sm sm:text-base leading-[1.9]">
                    Enactus is a global community present in 35 countries, with
                    over 72,000 students on more than 350 university campuses.
                  </p>

                  <p className="text-white/75 text-sm sm:text-base leading-[1.9]">
                    As Enactus FUTO, we're proud to contribute to this worldwide
                    network dedicated to using entrepreneurial action to improve
                    lives and create a better, more sustainable world.
                  </p>
                </div>

                <div>
                  <a
                    href="https://chat.whatsapp.com/KnmxtlVli2F34b6RiCSjFL?mode=gi_t"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#F5A623] text-[#17120D] font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-all duration-300 text-sm"
                  >
                    Join Group
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Team;
