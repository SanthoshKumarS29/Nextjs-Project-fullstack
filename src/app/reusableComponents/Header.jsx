"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Container from "../homePageComponent/components/Container";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
];

const serviceLinks = [
  { label: "Brand Identity", href: "/#service-brand-identity" },
  { label: "Web Design", href: "/#service-web-design" },
  { label: "Development", href: "/#service-development" },
  { label: "Digital Strategy", href: "/#service-digital-strategy" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_3px_-1px_rgba(0,0,0,0.1)]"
          : "bg-white"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-[16px] font-semibold text-[#000000] tracking-tight">
              Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14px] font-medium text-[#2c2c2c] hover:text-[#000000] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <div className="group relative py-5">
              <Link
                href="/#services"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#2c2c2c] hover:text-[#000000] transition-colors duration-200"
                aria-haspopup="true"
              >
                Services
                <svg className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 -translate-y-1 rounded-lg border border-[#e4e4e7] bg-white p-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {serviceLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block rounded-md px-3 py-2 text-[14px] text-[#2c2c2c] transition-colors hover:bg-[#f5f5f5] hover:text-black focus-visible:bg-[#f5f5f5] focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-3 py-1.5 text-[14px] leading-5 font-medium text-white transition-colors hover:bg-[#2c2c2c]">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-[#000000]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e4e4e7]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[14px] font-medium text-[#2c2c2c] hover:text-[#000000] transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div>
                <button
                  type="button"
                  className="flex w-full items-center justify-between text-left text-[14px] font-medium text-[#2c2c2c]"
                  aria-expanded={isMobileServicesOpen}
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                >
                  Services
                  <svg className={`h-4 w-4 transition-transform ${isMobileServicesOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {isMobileServicesOpen && (
                  <div className="mt-3 flex flex-col gap-3 border-l border-[#e4e4e7] pl-4">
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="text-[14px] text-[#575757] hover:text-black"
                        onClick={() => {
                          setIsMobileServicesOpen(false);
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2 text-[14px] leading-5 font-medium text-white transition-colors hover:bg-[#2c2c2c]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
