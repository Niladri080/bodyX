import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import DarkVeil from "./DarkVeil";

gsap.registerPlugin(ScrollTrigger);

const Why = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const pointsRef = useRef(null);

  const whyPoints = [
    {
      number: "01",
      title: "AI-Powered Personalization",
      description:
        "Advanced algorithms analyze your progress, preferences, and goals to create truly personalized workout and nutrition plans that evolve with you.",
      icon: "",
    },
    {
      number: "02",
      title: "Real-Time Form Correction",
      description:
        "Computer vision technology provides instant feedback on your form, ensuring maximum efficiency and preventing injuries during every exercise.",
      icon: "",
    },
    {
      number: "03",
      title: "Elite Training Methods",
      description:
        "Access proven training methodologies used by professional athletes, adapted for your fitness level and integrated into your daily routine.",
      icon: "",
    },
    {
      number: "04",
      title: "Comprehensive Progress Tracking",
      description:
        "Detailed analytics track every metric that matters - strength gains, endurance improvements, body composition changes, and performance benchmarks.",
      icon: "",
    },
    {
      number: "05",
      title: "Expert Guidance at Scale",
      description:
        "Connect with certified trainers and nutritionists at affordable rates, making professional fitness guidance accessible to everyone.",
      icon: "",
    },
    {
      number: "06",
      title: "Holistic Wellness Approach",
      description:
        "Beyond workouts - integrate recovery protocols, sleep optimization, stress management, and mental wellness into your fitness journey.",
      icon: "",
    },
  ];

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate title
      tl.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Animate points with stagger
      tl.from(
        ".why-point",
        {
          y: 80,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
        },
        "-=0.5"
      );

      // Animate decorative elements
      tl.from(
        ".why-line",
        {
          scaleX: 0,
          duration: 1.2,
          ease: "power2.inOut",
        },
        "-=1"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-black text-white py-20 lg:py-32 overflow-hidden"
      id="why"
    >
      {/* DarkVeil background container (600px tall) */}
      <div
        style={{
          width: "100%",
          height: "600px",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <DarkVeil />
      </div>

      {/* Background Elements */}
      <div
        className="absolute top-20 left-10 w-96 h-96 bg-white/2 rounded-full filter blur-[100px] opacity-50"
        style={{ zIndex: 1 }}
      ></div>
      <div
        className="absolute bottom-32 right-16 w-80 h-80 bg-white/3 rounded-full filter blur-[120px] opacity-40"
        style={{ zIndex: 1 }}
      ></div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20 lg:mb-32">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full mb-8">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/70 font-semibold">
              Why Choose bodyX
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.9] mb-8">
            TRANSFORM YOUR
            <br />
            <span className="text-white/80">FITNESS JOURNEY</span>
          </h2>

          <div className="w-20 h-0.5 bg-white/30 mx-auto mb-8 why-line origin-left"></div>

          <p className="text-xl lg:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed">
            Experience the future of fitness with cutting-edge technology,
            personalized guidance, and proven methodologies designed for lasting
            results.
          </p>
        </div>

        {/* Points Grid */}
        <div
          ref={pointsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {whyPoints.map((point, index) => (
            <div key={index} className="why-point group relative">
              {/* Card */}
              <div className="relative p-8 lg:p-10 bg-white/2 backdrop-blur-sm border border-white/10 rounded-2xl h-full transition-all duration-500 hover:bg-white/4 hover:border-white/20 hover:transform hover:scale-[1.02]">
                {/* Number */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-6xl font-black text-white/10 group-hover:text-white/20 transition-colors duration-300">
                    {point.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-4 group-hover:text-white/90 transition-colors duration-300">
                  {point.title}
                </h3>

                <p className="text-white/60 leading-relaxed text-lg group-hover:text-white/70 transition-colors duration-300">
                  {point.description}
                </p>

                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-white/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 lg:mt-32">
          <div className="space-y-6">
            <h3 className="text-3xl lg:text-4xl font-bold tracking-tight">
              Ready to Experience the Difference?
            </h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Join thousands who have already transformed their lives with bodyX
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <a
                href="#plans"
                className="group relative px-12 py-5 bg-white text-black text-sm font-bold tracking-[0.15em] uppercase overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 rounded-sm"
              >
                <span className="relative z-10">Start Your Journey</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </a>

              <a
                href="#features"
                className="group flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300"
              >
                <span className="text-sm uppercase tracking-[0.15em] font-medium">
                  Explore Features
                </span>
                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white group-hover:bg-white/5 transition-all duration-300">
                  <svg
                    className="w-4 h-4"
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

export default Why;
