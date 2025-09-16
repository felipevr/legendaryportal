import VideoCard from "./VideoCard";
import { Video } from "lucide-react";

export default function VideoSection() {
  // todo: remove mock functionality
  const videos = [
    {
      title: "Desafio Reto TOP ONE #572 - Track Transformação- Curitiba - Brasil - De 07 a 10 de Junho de 2023",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "CZcEKzzYc1A"
    },
    {
      title: "Histórias Dignas de Serem Contadas. Ep #01 Legendário #11.300, Antero Ribeiro",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "l-8oFiAgE04"
    },
    {
      title: "Desafio Reto TOP513 - Track Superação - Maringá - Brasil - De 25 a 28 de Maio de 2023",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "gPq-25Qc7hY"
    },
    {
      title: "Desafio Reto TOP510 - Track Transformação - Curitiba - Brasil - De 28 de Abril a 01 de Maio de 2023",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "Eyg4sKfbzLQ"
    },
    {
      title: "Histórias Dignas de Serem Contadas. Ep #05 Legendário #28113 Saulo Lins",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "3QW4BFdahwQ"
    },
    {
      title: "Histórias Dignas de Serem Contadas. Ep #02 Legendários #20.568 Betão e Legendário #34.605 Rafael",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "8ChMsqnLjnk"
    }
  ];

  return (
    <section id="videos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-primary rounded-full p-4">
              <Video className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Últimos Eventos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Assista aos vídeos dos nossos desafios e histórias de transformação
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {videos.map((video, index) => (
            <VideoCard key={index} {...video} />
          ))}
        </div>
      </div>
    </section>
  );
}