import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  // todo: remove mock functionality - replace with real testimonials
  const testimonials = [
    {
      quote: "TPG gave us complete visibility and a 3.5x ROI in less than a year.",
      author: "CMO",
      company: "Island"
    },
    {
      quote: "Every lead now has an owner and next step. No more black holes.",
      author: "CRO", 
      company: "Broadcom"
    },
    {
      quote: "The Bloomberg Terminal-like insights helped us identify pricing objections we never saw coming.",
      author: "VP Sales",
      company: "Seagate"
    }
  ];

  return (
    <section className="py-24 px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-medium text-foreground" data-testid="text-testimonials-headline">
              Trusted by Industry Leaders
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 space-y-6 hover-elevate" data-testid={`card-testimonial-${index}`}>
                <Quote className="w-8 h-8 text-primary opacity-50" />
                <blockquote className="text-lg text-foreground leading-relaxed font-medium">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-sm text-muted-foreground">
                  <div className="font-medium">{testimonial.author}</div>
                  <div>{testimonial.company}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}