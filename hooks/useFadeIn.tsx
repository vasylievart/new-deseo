"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FadeInProps {
    children: React.ReactNode;
    stagger?: number;
    x?: number;
    y?: number;
    duration?: number;
    trigger?: boolean;
    start?: string;
    end?: string;
    scrub?: boolean;
    markers?: boolean;
}

export default function FadeIn({
   children,
   stagger = 0.1,
   x = 0,
   y = 0,
   duration = 1,
    trigger = true,
    start = "top 80%",
    end = "bottom 20%",
    scrub = false,
    markers = false,
   }: FadeInProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!containerRef.current) return;

            gsap.from(containerRef.current.children, {
                opacity: 0,
                x,
                y,
                stagger,
                duration,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start,
                    end,
                    scrub,
                    markers,
                    toggleActions: trigger ? "play none none none" : "restart pause resume reset",
                },
            });
    }, []);

    return <div ref={containerRef}>{children}</div>;
}
