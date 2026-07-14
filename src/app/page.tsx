import { FeatureCards } from "@/features/landing/components/FeatureCards";
import { Hero } from "@/features/landing/components/Hero";
import { LivePreviewSection } from "@/features/landing/components/LivePreviewSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LivePreviewSection />
        <FeatureCards />
      </main>
      <Footer />
    </div>
  );
}
