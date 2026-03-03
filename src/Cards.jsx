import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import "./Cards.css";

gsap.registerPlugin(CustomEase);

function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    CustomEase.create("hop", "0.75,0,0.2,1");

    const introCards = containerRef.current.querySelectorAll(".intro-cards .card");
    const outroCards = containerRef.current.querySelectorAll(".outro-cards .card");
    const introCardsCount = introCards.length;
    const radius = window.innerWidth < 1000 ? 150 : 225;

    // set intro cards positions
    introCards.forEach((card, i) => {
      const angle = (i / introCardsCount) * Math.PI * 2 - Math.PI / 2;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);

      gsap.set(card, {
        x,
        y,
        rotation: (angle * 180) / Math.PI + 90,
        transformOrigin: "center center",
        scale: 0,
      });
    });

    // outro cards setup
    const firstIntroCardAngle = (0 / introCardsCount) * Math.PI * 2 - Math.PI / 2;
    const firstIntroCardX = radius * Math.cos(firstIntroCardAngle);
    const firstIntroCardY = radius * Math.sin(firstIntroCardAngle);

    outroCards.forEach((card, index) => {
      gsap.set(card, {
        x: firstIntroCardX,
        y: firstIntroCardY,
        rotation: (firstIntroCardAngle * 180) / Math.PI + 90,
        rotationY: index === 0 ? 0 : 180,
        transformOrigin: "center center",
        zIndex: 5 - index,
        opacity: 0,
      });
    });

    // timeline animation
    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(introCards, {
      scale: 1,
      duration: 1,
      stagger: 0.1,
      ease: "hop",
      onComplete: () => {
        gsap.set(outroCards, { opacity: 1 });
        gsap.set(outroCards[0], { scale: 1, rotation: 0 });
        gsap.set(outroCards[1], { scale: 0.1, rotation: -90 });
        gsap.set(outroCards[2], { scale: 0.1, rotation: -45 });
        gsap.set(outroCards[3], { scale: 0.1, rotation: 90 });
        gsap.set(outroCards[4], { scale: 0.1, rotation: 45 });
      },
    });

    tl.to(introCards, {
      scale: 0,
      duration: 1,
      stagger: 0.1,
      ease: "hop",
    })
      .to(
        outroCards,
        {
          y: window.innerWidth < 1000 ? 0 : -125,
          duration: 1.5,
          ease: "hop",
        },
        "-=0.25"
      )
      .to(
        outroCards[0],
        {
          rotationY: 180,
          duration: 1.5,
          ease: "hop",
        },
        "<"
      )
      .to(
        outroCards,
        {
          x: (index) => {
            const viewportWidth = window.innerWidth;
            // Use layout width ignoring transform scale for consistent sizing
            const cardWidth = outroCards[0].clientWidth || outroCards[0].getBoundingClientRect().width;
            // Reduce side padding to allow more space for gaps
            const padding = viewportWidth < 1000 ? 8 : 16;
            const available = viewportWidth - padding * 2;
            const count = outroCards.length;

            // Desired gap between cards (increase further)
            const desiredGap = viewportWidth < 1000 ? 80 : 144;

            // Max step that fits without overflow: (count-1)*step + cardWidth <= available
            const maxStepThatFits = (available - cardWidth) / (count - 1);
            // Requested step based on desired gap
            const desiredStep = cardWidth + desiredGap;
            // Final step is capped to avoid overlap and fit the row
            const step = Math.max(cardWidth, Math.min(desiredStep, maxStepThatFits));

            // Center symmetrically around 0: positions = (i - (count-1)/2) * step
            const centeredIndex = index - (count - 1) / 2;
            return centeredIndex * step;
          },
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "hop",
        },
        "<"
      );
  }, []);

  return (
    <div className="cards-container" ref={containerRef}>
      <div className="intro-cards">
        <div className="card"><img src="/cards.jpg" alt="intro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="intro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="intro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="intro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="intro card" /></div>
      </div>

      <div className="outro-cards">
        <div className="card"><img src="/cards.jpg" alt="outro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="outro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="outro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="outro card" /></div>
        <div className="card"><img src="/cards.jpg" alt="outro card" /></div>
      </div>
    </div>
  );
}

export default Hero;
