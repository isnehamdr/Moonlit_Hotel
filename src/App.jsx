import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import Restaurant from "./pages/Restaurant";
import Wellness from "./pages/Wellness";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BackToTop from "./components/BackToTop";
import RoomDetail from "./pages/Rooms/RoomDetail";
import Experiences from "./pages/Experiences";
import ExperienceDetail from "./pages/Experiences/ExperienceDetail";
import WellnessDetail from "./pages/Wellness/WellnessDetail";
import Events from "./pages/Events";
import Booking from "./pages/Booking";
import { useEffect } from "react";



function ScriptLoader() {
  const location = useLocation();

  useEffect(() => {
    document.querySelectorAll('script[data-booking-engine]').forEach(s => s.remove());
    document.querySelectorAll('#be-search-form, #be-booking-form').forEach(c => c.innerHTML = '');

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.setAttribute('data-booking-engine', 'true');
    script.innerHTML = `!function(e,n){
      var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="__cq",c="__loader",d="getElementsByTagName";
      if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
      !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
      a.onerror=a.onload=function(n,i){return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
      ["np-ibe.hopenapi.com","ibe.hopenapi.com","ibe.behopenapi.com"])}}(window,[
        ["setContext","BE-INT-gatewayhimalayaresort-com_2025-11-19","en"],
        ["embed","booking-form",{container:"be-booking-form"}],
        ["embed","search-form",{container:"be-search-form"}]
    ]);`;
    document.head.appendChild(script);

    return () => script.remove();
  }, [location.pathname]);

  return null;
}
function App() {
  
  return (
    <Router>
       <ScriptLoader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:slug" element={<RoomDetail />} />
        <Route path="/restaurant" element={<Restaurant />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:slug" element={<ExperienceDetail />} />
        <Route path="/spa-wellness" element={<Wellness />} />
        <Route path="/spa-wellness/:slug" element={<WellnessDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="book-now" element={<Booking />} />
      </Routes>
      <BackToTop/>
    </Router>
  );
}

export default App;
