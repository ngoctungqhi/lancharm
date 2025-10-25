import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
}

export default function ArticleCard({ title, excerpt, category, date, image }: ArticleCardProps) {
  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      data-testid={`card-article-${title.toLowerCase().replace(/\s+/g, '-').substring(0, 20)}`}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="secondary" data-testid="text-article-category">{category}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span data-testid="text-article-date">{date}</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2 line-clamp-2" data-testid="text-article-title">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-3" data-testid="text-article-excerpt">
          {excerpt}
        </p>
        <div className="mt-4 text-primary font-medium text-sm">
          Read More →
        </div>
      </div>
    </Card>
  );
}
