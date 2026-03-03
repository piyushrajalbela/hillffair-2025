import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ParallaxScene.css";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxSection() {
  const containerRef = useRef(null);
  const backgroundRef = useRef(null);
  const foregroundRef = useRef(null);
  const foregroundTopRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ensure all layers start static
      gsap.set([foregroundRef.current, foregroundTopRef.current, headingRef.current], { yPercent: 0 });
      // Set background initial state with zoom
      gsap.set(backgroundRef.current, { yPercent: 0, scale: 1.2 });

      // Drive parallax only via ScrollTrigger progress (no timelines)
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1
          // Background zoom-out effect: starts at 120% scale and zooms out to 100%
          const bgScale = 1.2 - (0.2 * p);
          gsap.set(backgroundRef.current, { yPercent: 50 * p, scale: bgScale });
          gsap.set(headingRef.current, { yPercent: 80 * p }); // move heading downward on scroll
          // Foreground moves with normal scroll speed
          gsap.set(foregroundRef.current, { yPercent: 40 * p });
          // Foreground-top starts later to feel sequential
          const topP = Math.max(0, Math.min(1, (p - 0.35) / 0.65));
          gsap.set(foregroundTopRef.current, { yPercent: 40 * topP });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="parallax-container" ref={containerRef}>
      {/* Background layer covering the hero section */}
      <div className="parallax-layer background" ref={backgroundRef}>
        <img src="/bglayer.jpg" alt="Background Layer" />
      </div>

      {/* Heading text that will scroll beneath the foreground */}
      <div className="parallax-layer heading" ref={headingRef}>
        <div className="heading-block">
          <h1 className="parallax-title">HILL'FFAIR 2025</h1>
          <p className="parallax-subtitle">ASTITVA: ROOTS BEYOND MIRAGE</p>
        </div>
      </div>

      {/* Lower section layers */}
      <div className="parallax-layer foreground" ref={foregroundRef}>
        <img src="/layer-top.png" alt="Foreground Layer" />
      </div>

      <div className="parallax-layer foreground-top" ref={foregroundTopRef}>
        <img src="/layer-top1.png" alt="Foreground Layer 2" />
      </div>
    </section>
  );
}