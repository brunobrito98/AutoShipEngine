import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator } from "lucide-react";
import { useState } from "react";

type VehicleType = "sedan" | "suv" | "truck" | "luxury";
type TransportType = "open" | "enclosed";

export default function ShippingCalculator() {
  const [pickupZip, setPickupZip] = useState("");
  const [deliveryZip, setDeliveryZip] = useState("");
  const [vehicleType, setVehicleType] = useState<VehicleType>("sedan");
  const [transportType, setTransportType] = useState<TransportType>("open");
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);

  const calculatePrice = () => {
    const baseRate = 0.60;
    const distance = Math.abs(parseInt(deliveryZip) - parseInt(pickupZip)) * 10;
    
    let multiplier = 1;
    if (vehicleType === "suv") multiplier = 1.15;
    if (vehicleType === "truck") multiplier = 1.25;
    if (vehicleType === "luxury") multiplier = 1.40;
    
    if (transportType === "enclosed") multiplier *= 1.5;
    
    const price = Math.round(distance * baseRate * multiplier);
    setEstimatedPrice(price);
    console.log('Price calculated:', price);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          <CardTitle>Instant Shipping Calculator</CardTitle>
        </div>
        <CardDescription>Get an instant estimate for your vehicle transport</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="pickup-zip">Pickup ZIP Code</Label>
            <Input
              id="pickup-zip"
              placeholder="10001"
              value={pickupZip}
              onChange={(e) => setPickupZip(e.target.value)}
              data-testid="input-pickup-zip"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="delivery-zip">Delivery ZIP Code</Label>
            <Input
              id="delivery-zip"
              placeholder="90210"
              value={deliveryZip}
              onChange={(e) => setDeliveryZip(e.target.value)}
              data-testid="input-delivery-zip"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vehicle-type">Vehicle Type</Label>
            <Select value={vehicleType} onValueChange={(v) => setVehicleType(v as VehicleType)}>
              <SelectTrigger id="vehicle-type" data-testid="select-vehicle-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedan">Sedan</SelectItem>
                <SelectItem value="suv">SUV</SelectItem>
                <SelectItem value="truck">Truck</SelectItem>
                <SelectItem value="luxury">Luxury/Sports Car</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="transport-type">Transport Option</Label>
            <Select value={transportType} onValueChange={(v) => setTransportType(v as TransportType)}>
              <SelectTrigger id="transport-type" data-testid="select-transport-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open Carrier</SelectItem>
                <SelectItem value="enclosed">Enclosed Carrier</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {estimatedPrice !== null && (
          <div className="bg-accent/10 border border-accent/20 rounded-md p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">Estimated Cost</p>
            <p className="text-4xl font-bold text-accent" data-testid="text-estimated-price">
              ${estimatedPrice.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Final price may vary based on exact locations and dates
            </p>
          </div>
        )}

        <Button 
          className="w-full" 
          size="lg"
          onClick={calculatePrice}
          disabled={!pickupZip || !deliveryZip}
          data-testid="button-calculate-price"
        >
          Calculate Estimate
        </Button>
      </CardContent>
    </Card>
  );
}
