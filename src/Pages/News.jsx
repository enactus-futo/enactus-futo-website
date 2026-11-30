
import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import SEO from "../component/SEO.jsx";
import image from "../assets/Achievements/ESW.jpg"
import { Link } from "react-router-dom";

const pressFeatures = [
  {
    publication: "PUNCH Newspapers",
    category: "National News",
    title: "FUTO, ABU to represent Nigeria at Enactus World Cup",
    description:
      "A report on how FUTO and ABU earned places at the Enactus World Cup in Brazil following their performances at the 2026 Enactus Nigeria National Competition.",
    date: "August 21, 2026",
    url: "https://punchng.com/futo-abu-to-represent-nigeria-at-enactus-world-cup/",
  },
  {
    publication: "Daily Trust",
    category: "Education & Innovation",
    title: "ABU, FUTO to compete at world innovative competition in Brazil",
    description:
      "Coverage of FUTO's achievement and its qualification to compete on the international stage in Brazil.",
    date: "Media coverage",
    url: "https://dailytrust.com/abu-futo-to-compete-at-world-innovative-competition-in-brazil/",
  },
];

const socialFeatures = [
  {
    platform: "Instagram",
    title: "Enactus FUTO featured on Instagram",
    description: "Explore a feature shared on our Instagram page.",
    url: "https://www.instagram.com/p/DcGLep7CAdH/?igsh=MWdhajE5d2UwaGYyNg==",
  },
  {
    platform: "Instagram",
    title: "More from Enactus FUTO",
    description: "Another look at our activities and updates.",
    url: "https://www.instagram.com/p/DcHZkNJgpHh/?igsh=MnJ2bHgyZ2w2Nnd4",
  },
  {
    platform: "Facebook",
    title: "Congratulations Enactus FUTO",
    description: "A congratulatory feature celebrating the team's achievement.",
    url: "https://www.facebook.com/share/p/1X3gttTJtd/?mibextid=wwXIfr",
  },
  {
    platform: "LinkedIn",
    title: "FUTO celebrates Enactus FUTO",
    description:
      "The Federal University of Technology, Owerri celebrates the team's national achievement and qualification for the World Cup.",
    url: "https://www.linkedin.com/posts/official-futo_futonews-activity-7495308231611858944-qJoZ",
  },
  {
    platform: "Instagram",
    title: "Enactus FUTO on Instagram",
    description: "Visit another feature from our official Instagram page.",
    url: "https://www.instagram.com/p/DcQtbBHCBBY/?igsi=MXEwOHl1djZ1OGox",
  },
];

const NewsAndMedia = () => {
  return (
    <>
      <SEO
        title="News & Media | Enactus FUTO"
        description="Explore news coverage, media features, interviews and stories about Enactus FUTO and the work of our student innovators."
        url="https://enactusfuto.org/news"
      />

      <main className="bg-[#FBF9F3] text-[#173F32]">

        <section className="relative h-[250px] sm:h-[300px] overflow-hidden">

          <img
            src={image}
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

              <span className="text-[#F5A623]">News</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold tracking-tight">
              News
            </h1>

          </div>
        </section>
        {/* Hero */}
        <section className="border-b border-[#E5E6DC] px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28">
          <div className="mx-auto max-w-7xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#A47732]">
              Enactus FUTO / News & Media
            </p>

            <div className="max-w-4xl">
              <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Our work is making
                <span className="block italic text-[#A47732]">
                  headlines.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#68766D] sm:text-lg">
                From national recognition to stories of innovation,
                explore the publications, platforms and conversations
                sharing the work of Enactus FUTO.
              </p>
            </div>
          </div>
        </section>

        {/* Newspaper coverage */}
        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47732]">
                  In the press
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl">
                  Featured in the media
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[#68766D]">
                Read what the media is saying about our journey,
                achievements and impact.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {pressFeatures.map((article, index) => (
                <article
                  key={article.publication}
                  className="flex flex-col border border-[#E1E5DC] bg-white p-6 transition-colors duration-200 hover:border-[#A47732] sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold tracking-wide">
                      {article.publication}
                    </span>

                    <span className="text-xs text-[#8A958C]">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="max-w-lg font-serif text-2xl leading-snug sm:text-3xl">
                      {article.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#68766D]">
                      {article.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAE3] pt-5">
                    <span className="text-xs text-[#89938B]">
                      {article.date}
                    </span>

                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F32] transition-colors hover:text-[#A47732]"
                    >
                      Read article
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Social media features */}
        <section className="border-y border-[#E5E6DC] bg-[#F4F2E9] px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47732]">
                Beyond the headlines
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl">
                Stories from our community
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#68766D]">
                Updates, celebrations and features shared across our
                social media platforms.
              </p>
            </div>

            <div className="border-t border-[#DDE0D6]">
              {socialFeatures.map((item, index) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-4 border-b border-[#DDE0D6] py-6 transition-colors hover:bg-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div className="flex gap-5">
                    <span className="hidden pt-1 font-serif text-sm text-[#A47732] sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A47732]">
                        {item.platform}
                      </p>

                      <h3 className="text-base font-semibold text-[#173F32] sm:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#758078]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-[#173F32] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* EcoFuel interview */}
        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47732]">
                Watch our stories
              </p>

              <h2 className="max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
                Get to know
                <span className="italic text-[#A47732]"> EcoFuel.</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#68766D]">
                What is EcoFuel, and what problem is it trying to solve?
                In this interview, our Project Head, Samuel Oti, shares
                the story behind the project, the problem that inspired
                it and the impact the team hopes to create.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#68766D]">
                Take a few minutes to hear directly from the people
                working to turn ideas into impact.
              </p>

              <a
                href="https://youtu.be/IMcSFcXP7b8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#173F32] pb-2 text-sm font-semibold text-[#173F32] transition-colors hover:border-[#A47732] hover:text-[#A47732]"
              >
                Watch the interview
                <ArrowUpRight size={17} />
              </a>
            </div>

            <a
              href="https://youtu.be/IMcSFcXP7b8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch the Get to Know EcoFuel interview on YouTube"
              className="group relative block aspect-video overflow-hidden bg-[#173F32]"
            >
              <img
                src="https://img.youtube.com/vi/IMcSFcXP7b8/maxresdefault.jpg"
                alt="Get to Know EcoFuel interview"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#173F32] transition-transform group-hover:scale-110">
                  <Play size={23} fill="currentColor" />
                </span>
              </div>

              <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-wider text-white">
                Enactus FUTO · EcoFuel
              </span>
            </a>
          </div>
        </section>

        {/* Closing */}
        <section className="bg-[#173F32] px-5 py-14 text-center sm:px-8 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <p className="font-serif text-3xl leading-snug text-white sm:text-4xl">
              The stories are growing.
              <span className="block italic text-[#E5C47D]">
                So is the impact.
              </span>
            </p>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
              Follow our journey as we continue building solutions
              and creating meaningful change.
            </p>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#173F32]"
            >
              Follow our journey
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
    </>
  );
};

export default NewsAndMedia;
