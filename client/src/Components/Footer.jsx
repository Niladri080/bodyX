import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "AI Workouts", href: "#ai-workouts" },
      { name: "Form Correction", href: "#form-correction" },
      { name: "Progress Tracking", href: "#progress" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Why bodyX", href: "#why" },
      { name: "Careers", href: "#careers" },
      { name: "Press", href: "#press" },
      { name: "Blog", href: "#blog" },
    ],
    support: [
      { name: "Help Center", href: "#help" },
      { name: "Contact Us", href: "#contact" },
      { name: "Live Chat", href: "#chat" },
      { name: "Documentation", href: "#docs" },
      { name: "API", href: "#api" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
    ],
  };

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com/bodyx",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.328-1.297L3.762 14.33c-.49-.49-.49-1.297 0-1.787s1.297-.49 1.787 0l1.359 1.359c.49.49 1.297.49 1.787 0s.49-1.297 0-1.787L7.336 10.756c-.49-.49-.49-1.297 0-1.787s1.297-.49 1.787 0l1.359 1.359c.49.49 1.297.49 1.787 0s.49-1.297 0-1.787L10.91 7.182c-.49-.49-.49-1.297 0-1.787s1.297-.49 1.787 0l1.359 1.359c.49.49 1.297.49 1.787 0s.49-1.297 0-1.787L14.484 3.608c-.49-.49-.49-1.297 0-1.787s1.297-.49 1.787 0l1.359 1.359c.49.49 1.297.49 1.787 0s.49-1.297 0-1.787L18.058.034c-.49-.49-.49-1.297 0-1.787s1.297-.49 1.787 0l1.359 1.359c.49.49.49 1.297 0 1.787s-1.297.49-1.787 0L18.058 2.752c-.49-.49-1.297-.49-1.787 0s-.49 1.297 0 1.787l1.359 1.359c.49.49.49 1.297 0 1.787s-1.297.49-1.787 0L14.484 6.326c-.49-.49-1.297-.49-1.787 0s-.49 1.297 0 1.787l1.359 1.359c.49.49.49 1.297 0 1.787s-1.297.49-1.787 0L10.91 9.9c-.49-.49-1.297-.49-1.787 0s-.49 1.297 0 1.787l1.359 1.359c.49.49.49 1.297 0 1.787s-1.297.49-1.787 0L7.336 12.474c-.49-.49-1.297-.49-1.787 0s-.49 1.297 0 1.787l1.359 1.359c.49.49.49 1.297 0 1.787s-1.297.49-1.787 0z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://twitter.com/bodyx",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com/bodyx",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/bodyx",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-black text-white border-t border-white/10">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/2 rounded-full filter blur-[100px] opacity-30"></div>
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-white/2 rounded-full filter blur-[120px] opacity-20"></div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl lg:text-4xl font-black tracking-tight mb-3">
                  body<span className="text-white/60">X</span>
                </h3>
                <p className="text-white/60 text-base leading-relaxed max-w-md">
                  Transform your fitness journey with AI-powered workouts,
                  real-time form correction, and personalized training programs
                  designed for lasting results.
                </p>
              </div>

              {/* Newsletter Signup */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3 tracking-tight">
                  Stay Updated
                </h4>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors duration-300 text-sm"
                  />
                  <button className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors duration-300 whitespace-nowrap text-sm">
                    Subscribe
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold mb-3 tracking-tight">
                  Follow Us
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-12 h-12 bg-white/5 border border-white/20 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {/* Product */}
                <div>
                  <h4 className="text-base font-semibold mb-4 tracking-tight">
                    Product
                  </h4>
                  <ul className="space-y-2">
                    {footerLinks.product.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h4 className="text-base font-semibold mb-4 tracking-tight">
                    Company
                  </h4>
                  <ul className="space-y-2">
                    {footerLinks.company.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h4 className="text-base font-semibold mb-4 tracking-tight">
                    Support
                  </h4>
                  <ul className="space-y-2">
                    {footerLinks.support.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal */}
                <div>
                  <h4 className="text-base font-semibold mb-4 tracking-tight">
                    Legal
                  </h4>
                  <ul className="space-y-2">
                    {footerLinks.legal.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-6">
              <p className="text-white/40 text-sm">
                © {currentYear} bodyX. All rights reserved.
              </p>
              <div className="hidden md:flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-white/40 text-xs">
                  All systems operational
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-6">
              <a
                href="#privacy"
                className="text-white/40 hover:text-white/60 transition-colors duration-300 text-sm"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="text-white/40 hover:text-white/60 transition-colors duration-300 text-sm"
              >
                Terms
              </a>
              <a
                href="#cookies"
                className="text-white/40 hover:text-white/60 transition-colors duration-300 text-sm"
              >
                Cookies
              </a>
              <a
                href="#sitemap"
                className="text-white/40 hover:text-white/60 transition-colors duration-300 text-sm"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
