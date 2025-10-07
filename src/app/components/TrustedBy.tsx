"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function TrustedBy() {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const slides = slider.children;
    const slideWidth = slides[0]?.clientWidth || 0;

    // Duplicate slides for seamless loop
    const cloneSlides = () => {
      const fragment = document.createDocumentFragment();
      Array.from(slides).forEach((slide) => {
        const clone = slide.cloneNode(true) as HTMLElement;
        fragment.appendChild(clone);
      });
      slider.appendChild(fragment);
    };

    cloneSlides();

    // Animate
    const totalWidth = slideWidth * slides.length;
    gsap.to(slider, {
      x: -totalWidth,
      duration: 30,
      ease: "none",
      repeat: -1,
    });

    return () => {
      gsap.killTweensOf(slider);
    };
  }, []);

  return (
    <section className="py-24 overflow-hidden bg-black/[0.02]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight mb-12">
          Trusted by the visionaries
        </h2>
      </div>
      <div className="relative">
        <div ref={sliderRef} className="flex gap-8 will-change-transform">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 h-64 bg-black/5 rounded-lg flex items-center justify-center text-black/30"
            >
              Client {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

