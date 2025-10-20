import { MapPin } from "lucide-react";

//todo: remove mock functionality
const states = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

export default function Coverage() {
  return (
    <section id="coverage" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nationwide Coverage</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We ship vehicles to and from all 50 states across the United States
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg p-8 border mb-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <MapPin className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Service Areas</h3>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
              {states.map((state) => (
                <div
                  key={state}
                  className="aspect-square flex items-center justify-center bg-primary/10 rounded-md text-sm font-medium hover-elevate"
                  data-testid={`state-${state}`}
                >
                  {state}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground">
              No matter where you're shipping from or to, we've got you covered with our extensive network of carriers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
