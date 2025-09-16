import EventCard from "./EventCard";
import { Compass } from "lucide-react";

export default function EventsSection() {
  // todo: remove mock functionality
  const events = [
    {
      title: "TOP Warriors 1011",
      subtitle: "Solteiros 18 a 29 anos (Transformação)",
      dates: "15 a 18 de maio",
      location: "Curitiba, PR",
      price: "R$1490,00",
      installments: "em até 10x (com acréscimo)",
      status: "open" as const,
      registrationUrl: "https://www.e-inscricao.com/legendariosorgbr/top1011",
      documentsUrl: "https://example.com/docs"
    },
    {
      title: "TOP 1009",
      subtitle: "Track Transformação",
      dates: "01 a 05 de maio",
      location: "Curitiba, PR",
      price: "R$1490,00",
      installments: "em até 10x (com acréscimo)",
      status: "closed" as const,
      documentsUrl: "https://example.com/docs"
    }
  ];

  return (
    <section id="eventos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-primary rounded-full p-4">
              <Compass className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Próximos Eventos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Participe das experiências de transformação que estão acontecendo em Curitiba
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-accent/50 rounded-lg p-8 max-w-md mx-auto">
            <div className="flex justify-center mb-4">
              <div className="bg-accent rounded-full p-3">
                <Compass className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">
              O que levar
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Confira o que você precisa levar!
            </p>
            <a 
              href="https://example.com/what-to-bring.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
              data-testid="link-what-to-bring"
            >
              Download da Lista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}