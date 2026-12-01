import React from "react";
import { MapPin, Plane, TreePine, ArrowUpRight, Sparkles } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Moonlit+Resort+Jagatpur+Chitwan+Nepal";

const Location = () => {
  const quickFacts = [
    { icon: TreePine, label: "Beside", value: "Chitwan National Park" },
    { icon: Plane, label: "From airport", value: "18 km, Bharatpur" },
  ];

  return (
    <section className="relative bg-[#112a22] text-white overflow-hidden py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12">
      {/* Soft glow background */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-[#d4a21f]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 w-72 h-72 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[#55694f]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* LEFT: location info */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#d4a21f] opacity-60 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#d4a21f]" />
            </span>
            <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#d4a21f] font-medium">
              Location
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-[#d4a21f]/60 to-transparent" />
          </div>

          <h2 className="mt-4 sm:mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.05]">
            Jagatpur, Chitwan.
          </h2>

          <p className="mt-5 sm:mt-6 max-w-xl text-base sm:text-lg text-[#d7e6dc] leading-relaxed">
            On the bank of the Kerunga River, next to Chitwan National Park,
            about 18 km from Bharatpur domestic airport.
          </p>

          {/* Quick facts */}
          <ul className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl">
            {quickFacts.map(({ icon: Icon, label, value }) => (
              <li
                key={label}
                className="flex items-center gap-3 border border-[#d4a21f]/30 bg-white/[0.03] px-4 py-3"
              >
                <Icon className="w-5 h-5 shrink-0 text-[#d4a21f]" />
                <div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#d7e6dc]/60">
                    {label}
                  </p>
                  <p className="text-sm sm:text-base font-medium">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Address */}
          <div className="mt-8 sm:mt-10 flex items-start gap-4">
            <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4a21f]/50 text-[#d4a21f]">
              <MapPin className="w-5 h-5" />
            </div>
            <address className="not-italic text-base sm:text-lg leading-relaxed text-[#eaf3ed]">
              <span className="block font-semibold text-white">Moonlit Resort</span>
              Bharatpur Metropolitan City-23, Jagatpur
              <br />
              Chitwan, Nepal
            </address>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 sm:mt-10 inline-flex items-center gap-3 border border-[#d4a21f] px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-white transition-all duration-300 hover:bg-[#d4a21f] hover:text-[#112a22]"
          >
            Open in Maps
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* RIGHT: brand cards */}
        <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
          {/* Moonlit Sanctuary */}
          <div className="group relative border border-[#d4a21f]/60 bg-[#0e231c]/70 backdrop-blur-sm p-6 sm:p-8 transition-all duration-500 hover:border-[#d4a21f] hover:-translate-y-1">
            <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#d4a21f]" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#d4a21f]" />

            <h3 className="font-serif text-2xl sm:text-3xl font-medium">
              Moonlit Sanctuary
            </h3>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#d7e6dc] leading-relaxed">
              Moonlit Resort belongs to Moonlit Sanctuary, our brand of resorts
              where nature, wellness and Nepali craft slow you down.
            </p>

            <div className="mt-6 sm:mt-8 flex justify-center sm:justify-start">
              <img
                src="/images/MoonlitSanctuary.png"
                alt="Moonlit Sanctuary - Global standards, local soul"
                loading="lazy"
                className="h-24 sm:h-28 lg:h-32 w-auto object-contain"
              />
            </div>
          </div>

          {/* Moonlit Circle */}
          <div className="group relative border border-[#d4a21f]/60 bg-[#0e231c]/70 backdrop-blur-sm p-5 sm:p-6 transition-all duration-500 hover:border-[#d4a21f] hover:-translate-y-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <div className="w-full sm:w-44 lg:w-48 shrink-0 bg-white flex items-center justify-center overflow-hidden">
                <img
                  src="/images/loyaltyprogram.jpeg"
                  alt="Moonlit Circle"
                  loading="lazy"
                  className="h-28 sm:h-24 w-auto object-contain"
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-serif text-xl sm:text-2xl font-medium">
                  Moonlit Circle
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#d7e6dc] leading-relaxed">
                  One loyalty program for every Moonlit hotel.
                </p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d4a21f]/60 px-3 py-1 text-xs sm:text-sm text-[#d4a21f]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Coming soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;