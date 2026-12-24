"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-busy="true"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090b]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <p className="flex items-center text-lg font-medium tracking-[0.22em] text-white">
            <span>Loading</span>
            <span className="ml-1 inline-flex w-5" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="-ml-0.5"
                  initial={{ opacity: 0.25, y: 0 }}
                  animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                  transition={{
                    duration: 0.9,
                    delay: dot * 0.14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  .
                </motion.span>
              ))}
            </span>
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
