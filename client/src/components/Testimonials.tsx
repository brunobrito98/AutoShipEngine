import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

//todo: remove mock functionality
const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Los Angeles, CA",
    vehicle: "Tesla Model 3",
    rating: 5,
    text: "Exceptional service from start to finish. My Tesla was delivered safely and on time. The driver was professional and kept me updated throughout the journey.",
  },
  {
    name: "James Rodriguez",
    location: "Miami, FL",
    vehicle: "BMW X5",
    rating: 5,
    text: "Used AutoShip Pro to move my SUV cross-country. The enclosed transport option gave me peace of mind, and the price was very competitive. Highly recommend!",
  },
  {
    name: "Emily Chen",
    location: "Seattle, WA",
    vehicle: "Honda Accord",
    rating: 5,
    text: "Great experience! The calculator gave me an accurate estimate, and the actual cost matched perfectly. My car arrived in pristine condition. Will use again.",
  },
  {
    name: "Michael Turner",
    location: "Austin, TX",
    vehicle: "Ford F-150",
    rating: 5,
    text: "Moving my truck was stress-free thanks to this company. Professional communication, transparent pricing, and careful handling of my vehicle. Five stars!",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. See what thousands of satisfied customers have to say about our service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} data-testid={`testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">{testimonial.text}</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <p className="text-sm text-muted-foreground mt-1">Shipped: {testimonial.vehicle}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
