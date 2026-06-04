// import React, { useState, useEffect, useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const Welcome = () => {
//   const slides = [
//     { image: "/images/luxury4.avif", alt: "Luxury 4" },
//     { image: "/images/luxury5.avif", alt: "Luxury 5" },
//     { image: "/images/luxury6.avif", alt: "Luxury 6" },
//     { image: "/images/luxury8.avif", alt: "Luxury 8" },
//     { image: "/images/luxury1.avif", alt: "Luxury 1" },
//     { image: "/images/luxury2.avif", alt: "Luxury 2" },
//     { image: "/images/luxury3.avif", alt: "Luxury 3" },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(slides.length);
//   const [slidesToShow, setSlidesToShow] = useState(3);
//   const [isTransitioning, setIsTransitioning] = useState(true);
//   const slideRef = useRef(null);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 640) setSlidesToShow(1);
//       else if (window.innerWidth < 768) setSlidesToShow(2);
//       else if (window.innerWidth < 1024) setSlidesToShow(2);
//       else setSlidesToShow(3);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const duplicatedSlides = [...slides, ...slides, ...slides];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       nextSlide();
//     }, 3000);
//     return () => clearInterval(interval);
//   });

//   const nextSlide = () => {
//     setCurrentIndex((prev) => prev + 1);
//     setIsTransitioning(true);
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => prev - 1);
//     setIsTransitioning(true);
//   };

//   useEffect(() => {
//     if (currentIndex === 0) {
//       setTimeout(() => {
//         setIsTransitioning(false);
//         setCurrentIndex(slides.length);
//       }, 500);
//     } else if (currentIndex === slides.length * 2) {
//       setTimeout(() => {
//         setIsTransitioning(false);
//         setCurrentIndex(slides.length);
//       }, 500);
//     }
//   }, [currentIndex, slides.length]);

//   return (
//     <div className="w-full bg-white">
//       {/* Text Section */}
//       <div className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-12 text-center">
//         <span className="text-sm sm:text-md md:text-lg font-medium tracking-wider text-[#55694f] uppercase">
//           Welcome to Moonlit Resort
//         </span>

//         <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl max-w-6xl font-normal text-[#1b1c1b] mx-auto leading-relaxed pt-3 sm:pt-4">
//           Moonlit Resort is a refined luxury retreat designed for leisure travelers, destination weddings, wellness seekers, and premium events. Surrounded by lush greenery, with the Rapti River nearby and the tranquil Kerung Stream adjacent.
//         </h3>
//       </div>

//       {/* Slider */}
//       <div className="relative w-full overflow-hidden">
//         <div className="max-w-8xl mx-auto">
//           <div className="relative">
//             <div
//               className="flex transition-transform duration-500 ease-in-out"
//               style={{
//                 transform: `translateX(-${(100 / slidesToShow) * currentIndex}%)`,
//                 transition: isTransitioning
//                   ? "transform 0.5s ease-in-out"
//                   : "none",
//               }}
//               ref={slideRef}
//             >
//               {duplicatedSlides.map((slide, idx) => (
//                 <div
//                   key={idx}
//                   className="flex-shrink-0"
//                   style={{ width: `${100 / slidesToShow}%` }}
//                 >
//                   <img
//                     src={slide.image}
//                     alt={slide.alt}
//                     className="w-full h-[500px] object-cover"
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Navigation Buttons */}
//             {/* <button
//               onClick={prevSlide}
//               className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2
//               bg-white/80 hover:bg-white text-gray-800
//               p-3 rounded-full shadow-lg transition-all
//               w-12 h-12 flex items-center justify-center z-20"
//             >
//               <FaChevronLeft className="text-xl sm:text-2xl" />
//             </button>

//             <button
//               onClick={nextSlide}
//               className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2
//               bg-white/80 hover:bg-white text-gray-800
//               p-3 rounded-full shadow-lg transition-all
//               w-12 h-12 flex items-center justify-center z-20"
//             >
//               <FaChevronRight className="text-xl sm:text-2xl" />
//             </button> */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Welcome;




import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Welcome = () => {
  const slides = [
    { image: "/images/luxury4.avif", alt: "Luxury 4" },
    { image: "/images/luxury5.avif", alt: "Luxury 5" },
    { image: "/images/luxury6.avif", alt: "Luxury 6" },
    { image: "/images/luxury8.avif", alt: "Luxury 8" },
    { image: "/images/luxury1.avif", alt: "Luxury 1" },
    { image: "/images/luxury2.avif", alt: "Luxury 2" },
    { image: "/images/luxury3.avif", alt: "Luxury 3" },
  ];

  const [currentIndex, setCurrentIndex] = useState(slides.length);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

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

  // Create infinite loop array
  const duplicatedSlides = [...slides, ...slides, ...slides];

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
    setIsTransitioning(true);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => prev - 1);
    setIsTransitioning(true);
  };

  // Handle infinite loop reset
  useEffect(() => {
    if (currentIndex === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(slides.length);
      }, 500);
    } else if (currentIndex === slides.length * 2) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(slides.length);
      }, 500);
    }
  }, [currentIndex, slides.length]);

  return (
    <div className="w-full bg-white">
      {/* Hero Text Section */}
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-12 text-center">
        <span className="inline-block text-sm md:text-base font-semibold tracking-widest text-[#55694f] uppercase mb-4">
          Welcome to Moonlit Resort
        </span>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl max-w-5xl font-light text-[#1b1c1b] mx-auto leading-relaxed">
          A refined luxury retreat designed for leisure travelers, destination weddings, wellness seekers, and premium events
        </h1>
        
        <p className="mt-6 text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
          Surrounded by lush greenery, with the Rapti River nearby and the tranquil Kerung Stream adjacent
        </p>
      </div>

      {/* Carousel Section */}
      <div 
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-0">
          <div className="relative">
            {/* Slides Container */}
            <div
              className="flex"
              style={{
                transform: `translateX(-${(100 / slidesToShow) * currentIndex}%)`,
                transition: isTransitioning
                  ? "transform 0.5s ease-in-out"
                  : "none",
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
                      className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                onClick={() => {
                  setCurrentIndex(slides.length + idx);
                  setIsTransitioning(true);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  (currentIndex % slides.length) === idx
                    ? "w-8 bg-[#55694f]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;