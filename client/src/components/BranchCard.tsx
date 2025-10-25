import { Card } from "@/components/ui/card";
import { MapPin, Phone } from "lucide-react";

interface BranchCardProps {
  name: string;
  address: string;
  phone: string;
  image: string;
}

export default function BranchCard({ name, address, phone, image }: BranchCardProps) {
  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      data-testid={`card-branch-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4" data-testid="text-branch-name">{name}</h3>
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <span data-testid="text-branch-address">{address}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
            <span data-testid="text-branch-phone">{phone}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
