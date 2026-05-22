"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: "var(--color-sage)" }}
          aria-label="جاري التحميل"
          aria-live="polite"
        >
          {/* Curtain top */}
          <motion.div
            className="absolute inset-0"
            initial={{ scaleY: 1, transformOrigin: "top" }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.6, delay: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ backgroundColor: "var(--color-sage)" }}
            aria-hidden="true"
          />

          <div className="flex flex-col items-center gap-6 relative z-10">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col items-center"
            >
              {/* Portrait photo */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="relative w-28 h-28 rounded-full overflow-hidden mb-4"
                style={{ border: "2px solid rgba(184,149,106,0.6)" }}
              >
                <Image
                  src="/images/dr-walid-portrait-formal.jpg"
                  alt="الدكتور وليد سرحان"
                  fill
                  className="object-cover object-top"
                  sizes="112px"
                  priority
                />
              </motion.div>

              {/* Horizontal rule */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="h-px w-24"
                style={{ backgroundColor: "rgba(184,149,106,0.5)" }}
                aria-hidden="true"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="text-xs tracking-[0.25em] uppercase mt-3"
                style={{ color: "rgba(247,243,237,0.5)", fontFamily: "var(--font-inter)" }}
              >
                Dr. Walid Sarhan
              </motion.p>
            </motion.div>

            {/* Loading bar */}
            <div
              className="w-40 h-px relative overflow-hidden rounded-full"
              style={{ backgroundColor: "rgba(184,149,106,0.2)" }}
              aria-hidden="true"
            >
              <motion.div
                className="absolute inset-y-0 right-0 rounded-full"
                style={{ backgroundColor: "var(--color-gold)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.3, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
