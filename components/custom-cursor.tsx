"use client";

import { useEffect, useRef } from "react";

const interactiveSelector =
  "a, button, input, textarea, select, label, [role='button'], [data-cursor='interactive']";

export function CustomCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!finePointer.matches) return;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let animationFrame = 0;

    const followPointer = () => {
      const deltaX = targetX - ringX;
      const deltaY = targetY - ringY;
      ringX += deltaX * 0.2;
      ringY += deltaY * 0.2;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      if (Math.abs(deltaX) > 0.1 || Math.abs(deltaY) > 0.1) {
        animationFrame = window.requestAnimationFrame(followPointer);
      } else {
        animationFrame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      root.classList.add("custom-cursor-active");
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.left = `${targetX}px`;
      dot.style.top = `${targetY}px`;

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(followPointer);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      const isInteractive =
        target instanceof Element && target.closest(interactiveSelector);
      root.classList.toggle("custom-cursor-hover", Boolean(isInteractive));
    };

    const handlePointerLeave = () => {
      root.classList.remove("custom-cursor-active", "custom-cursor-hover");
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerleave", handlePointerLeave);
      handlePointerLeave();
    };
  }, []);

  return (
    <>
      <span ref={dotRef} className="custom-cursor custom-cursor-dot" aria-hidden="true" />
      <span ref={ringRef} className="custom-cursor custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
