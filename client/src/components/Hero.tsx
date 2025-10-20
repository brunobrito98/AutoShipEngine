import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Car_carrier_on_highway_f01adf18.png";

export default function Hero({ onCalculateClick }: { onCalculateClick?: () => void }) {
  return (
    <section className="relative w-full min-h-[600px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Nationwide Car Shipping Made Simple
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            Get instant quotes and ship your vehicle anywhere in the US with our trusted, fully insured auto transport service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              variant="default"
              onClick={onCalculateClick}
              data-testid="button-hero-calculate"
            >
              Calculate Shipping Cost
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-hero-contact"
            >
              Request Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
