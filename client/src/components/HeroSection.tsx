import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import heroBackground from "@assets/generated_images/Adventure_hero_background_d9d0e9b7.png";
import compassLogo from "@assets/generated_images/Rustic_compass_logo_de6c68ca.png";

export default function HeroSection() {
  const handleVideoPlay = () => {
    console.log('Video play triggered');
  };

  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container mx-auto px-4 text-center text-white relative z-10">
        {/* Compass Logo */}
        <div className="mb-8 flex justify-center">
          <img 
            src={compassLogo} 
            alt="Legendários Compass" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full shadow-2xl"
          />
        </div>

        {/* Main Heading */}
        <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          LEGENDÁRIOS
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Transformação de homens, famílias e comunidades
        </p>

        {/* Video Embed Area */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="aspect-video bg-black/30 backdrop-blur-sm rounded-lg border border-white/20 flex items-center justify-center hover-elevate">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleVideoPlay}
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              data-testid="button-play-video"
            >
              <Compass className="w-6 h-6 mr-2" />
              Assistir Vídeo Principal
            </Button>
          </div>
        </div>

        {/* CTA Button */}
        <Button 
          size="lg" 
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-lg"
          data-testid="button-cta-main"
        >
          Participar do Movimento
        </Button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}