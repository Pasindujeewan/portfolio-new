"use client";

import { useEffect, useRef } from "react";

const fontSize = 15;
const columnGap = 24;
const tailLength = 6;

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let frameId = 0;
    let lastFrameTime = 0;
    let isVisible = true;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.textAlign = "center";

      const isDark = document.documentElement.classList.contains("dark");
      const color = isDark ? "96, 165, 250" : "37, 99, 235";

      drops.forEach((drop, column) => {
        const x = column * columnGap + columnGap / 2;

        for (let tail = tailLength; tail >= 0; tail -= 1) {
          const y = (drop - tail) * fontSize;
          if (y < 0 || y > height) continue;

          const opacity =
            tail === 0
              ? isDark
                ? 0.42
                : 0.25
              : (tailLength - tail + 1) * (isDark ? 0.018 : 0.012);
          context.fillStyle = `rgba(${color}, ${opacity})`;
          context.fillText(Math.random() < 0.5 ? "0" : "1", x, y);
        }

        drop += 0.2 + Math.random() * 0.24;
        if (drop * fontSize > height + tailLength * fontSize) {
          drop = -Math.random() * (height / fontSize);
        }
        drops[column] = drop;
      });
    };

    const animate = (time: number) => {
      frameId = 0;
      if (!isVisible || reducedMotion.matches) return;

      if (time - lastFrameTime >= 1000 / 24) {
        draw();
        lastFrameTime = time;
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (reducedMotion.matches) {
        draw();
        return;
      }
      if (isVisible && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (!frameId) return;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drops = Array.from(
        { length: Math.ceil(width / columnGap) },
        () => Math.random() * (height / fontSize),
      );
      draw();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    const handleMotionPreferenceChange = () => {
      if (reducedMotion.matches) {
        stopAnimation();
        draw();
      } else {
        startAnimation();
      }
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) startAnimation();
            else stopAnimation();
          });

    resize();
    observer?.observe(canvas);
    if (!observer) startAnimation();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotion.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopAnimation();
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="matrix-rain pointer-events-none absolute inset-0 h-full w-full opacity-70"
    />
  );
}
