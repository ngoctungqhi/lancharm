import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  MessageSquare, 
  MapPin,
  Grid3x3,
  Image as ImageIcon,
  Newspaper,
} from "lucide-react";
import type { 
  ServiceCategory, 
  Service, 
  Product, 
  News, 
  Testimonial, 
  Branch,
  Page,
  Media,
} from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  const { data: user } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const { data: serviceCategories } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/service-categories"],
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: news } = useQuery<News[]>({
    queryKey: ["/api/news"],
  });

  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const { data: branches } = useQuery<Branch[]>({
    queryKey: ["/api/branches"],
  });

  const { data: pages } = useQuery<Page[]>({
    queryKey: ["/api/pages"],
  });

  const { data: media } = useQuery<Media[]>({
    queryKey: ["/api/media"],
  });

  if (!user) {
    setLocation("/admin/login");
    return null;
  }

  const stats = [
    {
      title: "Service Categories",
      count: serviceCategories?.length || 0,
      icon: Grid3x3,
      href: "/admin/service-categories",
    },
    {
      title: "Services",
      count: services?.length || 0,
      icon: LayoutDashboard,
      href: "/admin/services",
    },
    {
      title: "Products",
      count: products?.length || 0,
      icon: Package,
      href: "/admin/products",
    },
    {
      title: "News & Events",
      count: news?.length || 0,
      icon: Newspaper,
      href: "/admin/news",
    },
    {
      title: "Testimonials",
      count: testimonials?.length || 0,
      icon: MessageSquare,
      href: "/admin/testimonials",
    },
    {
      title: "Branches",
      count: branches?.length || 0,
      icon: MapPin,
      href: "/admin/branches",
    },
    {
      title: "Pages",
      count: pages?.length || 0,
      icon: FileText,
      href: "/admin/pages",
    },
    {
      title: "Media Library",
      count: media?.length || 0,
      icon: ImageIcon,
      href: "/admin/media",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-bold" data-testid="text-dashboard-title">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Overview of your LanCharm wellness center content
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="hover-elevate active-elevate-2 cursor-pointer transition-all"
              onClick={() => setLocation(stat.href)}
              data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid={`text-count-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {stat.count}
                </div>
                <p className="text-xs text-muted-foreground">
                  Total {stat.title.toLowerCase()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
          <CardDescription>
            Get started with managing your wellness center content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Use the sidebar navigation to manage different types of content. Click on any
            card above to jump directly to that section.
          </p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>Create and organize service categories and individual services</li>
            <li>Add wellness products with images and descriptions</li>
            <li>Publish news, events, recruitment posts, and seminars</li>
            <li>Manage customer testimonials and branch locations</li>
            <li>Edit About pages and Technology Transfer content</li>
            <li>Upload and organize media files in the media library</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
