import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import Orb from "./Orb";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    // Run animation immediately on mount to avoid scroll interference
    const timer = setTimeout(() => {
      runHeroAnimation();
    }, 100); // Small delay to ensure DOM is ready

    return () => clearTimeout(timer);
  }, []);

  const runHeroAnimation = () => {
    // Ultra-lightweight animation for scroll performance
    gsap.set(
      ["#elite", "#transform", "#your-body", ".hero-text", ".hero-cta"],
      {
        opacity: 0,
        y: 30,
      }
    );

    gsap.set(".hero-line", { width: 0 });

    const tl = gsap.timeline({
      defaults: { ease: "power1.out" }, // Lighter easing
    });

    tl.to("#elite", {
      opacity: 1,
      y: 0,
      duration: 0.6,
    })
      .to(
        "#transform",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.4"
      )
      .to(
        "#your-body",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=0.4"
      )
      .to(
        ".hero-text",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=0.3"
      )
      .to(
        ".hero-line",
        {
          width: "4rem",
          duration: 0.6,
          ease: "power1.inOut",
        },
        "-=0.4"
      )
      .to(
        ".hero-cta",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.3"
      );
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      id="hero"
      style={{ contain: "layout paint", willChange: "auto" }}
    >
      {/* Orb Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        />
      </div>

      {/* Subtle overlay for text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.3), rgba(0,0,0,0.7) 80%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="text-left w-full max-w-7xl px-8 lg:px-16">
          {/* Top Badge */}
          <div className="mb-12 inline-flex items-center gap-3 px-6 py-3 bg-black/20 backdrop-blur-sm border border-white/10 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span
              id="elite"
              className="text-xs uppercase tracking-[0.25em] text-white/80 font-semibold"
            >
              Elite Training Platform
            </span>
          </div>

          {/* Main Text */}
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1
                  id="transform"
                  className="text-7xl md:text-8xl xl:text-[12rem] font-black tracking-tighter leading-[0.8] text-white drop-shadow-2xl"
                >
                  TRANSFORM
                </h1>

                <div className="flex items-center gap-6">
                  <div className="h-1 w-16 bg-linear-to-r from-white to-white/50 hero-line rounded-full"></div>
                  <h2
                    id="your-body"
                    className="text-5xl md:text-6xl xl:text-8xl font-bold tracking-tight text-white/95 drop-shadow-lg"
                  >
                    YOUR BODY
                  </h2>
                </div>
              </div>

              <p className="hero-text text-xl md:text-2xl text-white/80 font-light max-w-3xl leading-relaxed drop-shadow-md">
                Experience elite fitness reimagined. Join{" "}
                <span className="font-semibold text-white bg-linear-to-r from-white to-white/90 bg-clip-text">
                  bodyX
                </span>{" "}
                and unlock your ultimate potential through cutting-edge training
                methodologies.
              </p>
            </div>

            {/* Enhanced CTA Section */}
            <div className="flex flex-col sm:flex-row items-start gap-6 pt-6">
              <a
                href="#plans"
                className="hero-cta group relative px-12 py-5 bg-white text-black text-sm font-bold tracking-[0.15em] uppercase overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/30 hover:scale-105 transform"
              >
                <span className="relative z-10">Start Your Journey</span>
                <div className="absolute inset-0 bg-linear-to-r from-white to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>

              <a
                href="#about"
                className="hero-cta group flex items-center gap-4 text-white/80 hover:text-white transition-all duration-300 hover:scale-105 transform"
              >
                <span className="text-sm uppercase tracking-[0.15em] font-medium">
                  Explore More
                </span>
                <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-300 group-hover:rotate-90">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
