// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, ChevronRight } from 'lucide-react';

// const Navigation = ({ onMenuToggle, menuOpen: externalMenuOpen }) => {
//     const [internalMenuOpen, setInternalMenuOpen] = useState(false);
//     const [showNav, setShowNav] = useState(true);
//     const [lastScrollY, setLastScrollY] = useState(0);
//     const [isScrollingUp, setIsScrollingUp] = useState(false);
//     const [isAtTop, setIsAtTop] = useState(true);
    
//     // Use external prop if provided, otherwise use internal state
//     const menuOpen = externalMenuOpen !== undefined ? externalMenuOpen : internalMenuOpen;
    
//     const toggleMenu = () => {
//         const newState = !menuOpen;
//         if (onMenuToggle) {
//             onMenuToggle(newState);
//         } else {
//             setInternalMenuOpen(newState);
//         }
//     };

//     // Prevent body scroll when menu is open
//     useEffect(() => {
//         if (menuOpen) {
//             // Save current scroll position
//             const scrollY = window.scrollY;
//             document.body.style.position = 'fixed';
//             document.body.style.top = `-${scrollY}px`;
//             document.body.style.width = '100%';
//             document.body.style.overflow = 'hidden';
//         } else {
//             // Restore scroll position
//             const scrollY = document.body.style.top;
//             document.body.style.position = '';
//             document.body.style.top = '';
//             document.body.style.width = '';
//             document.body.style.overflow = '';
            
//             if (scrollY) {
//                 window.scrollTo(0, parseInt(scrollY || '0') * -1);
//             }
//         }

//         // Cleanup function
//         return () => {
//             document.body.style.position = '';
//             document.body.style.top = '';
//             document.body.style.width = '';
//             document.body.style.overflow = '';
//         };
//     }, [menuOpen]);

//     // Scroll handling effect
//     useEffect(() => {
//         const handleScroll = () => {
//             const currentScrollY = window.scrollY;
            
//             // Check if at top
//             setIsAtTop(currentScrollY < 50);
            
//             // Show/hide nav on scroll direction
//             if (currentScrollY > lastScrollY && currentScrollY > 100) {
//                 setShowNav(false); // scrolling down, hide
//                 setIsScrollingUp(false);
//             } else {
//                 setShowNav(true); // scrolling up or at top, show
//                 setIsScrollingUp(currentScrollY > 50); // scrolling up and past threshold
//             }

//             setLastScrollY(currentScrollY);
//         };

//         // Only add scroll listener if menu is not open
//         if (!menuOpen) {
//             window.addEventListener('scroll', handleScroll);
//         }
        
//         return () => {
//             window.removeEventListener('scroll', handleScroll);
//         };
//     }, [lastScrollY, menuOpen]);

//     const menuItems = [
//         {
//             title: 'Rooms',
//             path: '/rooms',
//             items: [
//                 { name: 'Deluxe Garden View Room', path: '/rooms/deluxe-garden-view-room' },
//                 { name: 'River View Suite', path: '/rooms/river-view-suite' },
//                 { name: 'Kerung Stream Villa', path: '/rooms/kerung-stream-villa' },
//                 { name: 'Premium Jungle View Room', path: '/rooms/premium-jungle-view-room' }
//             ]
//         },
//         {
//             title: 'Explore',
//             path: '/experiences',
//             items: [
//                 { name: 'Jeep Safari Adventure', path: '/experiences/jeep-safari-adventure' },
//                 { name: 'Village Tour Experience', path: '/experiences/village-tour-experience' },
//                 { name: 'Elephant Ride Experience', path: '/experiences/elephant-ride-experience' },
//                 { name: 'Tharu Cultural Dance Show', path: '/experiences/tharu-cultural-dance-show' }
//             ]
//         },
//         {
//             title: 'Dine',
//             path: '/restaurant',
//             items: [
//                 { name: 'Fine Dining', path: '/dine/fine-dining' },
//                 { name: 'Cafe & Bar', path: '/dine/cafe-bar' },
//                 { name: 'Room Service', path: '/dine/room-service' },
//                 { name: 'Private Events', path: '/dine/private-events' }
//             ]
//         },
//         {
//             title: 'Spa & Wellness',
//             path: '/spa-wellness',
//             items: [
//                 { name: 'Steam & Sauna ', path: '/spa-wellness/steam-sauna' },
//                 { name: 'Ice Bath Therapy', path: '/spa-wellness/ice-bath-therapy' },
//                 { name: 'Jacuzzi Therapy', path: '/spa-wellness/jacuzzi-therapy' },
//                 { name: 'Yoga & Meditation', path: '/spa-wellness/yoga-meditation' }
//             ]
//         }
//     ];

//     // Determine nav colors based on scroll state
//     const navTextColor = isScrollingUp ? 'text-[#ba9d75]' : 'text-white';
//     const navBg = isScrollingUp ? 'bg-black' : 'bg-transparent';
//     const bookButtonBg = isScrollingUp ? 'bg-[#ba9d75]' : 'bg-[#ba9d75]';
//     const bookButtonText = isScrollingUp ? 'text-white' : 'text-white';
//     const bookButtonBorder = isScrollingUp ? '' : '';

//     return (
//         <div className="relative w-full">
//             {/* Navigation Bar with scroll behavior */}
//             <nav
//                 className={`fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-12 py-6
//                 transition-all duration-300
//                 ${showNav ? 'translate-y-0' : '-translate-y-full'}
//                 ${navBg} ${navTextColor}`}
//             >
//                 <div className="flex items-center justify-between gap-2">
//                     {/* Menu Button */}
//                     <button 
//                         onClick={toggleMenu}
//                         className={`flex items-center gap-2 ${navTextColor} hover:opacity-80 transition-all group`}
//                     >
//                         <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
//                         <span className="text-xs sm:text-sm font-light tracking-[0.2em] uppercase">Menu</span>
//                     </button>

//                     {/* Logo */}
//                     <div className="absolute left-1/2 -translate-x-1/2">
//                         <Link to="/" className="text-center block">
//                             <h1 className={`text-xl sm:text-3xl md:text-4xl font-serif tracking-[0.3em] ${navTextColor} hover:opacity-80 transition-opacity`}>
//                                 MOONLIT
//                             </h1>
//                             <p className={`text-[8px] sm:text-[10px] tracking-[0.4em] font-light mt-1 ${navTextColor}/90`}>
//                                 HOTEL
//                             </p>
//                         </Link>
//                     </div>

//                     {/* Right Side Buttons */}
//                     <div className="flex items-center gap-3 sm:gap-6">
//                         <Link 
//                             to="/book-now"
//                             className={`
//                                 flex items-center gap-1 sm:gap-2 px-4 py-2
//                                 transition-all duration-300 hover:opacity-90
//                                 ${bookButtonBg} ${bookButtonText} ${bookButtonBorder}
//                             `}
//                         >
//                             <span className="text-xs sm:text-sm font-light tracking-[0.2em] uppercase">Book Now</span>
//                         </Link>
//                     </div>
//                 </div>
//             </nav>

//             {/* Full-Screen Menu - needs higher z-index to appear above nav */}
//             <div 
//                 className={`fixed inset-0 z-[100] transition-all duration-700 ${
//                     menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
//                 }`}
//             >
//                 {/* Background with blur */}
//                 <div 
//                     className="absolute inset-0 bg-gray-600/80 backdrop-blur-sm"
//                     onClick={toggleMenu}
//                 />
                
//                 {/* Menu Content */}
//                 <div className="relative h-full overflow-y-auto">
//                     <div className="min-h-full flex flex-col">
//                         {/* Header */}
//                         <div className="px-6 sm:px-8 lg:px-12 py-6 lg:py-8 border-b border-emerald-400/20">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-emerald-50 tracking-wider">Menu</h2>
//                                     <p className="text-emerald-200/70 text-xs sm:text-sm mt-2 font-light tracking-wide">Explore Our World</p>
//                                 </div>
//                                 <button 
//                                     onClick={toggleMenu}
//                                     className="text-emerald-50 hover:text-emerald-200 transition-colors hover:rotate-90 transform duration-300"
//                                 >
//                                     <X className="w-7 h-7 sm:w-8 sm:h-8" />
//                                 </button>
//                             </div>
//                         </div>

//                         {/* Main Menu Grid */}
//                         <div className="flex-1 px-6 sm:px-8 lg:px-12 py-8 lg:py-12">
//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-7xl mx-auto">
//                                 {menuItems.map((section, idx) => (
//                                     <div 
//                                         key={section.title}
//                                         className={`transform transition-all duration-500 delay-${idx * 100} ${
//                                             menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//                                         }`}
//                                     >
//                                         <div className="space-y-6">
//                                             {/* Section Title */}
//                                             <div className="border-b border-emerald-400/30 pb-4">
//                                                 <Link 
//                                                     to={section.path}
//                                                     onClick={toggleMenu}
//                                                     className="block"
//                                                 >
//                                                     <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-emerald-50 tracking-wide hover:text-amber-300 transition-colors cursor-pointer">
//                                                         {section.title}
//                                                     </h3>
//                                                 </Link>
//                                             </div>
                                            
//                                             {/* Section Items */}
//                                             <ul className="space-y-3">
//                                                 {section.items.map((item, itemIdx) => (
//                                                     <li key={itemIdx}>
//                                                         <Link 
//                                                             to={item.path} 
//                                                             className="group flex items-center text-emerald-100/80 hover:text-amber-200 text-sm sm:text-base font-light tracking-wide transition-all duration-300"
//                                                             onClick={toggleMenu}
//                                                         >
//                                                             <ChevronRight className="w-4 h-4 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-amber-300" />
//                                                             <span className="group-hover:translate-x-1 transition-transform duration-300">
//                                                                 {item.name}
//                                                             </span>
//                                                         </Link>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Navigation;

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navigation = ({ onMenuToggle, menuOpen: externalMenuOpen }) => {
    const [internalMenuOpen, setInternalMenuOpen] = useState(false);
    const [showNav, setShowNav] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrollingUp, setIsScrollingUp] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);
    const scrollYRef = useRef(0);
    
    // Use external prop if provided, otherwise use internal state
    const menuOpen = externalMenuOpen !== undefined ? externalMenuOpen : internalMenuOpen;
    
    const toggleMenu = () => {
        const newState = !menuOpen;
        if (onMenuToggle) {
            onMenuToggle(newState);
        } else {
            setInternalMenuOpen(newState);
        }
    };

    // Prevent body scroll when menu is open - FIXED VERSION
    useEffect(() => {
        if (menuOpen) {
            // Save current scroll position
            scrollYRef.current = window.scrollY;
            
            // Apply styles to prevent scrolling
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollYRef.current}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
        } else {
            // Remove the styles
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            
            // Restore the scroll position
            window.scrollTo(0, scrollYRef.current);
        }

        // Cleanup function
        return () => {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
        };
    }, [menuOpen]);

    // Scroll handling effect - FIXED VERSION
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Check if at top
            setIsAtTop(currentScrollY < 50);
            
            // Show/hide nav on scroll direction
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setShowNav(false); // scrolling down, hide
                setIsScrollingUp(false);
            } else {
                setShowNav(true); // scrolling up or at top, show
                setIsScrollingUp(currentScrollY > 50); // scrolling up and past threshold
            }

            setLastScrollY(currentScrollY);
        };

        // Always add scroll listener, but check menuOpen state inside
        const throttledScrollHandler = () => {
            if (!menuOpen) {
                handleScroll();
            }
        };

        // Use requestAnimationFrame for better performance
        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    throttledScrollHandler();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, [lastScrollY, menuOpen]);

    const menuItems = [
        {
            title: 'Rooms',
            path: '/rooms',
            items: [
                { name: 'Deluxe Garden View Room', path: '/rooms/deluxe-garden-view-room' },
                { name: 'River View Suite', path: '/rooms/river-view-suite' },
                { name: 'Kerung Stream Villa', path: '/rooms/kerung-stream-villa' },
                { name: 'Premium Jungle View Room', path: '/rooms/premium-jungle-view-room' }
            ]
        },
        {
            title: 'Explore',
            path: '/experiences',
            items: [
                { name: 'Jeep Safari Adventure', path: '/experiences/jeep-safari-adventure' },
                { name: 'Village Tour Experience', path: '/experiences/village-tour-experience' },
                { name: 'Elephant Ride Experience', path: '/experiences/elephant-ride-experience' },
                { name: 'Tharu Cultural Dance Show', path: '/experiences/tharu-cultural-dance-show' }
            ]
        },
       
        {
            title: 'Spa & Wellness',
            path: '/spa-wellness',
            items: [
                { name: 'Steam & Sauna ', path: '/spa-wellness/steam-sauna' },
                { name: 'Ice Bath Therapy', path: '/spa-wellness/ice-bath-therapy' },
                { name: 'Jacuzzi Therapy', path: '/spa-wellness/jacuzzi-therapy' },
                { name: 'Yoga & Meditation', path: '/spa-wellness/yoga-meditation' }
            ]
        }
    ];

    // Determine nav colors based on scroll state
    const navTextColor = isScrollingUp ? 'text-[#ba9d75]' : 'text-white';
    const navBg = isScrollingUp ? 'bg-black' : 'bg-transparent';
    const bookButtonBg = isScrollingUp ? 'bg-[#ba9d75]' : 'bg-[#ba9d75]';
    const bookButtonText = isScrollingUp ? 'text-white' : 'text-white';
    const bookButtonBorder = isScrollingUp ? '' : '';

    // Create dynamic delay classes for Tailwind - FIXED VERSION
    const getDelayClass = (idx) => {
        const delays = [
            'delay-[0ms]',
            'delay-[100ms]',
            'delay-[200ms]',
            'delay-[300ms]',
            'delay-[400ms]',
            'delay-[500ms]'
        ];
        return delays[idx] || 'delay-[0ms]';
    };

    return (
        <div className="relative w-full">
            {/* Navigation Bar with scroll behavior */}
            <nav
                className={`fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-12 py-6
                transition-all duration-300
                ${showNav ? 'translate-y-0' : '-translate-y-full'}
                ${navBg} ${navTextColor}`}
            >
                <div className="flex items-center justify-between gap-2">
                    {/* Menu Button */}
                    <button 
                        onClick={toggleMenu}
                        className={`flex items-center gap-2 ${navTextColor} hover:opacity-80 transition-all group`}
                    >
                        <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                        <span className="text-xs sm:text-sm font-light tracking-[0.2em] uppercase">Menu</span>
                    </button>

                    {/* Logo */}
                    <div className="absolute left-1/2 -translate-x-1/2">
                        <Link to="/" className="text-center block">
                            <h1 className={`text-xl sm:text-3xl md:text-4xl font-serif tracking-[0.3em] ${navTextColor} hover:opacity-80 transition-opacity`}>
                                MOONLIT
                            </h1>
                            <p className={`text-[8px] sm:text-[10px] tracking-[0.4em] font-light mt-1 ${navTextColor}/90`}>
                                HOTEL
                            </p>
                        </Link>
                    </div>

                    {/* Right Side Buttons */}
                    <div className="flex items-center gap-3 sm:gap-6">
                        <Link 
                            to="/book-now"
                            className={`
                                flex items-center gap-1 sm:gap-2 px-4 py-2
                                transition-all duration-300 hover:opacity-90
                                ${bookButtonBg} ${bookButtonText} ${bookButtonBorder}
                            `}
                        >
                            <span className="text-xs sm:text-sm font-light tracking-[0.2em] uppercase">Book Now</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Full-Screen Menu - needs higher z-index to appear above nav */}
            <div 
                className={`fixed inset-0 z-[100] transition-all duration-700 ${
                    menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
            >
                {/* Background with blur */}
                <div 
                    className="absolute inset-0 bg-[#121212] backdrop-blur-sm"
                    onClick={toggleMenu}
                />
                
                {/* Menu Content */}
                <div className="relative h-full overflow-y-auto">
                    <div className="min-h-full flex flex-col">
                        {/* Header */}
                        <div className="px-6 sm:px-8 lg:px-12 py-6 lg:py-8 border-b border-emerald-400/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-emerald-50 tracking-wider">Menu</h2>
                                    <p className="text-emerald-200/70 text-xs sm:text-sm mt-2 font-light tracking-wide">Explore Our World</p>
                                </div>
                                <button 
                                    onClick={toggleMenu}
                                    className="text-emerald-50 hover:text-emerald-200 transition-colors hover:rotate-90 transform duration-300"
                                >
                                    <X className="w-7 h-7 sm:w-8 sm:h-8" />
                                </button>
                            </div>
                        </div>

                        {/* Main Menu Grid */}
                        <div className="flex-1 px-6 sm:px-8 lg:px-12 py-8 lg:py-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto">
                                {menuItems.map((section, idx) => (
                                    <div 
                                        key={section.title}
                                        className={`transform transition-all duration-500 ${
                                            getDelayClass(idx)
                                        } ${
                                            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                        }`}
                                    >
                                        <div className="space-y-6">
                                            {/* Section Title */}
                                            <div className="border-b border-emerald-400/30 pb-4">
                                                <Link 
                                                    to={section.path}
                                                    onClick={toggleMenu}
                                                    className="block"
                                                >
                                                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-emerald-50 tracking-wide hover:text-amber-300 transition-colors cursor-pointer">
                                                        {section.title}
                                                    </h3>
                                                </Link>
                                            </div>
                                            
                                            {/* Section Items */}
                                            <ul className="space-y-3">
                                                {section.items.map((item, itemIdx) => (
                                                    <li key={itemIdx}>
                                                        <Link 
                                                            to={item.path} 
                                                            className="group flex items-center text-emerald-100/80 hover:text-amber-200 text-sm sm:text-base font-light tracking-wide transition-all duration-300"
                                                            onClick={toggleMenu}
                                                        >
                                                            <ChevronRight className="w-4 h-4 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-amber-300" />
                                                            <span className="group-hover:translate-x-1 transition-transform duration-300">
                                                                {item.name}
                                                            </span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navigation;