import { Card } from "@/components/ui/card";
import { Target, BarChart3, Zap } from "lucide-react";
import dashboardImage from "@assets/generated_images/Analytics_dashboard_visualization_051e7bd7.png";

export default function ResultsSection() {
  const features = [
    {
      icon: Target,
      title: "Full-funnel execution",
      description: "From first touch to closed deal, TPG provides on-demand xDR teams and proprietary AI tooling."
    },
    {
      icon: BarChart3,
      title: "Data-driven GTM insights",
      description: "Our Bloomberg Terminal-like dashboards and AI copilot help identify pricing objections, market headwinds/tailwinds, and conversation trends in real time."
    },
    {
      icon: Zap,
      title: "Built for PE-backed speed",
      description: "We partner with financial sponsors and growth leaders to turn portfolio-wide GTM into a competitive advantage."
    }
  ];

  return (
    <section id="results" className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-16">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-medium text-foreground" data-testid="text-results-headline">
              How We Deliver Results
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex gap-6" data-testid={`feature-${index}`}>
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-medium text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="relative">
              <Card className="p-8">
                <img 
                  src={dashboardImage}
                  alt="Bloomberg Terminal-style dashboard showing GTM analytics and insights"
                  className="w-full h-auto rounded"
                  data-testid="img-results-dashboard"
                />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}