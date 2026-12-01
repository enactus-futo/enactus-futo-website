import { useEffect, useState, useCallback, useMemo } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../component/SEO.jsx";

// Gallery images
import Executives from "../assets/gallery/executives.webp";
import Competition from "../assets/Achievements/ESW.jpg";
import Ecofuel1 from "../assets/gallery/ecofuel1.webp";
import Ecofuel from "../assets/gallery/ecofuel.webp";
import TeamMeeting from "../assets/general.webp";
import WorldCup from "../assets/gallery/worldcup.webp";
import Outreach from "../assets/gallery/outreach.webp";
import ProjectTeam from "../assets/gallery/projectteam.webp";
import Pics9 from "../assets/gallery/Pics9.webp";
import Pics10 from "../assets/gallery/Pics10.webp";
import Event from "../assets/gallery/event.webp";
import Worldcup1 from "../assets/gallery/Worldcup1.webp";
import Worldcup2 from "../assets/gallery/Worldcup2.webp";
import Worldcup3 from "../assets/gallery/Worldcup3.webp";
import Worldcup4 from "../assets/gallery/Worldcup14.webp";
import Worldcup5 from "../assets/gallery/Worldcup5.webp";
import Event1 from "../assets/gallery/event1.webp";
import Event2 from "../assets/gallery/event2.webp";

// Add more image imports here
// import Workshop from "../assets/gallery/workshop.webp";
// import Training from "../assets/gallery/training.webp";

const galleryImages = [
  {
    id: 1,
    src: Executives,
    alt: "Enactus FUTO executive team",
    category: "Team",
    title: "The people behind the work",
    featured: true,
  },
  {
    id: 2,
    src: Competition,
    alt: "Enactus FUTO at the national competition",
    category: "Competitions",
    title: "Enactus Nigeria Nationals",
  },
  {
    id: 3,
    src: Ecofuel1,
    alt: "The EcoFuel project",
    category: "Projects",
    title: "Building solutions through EcoFuel",
  },
  {
    id: 4,
    src: TeamMeeting,
    alt: "Team members during a meeting",
    category: "Team",
    title: "Working together",
  },
  {
    id: 5,
    src: Pics9,
    alt: "Team members during a meeting",
    category: "Team",
    title: "Working together",
  },
  {
    id: 6,
    src: Pics10,
    alt: "Team members during a meeting",
    category: "Team",
    title: "Working together",
  },
  {
    id: 7,
    src: WorldCup,
    alt: "Enactus FUTO at the World Cup",
    category: "Competitions",
    title: "Taking our ideas beyond borders",
  },
  {
    id: 8,
    src: Outreach,
    alt: "Enactus FUTO community outreach",
    category: "Events",
    title: "Making a difference in our community",
  },
  {
    id: 9,
    src: Event,
    alt: "An Enactus FUTO event",
    category: "Events",
    title: "Moments worth remembering",
  },
  {
    id: 10,
    src: ProjectTeam,
    alt: "Enactus FUTO project team",
    category: "Projects",
    title: "Ideas turning into action",
  },
  {
    id: 11,
    src: Ecofuel,
    alt: "The EcoFuel project",
    category: "Projects",
    title: "Building solutions through EcoFuel",
  },
  {
    id: 12,
    src: Worldcup1,
    alt: "Enactus FUTO at the worldcup competition",
    category: "Competitions",
    title: "Enactus WorldCup Competition",
  },
  {
    id: 13,
    src: Worldcup2,
    alt: "Enactus FUTO at the worldcup competition",
    category: "Competitions",
    title: "Enactus WorldCup Competition",
  },
  {
    id: 14,
    src: Worldcup3,
    alt: "Enactus FUTO at the worldcup competition",
    category: "Competitions",
    title: "Enactus WorldCup Competition",
  },
  {
    id: 15,
    src: Worldcup4,
    alt: "Enactus FUTO at the worldcup competition",
    category: "Competitions",
    title: "Enactus WorldCup Competition",
  },
  {
    id: 16,
    src: Worldcup5,
    alt: "Enactus FUTO at the worldcup competition",
    category: "Competitions",
    title: "Enactus WorldCup Competition",
  },
  {
    id: 11,
    src: Event1,
    alt: "The EcoFuel project",
    category: "Projects",
    title: "Building solutions through EcoFuel",
  },
  {
    id: 11,
    src: Event2,
    alt: "The EcoFuel project",
    category: "Projects",
    title: "Building solutions through EcoFuel",
  },
];

const categories = ["All", "Events", "Projects", "Competitions", "Team"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const featuredImage = galleryImages.find((image) => image.featured);

  const filteredImages = useMemo(() => {
    return activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = filteredImages.findIndex(
    (image) => image.id === selectedImage?.id,
  );

  const showPrevious = useCallback(() => {
    if (!filteredImages.length || selectedIndex === -1) return;

    const previousIndex =
      (selectedIndex - 1 + filteredImages.length) % filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  }, [selectedIndex, filteredImages]);

  const showNext = useCallback(() => {
    if (!filteredImages.length || selectedIndex === -1) return;

    const nextIndex = (selectedIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  }, [selectedIndex, filteredImages]);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, showNext, showPrevious]);

  const openFeaturedImage = () => {
    setActiveCategory("All");
    setSelectedImage(featuredImage);
  };

  return (
    <>
      <SEO
        title="Gallery | Enactus FUTO"
        description="Explore moments, projects, events and achievements from the Enactus FUTO community."
        url="https://enactusfuto.org/gallery"
      />

      {/* HERO */}
      <section className="relative h-[250px] overflow-hidden sm:h-[300px]">
        <img
          src={WorldCup}
          alt="Enactus FUTO community"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#102A24]/70" />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-10 sm:px-8">
          <div className="mb-4 flex items-center gap-2 text-xs font-medium sm:text-sm">
            <Link
              to="/"
              className="text-white/70 transition-colors hover:text-[#E8C77D]"
            >
              Home
            </Link>

            <span className="text-white/40">/</span>

            <span className="text-[#E8C77D]">Gallery</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Gallery
          </h1>
        </div>
      </section>

      <main className="min-h-screen bg-[#FBF9F3] text-[#173F32]">
        {/* INTRODUCTION */}
        <section className="border-b border-[#E2E5DC] px-5 pb-14 pt-20 sm:px-8 sm:pb-16 sm:pt-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47732]">
              Enactus FUTO / Gallery
            </p>

            <h2 className="max-w-4xl font-serif text-5xl leading-[1.1] sm:text-6xl lg:text-7xl">
              Moments that make
              <span className="block italic text-[#A47732]">the journey.</span>
            </h2>

            <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#E2E5DC] pt-6 sm:flex-row sm:items-end">
              <p className="max-w-xl text-sm leading-7 text-[#69776D] sm:text-base">
                A collection of the people, experiences, projects and milestones
                that make up the Enactus FUTO story.
              </p>

              <span className="text-xs font-medium uppercase tracking-wider text-[#89948B]">
                Our people · Our work · Our journey
              </span>
            </div>
          </div>
        </section>

        {/* FEATURED PHOTOGRAPH */}
        {featuredImage && (
          <section className="px-5 pt-12 sm:px-8 sm:pt-16">
            <div className="mx-auto max-w-7xl">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A47732]">
                  A closer look
                </p>

                <span className="text-xs text-[#89948B]">Featured moment</span>
              </div>

              <button
                type="button"
                onClick={openFeaturedImage}
                className="group relative block aspect-[16/9] w-full overflow-hidden bg-[#E8E8DD] text-left sm:aspect-[2.2/1]"
              >
                <img
                  src={featuredImage.src}
                  alt={featuredImage.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 sm:p-10">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C77D]">
                    {featuredImage.category}
                  </p>

                  <h3 className="font-serif text-2xl text-white sm:text-4xl">
                    {featuredImage.title}
                  </h3>
                </div>
              </button>
            </div>
          </section>
        )}

        {/* PHOTO COLLECTION */}
        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2E5DC] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47732]">
                  The collection
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl">
                  Explore our moments
                </h2>
              </div>

              {/* CATEGORY FILTER */}
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`border-b pb-2 text-sm transition-colors ${
                      activeCategory === category
                        ? "border-[#173F32] font-semibold text-[#173F32]"
                        : "border-transparent text-[#89948B] hover:text-[#173F32]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* LARGER IMAGE GRID */}
            <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14">
              {filteredImages
                .filter((image) => !image.featured)
                .map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className="group min-w-0 text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E8DD]">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A47732]">
                          {image.category}
                        </p>

                        <h3 className="text-sm font-medium text-[#173F32] sm:text-base">
                          {image.title}
                        </h3>
                      </div>

                      <span className="pt-1 text-[#89948B] transition-colors group-hover:text-[#A47732]">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                  </button>
                ))}
            </div>

            {filteredImages.filter((image) => !image.featured).length === 0 && (
              <p className="py-12 text-center text-sm text-[#89948B]">
                No photographs in this category yet.
              </p>
            )}
          </div>
        </section>

        {/* LIGHTBOX */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101B16]/95 p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
              className="absolute right-5 top-5 z-10 p-2 text-white transition-colors hover:text-[#E8C77D]"
            >
              <X size={28} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 p-2 text-white transition-colors hover:text-[#E8C77D] sm:left-8"
            >
              <ArrowLeft size={26} />
            </button>

            <div
              className="flex max-h-full w-full max-w-6xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[78vh] max-w-full object-contain"
              />

              <div className="mt-5 flex w-full items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8C77D]">
                    {selectedImage.category}
                  </p>

                  <p className="mt-1 text-sm">{selectedImage.title}</p>
                </div>

                <span className="text-xs text-white/60">
                  {selectedIndex + 1} / {filteredImages.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 p-2 text-white transition-colors hover:text-[#E8C77D] sm:right-8"
            >
              <ArrowRight size={26} />
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default Gallery;
