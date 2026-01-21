import { useRef, useEffect, useState } from "react";

const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-spacing bg-card border-y border-border"
    >
      <div className="container-fashion">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Quote */}
          <blockquote
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed tracking-wide italic text-foreground">
              "Fashion is not just about clothing—it's a dialogue between the body, 
              the material, and the moment. Each stitch carries intention, 
              each silhouette tells a story."
            </p>
          </blockquote>

          {/* Divider */}
          <div
            className={`w-16 h-px bg-primary mx-auto transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />

          {/* Values */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 transition-all duration-700 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {[
              {
                title: "Concept",
                description: "Every collection begins with a narrative—research-driven explorations that push creative boundaries.",
              },
              {
                title: "Craft",
                description: "Meticulous construction techniques and attention to detail define the quality of each piece.",
              },
              {
                title: "Sustainability",
                description: "Conscious material choices and mindful production practices for a more responsible future.",
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="space-y-3"
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                  {value.title}
                </h3>
                <p className="body-text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
