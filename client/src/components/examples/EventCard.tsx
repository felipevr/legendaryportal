import EventCard from '../EventCard';

export default function EventCardExample() {
  return (
    <div className="p-6 space-y-6">
      <EventCard
        title="TOP Warriors 1011"
        subtitle="Solteiros 18 a 29 anos (Transformação)"
        dates="15 a 18 de maio"
        location="Curitiba, PR"
        price="R$1490,00"
        installments="em até 10x (com acréscimo)"
        status="open"
        registrationUrl="https://example.com/register"
        documentsUrl="https://example.com/docs"
      />
      
      <EventCard
        title="TOP 1009"
        subtitle="Track Transformação"
        dates="01 a 05 de maio"
        location="Curitiba, PR"
        price="R$1490,00"
        installments="em até 10x (com acréscimo)"
        status="closed"
        documentsUrl="https://example.com/docs"
      />
    </div>
  );
}