import ServiceCard from '../ServiceCard';
import { Shield } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        icon={Shield}
        title="Fully Insured Transport"
        description="Every vehicle is fully insured during transport with comprehensive coverage for your peace of mind."
      />
    </div>
  );
}
