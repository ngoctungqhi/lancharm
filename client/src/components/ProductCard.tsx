import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  price?: string;
}

export default function ProductCard({ name, description, image, price }: ProductCardProps) {
  return (
    <Card 
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      data-testid={`card-product-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold mb-1" data-testid="text-product-name">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid="text-product-description">
          {description}
        </p>
        {price && (
          <div className="text-lg font-semibold text-primary mb-3" data-testid="text-product-price">
            {price}
          </div>
        )}
        <Button size="sm" variant="outline" className="w-full" data-testid="button-view-details">
          View Details
        </Button>
      </div>
    </Card>
  );
}
