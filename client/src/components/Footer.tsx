import { Truck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">AutoShip Pro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional nationwide car shipping services you can trust.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Our Team</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Open Transport</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Enclosed Transport</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Expedited Shipping</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Insurance</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#contact" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Track Shipment</a></li>
              <li><a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block">Help Center</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 AutoShip Pro. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover-elevate px-2 py-1 rounded-md">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
