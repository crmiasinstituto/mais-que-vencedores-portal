import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-4" : "py-6"
      }`}
    >
      <div className="container px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground text-lg">+</span>
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              + que <span className="text-primary">Vencedores</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollTo("pilares")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Os 5 Pilares
            </button>
            <button
              onClick={() => scrollTo("planos")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Planos
            </button>
            <Button variant="gold" size="lg" onClick={() => scrollTo("planos")}>
              Fazer Parte
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-6 pb-6 border-t border-border/20 pt-6">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollTo("pilares")}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Os 5 Pilares
              </button>
              <button
                onClick={() => scrollTo("planos")}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Planos
              </button>
              <Button variant="gold" size="lg" onClick={() => scrollTo("planos")} className="mt-4">
                Fazer Parte
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
