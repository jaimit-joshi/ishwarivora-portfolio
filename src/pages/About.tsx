import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import designerPortrait from "@/assets/designer-portrait.jpg";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              About
            </p>
            <h1 className="display-heading-lg">The Designer</h1>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="pb-20 md:pb-32 bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Image */}
            <div
              className={`relative transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={designerPortrait}
                  alt="Fashion Designer Portrait"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 -z-10" />
            </div>

            {/* Content */}
            <div
              ref={sectionRef}
              className={`space-y-8 lg:pt-12 transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="space-y-6">
                <h2 className="font-display text-3xl md:text-4xl tracking-wide">
                  Alexandra Chen
                </h2>
                <p className="text-xs tracking-[0.2em] uppercase text-primary font-body">
                  Junior Fashion Design Student
                </p>
              </div>

              <div className="space-y-4 body-text text-muted-foreground">
                <p>
                  Currently pursuing a Bachelor of Fine Arts in Fashion Design at 
                  Parsons School of Design, I am deeply passionate about exploring 
                  the intersection of conceptual narratives and wearable art.
                </p>
                <p>
                  My design philosophy centers on the dialogue between the body and 
                  garment—how fabric can transform, protect, and empower. I draw 
                  inspiration from architectural forms, organic textures, and the 
                  rich heritage of couture construction techniques.
                </p>
                <p>
                  With a commitment to sustainable practice, I explore innovative 
                  materials and mindful production methods, believing that the future 
                  of fashion must embrace responsibility without compromising creativity.
                </p>
              </div>

              {/* Interests */}
              <div className="space-y-4 pt-4">
                <h3 className="text-xs tracking-[0.2em] uppercase text-foreground font-body font-medium">
                  Design Interests
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Sustainable Fashion",
                    "Tailoring",
                    "Textile Innovation",
                    "Zero-Waste Design",
                    "Conceptual Collections",
                    "Draping",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="px-4 py-2 text-xs tracking-wider uppercase border border-border text-muted-foreground"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-4 pt-4">
                <Link to="/portfolio" className="btn-editorial">
                  View Work
                </Link>
                <Link to="/contact" className="btn-editorial-filled">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="section-spacing bg-card border-y border-border">
        <div className="container-fashion">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Education */}
            <div
              className={`space-y-8 transition-all duration-700 delay-600 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="display-heading-sm">Education</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-body">
                    2022 — Present
                  </p>
                  <h4 className="font-display text-xl">
                    Bachelor of Fine Arts, Fashion Design
                  </h4>
                  <p className="body-text-sm text-muted-foreground">
                    Parsons School of Design, New York
                  </p>
                </div>
                <div className="divider" />
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-body">
                    Summer 2023
                  </p>
                  <h4 className="font-display text-xl">
                    Couture Techniques Intensive
                  </h4>
                  <p className="body-text-sm text-muted-foreground">
                    Central Saint Martins, London
                  </p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div
              className={`space-y-8 transition-all duration-700 delay-800 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="display-heading-sm">Experience</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-body">
                    2024
                  </p>
                  <h4 className="font-display text-xl">Design Intern</h4>
                  <p className="body-text-sm text-muted-foreground">
                    Studio Nicholson, London
                  </p>
                </div>
                <div className="divider" />
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-body">
                    2023
                  </p>
                  <h4 className="font-display text-xl">
                    Costume Design Assistant
                  </h4>
                  <p className="body-text-sm text-muted-foreground">
                    New York City Ballet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
