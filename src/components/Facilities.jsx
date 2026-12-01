
import {
    FaDoorOpen,
    FaWifi,
    FaLock,
    FaBolt,
    FaTshirt,
    FaUserMd,
} from "react-icons/fa";
export default function Facilities() {
 const services = [
    {
        id: 1,
        title: "Private Balcony",
        description: "Start your day with views over the water and garden from your own balcony.",
        icon: FaDoorOpen,
    },
    {
        id: 2,
        title: "Free Wi-Fi",
        description: "Stay connected with complimentary Wi-Fi throughout your stay.",
        icon: FaWifi,
    },
    {
        id: 3,
        title: "In-room Safe",
        description: "Keep your valuables secure in a safe inside your room.",
        icon: FaLock,
    },
    {
        id: 4,
        title: "24-hour Power Backup",
        description: "Uninterrupted electricity day and night for a comfortable stay.",
        icon: FaBolt,
    },
    {
        id: 5,
        title: "Laundry",
        description: "Laundry service to keep your clothes fresh during your stay.",
        icon: FaTshirt,
    },
    {
        id: 6,
        title: "Doctor on Call",
        description: "A doctor available on call whenever you need medical assistance.",
        icon: FaUserMd,
    },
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