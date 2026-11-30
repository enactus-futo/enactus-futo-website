import ESW from "../assets/Achievements/ESW.jpg";
import ACT from "../assets/Achievements/ACT.jpeg";
import SEW from "../assets/Achievements/SEW.jpeg";
import juliusB from "../assets/Achievements/juliusB.jpg";
import EWC from "../assets/Achievements/EWC.jpg"
import Nationals2025 from "../assets/Achievements/Nationals2025.jpeg";
import AWAC from "../assets/Achievements/AWAC.jpg";
import { Link } from "react-router-dom";

import SEO from "../component/SEO";
import Hero from "../component/Hero";

const achievements = [
  {
    img: EWC,
    year: "2026",
    title: "Winners - ENACTUS World Cup Most Innovative Idea Award",
    category: "INTERNATIONAL COMPETITION",
    description:
      "Enactus FUTO earned international recognition at the 2026 Enactus World Cup in São Paulo, Brazil, winning the Most Innovative Idea Award and showcasing Nigerian student innovation on the global stage.",
  },
  {
    img: ESW,
    year: "2026",
    title: "Winners - ENACTUS Early Stage National Competition",
    category: "NATIONAL COMPETITION",
    description:
      "EcoFuel transforms agricultural and forestry waste into clean cooking fuel and organic soil products, earning Enactus FUTO first place in the 2026 Enactus Nigeria Nationals Early Stage Competition.",
  },
  {
    img: juliusB,
    year: "2026",
    title: "Winners - Julius Berger Innovation Challenge",
    category: "NATIONAL COMPETITION",
    description:
      "Enactus FUTO achieved national recognition at the Julius Berger Innovation Challenge with its ALTAR structural inspection robot.",
    imageAlt: "Enactus FUTO Julius Berger Innovation Challenge",
  },
  {
    img: Nationals2025,
    year: "2025",
    title: "2nd RunnerUp - Enactus Nigeria National Competition",
    category: "NATIONAL COMPETITION",
    description:
      "Enactus FUTO took its entrepreneurial ideas to the national stage, presenting innovative solutions alongside teams from across Nigeria.",
    imageAlt: "Enactus FUTO at the 2025 national competition",
  },
  {
    img: AWAC,
    year: "2024",
    title: "4th Place - Action with Africa Challenge",
    category: "INTERNATIONAL COMPETITION",
    description:
      "Enactus FUTO competed globally in the Action With Africa Challenge in Astana, Kazakhstan, securing 4th position and winning €2,500 in grant funding for the Ecofuel project.",
    imageAlt: "Enactus FUTO Action with Africa Challenge recognition",
  },
  {
    img: ACT,
    year: "2024",
    title: "2nd RunnerUp - ACT Foundation Leadership Challenge",
    category: "NATIONAL COMPETITION",
    description:
      "Enactus FUTO emerged 3rd nationally in the ACT Foundation Leadership Challenge, winning ₦200,000 in grant funding for the Hydro-Eden project.",
    imageAlt: "Enactus FUTO ACT Foundation Leadership Challenge",
  },
  {
    img: SEW,
    year: "2024",
    title: "Winners - Schneider Electric Battery Innovation Challenge",
    category: "NATIONAL COMPETITION",
    description:
      "Enactus FUTO won the Nigerian competition with MAX Battery, an innovation focused on improving battery lifespan and reliability.",
    imageAlt: "Enactus FUTO Schneider Electric Battery Innovation Challenge",
  },
];

export default function Achievement() {
  return (
    <>
      <SEO
        title="Our Achievements | Enactus FUTO"
        description="Explore Enactus FUTO's achievements, competition victories, awards, and milestones in student innovation, entrepreneurship, and social impact."
        url="https://enactusfuto.org/achievements"
      />

      <main className="overflow-hidden bg-[#FBF6EA]">
        {/* HERO */}
        <section className="relative h-[250px] sm:h-[300px] overflow-hidden">
          <img
            src={Nationals2025}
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

              <span className="text-[#F5A623]">Achievements</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold tracking-tight">
              Achievements
            </h1>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77B0D]">
                More Than Milestones
              </span>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.15] text-[#173F32] sm:text-5xl lg:text-6xl">
                A journey of
                <span className="block italic text-[#B77B0D]">
                  impact and innovation.
                </span>
              </h1>

              <div className="mt-7 h-px w-20 bg-[#B77B0D]" />
            </div>

            <p className="max-w-2xl text-base leading-8 text-[#625F54] sm:text-lg lg:pb-2">
              At Enactus FUTO, every achievement reflects the creativity,
              dedication, and entrepreneurial spirit of our team. From
              developing innovative solutions to earning recognition on national
              and international stages, we continue to turn ideas into
              meaningful impact. Explore the milestones that celebrate our
              commitment to entrepreneurship, teamwork, and a better future.
            </p>
          </div>
        </section>

        {/* ACHIEVEMENT HISTORY */}
        <section
          className="bg-[#F4EDDE] px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
          aria-labelledby="achievement-timeline-heading"
        >
          <div className="mx-auto max-w-6xl">
            {/* SECTION HEADING */}
            <div className="mb-16 max-w-2xl sm:mb-24">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77B0D]">
                Our Milestones
              </span>

              <h2
                id="achievement-timeline-heading"
                className="mt-4 font-serif text-4xl font-medium leading-tight text-[#173F32] sm:text-5xl"
              >
                A history of achievement
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#625F54]">
                Every milestone tells a story of ideas, determination,
                collaboration, and progress.
              </p>
            </div>

            {/* TIMELINE */}
            <div className="relative">
              <div
                className="absolute bottom-0 left-[7px] top-0 w-px bg-[#C9B995] md:left-1/2 md:-translate-x-1/2"
                aria-hidden="true"
              />

              <div className="space-y-16 sm:space-y-24 lg:space-y-32">
                {achievements.map((item, index) => {
                  const imageOnLeft = index % 2 === 0;

                  return (
                    <article
                      key={`${item.year}-${item.title}`}
                      className="relative grid grid-cols-1 gap-7 pl-8 md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:gap-0 md:pl-0"
                    >
                      {/* TIMELINE MARKER */}
                      <span
                        className="absolute left-0 top-7 z-10 h-[15px] w-[15px] rounded-full border-[3px] border-[#F4EDDE] bg-[#B77B0D] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                        aria-hidden="true"
                      />

                      {/* IMAGE */}
                      <div
                        className={`min-w-0 ${
                          imageOnLeft
                            ? "md:col-start-1 md:row-start-1"
                            : "md:col-start-3 md:row-start-1"
                        }`}
                      >
                        <div className="overflow-hidden border border-[#DED5C2] bg-[#FFFDF7] p-2">
                          <img
                            src={item.img}
                            alt={item.imageAlt || `Enactus FUTO ${item.title}`}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>
                      </div>

                      {/* TIMELINE SPACER */}
                      <div className="hidden md:col-start-2 md:row-start-1 md:block" />

                      {/* DESCRIPTION */}
                      <div
                        className={`flex min-w-0 flex-col justify-center py-2 md:py-8 ${
                          imageOnLeft
                            ? "md:col-start-3 md:row-start-1 md:pl-10 lg:pl-16"
                            : "md:col-start-1 md:row-start-1 md:pr-10 lg:pr-16 md:text-right"
                        }`}
                      >
                        <span
                          className={`mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A16C00] ${
                            !imageOnLeft ? "md:self-end" : "md:self-start"
                          }`}
                        >
                          {item.category}
                        </span>

                        <h3 className="font-serif text-2xl font-medium leading-snug text-[#173F32] sm:text-3xl lg:text-[2.1rem]">
                          {item.title}
                        </h3>

                        <p className="mt-5 text-base leading-8 text-[#625F54]">
                          {item.description}
                        </p>

                        <div
                          className={`mt-6 flex items-center gap-3 ${
                            !imageOnLeft ? "md:justify-end" : ""
                          }`}
                        >
                          <span className="text-sm font-medium tracking-wide text-[#173F32]">
                            {item.year}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
