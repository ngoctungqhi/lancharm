import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  image?: string;
  quote: string;
  result: string;
}

export default function TestimonialCard({ name, image, quote, result }: TestimonialCardProps) {
  return (
    <Card className="p-8 h-full flex flex-col" data-testid={`card-testimonial-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <Quote className="w-10 h-10 text-primary/20 mb-4" />
      <p className="text-foreground mb-6 flex-grow italic" data-testid="text-testimonial-quote">
        "{quote}"
      </p>
      <div className="flex items-center gap-4">
        <Avatar className="w-14 h-14">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="font-semibold" data-testid="text-testimonial-name">{name}</div>
          <div className="text-sm text-muted-foreground" data-testid="text-testimonial-result">{result}</div>
        </div>
      </div>
    </Card>
  );
}
