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
  return <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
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
            <div className={`relative transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="aspect-[3/4] overflow-hidden">
                <img src={designerPortrait} alt="Fashion Designer Portrait" className="w-full h-full object-cover" />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 -z-10" />
            </div>

            {/* Content */}
            <div ref={sectionRef} className={`space-y-8 lg:pt-12 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="space-y-6">
                <h2 className="font-display text-3xl md:text-4xl tracking-wide">Ishwari Vora</h2>
                <p className="text-xs tracking-[0.2em] uppercase text-primary font-body">
                  Junior Fashion Design Student
                </p>
              </div>

              <div className="space-y-4 body-text text-muted-foreground">
                <p>
                  I am a Fashion Design student with a strong and evolving interest in visual communication and storytelling. My academic training has provided me with a solid foundation in garment construction, textile development, and fashion illustration, equipping me with both technical proficiency and an understanding of materiality. Beyond these core skills, I am increasingly drawn to the conceptual and communicative potential of design—how fashion can function as a visual language that conveys ideas, emotions, and cultural narratives.
                </p>
                <p>
                  I am particularly interested in the intersection of fashion and communication design, where garments extend beyond aesthetics to become mediums of expression, dialogue, and social commentary. I view design as a powerful tool for shaping narratives, influencing perception, and amplifying voices that may otherwise remain unheard. Through this interdisciplinary approach, I aim to create work that is not only visually compelling but also intentional, research-driven, and culturally resonant.
                </p>
                <p>
                  As I continue to develop my practice, I am eager to explore projects that integrate fashion with visual storytelling, branding, and narrative-driven design, allowing aesthetics to serve a deeper purpose rooted in meaning, identity, and impact.
                </p>
              </div>

              {/* Interests */}
              <div className="space-y-4 pt-4">
                <h3 className="text-xs tracking-[0.2em] uppercase text-foreground font-body font-medium">
                  Design Interests
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["Sustainable Fashion", "Digital Design", "Textile Innovation", "Zero-Waste Design", "Conceptual Collections", "Draping", "Functional Designs"].map(interest => <span key={interest} className="px-4 py-2 text-xs tracking-wider uppercase border border-border text-muted-foreground">
                      {interest}
                    </span>)}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-4 pt-4">
                <Link to="/portfolio" className="btn-editorial">
                  View Work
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
            <div className={`space-y-8 transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  
                  <h4 className="font-display text-xl">
                    Bachelor of Fine Arts, Fashion Design
                  </h4>
                  <p className="body-text-sm text-muted-foreground">Massachusetts College of Art and Design</p>
                </div>
                <div className="divider" />
                
              </div>
            </div>

            {/* Experience */}
            <div className={`space-y-8 transition-all duration-700 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              
              
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default About;