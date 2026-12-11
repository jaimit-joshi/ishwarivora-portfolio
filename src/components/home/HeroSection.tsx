import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import coverLeft from "@/assets/homepage-cover-left-blended.png.asset.json";
import coverRight from "@/assets/homepage-cover-right-blended.png.asset.json";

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
        <div className={`absolute inset-0 flex justify-center transition-all duration-1000 ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}>
          <div className="flex-1 min-w-0 h-full overflow-hidden">
            <img src={coverLeft.url} alt="" aria-hidden="true" className="w-full h-full object-fill" />
          </div>
          <img
            src={heroImage}
            alt="Fashion Design Hero"
            className="h-full w-auto max-w-full shrink-0 object-contain"
          />
          <div className="flex-1 min-w-0 h-full overflow-hidden">
            <img src={coverRight.url} alt="" aria-hidden="true" className="w-full h-full object-fill" />
          </div>
        </div>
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
            className={`body-text text-foreground max-w-md mx-auto transition-all duration-700 delay-700 ${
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
