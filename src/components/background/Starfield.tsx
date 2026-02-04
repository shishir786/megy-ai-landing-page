"use client";

import { useEffect, useRef } from "react";

export function Starfield() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear existing stars if any (though usually empty on mount)
    container.innerHTML = "";

    const starCount = 200;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      const isBright = Math.random() > 0.9;
      const size = isBright
        ? Math.random() * 2 + 1
        : Math.random() * 1.5 + 0.5;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = 2 + Math.random() * 6;
      const delay = Math.random() * 5;
      const baseOpacity = isBright ? 0.8 : 0.3;

      star.className = "star star-twinkle";
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${x}%`;
      star.style.top = `${y}%`;
      star.style.opacity = baseOpacity.toString();
      star.style.setProperty("--duration", `${duration}s`);
      star.style.setProperty("--delay", `${delay}s`);

      if (isBright) {
        star.style.boxShadow = "0 0 5px white";
      }

      container.appendChild(star);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      id="starfield"
    />
  );
}
