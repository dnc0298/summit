"use client";

/**
 * AI Text Loading — adapted for the site's black page-transition overlay.
 * Original component credit: @kokonutui, MIT.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface AITextLoadingProps {
  texts?: string[];
  className?: string;
  interval?: number;
}

const DEFAULT_TEXTS = [
  "Thinking...",
  "Processing...",
  "Analyzing...",
  "Computing...",
  "Almost...",
];

export default function AITextLoading({
  texts = DEFAULT_TEXTS,
  className,
  interval = 1500,
}: AITextLoadingProps) {
  const safeTexts = texts.length > 0 ? texts : DEFAULT_TEXTS;
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const currentText = safeTexts[currentTextIndex % safeTexts.length];

  useEffect(() => {
    if (safeTexts.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setCurrentTextIndex((index) => (index + 1) % safeTexts.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [interval, safeTexts.length]);


  return (
    <div className="flex items-center justify-center p-8">
      <motion.div
        animate={{ opacity: 1 }}
        className="relative w-full px-4 py-2"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            animate={{
              opacity: 1,
              y: 0,
              backgroundPosition: ["200% center", "-200% center"],
            }}
            className={cn(
              "flex min-w-max justify-center whitespace-nowrap bg-[length:200%_100%] bg-gradient-to-r from-white via-neutral-500 to-white bg-clip-text font-bold text-3xl text-transparent",
              className,
            )}
            exit={{ opacity: 0, y: -20 }}
            initial={{ opacity: 0, y: 20 }}
            key={currentTextIndex}
            transition={{
              opacity: { duration: 0.3 },
              y: { duration: 0.3 },
              backgroundPosition: {
                duration: 2.5,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
              },
            }}
          >
            {currentText}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}