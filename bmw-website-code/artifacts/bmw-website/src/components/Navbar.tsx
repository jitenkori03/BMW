import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Models", href: "#models" },
    { name: "Performance", href: "#performance" },
    { name: "M Division", href: "#m-division" },
    { name: "Technology", href: "#technology" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-3xl font-display font-bold tracking-widest text-white" data-testid="link-home">
          BMW
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-primary transition-colors tracking-wide uppercase"
              data-testid={`link-${link.name.toLowerCase().replace(" ", "-")}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black uppercase tracking-wider font-display font-semibold" data-testid="button-configure">
            Configure
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white uppercase tracking-wider font-display font-semibold" data-testid="button-test-drive">
            Test Drive
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 py-6 px-6 flex flex-col space-y-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-white hover:text-primary transition-colors tracking-wide uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col space-y-3 pt-4 border-t border-white/10">
            <Button variant="outline" className="w-full border-white/20 text-white uppercase tracking-wider font-display" data-testid="button-mobile-configure">
              Configure
            </Button>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white uppercase tracking-wider font-display" data-testid="button-mobile-test-drive">
              Test Drive
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
