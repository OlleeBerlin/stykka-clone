import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import TrustedBy from "./components/TrustedBy";
import CTASection from "./components/CTASection";

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="start" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-sm uppercase tracking-wider text-black/60">What is Stykka</h2>
            <p className="mt-3 text-xl font-medium">About stykka</p>
          </div>
          <div className="md:col-span-2 text-black/80 leading-relaxed">
            <p>
              Superior build quality. Beautiful by design. Built to last. Real wood, crisp edges, and hardware that feels premium every time you touch it.
            </p>
          </div>
        </div>
      </section>
      <FeatureCards />
      <TrustedBy />
      <CTASection />
    </main>
  );
}
