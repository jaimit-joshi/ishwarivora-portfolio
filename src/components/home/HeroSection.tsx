import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface HeroSectionProps {
  heroImage: string;
}

const HeroSection = ({ heroImage }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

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
            className={`font-body text-base md:text-lg font-bold leading-relaxed tracking-normal text-foreground max-w-xl mx-auto px-2 [text-wrap:balance] transition-all duration-700 delay-700 ${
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

    </section>
  );
};

export default HeroSection;
