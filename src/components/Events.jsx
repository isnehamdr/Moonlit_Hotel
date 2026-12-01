import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Events = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const events = [
        {
            id: 1,
            title: "Chitwan National Park",
            image: "/images/chitwan.jpeg",
            description: "Chitwan is home to the one-horned rhinoceros and a rich variety of birds and wildlife. Every wildlife activity follows national park rules and is led by licensed guides. Availability changes with the season, and our team will advise you when you book.",
            features: ["Respect for wildlife", "Local guides", "Tharu community"],
            link: '/spa-wellness/jacuzzi-therapy'
        },
        {
            id: 2,
            title: "All-day dining, with a bar for the evening",
            image: "/images/dinning.jpeg",
            description: "A warm, arched dining room opens to the garden. Our all-day restaurant serves local and international dishes, and the bar keeps the evening going. Ask us about private dinners by the pool.",
            features: ["Outdoor Pool", "Pool Bar", "Cocktails"],
            link: '/spa-wellness'
        },
        {
            id: 3,
            title: "Wellness & pools",
            image: "/images/pool.jpeg",
            description: "A Spa & Wellness Centre with steam, sauna, jacuzzi and ice bath, a health club, and an outdoor swimming pool that glows after dark.",
            features: ["4,800 sq. ft.", "MICE Events", "Weddings"],
            link: '/spa-wellness'
        },
        {
            id: 4,
            title: "Meetings & events",
            image: "/images/meeting.jpeg",
            description: "A 4,800 sq ft banquet hall and two meeting rooms, with the river, the garden and the pool as the backdrop. Ideal for destination weddings, family celebrations and corporate retreats.",
            features: ["4,800 sq. ft.", "MICE Events", "Weddings"],
            link: '/spa-wellness'
        }
    ];

    const settings = {
        dots: true,
        arrows: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 700,
        slidesToShow: 3,      // laptop: 3 cards, then the 4th scrolls in
        slidesToScroll: 1,
        pauseOnHover: true,
        pauseOnFocus: true,
        swipeToSlide: true,
        responsive: [
            { breakpoint: 1023, settings: { slidesToShow: 2 } }, // tablet
            { breakpoint: 639, settings: { slidesToShow: 1 } },  // mobile
        ],
    };

    return (
        <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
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

                <div className="pb-10">
                    <Slider {...settings}>
                        {events.map((event, index) => (
                            <div key={event.id} className="px-3 lg:px-5 py-2">
                                <div
                                    className="group"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    <div className="relative overflow-hidden rounded-lg hover:shadow-lg transition-all duration-500">
                                        <div className="relative h-[350px] sm:h-[400px] lg:h-[450px] overflow-hidden">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                draggable={false}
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
                                                className="inline-flex items-center gap-2 text-[#1b1c1b] font-medium hover:text-[#55694f] transition-all duration-300 group/btn"
                                            >
                                                <span className="border-b-2 border-transparent group-hover/btn:border-[#55694f] transition-all duration-300">
                                                    Plan Your Event
                                                </span>
                                                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Call to action */}
                <div className="text-center mt-8 sm:mt-12">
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