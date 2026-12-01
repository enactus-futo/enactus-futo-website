import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Trophy, Medal, Award } from "lucide-react";

import Picture1 from "../assets/Enactuss.webp";
import Icon from "../assets/MissionIcon.png";
import LazyImage from "../component/LazyImage";
import SEO from "../component/SEO.jsx";
import General from "../assets/general.webp"

const About = () => {
  const coreValues = [
    {
      id: 1,
      title: "Integrity",
      desc: "Acting with honesty and transparency in all our endeavors",
      number: "01",
    },
    {
      id: 2,
      title: "Passion",
      desc: "Driven by our commitment to making a meaningful difference",
      number: "02",
    },
    {
      id: 3,
      title: "Innovation",
      desc: "Creating unique solutions to complex social challenges",
      number: "03",
    },
    {
      id: 4,
      title: "Collaboration",
      desc: "Working together to achieve greater impact",
      number: "04",
    },
  ];

  const achievements = [
    {
      id: 1,
      title: "Winners - ENACTUS World Cup Most Innovative Idea Award 2026",
      subtitle:
        "Enactus FUTO won the Most Innovative Idea Award at the 2026 Enactus World Cup in São Paulo, Brazil, earning international recognition for Nigerian innovation.",
      icon: Medal,
    },
    {
      id: 2,
      title: "Winners - ENACTUS Early Stage National Competition 2026",
      subtitle:
        "EcoFuel converts agricultural and forestry waste into clean cooking fuel and organic soil products, winning first place at the 2026 Enactus Nigeria Nationals Early Stage Competition.",
      icon: Trophy,
    },
    {
      id: 3,
      title: "Winners - Julius Berger Innovation Challenge 2026",
      subtitle: "Enactus FUTO earned national recognition at the Julius Berger Innovation Challenge with its ALTAR structural inspection robot.",
      icon: Award,
    },
  ];

  const aboutCards = [
    {
      title: "Our Mission",
      content:
        "To enable progress through entrepreneurial action by empowering students to create community impact that improves quality of life and standard of living for people in need.\n\nWe develop the next generation of entrepreneurial leaders and social innovators through action-based learning and real-world project experience.",
    },
    {
      title: "Our Vision",
      content:
        "A world where students harness the power of entrepreneurial action to transform lives and shape a better, more sustainable future.\n\nThrough our projects and initiatives, we strive to create lasting positive change in FUTO and contribute to the global Enactus movement's impact.",
    },
  ];

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Enactus FUTO — our mission, vision, core values, and the story behind our student-led social impact organization at FUTO."
        url="https://enactusfuto.org/about"
      />

      <main className="bg-[#FBF6EA] text-[#211D17]">
        {/* HERO BANNER */}
        <section className="relative h-[250px] sm:h-[300px] overflow-hidden">
          <img
            src={Picture1}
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

              <span className="text-[#F5A623]">About</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold tracking-tight">
              About us
            </h1>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="py-16 sm:py-20 px-6 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* LEFT: INTRODUCTION */}
              <div>
                <p className="text-[#D99217] uppercase tracking-[0.2em] text-xs font-bold mb-4">
                  Get to know us
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.15] text-[#173F32] mb-6">
                  Driven by Purpose.
                  <span className="block text-[#D99217]">
                    Powered by People.
                  </span>
                </h2>

                <p className="text-gray-600 text-sm sm:text-base leading-[1.9] mb-5">
                  Enactus FUTO is part of a global network of students and
                  leaders using entrepreneurial action to transform lives. We
                  bring together passionate individuals who believe in creating
                  meaningful and sustainable change through innovation and
                  collaboration.
                </p>

                <p className="text-gray-600 text-sm sm:text-base leading-[1.9]">
                  Through our projects and initiatives, we empower students to
                  identify challenges in their communities and develop practical
                  solutions that make a difference.
                </p>

                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 bg-[#17120D] text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#F5A623] hover:text-[#17120D] transition-all duration-300"
                  >
                    Get in touch
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* RIGHT: MISSION AND VISION */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {aboutCards.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FFFDF7] border border-[#EAE2D3] rounded-2xl p-7 sm:p-8 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#173F32]/5 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#F5A623]/15 flex items-center justify-center mb-6">
                      <img
                        src={Icon}
                        alt=""
                        className="w-7 h-7 object-contain"
                      />
                    </div>

                    <h3 className="font-serif text-2xl text-[#173F32] mb-4">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-[1.85] whitespace-pre-line">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="bg-[#FBF6EA] px-6 sm:px-8 py-20 sm:py-24">
          <div className="max-w-6xl mx-auto">
            {/* Section heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div>
                <p className="text-[#C18A29] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  What We Stand For
                </p>

                <h2 className="font-serif text-[#173F32] text-4xl sm:text-5xl lg:text-6xl leading-tight">
                  Our Core Values
                </h2>
              </div>

              <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-sm">
                The principles that guide our decisions, shape our culture and
                inspire the impact we create in our communities.
              </p>
            </div>

            {/* Two-by-two editorial grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#DED7C9]">
              {coreValues.map((val, index) => (
                <div
                  key={val.id}
                  className={`group relative py-9 sm:py-12 px-2 sm:px-8
            border-b border-[#DED7C9]
            ${index % 2 === 1 ? "sm:border-l sm:border-[#DED7C9] sm:pl-10" : "sm:pl-2"}
          `}
                >
                  <div className="flex items-start justify-between gap-4 mb-7">
                    {/* Large editorial number */}
                    <span className="font-serif text-5xl sm:text-6xl text-[#E9DFC9] group-hover:text-[#F5A623] transition-colors duration-300">
                      0{val.id}
                    </span>

                    {/* Small decorative mark */}
                    <span className="w-8 h-8 rounded-full border border-[#DED7C9] flex items-center justify-center text-[#B77B0D] text-sm group-hover:bg-[#F5A623] group-hover:border-[#F5A623] transition-all duration-300">
                      ↗
                    </span>
                  </div>

                  <h3 className="font-serif text-[#173F32] text-2xl sm:text-3xl mb-3">
                    {val.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base leading-[1.85] max-w-md">
                    {val.desc}
                  </p>

                  {/* Subtle accent line */}
                  <div className="mt-7 w-10 h-[2px] bg-[#F5A623] group-hover:w-20 transition-all duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="py-16 sm:py-20 px-6 sm:px-8 bg-[#FFFDF7]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[#D99217] text-xs font-bold uppercase tracking-[0.2em] mb-3">
                  Our Milestones
                </p>

                <h2 className="font-serif text-[#173F32] text-3xl sm:text-4xl md:text-5xl">
                  Our Achievements
                </h2>
              </div>

              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                Celebrating the milestones and recognition that reflect our
                commitment to creating positive change.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((ach) => {
                const AchievementIcon = ach.icon;

                return (
                  <div
                    key={ach.id}
                    className="bg-[#FBF6EA] border border-[#EAE2D3] rounded-2xl p-7 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#F5A623]/20 flex items-center justify-center mb-7">
                      <AchievementIcon
                        size={27}
                        strokeWidth={1.7}
                        className="text-[#B77B0D]"
                      />
                    </div>

                    <h3 className="font-serif text-[#173F32] text-xl sm:text-2xl leading-tight mb-3">
                      {ach.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed">
                      {ach.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* GLOBAL MOVEMENT */}
        <section className="py-16 sm:py-20 px-6 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#173F32] rounded-[28px] overflow-hidden">
              {/* IMAGE */}
              <div className="min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                <LazyImage
                  src={General}
                  alt="Enactus global movement"
                  className="w-full h-full min-h-[280px] sm:min-h-[380px] object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
                <p className="text-[#F5A623] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  Beyond FUTO
                </p>

                <h2 className="font-serif text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-7">
                  Be Part of a
                  <span className="block text-[#F5A623]">Global Movement</span>
                </h2>

                <div className="space-y-4 mb-8">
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

export default About;
