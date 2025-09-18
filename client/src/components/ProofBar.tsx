export default function ProofBar() {
  // todo: remove mock functionality - replace with real client logos
  const clientLogos = [
    "Broadcom", "Island", "Seagate", "HID Global", "Hexagon ETQ", 
    "Threat Modeler", "LRN", "AuthID", "Carasoft", "TD Synnex",
    "Westcon", "Invictus Capital", "Taleo Capital", "Falfurrias Capital Partners"
  ];

  const metrics = [
    { value: "3.5x", label: "average ROI" },
    { value: "9x", label: "more activity" },
    { value: "100%", label: "leads dispositioned" }
  ];

  return (
    <section className="py-16 px-8 border-b">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-12">
          <div className="space-y-8">
            <p className="text-sm text-muted-foreground font-medium" data-testid="text-trusted-by">
              Trusted by over 125 companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {clientLogos.map((logo, index) => (
                <div 
                  key={index}
                  className="text-sm text-muted-foreground font-medium px-3"
                  data-testid={`text-client-logo-${index}`}
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
          
          <div className="border-t pt-12">
            <p className="text-sm text-muted-foreground font-medium mb-8" data-testid="text-impact-header">
              Impact at a glance
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center" data-testid={`metric-${index}`}>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}