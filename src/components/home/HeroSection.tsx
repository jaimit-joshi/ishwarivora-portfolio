import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  heroImage: string;
}

const HeroSection = ({ heroImage }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("featured-projects");
    projectsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[560px] md:min-h-[620px] flex items-center justify-center overflow-hidden pb-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/70 z-10" />
        <img
          src={heroImage}
          alt="Fashion Design Hero"
          className={`w-full h-full object-contain transition-all duration-1000 ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
      </div>

      {/* Content */}
      <div className="container-fashion relative z-20 text-center pt-12">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Tagline */}
          <p
            className={`text-xs tracking-[0.3em] uppercase text-primary font-body transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Fashion Design Portfolio
          </p>

          {/* Main Heading */}
          <h1
            className={`display-heading-lg transition-all duration-700 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Ideas <span className="italic font-light">in</span>
            <br />
            Making
          </h1>

          {/* Subtitle */}
          <p
            className={`body-text text-muted-foreground max-w-md mx-auto transition-all duration-700 delay-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Exploring the intersection of conceptual design, sustainable practice, 
            and contemporary fashion through innovative construction techniques.
          </p>

          {/* CTA */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transition-all duration-700 delay-900 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link to="/portfolio" className="btn-editorial">
              View Portfolio
            </Link>
            <Link to="/about" className="btn-editorial-filled">
              About Me
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Button
        variant="ghost"
        onClick={scrollToProjects}
        className={`absolute h-auto rounded-none bg-transparent hover:bg-transparent bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-500 cursor-pointer ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: "1.1s" }}
      >
        <span className="text-xs tracking-[0.2em] uppercase font-body">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </Button>
    </section>
  );
};

export default HeroSection;
