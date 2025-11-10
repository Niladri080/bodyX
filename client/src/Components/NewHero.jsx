import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import Orb from "./Orb";

const NewHero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    // Immediate smooth animations on mount
    const timer = setTimeout(() => {
      runHeroAnimations();
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  const runHeroAnimations = () => {
    // Set initial states
    gsap.set(
      [
        ".hero-badge",
        ".hero-title",
        ".hero-subtitle",
        ".hero-description",
        ".hero-stats",
        ".hero-actions",
      ],
      {
        opacity: 0,
        y: 40,
      }
    );

    gsap.set(".hero-glow", { scale: 0, opacity: 0 });

    // Main timeline
    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
    });

    tl.to(".hero-glow", {
      scale: 1,
      opacity: 0.8,
      duration: 1.2,
      ease: "power2.out",
    })
      .to(
        ".hero-badge",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.8"
      )
      .to(
        ".hero-title",
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
        },
        "-=0.6"
      )
      .to(
        ".hero-subtitle",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.4"
      )
      .to(
        ".hero-description",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.3"
      )
      .to(
        ".hero-stats",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.3"
      )
      .to(
        ".hero-actions",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
        },
        "-=0.2"
      );
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden bg-black flex items-center pt-24"
      id="new-hero"
      style={{ contain: "layout paint" }}
    >
      {/* Orb Background */}
      <div className="absolute inset-0">
        <Orb
          hoverIntensity={0.7}
          rotateOnHover={true}
          hue={280}
          forceHoverState={false}
        />
      </div>

      {/* Ambient Glow Effect */}
      <div className="hero-glow absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2">
        <div className="w-full h-full rounded-full bg-purple-500/20 blur-[100px]"></div>
      </div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Status Badge */}
            <div className="hero-badge">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
                <div className="relative">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <span className="text-sm font-medium text-white/90 tracking-wide">
                  Next-Gen Fitness Platform
                </span>
              </div>
            </div>

            {/* Main Headlines */}
            <div className="space-y-6">
              <div className="hero-title">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.9]">
                  <span className="block bg-linear-to-r from-white via-purple-100 to-white bg-clip-text text-transparent">
                    ELEVATE
                  </span>
                  <span className="block text-white/90">YOUR</span>
                </h1>
              </div>

              <div className="hero-subtitle">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-200 tracking-tight">
                  FITNESS JOURNEY
                </h2>
              </div>
            </div>

            {/* Description */}
            <div className="hero-description">
              <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed max-w-2xl">
                Transform your body and mind with our revolutionary training
                system.
                <span className="text-white font-medium">
                  {" "}
                  AI-powered workouts
                </span>
                , real-time coaching, and a community of champions await you.
              </p>
            </div>
            {/* Action Buttons */}
            <div className="hero-actions flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/30 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  Start Free Trial
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>

              <button className="group flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-semibold text-lg rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-300">
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/50 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default NewHero;
