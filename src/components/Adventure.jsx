import React, { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Adventure = () => {
  const activities = [
    {
      id: 1,
      title: "Elephant Ride",
      image: "/images/elephantride.avif",
      category: "JUNGLE EXPERIENCE",
      link: "/experiences/elephant-ride-experience",
    },
    {
      id: 2,
      title: "Jeep Safari",
      image: "/images/jeepsafari.avif",
      category: "ADVENTURE",
      link: "/experiences/jeep-safari-adventure",
    },
    {
      id: 3,
      title: "Canoeing",
      image: "/images/canoeing.avif",
      category: "WATER ACTIVITY",
      link: "/experiences/canoeing-on-rapti-river",
    },
    {
      id: 4,
      title: "Jungle Walk",
      image: "/images/junglewalk.avif",
      category: "NATURE EXPLORATION",
      link: "/experiences/jungle-walking-tour",
    },
    {
      id: 5,
      title: "Wellness Sanctuary",
      image: "/images/wellness.avif",
      category: "SPA & RELAXATION",
      link: "",
    },
    {
      id: 6,
      title: "Cultural Experience",
      image: "/images/cultural1.jpg",
      category: "LOCAL HERITAGE",
      link: "/experiences/tharu-cultural-dance-show",
    },
    {
      id: 7,
      title: "Village Tour",
      image: "/images/village.avif",
      category: "CULTURAL",
      link: "/experiences/village-tour-experience",
    },
    {
      id: 8,
      title: "Tharu Dance Show",
      image: "/images/cultural.jpg",
      category: "ENTERTAINMENT",
      link: "/experiences/tharu-cultural-dance-show",
    },
  ];

  // Slick Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white pt-8 sm:pt-18 pb-6 sm:pb-8 px-2 sm:px-6 ">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-sm sm:text-md md:text-lg font-medium text-[#55694f]">
          EXPERIENCE THE WILDERNESS
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1b1c1b] leading-tight py-4 sm:py-6">
          JUNGLE ADVENTURES
        </h3>
      </div>

      <div className="relative max-w-7xl mx-auto px-2 sm:px-8 lg:px-8 pb-14 lg:pb-20">
        <div className="">
          <Slider {...settings}>
            {activities.map((activity, index) => (
              <div key={activity.id} className="px-2 sm:px-3 lg:px-4 pt-12">
                <div
                  className={`relative overflow-hidden shadow-lg group ${
                    index % 2 === 0
                      ? "-translate-y-2 sm:-translate-y-4"
                      : "translate-y-2 sm:translate-y-4"
                  } transition-transform duration-500`}>
                  <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                    <div className="absolute inset-2 sm:inset-3 border border-[#ba9d75] pointer-events-none"></div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 text-white p-3 sm:p-4 md:p-5">
                    <p className="text-xs sm:text-sm font-normal tracking-wider opacity-90">
                      {activity.category}
                    </p>
                    <p className="text-lg sm:text-xl md:text-2xl font-normal py-2 sm:py-3">
                      {activity.title}
                    </p>
                    <Link
                      to={activity.link}
                      className="text-sm sm:text-base font-medium flex items-center gap-1 sm:gap-2 hover:opacity-80 cursor-pointer transition-opacity">
                      DISCOVER TRIP <span><ChevronRight/>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Adventure;
