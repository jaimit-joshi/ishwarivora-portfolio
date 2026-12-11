import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
const navLinks = [{
  name: "Home",
  path: "/"
}, {
  name: "Portfolio",
  path: "/portfolio"
}, {
  name: "About Me",
  path: "/about"
}, {
  name: "Resume",
  path: "/resume"
}, {
  name: "Contact",
  path: "/contact"
}];
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  return <>
      <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/95 backdrop-blur-sm" : "bg-background"}`}>
        <nav className="container-fashion">
          <div className="relative flex items-center justify-between h-20 md:h-32 md:flex-col md:justify-center md:gap-5">
            {/* Logo */}
            <Link to="/" className="relative z-50">
              <span className="font-display text-xl md:text-2xl tracking-[0.2em] uppercase text-foreground">ISHWARI VORA</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => <Link key={link.path} to={link.path} className={`nav-link ${location.pathname === link.path ? "text-foreground" : ""}`}>
                  {link.name}
                </Link>)}
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="relative z-50 md:hidden text-foreground" aria-label="Toggle menu" aria-expanded={isOpen}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-background transition-all duration-500 md:hidden ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => <Link key={link.path} to={link.path} className={`display-heading-sm text-foreground transition-all duration-300 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`} style={{
          transitionDelay: `${index * 100}ms`
        }}>
              {link.name}
            </Link>)}
        </div>
      </div>
    </>;
};
export default Navigation;