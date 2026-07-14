"use client";

import { motion } from "motion/react";
import { CloudRain, Sun } from "lucide-react";

export function WeatherIllustration() {
  return (
    <div className="relative mx-auto flex size-64 items-center justify-center sm:size-80" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-weather-sunny/30 via-weather-rain/10 to-transparent blur-2xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex size-full items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute right-6 top-6 text-weather-sunny sm:right-10 sm:top-10"
        >
          <Sun className="size-16 sm:size-20" strokeWidth={1.5} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="glass-surface relative z-10 flex size-40 items-center justify-center rounded-[2.5rem] shadow-xl sm:size-52"
        >
          <CloudRain className="size-20 text-primary sm:size-24" strokeWidth={1.25} />
        </motion.div>

        {Array.from({ length: 4 }, (_, index) => (
          <motion.span
            key={index}
            className="absolute h-6 w-0.5 rounded-full bg-weather-rain/60"
            style={{ left: `${38 + index * 8}%`, top: "60%" }}
            animate={{ y: [0, 24, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.25, ease: "easeIn" }}
          />
        ))}
      </motion.div>
    </div>
  );
}
