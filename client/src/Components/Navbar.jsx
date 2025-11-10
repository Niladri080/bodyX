import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  useGSAP(() => {
    gsap.set("header", {
      backgroundColor: "rgba(0,0,0,0)",
      backdropFilter: "blur(0px)",
    });
    ScrollTrigger.create({
      trigger: "#hero", // start reacting after hero begins to scroll out
      start: "top top", // when bottom of hero nears top
      end: "+=1", // short range just to toggle
      onEnter: () => {
        gsap.to("header", {
          backgroundColor: "rgba(0,0,0,0.9)",
          duration: 0.3,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to("header", {
          backgroundColor: "rgba(0,0,0,0)",
          duration: 0.3,
          ease: "power2.out",
        });
      },
    });
  }, []);
  return (
    <header className="fixed top-0 left-0 w-full z-50 will-change-transform">
      <nav className="border-b border-white/5 select-none">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 contain-layout">
          <div className="flex items-center justify-between h-20">
            {/* Brand - Minimal */}
            <div className="flex items-center gap-2">
              <a
                href="#"
                className="text-2xl md:text-3xl bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bold tracking-tighter font-bold"
              >
                body<span className="text-white">X</span>
              </a>
            </div>

            {/* Desktop links - Clean & Sporty */}
            <div className="hidden md:flex md:items-center md:gap-10">
              <a
                onClick={() => {
                  navigate("/");
                }}
                className={`text-base font-medium hover:text-white transition-colors duration-200 uppercase tracking-wide ${
                  location.pathname === "/" ? "text-white" : "text-white/70"
                }`}
              >
                Home
              </a>
              <a
                onClick={() => {
                  navigate("/about");
                }}
                className={`text-base font-medium hover:text-white transition-colors duration-200 uppercase tracking-wide ${
                  location.pathname === "/about"
                    ? "text-white"
                    : "text-white/70"
                }`}
              >
                About
              </a>
              <a
                onClick={() => {
                  navigate("/plans");
                }}
                className={`text-base font-medium hover:text-white transition-colors duration-200 uppercase tracking-wide ${
                  location.pathname === "/plans"
                    ? "text-white"
                    : "text-white/70"
                }`}
              >
                Plans
              </a>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden md:block">
                <a
                  href="#login"
                  className="px-8 py-3 bg-white text-black text-base font-bold rounded-sm hover:bg-gray-200 transition-colors duration-200 uppercase tracking-wider"
                >
                  Sign In
                </a>
              </div>
              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setOpen(!open)}
                  aria-controls="mobile-menu"
                  aria-expanded={open}
                  className="inline-flex items-center justify-center p-2 text-white hover:text-white/70 focus:outline-none transition-colors duration-200"
                >
                  <span className="sr-only">Open menu</span>
                  {open ? (
                    <svg
                      className="h-7 w-7"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-7 w-7"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="md:hidden border-t border-white/5">
            <div className="px-6 py-5 space-y-4">
              <a
                href="#home"
                className="block text-base font-medium text-white/70 hover:text-white transition-colors duration-200 uppercase tracking-wide"
              >
                Home
              </a>
              <a
                href="#about"
                className="block text-base font-medium text-white/70 hover:text-white transition-colors duration-200 uppercase tracking-wide"
              >
                About
              </a>
              <a
                href="#plans"
                className="block text-base font-medium text-white/70 hover:text-white transition-colors duration-200 uppercase tracking-wide"
              >
                Plans
              </a>
              <div className="pt-4 border-t border-white/5">
                <a
                  href="#login"
                  className="block w-full text-center px-6 py-3 bg-white text-black text-base font-bold rounded-sm hover:bg-gray-200 transition-colors duration-200 uppercase tracking-wider"
                >
                  Login
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
