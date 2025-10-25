import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  href?: string;
}

export default function ServiceCard({ title, description, image, href }: ServiceCardProps) {
  return (
    <Card 
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-serif font-semibold mb-2" data-testid="text-service-title">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-2" data-testid="text-service-description">
          {description}
        </p>
        <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Card>
  );
}
