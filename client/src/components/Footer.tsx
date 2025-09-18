import { Compass, Youtube, Instagram, Facebook } from "lucide-react";
import compassLogo from "@assets/generated_images/Rustic_compass_logo_de6c68ca.png";

export default function Footer() {
  const handleSocialClick = (platform: string) => {
    console.log(`${platform} social link clicked`);
  };

  return (
    <footer className="bg-card border-t border-card-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo and Mission */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={compassLogo} 
                alt="Legendários Logo" 
                className="w-10 h-10 rounded-full"
              />
              <span className="font-heading font-bold text-xl text-primary">
                Legendários
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Transformação de homens, famílias e comunidades através de experiências 
              que levam à descoberta do verdadeiro potencial.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="font-heading font-semibold text-lg mb-4">Links Rápidos</h3>
            <nav className="space-y-2">
              <a 
                href="#inicio" 
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-link-inicio"
              >
                Início
              </a>
              <a 
                href="#sobre" 
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-link-sobre"
              >
                Sobre Nós
              </a>
              <a 
                href="#eventos" 
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-link-eventos"
              >
                Eventos
              </a>
              <a 
                href="#videos" 
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-link-videos"
              >
                Vídeos
              </a>
              <a 
                href="#global" 
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-link-global"
              >
                Presença Global
              </a>
            </nav>
          </div>

          {/* Social Media */}
          <div className="md:col-span-1">
            <h3 className="font-heading font-semibold text-lg mb-4">Siga-nos</h3>
            <div className="flex space-x-4">
              <button
                onClick={() => handleSocialClick('YouTube')}
                className="p-2 bg-muted rounded-full hover-elevate text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-youtube"
              >
                <Youtube className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSocialClick('Instagram')}
                className="p-2 bg-muted rounded-full hover-elevate text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSocialClick('Facebook')}
                className="p-2 bg-muted rounded-full hover-elevate text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-card-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Legendários. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}