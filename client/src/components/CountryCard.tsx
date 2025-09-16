import { Card, CardContent } from "@/components/ui/card";

interface CountryCardProps {
  country: string;
  count: string;
  flag: string;
}

export default function CountryCard({ country, count, flag }: CountryCardProps) {
  return (
    <Card className="hover-elevate text-center">
      <CardContent className="p-6">
        <div className="text-4xl mb-4">{flag}</div>
        <div className="font-heading font-bold text-2xl md:text-3xl text-primary mb-2">
          {count}
        </div>
        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          legendários
        </div>
        <div className="text-xs font-semibold text-foreground mt-1 uppercase">
          {country}
        </div>
      </CardContent>
    </Card>
  );
}