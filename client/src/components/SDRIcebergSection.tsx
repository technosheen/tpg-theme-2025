export default function SDRIcebergSection() {
  return (
    <section className="py-24 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-medium text-foreground" data-testid="text-iceberg-headline">
            The Real Work Behind Every Qualified Lead
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-iceberg-subhead">
            Most companies only see the tip of the iceberg: cold calls and emails. 
            But 90% of effective SDR work happens beneath the surface.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          {/* Visible 10% */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              The Visible 10%
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">Cold calling and emails</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">Meeting bookings</p>
              </div>
            </div>
          </div>

          {/* Hidden 90% */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-lg font-medium">
              The Hidden 90%
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="font-medium text-foreground">Data Research & Enrichment</p>
                  <p className="text-sm text-muted-foreground">28+ data sources, contact validation, intent signals</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="font-medium text-foreground">Tech Stack Management</p>
                  <p className="text-sm text-muted-foreground">CRM, dialer, sequences, analytics, attribution</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="font-medium text-foreground">Training & Enablement</p>
                  <p className="text-sm text-muted-foreground">Ongoing coaching, scripts, objection handling</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="font-medium text-foreground">Quality Assurance</p>
                  <p className="text-sm text-muted-foreground">Call reviews, email audits, disposition accuracy</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="font-medium text-foreground">Reporting & Analytics</p>
                  <p className="text-sm text-muted-foreground">Executive dashboards, attribution modeling, forecasting</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-foreground">
            <span className="text-orange-500">TPG handles all of it.</span> You get the results.
          </p>
        </div>
      </div>
    </section>
  );
}
