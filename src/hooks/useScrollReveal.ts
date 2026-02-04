"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // Trigger once
          }
        });
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before bottom
      }
    );

    // If the ref points to a container, observe its children with .reveal class
    const targets = element.querySelectorAll(".reveal, .fade-in");

    // Also observe the element itself if it has the class
    if (element.classList.contains("reveal") || element.classList.contains("fade-in")) {
        observer.observe(element);
    }

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
