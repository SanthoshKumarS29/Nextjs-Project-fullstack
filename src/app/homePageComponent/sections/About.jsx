"use client";

import React from "react";
import Container from "../components/Container";
import Button from "../components/Button";

const values = [
  {
    title: "Craftsmanship",
    description: "We believe in the power of meticulous attention to detail and uncompromising quality.",
  },
  {
    title: "Collaboration",
    description: "We work closely with our clients, treating their goals as our own and celebrating shared success.",
  },
  {
    title: "Innovation",
    description: "We stay ahead of the curve, embracing new technologies and creative approaches to solve problems.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left column - Main content */}
          <div>
            <span className="inline-block text-[14px] font-medium text-[#575757] uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-[#000000] leading-[1.15] tracking-tight mb-6">
              A studio built on passion and precision
            </h2>
            <div className="space-y-4 text-[16px] text-[#575757] leading-[1.7]">
              <p>
                Founded in 2016, we started with a simple belief: great design
                has the power to transform businesses. What began as a small
                team of designers has grown into a full-service digital studio.
              </p>
              <p>
                Today, we work with ambitious brands around the world, helping
                them tell their stories through thoughtful design and innovative
                technology. Our approach combines strategic thinking with
                creative execution.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary" size="md">
                Work with us
              </Button>
              <Button variant="outline" size="md">
                View our process
              </Button>
            </div>
          </div>

          {/* Right column - Values and Stats */}
          <div className="lg:sticky lg:top-32">
            <h3 className="text-[20px] font-medium text-[#000000] mb-6">
              Our values
            </h3>
            <div className="space-y-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-5 rounded-[8px] bg-[#f5f5f5] hover:bg-white border border-transparent hover:border-[#e4e4e7] transition-all duration-300"
                >
                  <h4 className="text-[16px] font-medium text-[#000000] mb-2">
                    {value.title}
                  </h4>
                  <p className="text-[14px] text-[#575757] leading-[1.6]">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Team preview */}
            <div className="mt-8 p-6 rounded-[8px] bg-[#000000] text-white">
              <h4 className="text-[16px] font-medium mb-2">Join our team</h4>
              <p className="text-[14px] text-white/70 leading-[1.6] mb-4">
                We&apos;re always looking for talented individuals who share our passion for great design.
              </p>
              <a
                href="#"
                className="inline-flex items-center text-[14px] font-medium text-white hover:text-white/80 transition-colors"
              >
                View open positions
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
