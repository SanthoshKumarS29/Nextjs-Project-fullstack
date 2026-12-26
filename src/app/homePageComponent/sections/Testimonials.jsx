"use client";

import React from "react";
import Container from "../components/Container";

const testimonials = [
  {
    quote: "Working with this studio transformed our brand completely. Their attention to detail and creative vision exceeded all our expectations.",
    author: "Sarah Mitchell",
    role: "CEO, Bloom Botanical",
  },
  {
    quote: "The team delivered a website that not only looks stunning but performs exceptionally. Our conversion rate increased by 150%.",
    author: "James Chen",
    role: "Founder, Nexus Finance",
  },
  {
    quote: "Their strategic approach to design helped us connect with our audience in ways we never imagined. Truly a game-changer for our business.",
    author: "Emma Rodriguez",
    role: "Marketing Director, Vertex Tech",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-[#f5f5f5]">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[14px] font-medium text-[#575757] uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-[#000000] leading-[1.15] tracking-tight">
            What our clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-6 lg:p-8 bg-white rounded-[8px] border border-[#e4e4e7] hover:border-[#c0c0c0] transition-all duration-300"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-[#e4e4e7]">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote text */}
              <blockquote className="relative z-10 text-[16px] text-[#2c2c2c] leading-[1.7] mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#e4e4e7]">
                <div className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center text-[14px] font-medium text-[#575757]">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#000000]">
                    {testimonial.author}
                  </div>
                  <div className="text-[13px] text-[#575757]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
