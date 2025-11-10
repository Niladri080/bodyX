import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidEther from "../Components/LiquidEther";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero section elements
      gsap.from(".about-hero-title", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power2.out",
        delay: 0.3,
      });

      gsap.from(".about-hero-subtitle", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.6,
      });

      gsap.from(".about-hero-description", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.9,
      });

      // Animate stats on scroll
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
      });

      // Animate mission cards
      gsap.from(".mission-card", {
        scrollTrigger: {
          trigger: ".mission-section",
          start: "top 70%",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out",
      });

      // Animate team section
      gsap.from(".team-title", {
        scrollTrigger: {
          trigger: ".team-section",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.from(".team-member", {
        scrollTrigger: {
          trigger: ".team-section",
          start: "top 70%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.3,
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const teamMembers = [
    {
      name: "Niladri Mandal",
      role: "CEO & Developer",
      image: "/me.jpeg",
      bio: "Full Stack Developer with a passion for fitness and technology.",
    },
  ];

  const missionPoints = [
    {
      icon: "🎯",
      title: "Precision Training",
      description:
        "AI-powered workouts tailored to your unique physiology and goals.",
    },
    {
      icon: "🚀",
      title: "Innovation First",
      description:
        "Cutting-edge technology meets proven fitness science for optimal results.",
    },
    {
      icon: "🤝",
      title: "Community Driven",
      description:
        "Building a global network of fitness enthusiasts supporting each other.",
    },
    {
      icon: "📈",
      title: "Measurable Progress",
      description:
        "Real-time analytics and insights to track your transformation journey.",
    },
  ];

  return (
    <div ref={aboutRef} className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section with LiquidEther Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* LiquidEther Background */}
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
            mouseForce={42}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={true}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        {/* Dark overlay for text readability - with pointer events none */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none z-10"></div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 lg:px-8 max-w-4xl mx-auto pt-20">
          <h1 className="about-hero-title text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
            ABOUT
            <span className="block bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              bodyX
            </span>
          </h1>

          <h2 className="about-hero-subtitle text-2xl md:text-3xl lg:text-4xl font-bold text-white/90 mb-8">
            Redefining Fitness Through Innovation
          </h2>

          <p className="about-hero-description text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            We're not just another fitness platform. bodyX represents the future
            of personalized training, where cutting-edge AI meets proven
            exercise science to unlock your ultimate potential.
          </p>
        </div>
      </section>
      {/* Mission Section */}
      <section className="mission-section py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              To democratize elite-level fitness training through intelligent
              technology, making world-class coaching accessible to everyone,
              everywhere.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {missionPoints.map((point, index) => (
              <div
                key={index}
                className="mission-card text-center p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl"
              >
                <div className="text-5xl mb-4">{point.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {point.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="team-title text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              World-class experts in fitness, technology, and human performance
              working together to transform your fitness journey.
            </p>
          </div>

          <div className="flex justify-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member group w-full max-w-sm">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div
                      className="w-24 h-24 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                      style={{ display: "none" }}
                    >
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <div className="text-purple-400 font-semibold mb-4">
                    {member.role}
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-linear-to-br from-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Transform Your Fitness?
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Join thousands of members who've already discovered the future of
            fitness training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-gray-100 transition-colors duration-300">
              Start Your Journey
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold text-lg rounded-xl hover:bg-white hover:text-black transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
