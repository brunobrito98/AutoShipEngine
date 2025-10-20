import ServiceCard from "./ServiceCard";
import { Shield, Lock, Clock, DollarSign } from "lucide-react";
import enclosedImage from "@assets/generated_images/Enclosed_transport_trailer_8da4d936.png";
import loadingImage from "@assets/generated_images/Vehicle_loading_process_8506113b.png";
import deliveryImage from "@assets/generated_images/Customer_receiving_vehicle_b2d48fc9.png";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional auto transport solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <ServiceCard
            icon={Shield}
            title="Enclosed Transport"
            description="Premium protection for luxury and classic vehicles with fully enclosed carriers."
            image={enclosedImage}
          />
          <ServiceCard
            icon={Lock}
            title="Secure Handling"
            description="Professional loading and securing procedures ensure your vehicle arrives safely."
            image={loadingImage}
          />
          <ServiceCard
            icon={Clock}
            title="On-Time Delivery"
            description="Reliable scheduling and tracking so you know exactly when to expect your vehicle."
            image={deliveryImage}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <ServiceCard
            icon={DollarSign}
            title="Competitive Pricing"
            description="Get the best rates without compromising on service quality or safety."
          />
          <ServiceCard
            icon={Shield}
            title="Full Insurance"
            description="Comprehensive coverage on every shipment for complete peace of mind."
          />
          <ServiceCard
            icon={Clock}
            title="24/7 Support"
            description="Our customer service team is always available to assist you."
          />
        </div>
      </div>
    </section>
  );
}
