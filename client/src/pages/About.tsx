import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import founderImage from "@assets/generated_images/Founder_portrait_a8983185.png";
import facilityImage from "@assets/generated_images/Facility_interior_8646aec4.png";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">About LanCharm</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated to your wellness journey through the wisdom of Eastern medicine
            </p>
          </div>

          <Tabs defaultValue="founder" className="w-full" data-testid="tabs-about">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="founder" data-testid="tab-founder">The Founder</TabsTrigger>
              <TabsTrigger value="structure" data-testid="tab-structure">Corporate Structure</TabsTrigger>
              <TabsTrigger value="facilities" data-testid="tab-facilities">Facilities</TabsTrigger>
              <TabsTrigger value="culture" data-testid="tab-culture">Corporate Culture</TabsTrigger>
            </TabsList>

            <TabsContent value="founder" className="mt-8" data-testid="content-founder">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                  <img
                    src={founderImage}
                    alt="Dr. Mei Lin - Founder"
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <h2 className="text-3xl font-serif font-semibold">Dr. Mei Lin</h2>
                  <p className="text-lg text-muted-foreground">Founder & Chief Wellness Officer</p>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-foreground">
                      Dr. Mei Lin founded LanCharm in 2010 with a vision to bring authentic Eastern medicine 
                      practices to modern wellness seekers. With over 25 years of experience in traditional 
                      Chinese medicine and acupuncture, she has dedicated her life to helping people achieve 
                      holistic health and balance.
                    </p>
                    <p className="text-muted-foreground">
                      Trained in both Beijing and San Francisco, Dr. Lin combines ancient wisdom with 
                      contemporary healthcare approaches. Her philosophy centers on treating the whole person, 
                      not just symptoms, and empowering clients to take charge of their wellness journey.
                    </p>
                    <p className="text-muted-foreground">
                      Under her leadership, LanCharm has grown from a single clinic to a network of wellness 
                      centers serving thousands of clients annually, while maintaining the personalized care 
                      and attention that defines our practice.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="structure" className="mt-8" data-testid="content-structure">
              <h2 className="text-3xl font-serif font-semibold mb-8">Our Organization</h2>
              
              <div className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-card p-6 rounded-lg border border-card-border">
                    <h3 className="text-xl font-semibold mb-2">Executive Leadership</h3>
                    <p className="text-muted-foreground">
                      Our executive team brings together expertise in Eastern medicine, business management, 
                      and healthcare innovation.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-card-border">
                    <h3 className="text-xl font-semibold mb-2">Medical Division</h3>
                    <p className="text-muted-foreground">
                      Led by certified practitioners with extensive training in traditional and modern 
                      wellness techniques.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-card-border">
                    <h3 className="text-xl font-semibold mb-2">Operations</h3>
                    <p className="text-muted-foreground">
                      Dedicated teams ensuring exceptional client experience across all our locations 
                      and services.
                    </p>
                  </div>
                </div>

                <div className="prose max-w-none">
                  <p className="text-muted-foreground">
                    LanCharm operates with a flat organizational structure that prioritizes collaboration 
                    and communication. Every team member, from our practitioners to our support staff, 
                    plays a vital role in delivering exceptional care to our clients.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="facilities" className="mt-8" data-testid="content-facilities">
              <h2 className="text-3xl font-serif font-semibold mb-8">World-Class Facilities</h2>
              
              <div className="space-y-6">
                <img
                  src={facilityImage}
                  alt="LanCharm Facility"
                  className="w-full rounded-lg shadow-lg"
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Treatment Rooms</h3>
                    <p className="text-muted-foreground">
                      Each treatment room is designed for optimal comfort and privacy, featuring 
                      calming décor and state-of-the-art equipment.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Consultation Areas</h3>
                    <p className="text-muted-foreground">
                      Private consultation spaces where our practitioners can discuss your health 
                      goals and create personalized treatment plans.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Relaxation Lounge</h3>
                    <p className="text-muted-foreground">
                      Peaceful spaces for pre and post-treatment relaxation, complete with herbal 
                      teas and comfortable seating.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Herb Dispensary</h3>
                    <p className="text-muted-foreground">
                      Our in-house dispensary stocks premium quality herbs and natural supplements 
                      for customized prescriptions.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="culture" className="mt-8" data-testid="content-culture">
              <h2 className="text-3xl font-serif font-semibold mb-8">Our Values & Culture</h2>
              
              <div className="space-y-8">
                <div className="prose max-w-none">
                  <p className="text-lg text-foreground">
                    At LanCharm, we believe in creating a workplace that reflects the same care and 
                    balance we provide to our clients. Our culture is built on five core values:
                  </p>
                </div>

                <div className="grid gap-6">
                  {[
                    {
                      title: "Compassionate Care",
                      description: "We treat every client and team member with empathy, respect, and genuine concern for their wellbeing."
                    },
                    {
                      title: "Continuous Learning",
                      description: "We invest in ongoing education and training to stay at the forefront of wellness practices."
                    },
                    {
                      title: "Integrity & Trust",
                      description: "We operate with transparency and honesty in all our relationships and business practices."
                    },
                    {
                      title: "Holistic Excellence",
                      description: "We pursue excellence not just in treatment outcomes, but in every aspect of the client experience."
                    },
                    {
                      title: "Community Connection",
                      description: "We actively contribute to our community through wellness education and outreach programs."
                    }
                  ].map((value) => (
                    <div key={value.title} className="bg-muted/30 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}
