// import React from 'react';
// import { FaArrowRight } from 'react-icons/fa';

// const Events = () => {
//     const events = [
//         {
//             id: 1,
//             title: "Spa & Jacuzzi",
//             image: "/images/jacuzzi.avif",
//             description: "Luxury spa treatments, steam & sauna, jacuzzi, and ice bath therapy for complete relaxation and rejuvenation."
//         },
//         {
//             id: 2,
//             title: "Swimming Pool",
//             image: "/images/pool.avif",
//             description: "Scenic outdoor pool with pool bar serving refreshing cocktails, mocktails, and light bites in open-air setting."
//         },
//         {
//             id: 3,
//             title: "Conference & Events",
//             image: "/images/conference1.jpeg",
//             description: "4,800 sq. ft. hall for conferences, MICE events, destination weddings, and social celebrations with expert planning."
//         }
//     ];
    
//     return (
//         <section className="bg-white py-8 sm:py-12 md:py-18 px-4 sm:px-6">
//             <div className="max-w-7xl mx-auto">

//                 <div className="text-center">
//                     <span className="text-sm sm:text-md md:text-lg font-medium text-[#55694f] tracking-wider">
//                         PREMIUM EVENTS & CELEBRATIONS
//                     </span>
//                     <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[#1b1c1b] max-w-3xl mx-auto leading-snug font-normal py-4 sm:py-6">
//                         ELEGANT VENUES FOR UNFORGETTABLE MOMENTS
//                     </h3>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 py-4 sm:py-6">
//                     {events.map((event, index) => (
//                         <div
//                             key={event.id}
//                             className={`relative overflow-hidden group ${index % 2 === 0 ? 'sm:-translate-y-2 md:-translate-y-4' : 'sm:translate-y-2 md:translate-y-4'} transition-transform duration-500`}
//                         >
//                             <div className="relative overflow-hidden h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] group">
//                                 <img
//                                     src={event.image}
//                                     alt={event.title}
//                                     className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
//                                 <div className="absolute inset-1 sm:inset-2 md:inset-3 border border-[#ba9d75] pointer-events-none"></div>
//                             </div>

//                             <div className="text-center px-2 sm:px-4 pt-4 sm:pt-6">
//                                 <div className="flex items-center justify-center gap-2">
//                                     <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal text-[#1b1c1b] py-3 sm:py-4 md:py-6 lg:py-8">
//                                         {event.title}
//                                     </span>
//                                 </div>

//                                 <p className="text-[#1b1c1b] leading-relaxed font-normal text-sm sm:text-base">
//                                     {event.description}
//                                 </p>

//                                 <button
//                                     className="inline-flex items-center gap-1 sm:gap-2 text-[#1b1c1b] font-normal hover:text-[#55694f] transition-colors duration-300 cursor-pointer mt-3 sm:mt-4 text-sm sm:text-base"
//                                 >
//                                     Plan Your Event
//                                     <FaArrowRight className="text-xs sm:text-sm" />
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Events;


import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Events = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    
    const events = [
        {
            id: 1,
            title: "Spa & Jacuzzi",
            image: "/images/jacuzzi.avif",
            description: "Luxury spa treatments, steam & sauna, jacuzzi, and ice bath therapy for complete relaxation and rejuvenation.",
            features: ["Luxury Spa", "Steam & Sauna", "Ice Bath"],
            link:'/spa-wellness/jacuzzi-therapy'
        },
        {
            id: 2,
            title: "Swimming Pool",
            image: "/images/pool.avif",
            description: "Scenic outdoor pool with pool bar serving refreshing cocktails, mocktails, and light bites in open-air setting.",
            features: ["Outdoor Pool", "Pool Bar", "Cocktails"],
            link:'/spa-wellness'
        },
        {
            id: 3,
            title: "Conference & Events",
            image: "/images/conference1.jpeg",
            description: "4,800 sq. ft. hall for conferences, MICE events, destination weddings, and social celebrations with expert planning.",
            features: ["4,800 sq. ft.", "MICE Events", "Weddings"],
            link:'/spa-wellness'
        }
    ];
    
    return (
        <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 md:py-24 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 sm:mb-16">
                    <div className="inline-block">
                        <span className="text-sm sm:text-base md:text-lg font-semibold text-[#55694f] tracking-widest uppercase">
                            Premium Events & Celebrations
                        </span>
                        <div className="h-0.5 bg-gradient-to-r from-transparent via-[#ba9d75] to-transparent mt-2"></div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#1b1c1b] max-w-3xl mx-auto leading-tight font-serif mt-6">
                        Elegant Venues for Unforgettable Moments
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {events.map((event, index) => (
                        <div
                            key={event.id}
                            className={`group ${index === 1 ? 'md:mt-8' : ''}`}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className="relative overflow-hidden rounded-lg  hover:shadow-lg transition-all duration-500">
                                <div className="relative h-[350px] sm:h-[400px] lg:h-[450px] overflow-hidden">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                                    
                                    {/* Decorative border */}
                                    <div className="absolute inset-4 border-2 border-[#ba9d75]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                    
                                    {/* Features overlay */}
                                    <div className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
                                        {event.features.map((feature, i) => (
                                            <span key={i} className="bg-white/90 backdrop-blur-sm text-[#1b1c1b] px-3 py-1 rounded-full text-xs font-medium">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white p-6 sm:p-8">
                                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#1b1c1b] mb-3 group-hover:text-[#55694f] transition-colors duration-300">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-6">
                                        {event.description}
                                    </p>

                                    <Link
                                    to={event.link}
                                    className="inline-flex items-center gap-2 text-[#1b1c1b] font-medium hover:text-[#55694f] transition-all duration-300 group/btn">
                                        <span className="border-b-2 border-transparent group-hover/btn:border-[#55694f] transition-all duration-300">
                                            Plan Your Event
                                        </span>
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className="text-center mt-12 sm:mt-16">
                    <p className="text-gray-600 mb-6 text-sm sm:text-base">
                        Ready to create unforgettable memories?
                    </p>
                    <button className="bg-[#55694f] text-white px-8 py-3 rounded-md hover:bg-[#1b1c1b] transition-colors duration-300 font-medium">
                        Contact Our Event Planners
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Events;