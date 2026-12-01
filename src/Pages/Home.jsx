import React from "react";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import image from "../assets/Achievements/ESW.jpg";

import Bulb from "../assets/bulb.png";
import Icon from "../assets/icon.png";
import Quote from "../assets/quoteIcon.png";

import People from "../assets/people.png";
import SDG from "../assets/sdg.png";
import EcoFuel from "../assets/ecoFuel.webp";
import RunAm from "../assets/runAm.webp";
import UniClear from "../assets/uniclear.webp";
import Hero from "../component/Hero";
import SEO from "../component/SEO.jsx";
import LazyImage from "../component/LazyImage";

import testimonials1 from "../assets/testimonial1.webp";
import testimonials2 from "../assets/testimonial2.webp";
import testimonials3 from "../assets/testimonial3.webp";

const stats = [
  { target: 50, suffix: "+", label: "Active Members", icon: People },
  { target: 7, suffix: "", label: "Social Impact Projects", icon: Bulb },
  { target: 5000, suffix: "+", label: "Lives Impacted", icon: Icon },
  { target: 7, suffix: "", label: "SDGs Addressed", icon: SDG },
];

// Card colour themes for the stats, cycled in order
const cardThemes = [
  { card: "bg-[#17120e]", number: "text-[#F7C873]", label: "text-white/70" },
  { card: "bg-[#F2A93B]", number: "text-[#0F5132]", label: "text-[#17120e]/80" },
  {
    card: "bg-[#F2EBDD] border border-[#17120e]/10",
    number: "text-[#C0392B]",
    label: "text-[#17120e]/80",
  },
  { card: "bg-[#17120e]", number: "text-[#F7C873]", label: "text-white/70" },
];

// Count-up logic lives here — no separate file needed
const StatCard = ({ target, suffix, label, icon, index }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const duration = 2000;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(target);
    };

    requestAnimationFrame(animate);
  }, [started, target]);

  const theme = cardThemes[index % cardThemes.length];

  return (
    <div
      ref={ref}
      className={`flex items-center gap-4 rounded-3xl px-5 py-5 ${theme.card}`}
    >
      <div className="shrink-0 w-14 h-14 rounded-full bg-[#FFC800] flex items-center justify-center">
        <img src={icon} alt={label} className="w-8 h-8 object-contain" />
      </div>
      <div className="min-w-0">
        <p
          className={`font-serif font-semibold leading-none text-4xl lg:text-4xl xl:text-5xl tabular-nums ${theme.number}`}
        >
          {count.toLocaleString()}
          {suffix}
        </p>
        <p className={`mt-1.5 text-sm font-semibold ${theme.label}`}>{label}</p>
      </div>
    </div>
  );
};

// Enactus FUTO projects
const projects = [
  {
    id: 1,
    title: "EcoFuel",
    category: "Environment",
    description:
      "EcoFuel is an innovative Enactus FUTO project aimed at addressing waste management and energy challenges by converting waste into eco-friendly fuel. The project promotes sustainability, reduces environmental pollution, and creates a cost-effective energy solution for local communities.",
    metric: "130kg waste recycled weekly",
    image: EcoFuel,
    badgeColor: "bg-orange-400",
    metricColor: "text-orange-400",
  },
  {
    id: 2,
    title: "RunAm",
    category: "Environment",
    description:
      "RunAm is a technology-based logistics platform designed to transform transportation systems by improving efficiency, reducing costs, and promoting environmentally sustainable delivery solutions.",
    metric: "0.2CO2 per km saved",
    image: RunAm,
    badgeColor: "bg-green-300",
    metricColor: "text-green-300",
  },
  {
    id: 3,
    title: "UniClear",
    category: "Education",
    description:
      "Uniclear is a clearance studio designed specifically for students and universities, providing structured solutions for decluttering, item clearance, and sustainable disposal of unwanted belongings in campus environments.",
    metric: "500 students reached",
    image: UniClear,
    badgeColor: "bg-blue-400",
    metricColor: "text-blue-400",
  },
];

// Enactus FUTO events
const events = [
  {
    id: 1,
    date: "16th–19th November 2026",
    title: "Enactus World Cup 2026",
    description:
      "Taking our EcoFuel project to the global stage, showcasing our commitment to sustainability, innovation, and entrepreneurial action that creates lasting community impact.",
  },
  {
    id: 2,
    date: "Upcoming",
    title: "Executive Handover",
    description:
      "Marking a new chapter in Enactus FUTO's journey as outgoing executives pass on leadership, experience, and responsibility to the next team, ensuring continuity and sustained impact.",
  },
];

// testimonials
const testimonials = [
  {
    id: 1,
    name: "Chidum Vitus Obinwa",
    role: "FOUNDER, CHIDUM TECH.",
    quote: [
      "Enactus FUTO shaped me and prepared me for the interesting world of corporate business.",
      "My first sale to a real customer was as an Enactus Marketing team member. Today, I have sold and built valuable relationships with over 10,000 retail and enterprise clients interested in using services in the financial technology sector.",
      "When I look back, I remember that Enactus FUTO was the springboard that set me in motion.",
    ],
    image: testimonials2,
  },
  {
    id: 2,
    name: "Gennersaret Adaeze Ajuka",
    role: "PEOPLE MANAGER, WINICH FARMS.",
    quote: [
      'Enactus refined me into a problem-solver with a strong bias for action and social impact. Through collaborative projects like the eco-friendly briquettes initiative, "Becoming a Fisher," and my brainchild, Switch360, I learned to apply business thinking to real community challenges while building leadership, communication, and resilience.',
      "These experiences now shape my work as Founder of NextGen Digital Foundation, where I focus on providing practical, execution-driven digital education and real-world problem solving for African youths.",
      "Enactus taught me that disciplined teamwork, anchored in clear purpose and consistent execution, is what transforms ideas into real, measurable impact — and this principle underpins everything we are building at NextGen.",
    ],
    image: testimonials3,
  },
  {
    id: 3,
    name: "Chidiebere Ikenna Ernest",
    role: "PEOPLE MANAGER, WINICH FARMS.",
    quote: [
      "Enactus is one of the best societies at FUTO, and it taught me how to run a business the right way.After working with a few failed startups, Enactus showed me the full process — from ideation and feasibility studies, all the way to marketing across B2B, B2C, and even B2G channels — giving any venture a much stronger chance of succeeding in the market.",
      "My time with Enactus was all about learning what I actually needed to know. I'm proud to have been part of a community of brilliant minds, and I got the most out of it by participating actively.",
    ],
    image: testimonials1,
  },
];

const AboutSection = () => (
  <section className="w-full bg-[#17120e] py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Text Content */}
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
            <span className="text-base font-semibold text-[#F5A623]">
              Who We Are
            </span>
          </div>

          <h2 className="mb-6 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            Turning Ideas Into{" "}
            <span className="text-[#F5A623]">Real Impact.</span>
          </h2>

          <p className="mb-5 text-base leading-8 text-[#d9cfc0] md:text-lg">
            Enactus FUTO is part of a global network of student, academic, and
            business leaders committed to using the power of entrepreneurial
            action to transform lives and shape a better, more sustainable
            world.
          </p>

          <p className="mb-8 text-base leading-8 text-[#d9cfc0] md:text-lg">
            We enable students to develop innovative solutions to real-world
            challenges while building essential leadership, teamwork, and
            business skills.
          </p>

          <Link
            to="/about"
            className="group inline-flex items-center gap-2 font-bold text-white"
          >
            Learn More
            <ArrowRight
              size={18}
              className="text-[#F5A623] transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Image */}
        <div className="relative w-full">
          <img
            src={image}
            alt="Enactus FUTO students working together to create meaningful community impact"
            className="aspect-video w-full rounded-3xl object-cover"
            loading="lazy"
          />

          <div className="absolute bottom-5 left-5 rounded-full bg-[#F5A623] px-5 py-2.5 shadow-lg">
            <p className="text-sm font-bold text-[#17120e]">
              People. Prosperity. Planet.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProjectsSection = () => {
  const scrollRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const scrollByCard = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.offsetWidth + 24 : 400;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const arrowBtn =
    "hidden md:flex absolute top-[245px] -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full bg-[#17120e] text-white shadow-lg transition-opacity duration-200";

  return (
    <section className="w-full bg-[#FAF6EA] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C98A1B]" />
            <span className="text-sm font-semibold text-[#0F5132]">
              What We Do
            </span>
          </div>
          <h2 className="mb-4 font-serif text-4xl font-bold tracking-tight text-[#17120e] md:text-6xl">
            Our Projects
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#17120e]/65 md:text-lg">
            Explore our Enactus FUTO projects, where ideas are transformed into
            impactful solutions that address real world problems and empower
            communities.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous projects"
            className={`${arrowBtn} -left-6 ${
              canPrev ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next projects"
            className={`${arrowBtn} -right-6 ${
              canNext ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={scrollRef}
            onScroll={updateArrows}
            className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-1 pb-6 pt-2"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="group flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[360px] lg:w-[380px]"
              >
                {/* Image with category badge */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <LazyImage
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`${project.badgeColor} absolute left-4 top-4 inline-block rounded-full px-3.5 py-1 text-sm font-semibold text-white`}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="font-serif text-[22px] font-bold leading-snug text-[#17120e]">
                    {project.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-[#17120e]/65">
                    {project.description}
                  </p>
                  <div className="mt-3 border-t border-black/10 pt-3">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wide ${project.metricColor}`}
                    >
                      {project.metric}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const EventsSection = () => (
  <section
    className="w-full bg-[#17120e] py-16 md:py-24"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
      <h2
        className="mb-10 font-serif text-4xl font-bold tracking-tight text-white md:mb-14 md:text-6xl"
      >
        Upcoming Events
      </h2>

      {/* Schedule-style list */}
      <div className="border-b border-white/15">
        {events.map((event) => (
          <div
            key={event.id}
            className="grid gap-4 border-t border-white/15 py-8 md:grid-cols-[260px_1fr] md:gap-10 md:py-10"
          >
            <p className="text-lg font-semibold text-[#F5A623] md:pt-1.5">
              {event.date}
            </p>

            <div className="max-w-2xl">
              <h3
                className="mb-3 font-serif text-2xl font-bold leading-snug text-white md:text-3xl"
              >
                {event.title}
              </h3>
              <p className="text-base leading-relaxed text-[#d9cfc0] md:text-lg">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section
    className="w-full bg-[#FAF6EA] py-16 md:py-24"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
      <div className="mb-10 md:mb-14">
        <span className="mb-5 block h-1 w-10 rounded-full bg-[#F5A623]" />
        <h2
          className="font-serif text-4xl font-bold tracking-tight text-[#17120e] md:text-6xl"
        >
          Testimonials
        </h2>
      </div>

      <div className="columns-1 gap-6 lg:columns-2">
        {testimonials.map((t) => {
          const paragraphs = Array.isArray(t.quote) ? t.quote : [t.quote];
          return (
            <div
              key={t.id}
              className="mb-6 break-inside-avoid rounded-3xl border border-black/5 bg-white p-8 shadow-sm md:p-10"
            >
              <div className="mb-5 h-9 w-9 opacity-80">
                <LazyImage src={Quote} alt="" />
              </div>

              <div className="space-y-4">
                {paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-7 text-[#17120e]/75 md:text-base md:leading-8"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-black/10 pt-6">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#F5A623]">
                  <LazyImage
                    src={t.image}
                    alt={t.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-sans font-bold text-[#17120e]">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#0F5132]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Enactus FUTO ,empowering students at Federal University of Technology Owerri to create positive change through entrepreneurial action."
        keywords="Enactus FUTO, FUTO student organizations, FUTO clubs, Federal University Technology Owerri,   Nigeria, student entrepreneurship FUTO Owerri"
        url="https://enactusfuto.org"
      />
      <div className="w-full bg-[#FAF6EA]">
        {/* hero section */}

        <section
          className="relative w-full overflow-hidden"
          style={{ height: "100dvh" }}
        >
          {" "}
          <Hero
            tag="Community Impact"
            headline="Creating Positive Change"
            highlight="Through Entrepreneurial Action"
            subtext="We're a community of student leaders committed to using business principles to create sustainable social impact in FUTO and beyond."
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          />
        </section>

        {/* Stats Section */}
        <section className="w-full  py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
            {/* Label + heading */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C98A1B]" />
              <span className="text-[#0F5132] text-sm font-semibold">
                People. Prosperity. Planet.
              </span>
            </div>
            <h2 className="font-serif font-bold text-[#17120e] text-4xl md:text-6xl tracking-tight mb-10">
              Our Impact So Far
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* about */}
        <AboutSection />

        {/* Our Projects */}
        <ProjectsSection />

        {/* upcoming event */}
        <EventsSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* CTA */}
        <section className="w-full py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
            <div className="grid items-end gap-8 rounded-3xl bg-[#F5A623] p-8 md:grid-cols-[1fr_auto] md:gap-12 md:p-14">
              <div>
                <h2 className="mb-5 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#17120e] md:text-6xl">
                  Ready to Make an Impact?
                </h2>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="max-w-xl text-base leading-relaxed text-[#17120e]/80 md:text-lg"
                >
                  Join our team of passionate students working to create
                  positive change in our community through entrepreneurial
                  action.
                </p>
              </div>

              <Link
                to="/team"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#17120e] px-8 py-4 text-base font-bold text-white transition-colors duration-200 hover:bg-white hover:text-[#17120e]"
              >
                Get Involved
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;