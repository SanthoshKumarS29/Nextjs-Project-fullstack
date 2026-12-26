"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }) {
    useEffect(() => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let lenis;
        let onTick;
        let onScroll;

        const stop = () => {
            if (!lenis) return;

            gsap.ticker.remove(onTick);
            lenis.off("scroll", onScroll);
            lenis.destroy();
            lenis = undefined;
        };

        const start = () => {
            if (motionPreference.matches || lenis) return;

            lenis = new Lenis({ autoRaf: false, anchors: true });
            onTick = (time) => lenis.raf(time * 1000);
            onScroll = () => ScrollTrigger.update();

            lenis.on("scroll", onScroll);
            gsap.ticker.add(onTick);
        };

        const onPreferenceChange = () => {
            if (motionPreference.matches) {
                stop();
            } else {
                start();
            }
        };

        start();
        motionPreference.addEventListener("change", onPreferenceChange);

        return () => {
            motionPreference.removeEventListener("change", onPreferenceChange);
            stop();
        };
    }, []);

    return children;
}
