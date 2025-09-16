import { Compass, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import compassLogo from "@assets/generated_images/Rustic_compass_logo_de6c68ca.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Mobile menu toggled:', !isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={compassLogo} 
              alt="Legendários Logo" 
              className="w-10 h-10 rounded-full"
            />
            <span className="font-heading font-bold text-xl text-primary">
              Legendários
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#inicio" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-inicio"
            >
              Início
            </a>
            <a 
              href="#sobre" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-sobre"
            >
              Sobre
            </a>
            <a 
              href="#eventos" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-eventos"
            >
              Eventos
            </a>
            <a 
              href="#videos" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-videos"
            >
              Vídeos
            </a>
            <a 
              href="#global" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-global"
            >
              Global
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMenu}
            className="md:hidden"
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#inicio" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="link-mobile-inicio"
              >
                Início
              </a>
              <a 
                href="#sobre" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="link-mobile-sobre"
              >
                Sobre
              </a>
              <a 
                href="#eventos" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="link-mobile-eventos"
              >
                Eventos
              </a>
              <a 
                href="#videos" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="link-mobile-videos"
              >
                Vídeos
              </a>
              <a 
                href="#global" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                data-testid="link-mobile-global"
              >
                Global
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}