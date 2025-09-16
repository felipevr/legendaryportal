import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Eye } from "lucide-react";

interface VideoCardProps {
  title: string;
  channel: string;
  subscribers: string;
  videoId: string;
  thumbnail?: string;
}

export default function VideoCard({ 
  title, 
  channel, 
  subscribers, 
  videoId,
  thumbnail 
}: VideoCardProps) {
  const handlePlayVideo = () => {
    console.log('Playing video:', videoId);
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  const thumbnailUrl = thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <Card className="overflow-hidden hover-elevate">
      <div className="relative aspect-video bg-black">
        <img 
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
          }}
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <Button 
            variant="outline" 
            size="lg"
            onClick={handlePlayVideo}
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid={`button-play-${videoId}`}
          >
            <Play className="w-6 h-6 mr-2" />
            Assistir
          </Button>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <Eye className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm line-clamp-2 mb-2 leading-tight">
              {title}
            </h3>
            <div className="text-xs text-muted-foreground">
              <p className="font-medium">{channel}</p>
              <p>{subscribers} subscribers</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}