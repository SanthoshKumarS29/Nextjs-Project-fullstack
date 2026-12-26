"use client";

import React from "react";
import Container from "../components/Container";

const features = [
  {
    anchor: "service-brand-identity",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.388 1.62a15.993 15.993 0 003.395-1.622m-1.622 3.395a15.994 15.994 0 00-3.395 1.622m-1.62-3.388a15.994 15.994 0 01-1.622-3.395m-3.388 1.62a15.993 15.993 0 00-3.395-1.622" />
      </svg>
    ),
    title: "Brand Identity",
    description: "We create distinctive brand identities that capture your essence and resonate with your audience.",
  },
  {
    anchor: "service-development",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: "Web Development",
    description: "We build fast, responsive, and scalable web applications using modern technologies and best practices.",
  },
  {
    anchor: "service-web-design",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "UI/UX Design",
    description: "We design intuitive and engaging user interfaces that provide exceptional user experiences across all devices.",
  },
  {
    anchor: "service-digital-strategy",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Digital Strategy",
    description: "We develop comprehensive digital strategies that align with your business goals and drive measurable results.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h5.25m-5.25 0V8.25m5.25 0v1.5" />
      </svg>
    ),
    title: "Content Creation",
    description: "We produce compelling content that tells your story, engages your audience, and supports your marketing objectives.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Analytics & SEO",
    description: "We implement analytics tracking and SEO strategies to improve visibility, measure performance, and drive growth.",
  },
];

export default function Features() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[14px] font-medium text-[#575757] uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-[#000000] leading-[1.15] tracking-tight">
            Everything you need to succeed online
          </h2>
          <p className="mt-6 text-[16px] lg:text-[18px] text-[#575757] leading-[1.6]">
            We offer a comprehensive suite of digital services designed to help
            your business thrive in the modern digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              id={feature.anchor}
              className="group scroll-mt-24 p-6 lg:p-8 rounded-lg bg-[#f5f5f5] hover:bg-white border border-transparent hover:border-[#e4e4e7] transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#000000] group-hover:bg-[#000000] group-hover:text-white transition-colors duration-300 mb-5">
                {feature.icon}
              </div>
              <h3 className="text-[18px] font-medium text-[#000000] mb-2">
                {feature.title}
              </h3>
              <p className="text-[14px] text-[#575757] leading-[1.6]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
