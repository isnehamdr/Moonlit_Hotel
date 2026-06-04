// import { FaBuilding, FaShieldAlt, FaSpa, FaSwimmingPool, FaTree, FaUtensils } from "react-icons/fa";

// export default function Facilities() {
//     const services = [
//         { id: 1, title: "24-hour Security", description: "Comprehensive 24-hour security with CCTV surveillance ensuring a peaceful and secure environment.", icon: FaShieldAlt },
//         { id: 2, title: "Spacious Landscaped Gardens", description: "Expansive landscaped gardens perfect for relaxation, events, and enjoying nature.", icon: FaTree },
//         { id: 3, title: "Conference & Event Facilities", description: "4,800 sq. ft. multi-purpose hall with modern audiovisual support for MICE events.", icon: FaBuilding },
//         { id: 4, title: "Wellness Sanctuary", description: "Luxury spa treatments, steam & sauna, jacuzzi, and ice bath therapy facilities.", icon: FaSpa },
//         { id: 5, title: "All Day Dining Restaurant", description: "International cuisines and local specialties served in indoor & outdoor seating.", icon: FaUtensils },
//         { id: 6, title: "Outdoor Swimming Pool", description: "Relax by our scenic outdoor swimming pool with refreshing cocktails and light bites.", icon: FaSwimmingPool },
//     ];

//     return (
//         <div className="w-full bg-white py-4 sm:py-8 md:py-12 lg:py-18">
//             <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 text-black">

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16">

//                     {/* LEFT CONTENT SECTION */}
//                     <div className="flex flex-col">
//                         <span className="text-left text-sm sm:text-md md:text-lg font-medium text-[#55694f]">
//                             DISCOVER OUR PREMIUM AMENITIES
//                         </span>
//                         <h3 className="text-left text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-normal text-[#1b1c1b] leading-tight mt-1 sm:mt-2 md:py-6">
//                             RESORT FACILITIES
//                         </h3>

//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-6">
//                             {services.map((service) => {
//                                 const IconComponent = service.icon;
//                                 return (
//                                     <div key={service.id} className="flex items-start space-x-3 sm:space-x-4 mb-3 sm:mb-0">
//                                         <IconComponent className="text-[#55694f] mt-1 flex-shrink-0" size={28} />
//                                         <div>
//                                             <h3 className="text-left text-sm sm:text-base md:text-lg lg:text-xl font-normal text-[#1b1c1b]">
//                                                 {service.title}
//                                             </h3>
//                                             <p className="text-left font-normal text-[#1b1c1b] text-xs sm:text-sm leading-relaxed">
//                                                 {service.description}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     {/* RIGHT IMAGES SECTION - Stacked on mobile, side-by-side on larger screens */}
//                     <div className="flex flex-col py-1 sm:py-6">
//                         <div className="flex flex-col sm:grid sm:grid-cols-2 gap-4 sm:gap-4 md:gap-6">
//                             <div className="group cursor-pointer">
//                                 <div className="relative overflow-hidden h-[180px] sm:h-[220px] md:h-[320px] lg:h-[480px] xl:h-[500px]">
//                                     <img
//                                         src="/images/jungle1.avif"
//                                         alt="Jungle Safari Adventure"
//                                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 sm:group-hover:scale-110"
//                                     />
//                                 </div>
//                             </div>

//                             <div className="group cursor-pointer mt-4 sm:mt-2 md:mt-4 lg:mt-6">
//                                 <div className="relative overflow-hidden h-[180px] sm:h-[200px] md:h-[300px] lg:h-[420px] xl:h-[450px]">
//                                     <img
//                                         src="/images/spa1.avif"
//                                         alt="Wellness & Spa Retreat"
//                                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 sm:group-hover:scale-110"
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                 </div>

//             </div>
//         </div>
//     );
// }

import { FaBuilding, FaShieldAlt, FaSpa, FaSwimmingPool, FaTree, FaUtensils } from "react-icons/fa";

export default function Facilities() {
    const services = [
        { id: 1, title: "24-hour Security", description: "Comprehensive surveillance ensuring peaceful environment.", icon: FaShieldAlt },
        { id: 2, title: "Landscaped Gardens", description: "Expansive gardens for relaxation and events.", icon: FaTree },
        { id: 3, title: "Event Facilities", description: "4,800 sq. ft. hall with modern audiovisual support.", icon: FaBuilding },
        { id: 4, title: "Wellness Sanctuary", description: "Spa treatments, steam, sauna, and therapy facilities.", icon: FaSpa },
        { id: 5, title: "All Day Dining", description: "International cuisines with indoor & outdoor seating.", icon: FaUtensils },
        { id: 6, title: "Swimming Pool", description: "Scenic pool with refreshing cocktails and light bites.", icon: FaSwimmingPool },
    ];

    return (
        <div className="w-full bg-neutral-50 py-16 sm:py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

                {/* Header Section */}
                <div className="text-center mb-16 sm:mb-20 lg:mb-24">
                    <div className="inline-block">
                        <span className="text-xs sm:text-sm tracking-[0.3em] text-neutral-500 font-light uppercase">
                            Premium Amenities
                        </span>
                        <div className="w-16 h-px bg-neutral-300 mx-auto mt-4 mb-6"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-neutral-900 tracking-tight">
                        Resort Facilities
                    </h2>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Left: Large Featured Image */}
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <div className="sticky top-24">
                            <div className="relative overflow-hidden group">
                                <div className="aspect-[3/4] relative">
                                    <img
                                        src="/images/jungle1.avif"
                                        alt="Jungle Safari Adventure"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                
                                {/* Second Image - Absolute Position */}
                                <div className="absolute -bottom-12 -right-10 w-[50vh] h-[55vh] overflow-hidden group hidden md:block">
                                    <img
                                        src="/images/spa1.avif"
                                        alt="Wellness & Spa Retreat"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 shadow-2xl"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Facilities Grid */}
                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 lg:gap-y-16">
                            {services.map((service, index) => {
                                const IconComponent = service.icon;
                                return (
                                    <div 
                                        key={service.id} 
                                        className="group cursor-pointer"
                                        style={{ 
                                            animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` 
                                        }}
                                    >
                                        <div className="relative">
                                            {/* Icon with background */}
                                            <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-full bg-white border border-neutral-200 transition-all duration-300 group-hover:border-neutral-400 group-hover:shadow-lg">
                                                <IconComponent className="text-neutral-700 transition-transform duration-300 group-hover:scale-110" size={22} />
                                            </div>
                                            
                                            {/* Content */}
                                            <h3 className="text-lg sm:text-xl font-light text-neutral-900 mb-2 tracking-tight">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm sm:text-base font-light text-neutral-600 leading-relaxed">
                                                {service.description}
                                            </p>
                                            
                                            {/* Hover underline */}
                                            <div className="w-0 h-px bg-neutral-400 transition-all duration-300 group-hover:w-12 mt-4"></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}