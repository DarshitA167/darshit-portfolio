"use client";

import { ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Ensure GSAP ScrollTrigger is registered
    gsap.registerPlugin(ScrollTrigger);

    let scrollTriggerBound = false;

    // Drive Lenis RAF inside GSAP ticker for frame-locked rendering
    function update(time: number) {
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        lenis.raf(time * 1000);
        
        // Dynamically bind ScrollTrigger to Lenis scroll event once ready
        if (!scrollTriggerBound) {
          lenis.on("scroll", ScrollTrigger.update);
          scrollTriggerBound = true;
        }
      }
    }
    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
      }
    };
  }, []);

  return (
    <ReactLenis 
      root 
      ref={lenisRef}
      autoRaf={false}
      options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}
    >
      {children}
    </ReactLenis>
  );
}
