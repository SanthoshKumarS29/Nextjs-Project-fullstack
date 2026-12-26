"use client";

import React from "react";
import Container from "../components/Container";
import Button from "../components/Button";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f5f5f5]/50 to-transparent pointer-events-none" />

      <Container>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-[#f5f5f5] border border-[#e4e4e7]">
            <span className="w-2 h-2 rounded-full bg-[#000000] animate-pulse" />
            <span className="text-[14px] font-medium text-[#2c2c2c]">
              Available for new projects
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[40px] sm:text-[56px] lg:text-[72px] font-normal text-[#000000] leading-[1.1] tracking-tight mb-6">
            We design and build
            <br />
            <span className="text-[#2c2c2c]">digital experiences</span>
          </h1>

          {/* Subheadline */}
          <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal text-[#575757] leading-[1.6] max-w-2xl mx-auto mb-10">
            A creative studio specializing in brand identity, web design, and
            development. We help businesses stand out in the digital landscape.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="md" className="w-full sm:w-auto min-w-[160px]">
              View our work
            </Button>
            <Button variant="outline" size="md" className="w-full sm:w-auto min-w-[160px]">
              Get in touch
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 pt-10 border-t border-[#e4e4e7]">
            {[
              { value: "150+", label: "Projects completed" },
              { value: "50+", label: "Happy clients" },
              { value: "8+", label: "Years experience" },
              { value: "15+", label: "Design awards" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-[28px] sm:text-[32px] font-normal text-[#000000] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[14px] text-[#575757] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
