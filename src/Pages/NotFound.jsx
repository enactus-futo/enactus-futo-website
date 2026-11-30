
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FBF9F3] px-6 py-20 text-center text-[#173F32]">

      {/* Subtle background detail */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#173F32]/[0.06] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#173F32]/[0.06] sm:h-72 sm:w-72" />

      <div className="relative z-10 mx-auto max-w-2xl">

        <p className="mb-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A47732]">
          <span className="h-px w-8 bg-[#A47732]" />
          Enactus FUTO
          <span className="h-px w-8 bg-[#A47732]" />
        </p>

        <h1 className="font-serif text-[clamp(7rem,22vw,13rem)] font-medium leading-[0.8] tracking-tight text-[#173F32]">
          404<span className="text-[#A47732]">.</span>
        </h1>

        <h2 className="mt-10 font-serif text-3xl font-medium sm:text-4xl">
          Well, this is <span className="italic text-[#A47732]">unexpected.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#69776D] sm:text-base">
          The page you're looking for doesn't seem to exist. It may have been
          moved, renamed, or the link might be incorrect.
        </p>

        <Link
          to="/"
          className="group mt-9 inline-flex items-center gap-3 bg-[#173F32] px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#245442]"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to homepage
          <ArrowUpRight size={15} className="ml-2 text-[#E8C77D]" />
        </Link>

      </div>

      <div className="absolute bottom-8 left-0 right-0 px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-[#173F32]/10 pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#69776D]">
            Enactus FUTO
          </p>
          <p className="text-[10px] tracking-wide text-[#69776D]">
            Turning ideas into impact.
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
