import CountryCard from "./CountryCard";
import { Globe, MapPin, Flag } from "lucide-react";
import woodTexture from "@assets/generated_images/Dark_wood_texture_b5814dc2.png";

export default function GlobalStatsSection() {
  // todo: remove mock functionality
  const countries = [
    { country: "guatemala", count: "12.796", flag: "🇬🇹" },
    { country: "brasil", count: "10.128", flag: "🇧🇷" },
    { country: "eua", count: "7.225", flag: "🇺🇸" },
    { country: "méxico", count: "6.745", flag: "🇲🇽" },
    { country: "costa rica", count: "5.700", flag: "🇨🇷" },
    { country: "equador", count: "3.638", flag: "🇪🇨" },
    { country: "colômbia", count: "1.655", flag: "🇨🇴" },
    { country: "argentina", count: "1.477", flag: "🇦🇷" },
    { country: "peru", count: "1.100", flag: "🇵🇪" },
    { country: "bolivia", count: "586", flag: "🇧🇴" },
    { country: "chile", count: "355", flag: "🇨🇱" },
    { country: "panama", count: "310", flag: "🇵🇦" }
  ];

  return (
    <section 
      id="global" 
      className="py-20 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6)), url(${woodTexture})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4">
        {/* Main Stats */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <Globe className="w-16 h-16 text-primary" />
          </div>
          
          <div className="max-w-4xl mx-auto text-white">
            <div className="text-6xl md:text-8xl font-heading font-bold text-primary mb-4">
              52.000
            </div>
            <div className="text-3xl md:text-4xl font-heading font-bold mb-8">
              legendários
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="flex justify-center mb-2">
                  <Flag className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold">13</div>
                <div className="text-lg">países</div>
              </div>
              
              <div>
                <div className="flex justify-center mb-2">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold">70</div>
                <div className="text-lg">cidades do mundo</div>
              </div>
              
              <div>
                <div className="flex justify-center mb-2">
                  <Flag className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold">20</div>
                <div className="text-lg">states in the united states</div>
              </div>
            </div>
          </div>
        </div>

        {/* Country Breakdown */}
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {countries.map((country, index) => (
              <CountryCard key={index} {...country} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}