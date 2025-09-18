import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Pipeline_funnel_with_leaks_visualization_e2487be2.png";

export default function HeroSection() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-semibold text-foreground leading-tight" data-testid="text-hero-headline">We Help Companies Scale Fast With Predictable Pipeline</h1>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-hero-subhead">Our SDR-as-a-Service model combines AI-enabled SDR teams, with 10+ layers of support functions, 28+ data sources and a full GTM tech stack so our clients can focus on selling.</p>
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
            <img 
              src={heroImage} 
              alt="Pipeline visualization showing data flow and analytics"
              className="w-full h-auto rounded-lg"
              data-testid="img-hero-visual"
            />
          </div>
        </div>
      </div>
    </section>
  );
}