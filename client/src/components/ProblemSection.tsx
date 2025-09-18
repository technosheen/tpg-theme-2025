import { Card } from "@/components/ui/card";
import problemImage from "@assets/generated_images/Pipeline_funnel_with_leaks_visualization_e2487be2.png";

export default function ProblemSection() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-medium text-foreground" data-testid="text-problem-headline">
                The Hidden Leaks in Pipeline
              </h2>
              <div className="space-y-4">
                <h3 className="text-xl font-medium text-foreground" data-testid="text-problem-subheading">
                  The False Sense of Security
                </h3>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p data-testid="text-problem-description-1">
                    Your CRM shows a "healthy" pipeline—but half of opportunities have no next step documented. Only 16% of sales activity ever makes it into the CRM.
                  </p>
                  <p data-testid="text-problem-description-2">
                    Nearly 50% of leads have no disposition or owner. Sales reps make four attempts on a lead, but it now takes 26 to reach a buyer.
                  </p>
                  <p className="font-medium text-foreground" data-testid="text-problem-conclusion">
                    The pipeline looks fine on paper, but it's leaking everywhere.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <Card className="p-8">
              <img 
                src={problemImage}
                alt="Funnel visualization showing pipeline leaks and gaps in the sales process"
                className="w-full h-auto rounded"
                data-testid="img-problem-visual"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}