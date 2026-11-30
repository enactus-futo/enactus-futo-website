
import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "Who can join Enactus FUTO?",
    answer:
      "Any student currently enrolled at the Federal University of Technology Owerri can join. We welcome students from all majors and backgrounds who are passionate about innovation, entrepreneurship, and creating positive change.",
  },
  {
    id: 2,
    question: "Do I need business experience?",
    answer:
      "Not at all! You don't need prior business or entrepreneurial experience. We provide opportunities for learning, training, and mentorship. What matters most is your willingness to learn, collaborate, and make an impact.",
  },
  {
    id: 3,
    question: "What time commitment is required?",
    answer:
      "We typically meet once a week, with additional time dedicated to project development and team activities. Your commitment may vary depending on your role and the projects you're involved in.",
  },
  {
    id: 4,
    question: "How can my organization partner with Enactus FUTO?",
    answer:
      "We're always open to meaningful partnerships and collaborations. Whether you're an organization, business, or individual interested in supporting our initiatives, send us a message through our contact form and let's explore the possibilities.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full py-8">

      {/* Accordion */}
      <div className="border-t border-[#173F32]/20">

        {faqs.map(({ id, question, answer }) => {
          const isOpen = openId === id;

          return (
            <div
              key={id}
              className="border-b border-[#173F32]/20"
            >
              <button
                type="button"
                onClick={() => toggle(id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${id}`}
                className="group flex w-full items-center justify-between gap-6 py-7 text-left sm:py-8"
              >

                <div className="flex items-start gap-5 sm:gap-8">

                  {/* Number */}
                  <span className="pt-1 font-serif text-sm italic text-[#B77B0D] sm:text-base">
                    {String(id).padStart(2, "0")}
                  </span>

                  {/* Question */}
                  <span
                    className={`text-base font-semibold leading-relaxed transition-colors duration-300 sm:text-lg md:text-xl ${
                      isOpen
                        ? "text-[#B77B0D]"
                        : "text-[#173F32] group-hover:text-[#B77B0D]"
                    }`}
                  >
                    {question}
                  </span>

                </div>

                {/* Expand Icon */}
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-[#B77B0D] bg-[#B77B0D] text-white"
                      : "border-[#173F32]/20 text-[#173F32] group-hover:border-[#B77B0D] group-hover:text-[#B77B0D]"
                  }`}
                >
                  <Plus size={18} />
                </span>

              </button>

              {/* Answer */}
              <div
                id={`faq-answer-${id}`}
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-8 pl-10 text-sm leading-8 text-[#66766D] sm:pl-16 sm:text-base">
                    {answer}
                  </p>
                </div>
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default FAQ;
