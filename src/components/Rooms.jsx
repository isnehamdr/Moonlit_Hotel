
import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Wifi,
  Lock,
  Zap,
  Shirt,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";

const RoomsSlider = () => {
  const accommodations = [
    {
      id: 1,
      name: "Deluxe King",
      description:
        "A king room with a private balcony and river, garden or pool views.",
      image: "/images/deluxe.jpeg",
      link: "/rooms",
    },
    {
      id: 2,
      name: "Deluxe Twin",
      description:
        "Two comfortable beds and a work desk, ideal for friends, family and colleagues.",
      image: "/images/riverview.jpeg",
      link: "/rooms",
    },
    {
      id: 3,
      name: "Suite",
      description:
        "A suite with a separate living room for longer stays and special occasions.",
      image: "/images/kerung.jpeg",
      link: "/rooms",
    },
  ];

  const amenities = [
    { label: "Private balcony", icon: DoorOpen },
    { label: "Free Wi-Fi", icon: Wifi },
    { label: "In-room safe", icon: Lock },
    { label: "24-hour power backup", icon: Zap },
    { label: "Laundry", icon: Shirt },
    { label: "Doctor on call", icon: Stethoscope },
  ];

  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef(null);
  const length = accommodations.length;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % length);
  }, [length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + length) % length);
  }, [length]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Swipe support for touch devices
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
      }
    }
    touchStartX.current = null;
    setIsAutoPlaying(true);
  };

  return (
    <section className="bg-[#f2ece4] py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
  {/* Header */}
<div className="mb-8 sm:mb-10 lg:mb-12">
  {/* Top: label + heading, centered */}
  <div className="text-center max-w-4xl mx-auto">
    <span className="text-xs sm:text-sm md:text-base font-semibold text-[#55694f] tracking-wider block mb-2">
      ROOMS & SUITES
    </span>
    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#1b1c1b] font-light leading-tight uppercase">
      Eighty Deluxe rooms and two suites
    </h2>
  </div>

  {/* Bottom: paragraph left, button right */}
  <div className="mt-6 sm:mt-8 flex flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-10">
    <p className="flex-1 min-w-0 max-w-3xl text-left text-sm sm:text-base md:text-lg text-[#1b1c1b]/75 leading-relaxed">
      Every room has a private balcony with river, garden or pool views,
      warm timber and terracotta, and quiet comfort made for after a day
      in the park.
    </p>

    <Link
      to="/rooms"
      className="inline-flex items-center gap-1.5 sm:gap-2 hover:gap-3 shrink-0 whitespace-nowrap text-[#1b1c1b] hover:text-[#55694f] font-medium py-2 transition-all duration-300 text-xs sm:text-base md:text-lg group border-b-2 border-transparent hover:border-[#55694f]"
      aria-label="View all rooms"
    >
      View All Rooms
      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
    </Link>
  </div>
</div>

        {/* Slider */}
        <div
          className="relative overflow-hidden rounded-lg shadow-2xl"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-label="Room types slider"
        >
          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-2 sm:left-4 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-white/30 transition-all duration-300 z-20 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-2 sm:right-4 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-white/30 transition-all duration-300 z-20 group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
          </button>

          {/* Slides */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {accommodations.map((room) => (
              <div
                key={room.id}
                className="min-w-full relative h-[420px] sm:h-[480px] md:h-[550px] lg:h-[620px]"
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  draggable={false}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/10" />

                <div className="absolute inset-0 flex flex-col justify-center items-center px-12 sm:px-16 md:px-20 pb-8 text-white text-center">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-3 sm:mb-4 md:mb-6 drop-shadow-lg">
                    {room.name}
                  </h3>

                  <p className="max-w-xl text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed text-white/90 drop-shadow">
                    {room.description}
                  </p>

                  <Link
                    to={room.link}
                    className="mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white rounded-full hover:bg-white hover:text-[#1b1c1b] transition-all duration-300 text-sm sm:text-base font-medium"
                    aria-label={`View details for ${room.name}`}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-20">
            {accommodations.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`transition-all duration-300 rounded-full ${
                  current === index
                    ? "w-8 sm:w-10 md:w-12 h-1.5 sm:h-2 bg-white"
                    : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : "false"}
              />
            ))}
          </div>
        </div>

        {/* Amenities */}
        <ul className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {amenities.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center text-center sm:text-left lg:text-center xl:text-left gap-2 sm:gap-3 bg-white/60 px-3 py-4 sm:px-4 rounded-lg text-[#1b1c1b] text-sm sm:text-base"
            >
              <Icon className="w-5 h-5 shrink-0 text-[#55694f]" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RoomsSlider;