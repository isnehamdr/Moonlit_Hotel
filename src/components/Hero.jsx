// import React from 'react';

// const Hero = ({ menuOpen, onMenuToggle }) => {
//     return (
//         <div className="relative w-full min-h-screen overflow-hidden">
//             {/* Background Image */}
//             <div 
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                     backgroundImage: "url('/images/banner.jpeg')",
//                 }}
//             >
//                 <div className="absolute inset-0 bg-black/30"></div>
//             </div>

//             {/* Content Container - Centered with offset */}
//             <div className="relative z-10 flex items-center justify-center min-h-screen w-full px-4 sm:px-6 lg:px-8">
//                 <div className="w-full max-w-7xl mt-20 md:mt-24 lg:mt-32"> {/* Added margin-top */}
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
//                         {/* Stay Section */}
//                         <div className="group cursor-pointer">
//                             <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                 <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                     Stay
//                                 </h2>
//                                 <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                 <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                     Discover Our Rooms
//                                 </p>
//                             </div>
//                         </div>

//                         {/* Explore Section */}
//                         <div className="group cursor-pointer">
//                             <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                 <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                     Explore
//                                 </h2>
//                                 <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                 <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                     Experience The Area
//                                 </p>
//                             </div>
//                         </div>

//                         {/* Dine Section */}
//                         <div className="group cursor-pointer">
//                             <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                 <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                     Dine
//                                 </h2>
//                                 <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                 <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                     Culinary Excellence
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Hero;


import React from 'react';

const Hero = ({ menuOpen, onMenuToggle }) => {
    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/images/banner.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-center justify-center min-h-screen w-full px-5 sm:px-8 lg:px-12 pt-24 pb-12 md:pt-28 lg:pt-32">
                <div className="w-full max-w-4xl text-center">
                    <h1 className="font-serif text-white leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                        Restore beside the jungle
                    </h1>

                    <div className="h-px w-16 sm:w-20 md:w-24 bg-white/60 mx-auto my-5 sm:my-6 md:my-8"></div>

                    <p className="mx-auto max-w-xl sm:max-w-2xl md:max-w-3xl text-white/90 font-light tracking-wide leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl">
                        A luxury riverside resort on the Kerunga River, next to Chitwan
                        National Park. Eighty-two rooms and suites, a spa, a pool and the
                        wild just beyond the garden.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;