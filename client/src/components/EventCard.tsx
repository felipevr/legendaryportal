import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, CreditCard, FileText } from "lucide-react";

interface EventCardProps {
  title: string;
  subtitle: string;
  dates: string;
  location: string;
  price: string;
  installments: string;
  status: 'open' | 'closed';
  registrationUrl?: string;
  documentsUrl?: string;
}

export default function EventCard({
  title,
  subtitle,
  dates,
  location,
  price,
  installments,
  status,
  registrationUrl,
  documentsUrl
}: EventCardProps) {
  const handleRegister = () => {
    console.log('Registration clicked for:', title);
    if (registrationUrl) {
      window.open(registrationUrl, '_blank');
    }
  };

  const handleDocuments = () => {
    console.log('Documents clicked for:', title);
    if (documentsUrl) {
      window.open(documentsUrl, '_blank');
    }
  };

  return (
    <Card className="hover-elevate border-l-4 border-l-primary">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="font-heading text-xl mb-2">{title}</CardTitle>
            <p className="text-muted-foreground font-medium">{subtitle}</p>
          </div>
          <Badge 
            variant={status === 'open' ? 'default' : 'secondary'}
            className="ml-2"
          >
            {status === 'open' ? 'Inscrições Abertas' : 'Encerradas'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 mr-2" />
          {dates}
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 mr-2" />
          {location}
        </div>

        <div className="bg-muted p-4 rounded-md">
          <div className="flex items-center mb-2">
            <CreditCard className="w-4 h-4 mr-2" />
            <span className="font-semibold">CARTÃO DE CRÉDITO ou PIX:</span>
          </div>
          <p className="text-sm">
            • {price} à vista ou {installments}
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <Button 
            variant={status === 'open' ? 'default' : 'secondary'}
            className="flex-1"
            disabled={status === 'closed'}
            onClick={handleRegister}
            data-testid={`button-register-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {status === 'open' ? 'Inscrições' : 'Inscrições Encerradas'}
          </Button>
          
          {documentsUrl && (
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleDocuments}
              data-testid={`button-documents-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <FileText className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}