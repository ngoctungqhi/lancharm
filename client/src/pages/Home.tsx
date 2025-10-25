import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import ContactForm from "@/components/ContactForm";
import ArticleCard from "@/components/ArticleCard";
import { Play, Heart, Award, Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

import weightImage from "@assets/generated_images/Weight_adjustment_service_image_5de44f18.png";
import healthcareImage from "@assets/generated_images/Acupuncture_service_image_65768391.png";
import sculptingImage from "@assets/generated_images/Sculpting_art_service_image_c9b742f9.png";
import aestheticsImage from "@assets/generated_images/Aesthetics_service_image_fced79fc.png";
import testimonialImage from "@assets/generated_images/Client_testimonial_photo_31a5cdb4.png";
import facilityImage from "@assets/generated_images/Facility_interior_8646aec4.png";

export default function Home() {
  const services = [
    {
      title: "Weight Adjustment",
      description: "Natural and effective weight management through Eastern medicine techniques",
      image: weightImage,
    },
    {
      title: "Health Care",
      description: "Holistic healthcare solutions combining acupuncture and traditional therapies",
      image: healthcareImage,
    },
    {
      title: "Sculpting Art",
      description: "Advanced body contouring and sculpting using proven wellness methods",
      image: sculptingImage,
    },
    {
      title: "Aesthetics",
      description: "Professional facial and skin treatments for natural beauty enhancement",
      image: aestheticsImage,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      image: testimonialImage,
      quote: "LanCharm transformed my wellness journey. The acupuncture treatments helped me manage chronic pain naturally.",
      result: "Lost 15kg in 3 months",
    },
    {
      name: "Michael Wong",
      quote: "The team at LanCharm is incredibly professional. Their holistic approach made all the difference.",
      result: "Improved energy levels",
    },
    {
      name: "Linda Park",
      image: testimonialImage,
      quote: "I've tried many wellness centers, but LanCharm's expertise in Eastern medicine is unmatched.",
      result: "Better sleep quality",
    },
  ];

  const benefits = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Holistic Approach",
      description: "We treat the whole person, not just symptoms, combining ancient wisdom with modern techniques",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Expert Practitioners",
      description: "Our certified specialists have decades of experience in Eastern medicine and wellness",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Personalized Care",
      description: "Every treatment plan is customized to your unique health goals and conditions",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Proven Results",
      description: "Thousands of satisfied clients have achieved their wellness goals with our support",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      <section className="py-20 px-6" data-testid="section-featured-services">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-semibold mb-4">Our Featured Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our comprehensive range of wellness solutions tailored to your health journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-muted/30" data-testid="section-video">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-video bg-card rounded-lg overflow-hidden relative group hover-elevate cursor-pointer">
              <img
                src={facilityImage}
                alt="LanCharm wellness center"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center backdrop-blur-sm">
                  <Play className="w-8 h-8 text-primary ml-1" />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-semibold mb-6">
                Experience the LanCharm Difference
              </h2>
              <p className="text-muted-foreground mb-4">
                At LanCharm, we blend centuries-old Eastern medicine practices with modern wellness
                techniques to provide you with comprehensive, effective healthcare solutions.
              </p>
              <p className="text-muted-foreground mb-6">
                Our experienced practitioners are dedicated to helping you achieve optimal health
                through personalized treatment plans and compassionate care.
              </p>
              <Button size="lg" data-testid="button-watch-video">Watch Our Story</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-semibold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground text-lg">
              Real stories from people who transformed their health with LanCharm
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-muted/30" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-semibold mb-4">Why Choose LanCharm</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We're committed to your wellness journey with comprehensive care and proven expertise
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" data-testid="section-contact-form">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-semibold mb-4">Book Your Appointment</h2>
            <p className="text-muted-foreground text-lg">
              Take the first step towards better health. We'll contact you within 24 hours.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-8 shadow-sm border border-card-border">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-muted/30" data-testid="section-articles">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-semibold mb-4">Latest Wellness Articles</h2>
            <p className="text-muted-foreground text-lg">
              Stay informed with expert insights on Eastern medicine and holistic health
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ArticleCard
              title="The Benefits of Traditional Acupuncture in Modern Wellness"
              excerpt="Discover how ancient Eastern medicine techniques are transforming modern healthcare approaches and helping people achieve better health outcomes..."
              category="Health & Wellness"
              date="Oct 20, 2025"
              image={healthcareImage}
            />
            <ArticleCard
              title="Natural Weight Management: A Holistic Approach"
              excerpt="Learn about sustainable weight loss methods that focus on overall wellness rather than quick fixes, combining nutrition and traditional medicine..."
              category="Weight Management"
              date="Oct 18, 2025"
              image={weightImage}
            />
            <ArticleCard
              title="Understanding Body Sculpting Through Eastern Medicine"
              excerpt="Explore how traditional techniques can enhance your natural beauty and body confidence through non-invasive, holistic treatments..."
              category="Aesthetics"
              date="Oct 15, 2025"
              image={sculptingImage}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
