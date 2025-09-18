import VideoCard from "./VideoCard";
import { Video } from "lucide-react";

export default function VideoSection() {
  // todo: remove mock functionality
  const videos = [
    {
      title:
        "Desafio TOP #867 - Track Ponte de Pedra - Campo Grande - Brasil - De 07 a 10 de Julho de 2025",
      channel: "Legendários Campo Grande",
      subscribers: "5.56K",
      videoId: "RRBLpX6UFDo",
    },
    {
      title:
        "Desafio TOP #801 - Track Ponte de Pedra - Campo Grande - Brasil - De 30 de janeiro a 02 de fevereiro de 2025",
      channel: "Legendários Campo Grande",
      subscribers: "5.56K",
      videoId: "QDgV3T6tptI",
    },
    {
      title:
        "Desafio TOP #876 - Track Ponte de Pedra - Campo Grande - Brasil - De 07 a 10 de Julho de 2025",
      channel: "Legendários Campo Grande",
      subscribers: "5.56K",
      videoId: "RRBLpX6UFDo",
    },
    {
      title:
        "Desafio TOP ONE #682 - Track Ponte de Pedra - Campo Grande - Brasil - De 07 a 10 de Junho de 2023",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "CZcEKzzYc1A",
    },
    {
      title:
        "Histórias Dignas de Serem Contadas. Ep #01 Legendário #11.300, Antero Ribeiro",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "l-8oFiAgE04",
    },
    {
      title:
        "Desafio TOP667 - Track Ponte de Pedra - Campo Grande - Brasil - De 25 a 28 de Maio de 2023",
      channel: "Legendários Paraná",
      subscribers: "5.56K",
      videoId: "gPq-25Qc7hY",
    },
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
