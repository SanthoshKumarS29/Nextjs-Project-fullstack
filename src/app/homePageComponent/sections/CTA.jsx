"use client";

import React from "react";
import Container from "../components/Container";
import Button from "../components/Button";

export default function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="relative overflow-hidden rounded-[8px] bg-[#000000] p-8 lg:p-16">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-white leading-[1.15] tracking-tight mb-6">
              Ready to start your next project?
            </h2>
            <p className="text-[16px] lg:text-[18px] text-white/70 leading-[1.6] mb-10">
              Let&apos;s collaborate to bring your vision to life. We&apos;re ready to help
              you create something extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="ctaPrimary"
                size="md"
                className="w-full sm:w-auto min-w-[180px]"
              >
                Start a project
              </Button>
              <Button
                variant="outline"
                size="md"
                className="w-full sm:w-auto min-w-[180px] border-white/30 text-white hover:bg-white/10"
              >
                Schedule a call
              </Button>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-16 pt-16 border-t border-[#e4e4e7]">
          <p className="text-center text-[14px] text-[#575757] mb-8">
            Trusted by leading companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-50">
            {["Company A", "Company B", "Company C", "Company D", "Company E"].map(
              (company, index) => (
                <div
                  key={index}
                  className="text-[16px] font-medium text-[#828282] tracking-tight"
                >
                  {company}
                </div>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
