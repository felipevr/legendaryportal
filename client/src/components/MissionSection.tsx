import { Card, CardContent } from "@/components/ui/card";
import { Compass, Heart, Users, Target } from "lucide-react";
import woodTexture from "@assets/generated_images/Dark_wood_texture_b5814dc2.png";

export default function MissionSection() {
  return (
    <section 
      id="sobre" 
      className="py-20 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.7)), url(${woodTexture})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Compass className="w-16 h-16 text-primary" />
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">
            O QUE É OS LEGENDÁRIOS?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Legendários é um movimento que busca a transformação de homens, famílias e comunidades 
            por meio de experiências que levam os homens a encontrar a melhor versão de si mesmos 
            e seu novo potencial.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover-elevate">
            <CardContent className="p-8 md:p-12">
              <blockquote className="text-center text-white">
                <p className="text-xl md:text-2xl mb-6 italic leading-relaxed">
                  "Devolvemos o herói a cada família, uma declaração que temos como Legendários, 
                  é de que somos homens inquebrantáveis diante do pecado, mas quebrantados diante de Deus."
                </p>
              </blockquote>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">
                    Transformação
                  </h3>
                  <p className="text-white/80">
                    Experiências que levam à descoberta do verdadeiro potencial
                  </p>
                </div>
                
                <div className="text-center">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">
                    Comunidade
                  </h3>
                  <p className="text-white/80">
                    Irmandade que fortalece famílias e comunidades inteiras
                  </p>
                </div>
                
                <div className="text-center">
                  <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">
                    Propósito
                  </h3>
                  <p className="text-white/80">
                    Encontrar a melhor versão de si mesmo e impactar o mundo
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}