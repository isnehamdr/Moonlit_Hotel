// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { Link } from "react-router-dom";
// import { ChevronRight } from "lucide-react";

// const Adventure = () => {
//   const activities = [
//     {
//       id: 1,
//       number: "01",
//       title: "Jeep safari",
//       description:
//         "Guided drives into the national park with trained naturalist guides.",
//       image: "/images/jeepsafari.avif",
//       link: "/experiences/jeep-safari-adventure",
//     },
//     {
//       id: 2,
//       number: "02",
//       title: "Canoeing",
//       description:
//         "Glide along the river and watch birds and wildlife from the water.",
//       image: "/images/canoeing.avif",
//       link: "/experiences/canoeing-on-rapti-river",
//     },
//     {
//       id: 3,
//       number: "03",
//       title: "Jungle walk",
//       description:
//         "Walk with a guide through forest and grassland, reading tracks and sounds.",
//       image: "/images/junglewalk.avif",
//       link: "/experiences/jungle-walking-tour",
//     },
//     {
//       id: 4,
//       number: "04",
//       title: "Birdwatching",
//       description:
//         "Spot the many bird species that live in and around the park.",
//       image: "/images/birdwatching.jpeg",
//       link: "",
//     },
//     {
//       id: 5,
//       number: "05",
//       title: "Tharu culture",
//       description:
//         "Village visits and cultural programmes with the local Tharu community.",
//       image: "/images/cultural.jpg",
//       link: "/experiences/tharu-cultural-dance-show",
//     },
//     {
//       id: 6,
//       number: "06",
//       title: "Your own plan",
//       description: "",
//       image: "/images/plan.jpeg",
//       link: "",
//     },
//   ];

//   // Slick Slider settings
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     pauseOnHover: true,
//     arrows: false,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 3, slidesToScroll: 1 },
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 2, slidesToScroll: 1 },
//       },
//       {
//         breakpoint: 640,
//         settings: { slidesToShow: 1, slidesToScroll: 1 },
//       },
//     ],
//   };

//   return (
//     <div className="bg-white pt-8 sm:pt-18 pb-6 sm:pb-8 px-2 sm:px-6">
//       <div className="text-center max-w-3xl mx-auto">
//         <span className="text-sm sm:text-md md:text-lg font-medium text-[#55694f]">
//           EXPERIENCE THE WILDERNESS
//         </span>
//         <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1b1c1b] leading-tight py-4 sm:py-6">
//           JUNGLE ADVENTURES
//         </h3>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-2 sm:px-8 lg:px-8 pb-14 lg:pb-20">
//         <Slider {...settings}>
//           {activities.map((activity, index) => (
//             <div key={activity.id} className="px-2 sm:px-3 lg:px-4 pt-12">
//               <div
//                 className={`relative overflow-hidden shadow-lg group ${
//                   index % 2 === 0
//                     ? "-translate-y-2 sm:-translate-y-4"
//                     : "translate-y-2 sm:translate-y-4"
//                 } transition-transform duration-500`}
//               >
//                 <div className="relative h-[340px] sm:h-[420px] lg:h-[500px] overflow-hidden">
//                   <img
//                     src={activity.image}
//                     alt={activity.title}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
//                   <div className="absolute inset-2 sm:inset-3 border border-[#ba9d75] pointer-events-none"></div>
//                 </div>

//                 {/* Number */}
//                 <span className="absolute top-5 left-5 sm:top-6 sm:left-6 font-serif text-xl sm:text-2xl text-white/90 tracking-wider">
//                   {activity.number}
//                 </span>

//                 {/* Content */}
//                 <div className="absolute bottom-0 left-0 right-0 text-white px-5 pb-5 sm:px-6 sm:pb-6 md:px-7 md:pb-7">
//                   <p className="text-lg sm:text-xl md:text-2xl font-normal">
//                     {activity.title}
//                   </p>

//                   {activity.description && (
//                     <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-white/85">
//                       {activity.description}
//                     </p>
//                   )}

//                   {activity.link && (
//                     <Link
//                       to={activity.link}
//                       className="mt-3 sm:mt-4 text-sm sm:text-base font-medium flex items-center gap-1 sm:gap-2 hover:opacity-80 cursor-pointer transition-opacity"
//                     >
//                       DISCOVER TRIP
//                       <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
//                     </Link>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default Adventure;


import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Adventure = () => {
  const activities = [
    {
      id: 1,
      number: "01",
      title: "Jeep safari",
      description:
        "Guided drives into the national park with trained naturalist guides.",
      image: "/images/jeepsafari.avif",
      link: "/experiences/jeep-safari-adventure",
    },
    {
      id: 2,
      number: "02",
      title: "Canoeing",
      description:
        "Glide along the river and watch birds and wildlife from the water.",
      image: "/images/canoeing.avif",
      link: "/experiences/canoeing-on-rapti-river",
    },
    {
      id: 3,
      number: "03",
      title: "Jungle walk",
      description:
        "Walk with a guide through forest and grassland, reading tracks and sounds.",
      image: "/images/junglewalk.avif",
      link: "/experiences/jungle-walking-tour",
    },
    {
      id: 4,
      number: "04",
      title: "Birdwatching",
      description:
        "Spot the many bird species that live in and around the park.",
      image: "/images/birdwatching.jpeg",
      link: "",
    },
    {
      id: 5,
      number: "05",
      title: "Tharu culture",
      description:
        "Village visits and cultural programmes with the local Tharu community.",
      image: "/images/cultural.jpg",
      link: "/experiences/tharu-cultural-dance-show",
    },
    {
      id: 6,
      number: "06",
      title: "Your own plan",
      description: "",
      image: "/images/plan.jpeg",
      link: "",
    },
  ];

  // Continuous, smooth auto-scroll
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 0,      // no pause between slides
    speed: 6000,           // time to move one slide (higher = slower)
    cssEase: "linear",     // constant speed, no easing
    slidesToShow: 4,       // large desktop
    slidesToScroll: 1,
    pauseOnHover: true,
    pauseOnFocus: true,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1279, settings: { slidesToShow: 3 } }, // laptop
      { breakpoint: 1023, settings: { slidesToShow: 2 } }, // tablet
      { breakpoint: 639, settings: { slidesToShow: 1 } },  // mobile
    ],
  };

  return (
    <section className="bg-white pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 px-4 sm:px-6 overflow-hidden">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-sm sm:text-base md:text-lg font-medium text-[#55694f]">
          EXPERIENCE THE WILDERNESS
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1b1c1b] leading-tight py-4 sm:py-6">
          JUNGLE ADVENTURES
        </h3>
      </div>

      <div className="relative max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 pb-10 lg:pb-16">
        <Slider {...settings}>
          {activities.map((activity, index) => (
            <div key={activity.id} className="px-2 sm:px-3 lg:px-4 py-8 sm:py-10">
              <div
                className={`relative overflow-hidden shadow-lg group transition-transform duration-500
                  ${
                    index % 2 === 0
                      ? "sm:-translate-y-3 lg:-translate-y-4"
                      : "sm:translate-y-3 lg:translate-y-4"
                  }`}
              >
                <div className="relative h-[380px] sm:h-[400px] lg:h-[460px] xl:h-[500px] overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-2 sm:inset-3 border border-[#ba9d75] pointer-events-none" />
                </div>

                {/* Number */}
                <span className="absolute top-5 left-5 sm:top-6 sm:left-6 font-serif text-xl sm:text-2xl text-white/90 tracking-wider">
                  {activity.number}
                </span>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 text-white px-5 pb-5 sm:px-6 sm:pb-6 lg:px-7 lg:pb-7">
                  <p className="text-xl md:text-2xl font-normal">
                    {activity.title}
                  </p>

                  {activity.description && (
                    <p className="mt-2 text-sm font-light leading-relaxed text-white/85 line-clamp-3">
                      {activity.description}
                    </p>
                  )}

                  {activity.link && (
                    <Link
                      to={activity.link}
                      className="mt-3 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-sm sm:text-base font-medium hover:opacity-80 transition-opacity"
                    >
                      DISCOVER TRIP
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Adventure;