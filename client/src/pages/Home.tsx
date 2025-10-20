import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ShippingCalculator from "@/components/ShippingCalculator";
import TrustSignals from "@/components/TrustSignals";
import Services from "@/components/Services";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { useRef } from "react";

export default function Home() {
  const calculatorRef = useRef<HTMLDivElement>(null);

  const scrollToCalculator = () => {
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCalculateClick={scrollToCalculator} />
      <main className="flex-1">
        <Hero onCalculateClick={scrollToCalculator} />
        <TrustSignals />
        
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Calculate Your Shipping Cost</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get an instant estimate in seconds with our free shipping calculator
              </p>
            </div>
            <div ref={calculatorRef}>
              <ShippingCalculator />
            </div>
          </div>
        </section>

        <Services />
        <Coverage />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
