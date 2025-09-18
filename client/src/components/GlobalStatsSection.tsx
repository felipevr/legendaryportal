import CountryCard from "./CountryCard";
import { Globe, MapPin, Flag } from "lucide-react";
import woodTexture from "@assets/generated_images/Dark_wood_texture_b5814dc2.png";

export default function GlobalStatsSection() {
  // todo: remove mock functionality
  const countries = [
    { country: "brasil", count: "80.128", flag: "🇧🇷" },
    { country: "guatemala", count: "21.796", flag: "🇬🇹" },
    { country: "eua", count: "13.225", flag: "🇺🇸" },
    { country: "méxico", count: "10.745", flag: "🇲🇽" },
    { country: "costa rica", count: "7.700", flag: "🇨🇷" },
    { country: "equador", count: "4.638", flag: "🇪🇨" },
    { country: "colômbia", count: "2.655", flag: "🇨🇴" },
    { country: "argentina", count: "2.477", flag: "🇦🇷" },
    { country: "peru", count: "1.300", flag: "🇵🇪" },
    { country: "bolivia", count: "889", flag: "🇧🇴" },
    { country: "venezuela", count: "887", flag: "🇻🇪" },
    { country: "chile", count: "687", flag: "🇨🇱" },
  ];

  return (
    <section
      id="global"
      className="py-20 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6)), url(${woodTexture})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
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
              152.000
            </div>
            <div className="text-3xl md:text-4xl font-heading font-bold mb-8">
              legendários
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="flex justify-center mb-2">
                  <Flag className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold">20</div>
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
                <div className="text-lg">estados brasileiros</div>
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
