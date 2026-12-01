
import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import fa from "../assets/executive/fa.webp";

const FacultyAdvisor = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-6xl mx-auto">

      {/* SECTION INTRO */}
      <div className="mb-12 sm:mb-16">

        <p className="text-[#B77B0D] text-xs font-bold uppercase tracking-[0.2em] mb-4">
          Leadership & Guidance
        </p>

        <h2 className="font-serif text-[#173F32] text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Meet the people
          <span className="block text-[#B77B0D] italic">
            behind the impact.
          </span>
        </h2>

        <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mt-5">
          Dedicated leaders driving innovation, impact, and sustainable
          change on campus and beyond.
        </p>

      </div>


      {/* ADVISOR PROFILE */}
      <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] bg-[#FFFDF7] border border-[#EAE2D3] rounded-[24px] overflow-hidden">

        {/* IMAGE */}
        <div className="relative min-h-[320px] sm:min-h-[400px]">

          {!imgError ? (
            <img
              src={fa}
              alt="Prof. Thaddues Ebringa"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 bg-[#173F32] flex items-center justify-center">
              <span className="font-serif text-[#F5A623] text-5xl">
                FA
              </span>
            </div>
          )}

          <div className="absolute bottom-5 left-5">
            <span className="bg-[#F5A623] text-[#17120D] px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Faculty Advisor
            </span>
          </div>

        </div>


        {/* DETAILS */}
        <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">

          <p className="text-[#B77B0D] text-xs font-bold uppercase tracking-[0.2em] mb-5">
            Guidance & Mentorship
          </p>

          <h3 className="font-serif text-[#173F32] text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
            Prof. Thaddues Ebringa
          </h3>

          <div className="w-12 h-[2px] bg-[#F5A623] mb-6" />

          <p className="text-gray-600 text-sm sm:text-base leading-[1.9] max-w-lg">
            A guiding force behind Enactus FUTO, providing mentorship,
            strategic direction, and unwavering support to shape our
            projects and keep us aligned with our mission of impact.
          </p>

          <div className="mt-9 flex items-center gap-3 text-[#173F32]">
            <span className="text-xs font-semibold uppercase tracking-widest">
              Executive Leadership
            </span>
            <ArrowUpRight size={16} className="text-[#B77B0D]" />
          </div>

        </div>

      </div>


      {/* EXECUTIVE TEAM DIVIDER */}
      <div className="flex items-center gap-5 mt-20 sm:mt-24 mb-12">

        <div className="h-px flex-1 bg-[#DED7C9]" />

        <div className="text-center">
          <p className="text-[#B77B0D] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
            2025 / 2026
          </p>

          <h3 className="font-serif text-[#173F32] text-2xl sm:text-3xl whitespace-nowrap">
            Executive Team
          </h3>
        </div>

        <div className="h-px flex-1 bg-[#DED7C9]" />

      </div>

    </div>
  );
};

export default FacultyAdvisor;
