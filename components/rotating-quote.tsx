"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const quotes = [
  {
    text: "It's not about being advanced, it's about being solid at the",
    highlight: "basics.",
  },
  {
    text: "Great software isn't built in a rush; it's built one thoughtful",
    highlight: "decision at a time.",
  },
  {
    text: "Every line of code is a chance to make someone's day a little",
    highlight: "easier.",
  },
];

export function RotatingQuote() {
  const [activeQuote, setActiveQuote] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveQuote((current) => (current + 1) % quotes.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <blockquote
      className="mx-auto mt-6 grid max-w-3xl text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.04em] text-slate-800 dark:text-slate-100 sm:text-4xl md:mt-7 md:text-5xl lg:mx-0"
    >
      {quotes.map((quote, index) => (
        <span
          key={`quote-size-${index}`}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 block"
        >
          {quote.text} <span className="text-aqua">{quote.highlight}</span>
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeQuote}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.35 }}
          className="col-start-1 row-start-1 block"
        >
          {quotes[activeQuote].text}{" "}
          <span className="text-aqua">{quotes[activeQuote].highlight}</span>
        </motion.span>
      </AnimatePresence>
    </blockquote>
  );
}
