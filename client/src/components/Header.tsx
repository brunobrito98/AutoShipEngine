import { Button } from "@/components/ui/button";
import { Truck, Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function Header({ onCalculateClick }: { onCalculateClick?: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">AutoShip Pro</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
              Services
            </a>
            <a href="#coverage" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
              Coverage
            </a>
            <a href="#testimonials" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
              Testimonials
            </a>
            <a href="#contact" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            
            <Button 
              variant="default" 
              className="hidden md:flex"
              onClick={onCalculateClick}
              data-testid="button-get-quote"
            >
              Get a Quote
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <a href="#services" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
                Services
              </a>
              <a href="#coverage" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
                Coverage
              </a>
              <a href="#testimonials" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
                Testimonials
              </a>
              <a href="#contact" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md">
                Contact
              </a>
              <Button variant="default" className="mt-2" onClick={onCalculateClick} data-testid="button-mobile-quote">
                Get a Quote
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
