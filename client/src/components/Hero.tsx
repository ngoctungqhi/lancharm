import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Wellness_spa_hero_image_bc48a366.png";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-semibold mb-6" data-testid="text-hero-title">
          Transform Your Wellness Journey
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
          Experience the healing power of Eastern medicine combined with modern wellness techniques at LanCharm
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border border-white/20"
            data-testid="button-explore-services"
          >
            Explore Services
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="backdrop-blur-md bg-white/5 hover:bg-white/10 text-white border-white/30 hover:border-white/50"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
