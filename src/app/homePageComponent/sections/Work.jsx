"use client";

import React from "react";
import Container from "../components/Container";
import Button from "../components/Button";

const projects = [
  {
    id: 1,
    title: "Nexus Finance",
    category: "Web Design & Development",
    description: "A modern fintech platform with intuitive user experience and seamless transactions.",
    color: "#1a1a2e",
  },
  {
    id: 2,
    title: "Aura Wellness",
    category: "Brand Identity",
    description: "Complete brand redesign for a holistic wellness company, including logo and visual system.",
    color: "#e8d5b7",
  },
  {
    id: 3,
    title: "Vertex Tech",
    category: "Web Development",
    description: "A cutting-edge SaaS platform with real-time analytics and team collaboration features.",
    color: "#0f3460",
  },
  {
    id: 4,
    title: "Bloom Botanical",
    category: "E-commerce",
    description: "A beautiful online store for a boutique plant shop with seamless checkout experience.",
    color: "#4a7c59",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-20 lg:py-32 bg-[#f5f5f5]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-[14px] font-medium text-[#575757] uppercase tracking-wider mb-4">
              Selected Work
            </span>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-[#000000] leading-[1.15] tracking-tight">
              Projects that define our craft
            </h2>
          </div>
          <Button variant="outline" size="md" className="self-start lg:self-auto">
            View all projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative bg-white rounded-[8px] overflow-hidden border border-[#e4e4e7] hover:border-[#c0c0c0] transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div
                className="relative aspect-[16/10] overflow-hidden"
                style={{ backgroundColor: project.color }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/60 text-[14px] font-medium">
                    Project Preview
                  </span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-[13px] font-medium text-[#575757] uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-[20px] font-medium text-[#000000] mt-2 mb-2 group-hover:text-[#2c2c2c] transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-[14px] text-[#575757] leading-[1.6]">
                  {project.description}
                </p>
              </div>

              {/* Arrow link */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
                <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
