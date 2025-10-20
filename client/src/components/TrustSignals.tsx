import { Award, Shield, Truck, Users } from "lucide-react";

const stats = [
  { icon: Users, label: "Years in Business", value: "15+" },
  { icon: Truck, label: "Vehicles Transported", value: "50,000+" },
  { icon: Award, label: "Customer Satisfaction", value: "98%" },
  { icon: Shield, label: "Insurance Coverage", value: "$1M+" },
];

export default function TrustSignals() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
