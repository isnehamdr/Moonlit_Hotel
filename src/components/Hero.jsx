// import React from 'react';
// import { ChevronRight } from 'lucide-react';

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

//             {/* Content Container */}
//             <div className="relative z-10 flex flex-col min-h-screen">
//                 {/* Main Content - Three Sections */}
//                 <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 cursor-pointer">
//                     <div className="w-full max-w-7xl">
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
//                             {/* Stay Section */}
//                             <div className="group cursor-pointer">
//                                 <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                     <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                         Stay
//                                     </h2>
//                                     <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                     <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                         Discover Our Rooms
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Explore Section */}
//                             <div className="group cursor-pointer">
//                                 <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                     <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                         Explore
//                                     </h2>
//                                     <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                     <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                         Experience The Area
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Dine Section */}
//                             <div className="group cursor-pointer">
//                                 <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
//                                     <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
//                                         Dine
//                                     </h2>
//                                     <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
//                                     <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                         Culinary Excellence
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </main>

//                 {/* Spacing at bottom */}
//                 <div className="h-12 sm:h-16 lg:h-20"></div>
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
                style={{
                    backgroundImage: "url('/images/banner.jpeg')",
                }}
            >
                <div className="absolute inset-0 bg-black/30"></div>
            </div>

            {/* Content Container - Centered with offset */}
            <div className="relative z-10 flex items-center justify-center min-h-screen w-full px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-7xl mt-20 md:mt-24 lg:mt-32"> {/* Added margin-top */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
                        {/* Stay Section */}
                        <div className="group cursor-pointer">
                            <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
                                    Stay
                                </h2>
                                <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Discover Our Rooms
                                </p>
                            </div>
                        </div>

                        {/* Explore Section */}
                        <div className="group cursor-pointer">
                            <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
                                    Explore
                                </h2>
                                <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Experience The Area
                                </p>
                            </div>
                        </div>

                        {/* Dine Section */}
                        <div className="group cursor-pointer">
                            <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white/90">
                                    Dine
                                </h2>
                                <div className="h-px w-12 sm:w-16 md:w-20 bg-white/50 mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Culinary Excellence
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;