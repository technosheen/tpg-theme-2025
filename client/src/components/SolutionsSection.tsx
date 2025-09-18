import { Eye, TrendingUp, Navigation } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function SolutionsSection() {
  const solutions = [
    {
      icon: Eye,
      title: "See It All",
      description: "Gain 100% visibility across your go-to-market efforts. Every lead dispositioned. Every action tracked."
    },
    {
      icon: TrendingUp,
      title: "Spot the Patterns",
      description: "Uncover the plays, behaviors, and disciplines that consistently convert or block progress."
    },
    {
      icon: Navigation,
      title: "Steer the GTM",
      description: "Direct people, processes, and investment where they matter most so pipeline turns into predictable revenue."
    }
  ];

  return (
    <section id="solutions" className="py-24 px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-16">
          <div className="space-y-6">
            <h2 className="text-4xl font-medium text-foreground" data-testid="text-solutions-headline">
              Get to Know TPG
            </h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium text-foreground" data-testid="text-solutions-subheading">
                The headaches we eliminate
              </h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-solutions-description">
                Missed forecasts. Leads with no owner. Marketing ROI you can't prove. Pipeline that looks healthy but leaks everywhere.
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                These are the issues that drive CROs, CMOs, and PE operating partners crazy—and they all stem from the same root cause: a go-to-market engine you can't fully see or steer.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-medium text-foreground" data-testid="text-our-solutions">
              Our Solutions
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <Card key={index} className="p-8 text-center space-y-6 hover-elevate" data-testid={`card-solution-${index}`}>
                    <div className="flex justify-center">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-xl font-medium text-foreground">
                        {solution.title}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {solution.description}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}