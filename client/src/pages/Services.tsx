import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import weightImage from "@assets/generated_images/Weight_adjustment_service_image_5de44f18.png";
import healthcareImage from "@assets/generated_images/Acupuncture_service_image_65768391.png";
import sculptingImage from "@assets/generated_images/Sculpting_art_service_image_c9b742f9.png";
import aestheticsImage from "@assets/generated_images/Aesthetics_service_image_fced79fc.png";

export default function Services() {
  const serviceCategories = [
    {
      title: "Weight Adjustment",
      description: "Natural and sustainable weight management through Eastern medicine",
      image: weightImage,
      services: ["Acupuncture for Weight Loss", "Herbal Medicine", "Dietary Consultation", "Metabolic Balance"],
    },
    {
      title: "Health Care",
      description: "Comprehensive holistic healthcare combining traditional and modern approaches",
      image: healthcareImage,
      services: ["Traditional Acupuncture", "Cupping Therapy", "Herbal Medicine", "Pain Management"],
    },
    {
      title: "Sculpting Art",
      description: "Advanced body contouring and sculpting techniques",
      image: sculptingImage,
      services: ["Body Contouring", "Lymphatic Drainage", "Cellulite Reduction", "Skin Tightening"],
    },
    {
      title: "Aesthetics",
      description: "Professional beauty and skin treatments for natural enhancement",
      image: aestheticsImage,
      services: ["Facial Rejuvenation", "Acupuncture Facelift", "Skin Care", "Anti-Aging Treatments"],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive range of wellness services designed to help you achieve optimal health and vitality
            </p>
          </div>

          <div className="grid gap-12 md:gap-16">
            {serviceCategories.map((category, index) => (
              <Card 
                key={category.title} 
                className="overflow-hidden"
                data-testid={`card-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                  <div className={`aspect-[4/3] md:aspect-auto ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-serif font-semibold mb-4">{category.title}</h2>
                    <p className="text-muted-foreground mb-6 text-lg">{category.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                        Available Treatments
                      </h3>
                      <ul className="space-y-2">
                        {category.services.map((service) => (
                          <li key={service} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button size="lg" className="w-fit" data-testid={`button-learn-more-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
