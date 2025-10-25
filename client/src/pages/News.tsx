import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import healthcareImage from "@assets/generated_images/Acupuncture_service_image_65768391.png";
import weightImage from "@assets/generated_images/Weight_adjustment_service_image_5de44f18.png";

export default function News() {
  const recruitment = [
    {
      title: "Senior Acupuncturist Position - Full Time",
      excerpt: "We're seeking an experienced licensed acupuncturist to join our growing team. Must have 3+ years experience and passion for holistic wellness.",
      category: "Recruitment",
      date: "Oct 22, 2025",
      image: healthcareImage,
    },
    {
      title: "Wellness Receptionist - Part Time",
      excerpt: "Join our front desk team! Looking for friendly, organized individuals with excellent communication skills and interest in wellness.",
      category: "Recruitment",
      date: "Oct 18, 2025",
      image: weightImage,
    },
  ];

  const seminars = [
    {
      title: "Introduction to Eastern Medicine - Free Community Seminar",
      excerpt: "Join us for an informative session on the principles of Eastern medicine and how it can complement your wellness routine. Open to all.",
      category: "Seminar",
      date: "Nov 5, 2025",
      image: healthcareImage,
    },
    {
      title: "Acupressure Self-Care Workshop",
      excerpt: "Learn practical acupressure techniques you can use at home for stress relief, pain management, and better sleep. Limited seats available.",
      category: "Workshop",
      date: "Nov 12, 2025",
      image: weightImage,
    },
    {
      title: "Nutrition & Weight Management Seminar",
      excerpt: "Discover how Eastern medicine approaches weight management through balanced nutrition, herbs, and lifestyle modifications.",
      category: "Seminar",
      date: "Nov 20, 2025",
      image: weightImage,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">News & Events</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with career opportunities and upcoming wellness events
            </p>
          </div>

          <Tabs defaultValue="seminars" className="w-full" data-testid="tabs-news">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="seminars" data-testid="tab-seminars">Seminars</TabsTrigger>
              <TabsTrigger value="recruitment" data-testid="tab-recruitment">Recruitment</TabsTrigger>
            </TabsList>

            <TabsContent value="seminars" data-testid="content-seminars">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {seminars.map((seminar) => (
                  <ArticleCard key={seminar.title} {...seminar} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="recruitment" data-testid="content-recruitment">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recruitment.map((job) => (
                  <ArticleCard key={job.title} {...job} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}
