import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidEther from "../Components/LiquidEther";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Plans = () => {
  const plansRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from(".hero-title", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power2.out",
        delay: 0.5,
      });

      gsap.from(".hero-subtitle", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power2.out",
        delay: 0.8,
      });

      // Pricing cards animation - temporarily disabled for debugging
      // gsap.from(".plan-card", {
      //   scrollTrigger: {
      //     trigger: ".pricing-container",
      //     start: "top 80%",
      //   },
      //   opacity: 0,
      //   y: 60,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   ease: "power2.out",
      // });

      // Features animation
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-container",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, plansRef);

    return () => ctx.revert();
  }, []);

  const plans = [
    {
      name: "Starter",
      price: 99,
      popular: false,
      description: "Perfect for fitness beginners ready to start their journey",
      features: [
        "Access to basic workout library",
        "Basic nutrition guidance",
        "Progress tracking",
        "Mobile app access",
        "Community forum access",
        "Email support",
        "3 workout categories",
        "Basic meal plans",
      ],
    },
    {
      name: "Pro",
      price: 149,
      popular: true,
      description:
        "Ideal for serious fitness enthusiasts seeking advanced features",
      features: [
        "Everything in Starter",
        "AI-powered workout customization",
        "Advanced nutrition plans",
        "Video form corrections",
        "Priority support",
        "Live group sessions",
        "10+ workout categories",
        "Custom meal planning",
        "Body composition tracking",
        "Recovery optimization",
      ],
    },
    {
      name: "Elite",
      price: 199,
      popular: false,
      description: "Ultimate package for athletes and fitness professionals",
      features: [
        "Everything in Pro",
        "1-on-1 virtual coaching",
        "Unlimited custom workouts",
        "Advanced biometric integration",
        "24/7 priority support",
        "Exclusive masterclasses",
        "All workout categories",
        "Personalized supplement advice",
        "Competition preparation",
        "Advanced analytics dashboard",
        "Early access to new features",
        "White-label coaching tools",
      ],
    },
  ];

  const features = [
    {
      icon: "🎯",
      title: "AI-Powered Training",
      description:
        "Intelligent algorithms create personalized workouts based on your goals and progress.",
    },
    {
      icon: "📊",
      title: "Advanced Analytics",
      description:
        "Comprehensive tracking and insights into your performance and improvements.",
    },
    {
      icon: "🥗",
      title: "Smart Nutrition",
      description:
        "Customized meal plans and nutrition guidance tailored to your dietary needs.",
    },
    {
      icon: "📱",
      title: "Mobile Experience",
      description:
        "Access your workouts and track progress with our intuitive mobile app.",
    },
    {
      icon: "👥",
      title: "Community Support",
      description:
        "Connect with like-minded individuals and get motivated by our fitness community.",
    },
    {
      icon: "🏆",
      title: "Expert Coaching",
      description:
        "Learn from certified trainers through video content and live sessions.",
    },
  ];

  return (
    <div ref={plansRef} className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Section with LiquidEther Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* LiquidEther Background */}
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
            mouseForce={42}
            cursorSize={100}
            isViscous={true}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={true}
            autoDemo={true}
            autoSpeed={0.4}
            autoIntensity={2.0}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none z-10"></div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-20">
          <h1 className="hero-title text-6xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
            CHOOSE YOUR
            <span className="block bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              PLAN
            </span>
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            Transform your fitness journey with our premium plans designed for
            every level
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-950">
        <div className="pricing-container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose the perfect plan for your fitness goals. No hidden fees,
              cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="plan-card relative p-8 rounded-2xl border-2 border-white bg-gray-800 text-white flex flex-col h-full"
                style={{ minHeight: "400px" }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-5xl font-black text-white">
                      ₹{plan.price}
                    </span>
                    <span className="text-gray-300 text-lg">/month</span>
                  </div>
                  <p className="text-gray-200">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8 grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-white text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full py-4 bg-blue-500 text-white rounded-xl font-bold text-lg hover:bg-blue-600 mt-auto">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-3">
                Can I change my plan anytime?
              </h3>
              <p className="text-gray-400">
                Yes, you can upgrade or downgrade your plan at any time. Changes
                will be reflected in your next billing cycle.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-3">
                Is there a free trial?
              </h3>
              <p className="text-gray-400">
                We offer a 7-day free trial for all new users. No credit card
                required to get started.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-3">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-400">
                We accept all major credit cards, PayPal, and bank transfers for
                annual subscriptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-linear-to-br from-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Transform Your Body?
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Join thousands of members who have already transformed their lives
            with bodyX.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-gray-100 transition-colors duration-300">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold text-lg rounded-xl hover:bg-white hover:text-black transition-all duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Plans;
