import { Button } from "@/components/ui/button";
import ProcessAnimation from "@/components/ProcessAnimation";

export default function HeroSection() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="lg:text-6xl font-semibold text-[55px] text-[#000000]" data-testid="text-hero-headline">
                We Help Companies Build <span style={{ color: 'hsl(25 95% 53%)' }}>Predictable Pipeline</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-hero-subhead">We partner AI, deep expertise, and proven sales execution to generate predictable pipeline for over 125 growth-minded clients.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" data-testid="button-talk-to-tpg-hero">
                Talk to TPG
              </Button>
              <Button variant="outline" size="lg" data-testid="button-see-how-it-works">
                See How It Works
              </Button>
            </div>
          </div>
          <div className="relative">
            <ProcessAnimation />
          </div>
        </div>
      </div>
    </section>
  );
}