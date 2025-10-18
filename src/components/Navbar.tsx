import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@/assets/wellnex-logo.png";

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-lg shadow-lg border-b"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <img
              src={logoImage}
              alt="Wellnex Systems"
              className="h-12 transition-transform hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("apps")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Our Apps
            </button>
            <button
              onClick={() => scrollToSection("why-wellnex")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection("coming-soon")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Coming Soon
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection("waitlist")}
              className="animate-glow"
            >
              Join Waitlist
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 bg-background/95 backdrop-blur-lg border-t animate-fade-in">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left px-4 py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("apps")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left px-4 py-2"
              >
                Our Apps
              </button>
              <button
                onClick={() => scrollToSection("why-wellnex")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left px-4 py-2"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection("coming-soon")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left px-4 py-2"
              >
                Coming Soon
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left px-4 py-2"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("waitlist")}
                className="mx-4"
              >
                Join Waitlist
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
