import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Mail, MapPin, Globe, Send } from "lucide-react";

const EMAIL = "info@moonlithotels.com";

const faqs = [
  {
    q: "When does Moonlit Resort open?",
    a: "The resort is opening soon. Leave your details and we will tell you first once the opening date and reservations are confirmed.",
  },
  {
    q: "How do I get there?",
    a: "Moonlit Resort is in Jagatpur, Bharatpur Metropolitan City-23, about 18 km from Bharatpur domestic airport. We will arrange transfers on request.",
  },
  {
    q: "Can I hold a wedding or event?",
    a: "Yes. The resort has a 4,800 sq ft banquet hall and two meeting rooms. Send us your plans and our team will respond.",
  },
  {
    q: "How do wildlife activities work?",
    a: "Our in-house tour desk arranges activities with licensed local guides, following Chitwan National Park rules. What is available depends on the season.",
  },
  {
    q: "Is the resort suitable for families?",
    a: "Yes. Rooms have private balconies, and the garden, pool and guided activities suit guests of many ages. Some wildlife activities have age limits for safety.",
  },
];

const interests = [
  "A stay",
  "Wedding or event",
  "Meeting or retreat",
  "Group or tour",
  "Other",
];

const footerLinks = {
  Resort: [
    { label: "Stay", to: "/rooms" },
    { label: "Experiences", to: "/experiences" },
    { label: "Dining", to: "/dining" },
    { label: "Wellness", to: "/spa-wellness" },
    { label: "Events", to: "/events" },
  ],
  Explore: [
    { label: "Gallery", to: "/gallery" },
    { label: "Location", to: "/#location" },
    { label: "Questions", to: "/#questions" },
    { label: "Contact", to: "/#contact" },
  ],
};

const inputClass =
  "w-full bg-white/[0.04] border border-[#d4a21f]/30 px-4 py-3 text-sm sm:text-base text-white placeholder-[#d7e6dc]/40 focus:outline-none focus:border-[#d4a21f] focus:bg-white/[0.07] transition-colors duration-300";

const labelClass =
  "block mb-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#d4a21f]";

const Questions = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    dates: "",
    interest: interests[0],
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Moonlit Resort enquiry: ${form.interest}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Dates: ${form.dates || "Not sure yet"}`,
      `Interested in: ${form.interest}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      
{/* QUESTIONS */}
<section
  id="questions"
  className="relative bg-[#f2ece4] text-[#1b1c1b] py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden"
>
  <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#ba9d75]/20 blur-3xl" />

<div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-20">    {/* Heading */}
   {/* Heading: pinned to the left edge */}
<div className="w-full text-left lg:col-span-4 xl:col-span-4 lg:sticky lg:top-20 lg:self-start">
  <div className="flex items-center justify-start gap-3">
    <span className="text-[#ba9d75]">✦</span>
    <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#55694f] font-semibold">
      Questions
    </span>
  </div>
  <h2 className="mt-3 sm:mt-4 font-serif text-4xl sm:text-5xl   font-medium leading-[1.05] text-[#1b1c1b]">
    Good to know.
  </h2>
</div>

    {/* Accordion */}
    <div className="lg:col-span-8 border-t border-[#ba9d75]/50">
      {faqs.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className="border-b border-[#ba9d75]/50">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              className="w-full flex items-center justify-between gap-4 sm:gap-6 py-5 sm:py-6 text-left group"
            >
              <span className="flex items-baseline gap-3 sm:gap-5">
                <span className="font-serif text-sm sm:text-base text-[#ba9d75]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif text-lg sm:text-xl md:text-2xl transition-colors duration-300 ${
                    isOpen
                      ? "text-[#55694f]"
                      : "text-[#1b1c1b] group-hover:text-[#55694f]"
                  }`}
                >
                  {item.q}
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#55694f] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={`faq-panel-${i}`}
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 sm:pb-6 pl-8 sm:pl-12 pr-6 sm:pr-10 text-sm sm:text-base md:text-lg text-[#1b1c1b]/75 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

   
    </>
  );
};

export default Questions;