import React, { useEffect, useRef, useState } from "react";
import "./About.css";
import RagamCards from "./RagamCards.jsx";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const handleAagamanClick = () => {
    window.open('https://www.instagram.com/p/DOlUC_GiePo/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  const handleDandiyaClick = () => {
    window.open('https://www.instagram.com/p/DPMj86pElHP/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  const handleMysticalGatheringClick = () => {
    window.open('https://www.instagram.com/p/DO3d-kuEgTL/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  // Explore handler for Campus Star image
  const handleCampusStarClick = () => {
    window.open('https://www.instagram.com/p/DP4TccUEtp5/?hl=en&img_index=1', '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1, // Trigger when 30% of the section is visible
        rootMargin: "0px 0px -100px 0px" // Start animation slightly before fully in view
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="ref-about" aria-label="About Hillffair 2025">
      <div className="ref-about__grid">
        <div className="ref-about__left">
          <div className={`ref-about__group ref-about__group--top ${isVisible ? 'ref-animate-left' : ''}`}>
            <div className="ref-about__row">
              <span className="ref-about__word">A</span>
              <span className="ref-about__word ref-about__word--block">CULTURE</span>
            </div>
            <div className="ref-about__row ref-about__row--driven">
              <span className="ref-about__word ref-about__word--block">DRIVEN</span>
            </div>
          </div>
          <div className="ref-about__group ref-about__group--indent">
            <div className="ref-about__row">
              <span className="ref-about__word ref-about__word--block">BLEND OF</span>
              <span className="ref-about__word ref-about__word--block ref-about__word--accent">TRADITION</span>
            </div>
            <div className="ref-about__row">
              <span className="ref-about__word ref-about__word--block">AND</span>
              <span className="ref-about__word ref-about__word--block ref-about__word--accent">TODAY</span>
            </div>
          </div>
        </div>
        <div className="ref-about__right">
          <p className={`ref-about__para ${isVisible ? 'ref-animate-right' : ''}`} role="paragraph">
          Hill’ffair 2K25 — Astitva: Roots Beyond Mirage
Where rhythm meets the ridges and art breathes through the Himalayas.
A celebration of heritage, harmony, and the heartbeat of youth —
Only at NIT Hamirpur’s grand cultural fest.
          </p>
        </div>
      </div>

      {/* Place RagamCards before the image grid section */}
      <RagamCards />

      <div className="grid grid-cols-2 gap-8 max-w-5xl m-auto my-24" style={{ height: 'auto' }} >
        <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative col-span-2">
          <img src='/campus star.jpg' alt='Campus Star' style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>CAMPUS STAR</span>
          <button 
            onClick={handleCampusStarClick} 
            className="explore-btn" 
            style={{ bottom: '14px', left: '14px' }}
          >
            Explore
          </button>
        </div>
  <div className="aboutus-card-wrapper row-span-2 h-full overflow-hidden rounded-lg relative">
          <img src='/Aagman.jpg' alt='Aagaman' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Aagman</span>
          <button 
            onClick={handleAagamanClick} 
            className="explore-btn" 
            style={{ bottom: '14px', left: '14px' }}
          >
            Explore
          </button>
        </div>
        
  <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative">
          <img src='/Dandiya.jpg' alt='Dandiya' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '10px', top: '10px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Dandiya Mohatsav</span>
          <button 
            onClick={handleDandiyaClick} 
            className="explore-btn" 
            style={{ bottom: '10px', left: '10px', fontSize: '12px', padding: '6px 12px' }}
          >
            Explore
          </button>
        </div>
        
  <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative">
          <img src='/mysticalgathering.jpg' alt='Mystical Gathering' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Mystical Gathering</span>
          <button 
          onClick={handleMysticalGatheringClick} 
          className="explore-btn" 
          style={{ bottom: '14px', left: '14px', fontSize: '12px', padding: '6px 12px' }}
          >
          Explore
          </button>
          </div>
      </div>
    </section>
  );
}