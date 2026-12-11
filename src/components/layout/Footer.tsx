import { Link, useLocation } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";
const Footer = () => {
  const { pathname } = useLocation();
  const currentYear = new Date().getFullYear();
  return <footer className="bg-background border-t border-border">
      <div className="container-fashion py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <span className="font-display text-xl tracking-[0.2em] uppercase text-foreground">ISHWARI VORA</span>
            <p className="body-text-sm text-muted-foreground max-w-xs">
              Fashion design portfolio showcasing collections, technical work, and creative vision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            {pathname !== "/about" && <h4 className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body font-medium">
              Navigate
            </h4>}
            <div className="flex flex-col gap-3">
              <Link to="/portfolio" className="nav-link w-fit">Portfolio</Link>
              <Link to="/about" className="nav-link w-fit">About Me</Link>
              <Link to="/resume" className="nav-link w-fit">Resume</Link>
              <Link to="/contact" className="nav-link w-fit">Contact</Link>
            </div>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h4 className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body font-medium">
              Connect
            </h4>
            <div className="flex gap-4">
              <a href="mailto:vora.ishwari.11@gmail.com" className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300" aria-label="Email">
                <Mail size={20} />
              </a>
              <a href="https://www.linkedin.com/in/ishwari-vora" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/style_by_ish?lqvp=MXNwaXpzM3NleXd0MA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider mt-12 mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground">
          
          <p className="text-xs tracking-wider">
            Designed with passion for fashion
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;