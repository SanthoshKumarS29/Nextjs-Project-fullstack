"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function LandingPageMotion({ children }) {
    const root = useRef(null);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const heroItems = root.current.querySelectorAll("[data-hero-item]");
        if (heroItems.length) {
            gsap.fromTo(
                heroItems,
                { autoAlpha: 0, y: 22 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "all",
                },
            );
        }

        const hero = root.current.querySelector(".lp-hero");
        const heroArtwork = root.current.querySelector(".lp-brand-art");
        if (hero && heroArtwork) {
            gsap.to(heroArtwork, {
                yPercent: -7,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });
        }

        root.current.querySelectorAll("[data-reveal]").forEach((element) => {
            gsap.fromTo(
                element,
                { autoAlpha: 0, y: 24 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7,
                    ease: "power2.out",
                    clearProps: "all",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        toggleActions: "play none none reverse",
                    },
                },
            );
        });

        root.current.querySelectorAll("[data-reveal-group]").forEach((group) => {
            const items = group.querySelectorAll("[data-reveal-item]");
            if (!items.length) return;

            gsap.fromTo(
                items,
                { autoAlpha: 0, y: 22 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power2.out",
                    clearProps: "all",
                    scrollTrigger: {
                        trigger: group,
                        start: "top 84%",
                        toggleActions: "play none none reverse",
                    },
                },
            );
        });

        ScrollTrigger.refresh();
    }, { scope: root });

    return <div ref={root}>{children}</div>;
}
