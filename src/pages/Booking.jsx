import React, { useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";


// Banner Component
const Banner = () => {
    return (
        <div className="w-full relative">
            <img className="w-full h-[90vh] object-cover" src="/images/banner.jpeg" alt="MoonLit" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
                <h2 className="text-5xl md:text-[100px] mb-4">Book Now</h2>
                <p className="text-xl md:text-xl max-w-2xl">
                    Experience tranquility and luxury at MoonLit
                </p>
            </div>
        </div>
    );
};

// Booking Engine Script Component
const BookingEngineScript = () => {
    useEffect(() => {
        // Remove any previous scripts
        document.querySelectorAll('script[data-booking-engine]').forEach(s => s.remove());
        document.querySelectorAll('#be-booking-form, #be-search-form').forEach(c => c.innerHTML = '');

        const scriptContent = `
            !function(e,n){
                var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="__cq",c="__loader",d="getElementsByTagName";
                if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
                !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
                a.onerror=a.onload=function(n,i){return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
                ["np-ibe.hopenapi.com","ibe.hopenapi.com","ibe.behopenapi.com"])}}(window, [
                    ['setContext', 'BE-INT-gatewayhimalayaresort-com_2025-11-19', 'en'],
                    ['embed', 'booking-form', { container: 'be-booking-form' }],
                    ['embed', 'search-form', { container: 'be-search-form' }]
                ]);
        `;

        const script = document.createElement("script");
        script.type = "text/javascript";
        script.async = true;
        script.setAttribute("data-booking-engine", "true");
        script.textContent = scriptContent.trim();
        document.body.appendChild(script);

        return () => {
            if (script.parentNode) script.parentNode.removeChild(script);
        };
    }, []);

    return (
        <div id="be-booking-form" className="w-full max-w-[1296px] mx-auto mt-16">
            {/* Booking form will render here */}
        </div>
    );
};

// Main Booking Page
const Booking = () => {
    useEffect(() => {
        document.title = "Booking | Gateway Himalaya Resort";
    }, []);

    return (
        <>
                 <Navigation/>
           
            <Banner />
            <BookingEngineScript />
            <Footer/>
        </>
    );
};

export default Booking;
