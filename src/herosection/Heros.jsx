import React, { useEffect, useRef } from "react";
import "./Heros.css";
import Footer from '/src/Footer/footer.jsx'

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltedCard from "./StarCard.jsx";
import GalleryGallery from "./gallerysection/page.jsx";
import ParallaxScene from "./ParallaxScene.jsx";
import About from "./About.jsx";
import { useTransform, motion } from 'motion/react';
import EventBanners from './tathya.jsx';

function Hero() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const hill = document.querySelector(".scroll-hillffair");
    const ast = document.querySelector(".scroll-astitva");
    const gallery = document.querySelector(".gallery-trigger"); 

    // Responsive, subtle movement distance
    const w = window.innerWidth;
    const distanceVW = w <= 640 ? 12 : w <= 1024 ? 16 : 20;

    // Initial offsets so both are off-screen toward center
    if (hill) gsap.set(hill, { x: `${distanceVW}vw` });
    if (ast) gsap.set(ast, { x: `-${distanceVW}vw` });

    // Scrub with gallery scroll, lock both to center when section midpoint reached
    let headingTrigger;
    if (gallery && hill && ast) {
      headingTrigger = ScrollTrigger.create({
        trigger: gallery,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1 across section
          // Map 0..0.5 to movement, clamp beyond to center
          const ratio = Math.min(1, Math.max(0, p / 0.5));
          const hillX = (1 - ratio) * distanceVW; // Dvw -> 0 at midpoint
          const astX = -((1 - ratio) * distanceVW);
          gsap.set(hill, { x: `${hillX}vw` });
          gsap.set(ast, { x: `${astX}vw` });
        }
      });
    }

    ScrollTrigger.refresh();

    return () => {
      if (headingTrigger) headingTrigger.kill();
    };
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-header">
        <ParallaxScene />
        <h1 className="hero-title" aria-label="Hillffair 2025"></h1>
      </div>
      <About />
      <div id="section2-end-sentinel" className="section-end-sentinel" aria-hidden="true" style={{position:'relative',height:0}} />

  

      {/* <div className="w-full my-0 gallery-trigger" style={{marginTop: '120px'}}>
        <GalleryGallery/>
      </div> */}
    
      {/* <div id="gallery-end-sentinel" className="gallery-end-sentinel" aria-hidden="true" style={{position:'relative',height:0}} /> */}
    <EventBanners />
    <Footer/>
    </section>
  );
}

export default Hero;

// const Slide = ({ direction, left, progress, topOffset = '50%' }) => {
//   const directionMultiplier = direction === 'left' ? -1 : 1;
//   const translateX = useTransform(progress, [0, 1], [150 * directionMultiplier, -150 * directionMultiplier]);
  
//   return (
//     <motion.div 
//       style={{ 
//         x: translateX, 
//         left, 
//         position: 'absolute',
//         top: topOffset,
//         transform: 'translateY(-50%)',
//         opacity: 0.65,
//         zIndex: -1
//       }} 
//       className="flex whitespace-nowrap"
//     >
//       <Phrase src="/img1.jpg" />
//       <Phrase src="/img2.jpg" />
//       <Phrase src="/img3.jpg" />
//     </motion.div>
//   );
// };

const Phrase = ({ src }) => {
  return (
    <div className="px-5 flex gap-5 items-center">
      <p className="text-[6vw]" style={{ fontFamily: 'ChettaVissto', color: '#f6efefff' }}>
        HILLFAIR 2025 | ASTITVA : ROOTS BEYOND MIRAGE |
      </p>
      <span className="relative h-[6.2vw] w-[13vw] rounded-[9999px] overflow-hidden">
        <img 
          style={{ objectFit: "cover", width: "100%", height: "100%" }} 
          src={src} 
          alt="image" 
        />
      </span>
    </div>
  );
}

