import VideoCard from '../VideoCard';

export default function VideoCardExample() {
  return (
    <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <VideoCard
        title="Desafio Reto TOP ONE #572 - Track Transformação- Curitiba - Brasil - De 07 a 10 de Junho de 2023"
        channel="Legendários Paraná"
        subscribers="5.56K"
        videoId="CZcEKzzYc1A"
      />
      
      <VideoCard
        title="Histórias Dignas de Serem Contadas. Ep #01 Legendário #11.300, Antero Ribeiro"
        channel="Legendários Paraná"
        subscribers="5.56K"
        videoId="l-8oFiAgE04"
      />
      
      <VideoCard
        title="Desafio Reto TOP513 - Track Superação - Maringá - Brasil - De 25 a 28 de Maio de 2023"
        channel="Legendários Paraná"
        subscribers="5.56K"
        videoId="gPq-25Qc7hY"
      />
    </div>
  );
}