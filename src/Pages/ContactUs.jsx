import React from "react";

import ContactForm from "../component/contactForm";
import FAQ from "../component/FAQ";
import Image from "../assets/Achievements/EWC.jpg";
import SEO from "../component/SEO.jsx";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ContactUs = () => {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Enactus FUTO for partnerships, inquiries, or to join our team of student entrepreneurs."
        url="https://enactusfuto.org/contact"
      />

      <main className="w-full overflow-hidden bg-[#FBF8F0]">
        {/* Hero */}
        <section className="relative h-[250px] sm:h-[300px] overflow-hidden">
          <img
            src={Image}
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

              <span className="text-[#F5A623]">Contact</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold tracking-tight">
              Contact Us
            </h1>
          </div>
        </section>

        {/* Contact */}
        <section className="px-5 py-24 sm:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              {/* Left Content */}
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B77B0D]">
                  We'd love to hear from you
                </span>

                <h2 className="mt-6 text-4xl font-semibold leading-tight text-[#173F32] sm:text-5xl">
                  Have an idea?
                  <br />
                  Let's make it
                  <br />
                  <span className="font-serif italic font-normal text-[#B77B0D]">
                    happen.
                  </span>
                </h2>

                <p className="mt-7 max-w-md text-base leading-8 text-[#66766D]">
                  Every meaningful collaboration starts somewhere. Tell us what
                  you're thinking, what you're building, or how you'd like to
                  work with Enactus FUTO.
                </p>

                <div className="mt-14 border-t border-[#173F32]/15 pt-7">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B77B0D]">
                    Our Location
                  </p>

                  <p className="mt-3 text-base leading-7 text-[#173F32]">
                    Federal University of Technology, Owerri, Imo State,
                    Nigeria.
                  </p>
                </div>

                <div className="mt-9 border-t border-[#173F32]/15 pt-7">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B77B0D]">
                    Stay Connected
                  </p>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#66766D]">
                    Become part of a community of student innovators creating
                    solutions and making an impact.
                  </p>

                  <a
                    href="https://chat.whatsapp.com/KnmxtlVli2F34b6RiCSjFL?mode=gi_t"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#173F32] transition-colors hover:text-[#B77B0D]"
                  >
                    Join our WhatsApp community
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>

              {/* Right Form */}
              <div className="lg:border-l lg:border-[#173F32]/15 lg:pl-14">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-y border-[#173F32]/10 bg-[#F3F0E7] px-5 py-24 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B77B0D]">
                FAQs
              </span>

              <h2 className="mt-5 text-4xl font-semibold text-[#173F32] sm:text-5xl">
                Things you might
                <br />
                <span className="font-serif italic font-normal text-[#B77B0D]">
                  want to know.
                </span>
              </h2>
            </div>

            <div className="max-w-4xl">
              <FAQ />
            </div>
          </div>
        </section>

        {/* Join Team */}
        <section className="px-5 py-24 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden bg-[#173F32] px-7 py-14 sm:px-12 sm:py-16 md:px-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

              <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B85B]">
                    Be part of the movement
                  </span>

                  <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
                    Don't just watch
                    <br />
                    <span className="font-serif italic font-normal text-[#E8B85B]">
                      change happen.
                    </span>
                    <br />
                    Be part of it.
                  </h2>

                  <p className="mt-6 max-w-lg text-base leading-8 text-white/65">
                    Join Enactus FUTO and connect with students who believe in
                    using entrepreneurship and innovation to create a better
                    world.
                  </p>
                </div>

                <a
                  href="https://chat.whatsapp.com/KnmxtlVli2F34b6RiCSjFL?mode=gi_t"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-4 bg-[#E8B85B] px-7 py-4 text-sm font-bold text-[#173F32] transition-all hover:bg-[#F5CA78]"
                >
                  Join Our Community
                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactUs;
