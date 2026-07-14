"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { SearchBar } from "@/features/search/components/SearchBar";
import type { PlaceSummary } from "@/types/location";

import { WeatherIllustration } from "./WeatherIllustration";

export function Hero() {
  const router = useRouter();

  function handleSelectLocation(place: PlaceSummary) {
    const params = new URLSearchParams({
      lat: place.latitude.toString(),
      lon: place.longitude.toString(),
      name: place.name,
    });
    router.push(`/dashboard?${params.toString()}`);
  }

  return (
    <section className="relative overflow-hidden px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-start gap-6 text-left"
        >
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Live forecasts · Interactive charts · Smart insights
          </span>

          <h1 className="text-balance font-heading text-4xl leading-[1.1] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Weather intelligence,{" "}
            <span className="bg-gradient-to-r from-primary to-weather-sunny bg-clip-text text-transparent">
              beautifully clear
            </span>
          </h1>

          <p className="max-w-lg text-balance text-base text-muted-foreground sm:text-lg">
            Search any city for a live, minute-by-minute forecast — hourly trends, a 7-day outlook, and the
            highlights that matter, all in one dashboard.
          </p>

          <div className="w-full max-w-md">
            <SearchBar size="lg" placeholder="Try “Tokyo” or “São Paulo”…" onSelect={handleSelectLocation} />
          </div>

          <Link
            href="/dashboard"
            className={buttonVariants({ size: "lg", className: "gap-2 rounded-full px-6" })}
          >
            Explore Weather
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <WeatherIllustration />
        </motion.div>
      </div>
    </section>
  );
}
