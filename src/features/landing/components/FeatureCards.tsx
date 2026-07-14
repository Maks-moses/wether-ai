import { Heart, LineChart, MapPinned, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: MapPinned,
    title: "Search any city",
    description: "Instant, autocomplete-ready location search backed by global geocoding.",
  },
  {
    icon: LineChart,
    title: "Interactive charts",
    description: "Hourly temperature trends visualized with smooth, accessible Recharts graphs.",
  },
  {
    icon: Heart,
    title: "Favorite cities",
    description: "Pin the places you care about and check them at a glance, stored right on your device.",
  },
  {
    icon: Sparkles,
    title: "AI-ready insights",
    description: "Built to surface AI-generated summaries the moment the upstream model is enabled.",
  },
];

export function FeatureCards() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Everything you need, nothing you don&apos;t
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          A focused set of tools for reading the sky — designed to feel instant and get out of your way.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-2xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <feature.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 font-heading text-base font-medium text-foreground">{feature.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
