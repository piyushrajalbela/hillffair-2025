import React from "react";
import "./GalleryH.css";
import { useRef } from "react";
import { useScroll,useTransform} from "motion/react";
import {motion} from 'motion/react';


function GalleryH() {
  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  }) 
  const container1 = useRef();
  const { scrollYProgress: scrollYProgress1 } = useScroll({
    target: container1,
    offset: ['start end', 'end start']
  })
  const images = [
    "/img1.jpg",
    "/img2.jpg",
    "/img3.jpg",
    "/img4.jpg",
    "/img5.jpg",
  ];

  // repeat to make a longer row
  const row = Array.from({ length: 12 }).map((_, i) => images[i % images.length]);
  const translateX = useTransform(scrollYProgress, [0, 1], [150 , -150 ])
  const translateX1= useTransform(scrollYProgress1, [0, 1], [-150 , 150 ])

  return (
    <>
    <section className="marquee" aria-label="Gallery row">
      <motion.div style= {{x: translateX }} className="marquee-wrapper" ref={container} >

        <div className="marquee-images">
          {row.map((src, i) => (
            <div className="marquee-img" key={i}>
              <img src={src} alt={`Gallery ${i + 1}`} />
            </div>
          ))}
        </div>
      </motion.div>
      
    </section> 
     <section className="marquee" aria-label="Gallery row">
      <motion.div style= {{x: translateX1 }} className="marquee-wrapper" ref={container1} >

        <div className="marquee-images">
          {row.map((src, i) => (
            <div className="marquee-img" key={i}>
              <img src={src} alt={`Gallery ${i + 1}`} />
            </div>
          ))}
        </div>
      </motion.div>
      
    </section>
    </>
  );
}

export default GalleryH;
