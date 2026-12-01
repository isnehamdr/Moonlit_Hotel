import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Auto-scroll speed in slides per second (lower = slower)
const SPEED = 0.15;

const Welcome = () => {
  const slides = [
    { image: "/images/s1.jpeg", title: "Resort masterplan, day view", alt: "Resort masterplan, day view" },
    { image: "/images/s2.jpeg", title: "Resort at night", alt: "Resort at night" },
    { image: "/images/s3.jpeg", title: "Pool and guest wings", alt: "Pool and guest wings" },
    { image: "/images/s4.jpeg", title: "Reception", alt: "Reception" },
    { image: "/images/s5.jpeg", title: "Deluxe king room", alt: "Deluxe king room" },
    { image: "/images/s6.jpeg", title: "Twin room", alt: "Twin room" },
    { image: "/images/s7.jpeg", title: "Suite living room", alt: "Suite living room" },
    { image: "/images/s8.jpeg", title: "Banquet hall", alt: "Banquet hall" },
    { image: "/images/s9.jpeg", title: "Coffee shop", alt: "Coffee shop" },
  ];

  const stats = [
    { value: "82", label: "Rooms and suites" },
    { value: "4,800", label: "Sq ft banquet hall" },
    { value: "18 km", label: "From Bharatpur airport" },
    { value: "Spa", label: "And wellness centre" },
  ];

  const len = slides.length;

  const [slidesToShow, setSlidesToShow] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef(null);
  const offsetRef = useRef(len); // current position, in slides (middle copy)
  const boostRef = useRef(0); // extra distance to glide for arrows/dots
  const pausedRef = useRef(false);

  // Responsive slides count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Three copies so the loop never shows an empty gap
  const duplicatedSlides = [...slides, ...slides, ...slides];

  // Continuous auto-scroll
  useEffect(() => {
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      // Constant drift
      if (!pausedRef.current) {
        offsetRef.current += SPEED * dt;
      }

      // Smooth glide for arrow / dot clicks
      if (boostRef.current !== 0) {
        const b = boostRef.current;
        const step = Math.abs(b) < 0.01 ? b : b * 0.12;
        offsetRef.current += step;
        boostRef.current -= step;
      }

      // Seamless wrap inside the middle copy
      if (offsetRef.current >= len * 2) offsetRef.current -= len;
      if (offsetRef.current < len) offsetRef.current += len;

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${
          (100 / slidesToShow) * offsetRef.current
        }%)`;
      }

      setActiveIndex(Math.floor(offsetRef.current) % len);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [slidesToShow, len]);

  const nextSlide = () => {
    boostRef.current += 1;
  };

  const prevSlide = () => {
    boostRef.current -= 1;
  };

  const goToSlide = (idx) => {
    const current = offsetRef.current % len;
    let diff = idx - current;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    boostRef.current = diff;
  };

  // Pause on mouse hover only (touch taps won't freeze the scroll)
  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") pausedRef.current = true;
  };
  const handlePointerLeave = () => {
    pausedRef.current = false;
  };

  return (
    <div className="w-full bg-white">
      {/* About Text Section */}
      <div className="pt-12 md:pt-20 pb-8 md:pb-12 px-4 sm:px-6 lg:px-12 text-center">
        <span className="inline-block text-xs sm:text-sm md:text-base font-semibold tracking-widest text-[#55694f] uppercase mb-4">
          Welcome to Moonlit Resort
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-5xl font-light text-[#1b1c1b] mx-auto leading-tight">
          A sanctuary on the Kerunga River.
        </h1>

        <p className="mt-6 md:mt-8 text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Moonlit Resort is a luxury resort rising in Jagatpur, on the quiet
          western side of Chitwan, beside the river and next to Chitwan National
          Park. It is a place to slow down: balconies over water and garden, a
          spa and wellness centre, an evening-lit pool and guided days in one of
          Asia’s great wildlife landscapes.
        </p>

        <p className="mt-4 md:mt-6 text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          The area around Jagatpur is among Nepal’s new destinations named for
          Visit Nepal 2025, with calm villages, river views and easy access to
          the park.
        </p>
      </div>

      {/* Carousel Section */}
      <div
        className="group relative w-full overflow-hidden"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-0">
          <div className="relative">
            {/* Slides Container */}
            <div
              ref={trackRef}
              className="flex will-change-transform"
              style={{
                transform: `translateX(-${(100 / slidesToShow) * len}%)`,
              }}
            >
              {duplicatedSlides.map((slide, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 px-1 sm:px-2"
                  style={{ width: `${100 / slidesToShow}%` }}
                >
                  <div className="relative overflow-hidden rounded-lg shadow-lg group">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      draggable={false}
                      className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Slide title */}
                    {slide.title && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pt-12 pb-4 sm:px-5 sm:pb-5 pointer-events-none">
                        <p className="font-serif text-white text-base sm:text-lg lg:text-xl tracking-wide">
                          {slide.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2
              bg-white/90 hover:bg-white text-gray-800
              p-2 sm:p-3 rounded-full shadow-xl transition-all
              w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center z-20
              opacity-0 group-hover:opacity-100 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2
              bg-white/90 hover:bg-white text-gray-800
              p-2 sm:p-3 rounded-full shadow-xl transition-all
              w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center z-20
              opacity-0 group-hover:opacity-100 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mt-6 pb-8">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? "w-8 bg-[#55694f]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

     {/* Stats Section */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-12 md:pb-16">
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 sm:gap-y-12 lg:gap-x-8">
    {stats.map((stat) => (
      <div key={stat.label} className="text-center px-2">
        <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#55694f] leading-none">
          {stat.value}
        </div>
        <div className="mt-2 sm:mt-3 text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-gray-600">
          {stat.label}
        </div>
      </div>
    ))}
  </div>
</div>
    </div>
  );
};

export default Welcome;