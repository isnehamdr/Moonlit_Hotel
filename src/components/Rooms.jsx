// import React, { useState } from "react";
// import { FaArrowRight, FaUsers, FaRulerCombined, FaBed, FaBath, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const RoomsSlider = () => {
//     const accommodations = [
//         {
//             id: 1,
//             name: "Deluxe Room with Garden View",
//             size: "45 m²",
//             guests: "2 Guests",
//             beds: "1 King Bed",
//             bathroom: "1 Bathroom",
//             image: "/images/deluxe.jpeg",
//             link: "#"
//         },
//         {
//             id: 2,
//             name: "River View Suite",
//             size: "60 m²",
//             guests: "4 Guests",
//             beds: "2 Double Beds",
//             bathroom: "1 Bathroom",
//             image: "/images/riverview.jpeg",
//             link: "#"
//         },
//         {
//             id: 3,
//             name: "Kerung Stream Villa",
//             size: "85 m²",
//             guests: "6 Guests",
//             beds: "3 Beds",
//             bathroom: "2 Bathrooms",
//             image: "/images/kerung.jpeg",
//             link: "#"
//         }
//     ];

//     const [current, setCurrent] = useState(0);
//     const length = accommodations.length;

//     const nextSlide = () => setCurrent((prev) => (prev + 1) % length);
//     const prevSlide = () => setCurrent((prev) => (prev - 1 + length) % length);

//     return (
//         <div className="bg-[#f2ece4] py-8 sm:py-12 md:py-18 px-4 sm:px-6">
//             <div className="max-w-7xl mx-auto">
//                 <div className="flex flex-col md:flex-row justify-between items-start mb-4 sm:mb-6 md:mb-8">
//                     <div className="text-left">
//                         <span className="text-sm sm:text-md md:text-lg font-medium text-[#55694f] block">
//                             DISCOVER OUR LUXURY ACCOMMODATIONS
//                         </span>
//                         <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[#1b1c1b] font-normal leading-tight py-3 sm:py-4 md:py-6">
//                             80 ELEGANT ROOMS & SUITES
//                         </h3>
//                     </div>
//                     <div className="mt-4 sm:mt-6 md:mt-0">
//                         <button className="inline-flex items-center gap-1 sm:gap-2 hover:text-[#55694f] text-[#1b1c1b] font-normal py-1 sm:py-2 md:py-3 px-3 sm:px-4 md:px-6 transition-colors duration-300 text-sm sm:text-base md:text-lg lg:text-xl cursor-pointer">
//                             View All 80 Rooms
//                             <FaArrowRight className="text-xs sm:text-sm md:text-base" />
//                         </button>
//                     </div>
//                 </div>
                
//                 <div className="relative overflow-hidden py-6 ">
//                     <button
//                         onClick={prevSlide}
//                         className="absolute top-1/2 left-2 md:left-4 -translate-y-1/2 bg-black/50 text-white p-2 md:p-3 rounded-full hover:bg-black/70 z-10 cursor-pointer"
//                     >
//                         <FaChevronLeft size={14} />
//                     </button>
//                     <button
//                         onClick={nextSlide}
//                         className="absolute top-1/2 right-2 md:right-4 -translate-y-1/2 bg-black/50 text-white p-2 md:p-3 rounded-full hover:bg-black/70 z-10 cursor-pointer"
//                     >
//                         <FaChevronRight size={14} />
//                     </button>
                    

//                     <div
//                         className="flex transition-transform duration-700 ease-in-out "
//                         style={{ transform: `translateX(-${current * 100}%)` }}
//                     >
//                         {accommodations.map((room) => (
//                             <div key={room.id} className="min-w-full relative h-[400px] sm:h-[500px] md:h-[600px]">
//                                 <img
//                                     src={room.image}
//                                     alt={room.name}
//                                     className="w-full h-full object-cover"
//                                 />
//                                 <div className="absolute inset-0 bg-black/40"></div>
                                

//                                 <div className="absolute inset-0 flex flex-col justify-center items-center p-4 md:p-10 text-white text-center space-y-2 md:space-y-4 font-normal">
//                                     <h3 className="text-2xl sm:text-3xl md:text-5xl font-normal">{room.name}</h3>
//                                     <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-sm sm:text-base md:text-lg mt-2 font-normal">
//                                         <span className="flex items-center gap-1 md:gap-2 "><FaRulerCombined /> {room.size}</span>
//                                         <span className="flex items-center gap-1 md:gap-2"><FaUsers /> {room.guests}</span>
//                                         <span className="flex items-center gap-1 md:gap-2"><FaBed /> {room.beds}</span>
//                                         <span className="flex items-center gap-1 md:gap-2"><FaBath /> {room.bathroom}</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RoomsSlider;


import React, { useState, useEffect, useCallback } from "react";
import { ArrowRight, Users, Ruler, Bed, Bath, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const RoomsSlider = () => {
    const accommodations = [
        {
            id: 1,
            name: "Deluxe Room with Garden View",
            size: "45 m²",
            guests: "2 Guests",
            beds: "1 King Bed",
            bathroom: "1 Bathroom",
            image: "/images/deluxe.jpeg",
            link: "/rooms/deluxe-garden-view-room"
        },
        {
            id: 2,
            name: "River View Suite",
            size: "60 m²",
            guests: "4 Guests",
            beds: "2 Double Beds",
            bathroom: "1 Bathroom",
            image: "/images/riverview.jpeg",
            link: "/rooms/river-view-suite"
        },
        {
            id: 3,
            name: "Kerung Stream Villa",
            size: "85 m²",
            guests: "6 Guests",
            beds: "3 Beds",
            bathroom: "2 Bathrooms",
            image: "/images/kerung.jpeg",
            link: "/rooms/kerung-stream-villa"
        }
    ];

    const [current, setCurrent] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const length = accommodations.length;

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev + 1) % length);
    }, [length]);

    const prevSlide = useCallback(() => {
        setCurrent((prev) => (prev - 1 + length) % length);
    }, [length]);

    const goToSlide = useCallback((index) => {
        setCurrent(index);
    }, []);

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying) return;
        
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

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

    const handleMouseEnter = () => setIsAutoPlaying(false);
    const handleMouseLeave = () => setIsAutoPlaying(true);

    return (
        <div className="bg-[#f2ece4] py-8 sm:py-12 md:py-16 lg:py-20 px-6 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 sm:mb-8 md:mb-12 gap-4">
                    <div className="text-left">
                        <span className="text-xs sm:text-sm md:text-base font-semibold text-[#55694f] tracking-wider block mb-2">
                            DISCOVER OUR LUXURY ACCOMMODATIONS
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#1b1c1b] font-light leading-tight">
                            ELEGANT ROOMS & SUITES
                        </h2>
                    </div>
                    <Link
                    to={'/rooms'}
                    

                        className="inline-flex items-center gap-2 hover:gap-3 text-[#1b1c1b] hover:text-[#55694f] font-medium py-2 px-4 md:px-6 transition-all duration-300 text-sm sm:text-base md:text-lg group border-b-2 border-transparent hover:border-[#55694f]"
                        aria-label="View all 80 rooms"
                    >
                        View All Rooms
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                </div>
                
                {/* Slider Section */}
                <div 
                    className="relative overflow-hidden rounded-lg shadow-2xl"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    role="region"
                    aria-label="Accommodation slider"
                >
                    {/* Navigation Buttons */}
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

                    {/* Slides Container */}
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${current * 100}%)` }}
                    >
                        {accommodations.map((room) => (
                            <div 
                                key={room.id} 
                                className="min-w-full relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px]"
                            >
                                {/* Room Image */}
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                                
                                {/* Room Information */}
                                <div className="absolute inset-0 flex flex-col justify-center items-center p-4 sm:p-6 md:p-10 text-white text-center">
                                    <h3 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6 md:mb-8 max-w-3xl drop-shadow-lg">
                                        {room.name}
                                    </h3>
                                    
                                    {/* Room Features */}
                                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm md:text-base lg:text-lg">
                                        <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                                            <Ruler className="w-3 h-3 sm:w-4 sm:h-4" />
                                            {room.size}
                                        </span>
                                        <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                                            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                                            {room.guests}
                                        </span>
                                        <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                                            <Bed className="w-3 h-3 sm:w-4 sm:h-4" />
                                            {room.beds}
                                        </span>
                                        <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                                            <Bath className="w-3 h-3 sm:w-4 sm:h-4" />
                                            {room.bathroom}
                                        </span>
                                    </div>

                                    {/* View Details Button */}
                                    <Link
                                        to={room.link} 
                                        className="mt-6 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white rounded-full hover:bg-white hover:text-[#1b1c1b] transition-all duration-300 text-sm sm:text-base font-medium"
                                        aria-label={`View details for ${room.name}`}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Slide Indicators */}
                    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-20">
                        {accommodations.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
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

                            </div>
        </div>
    );
};

export default RoomsSlider;