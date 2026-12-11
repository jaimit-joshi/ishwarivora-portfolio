import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import designerPortrait from "@/assets/designer-portrait.jpg";

const experience = [
  {
    role: "Fashion Design Intern",
    organization: "Bondij Inc. DBA Bondij Clothing",
    dates: "September 2025 – December 2025",
    description: "Supported trend, color, fabric, and market research for 3+ capsule collections per season. Created design sketches, technical flats, and presentation tools for 15+ styles using Adobe Illustrator. Assisted with fit notes, measurements, and construction standards, while tracking samples, organizing sample libraries, and managing visual merchandising displays.",
  },
  {
    role: "Student Ambassador",
    organization: "Massachusetts College of Art & Design",
    dates: "September 2024 – Present",
    description: "Deliver 5+ campus tours per week and guide prospective students on academic resources and programs. Plan orientation workshops, community-building events, and cultural initiatives supporting diversity, equity, and inclusion.",
  },
  {
    role: "Fashion Stylist & Creative Director",
    organization: "Sheher ki Ladki (Digital Platform)",
    dates: "March 2020 – January 2021",
    description: "Directed 10+ editorial fashion shoots, curating wardrobe, makeup, hair, and locations. Collaborated with photographers, models, 5+ brands, and influencers on campaign imagery and lookbooks, and managed trend analysis, content curation, and audience engagement.",
  },
  {
    role: "Founder & Creative Director",
    organization: "Hand-Painted Textile Label (Independent)",
    dates: "January 2018 – May 2019",
    description: "Designed and produced 50+ customizable hand-painted textile garments with original fashion illustration and adapted pattern work. Managed client consultation, production, quality control, order fulfillment, and delivery, building repeat clientele of 30+ customers.",
  },
];

const competencies = [
  { title: "Technical Design & Fit", skills: "Technical flats, design sketches, product specifications, spec sheets, fit lists, fitting notes, measurements, construction standards, fit analysis, grading, fittings, tech packs, sample management." },
  { title: "Design & Construction", skills: "Fashion design, fashion illustration, pattern drafting, pattern making, draping, garment construction, flat sketching." },
  { title: "Product Development", skills: "Concept reviews, trend research, color research, fabric research, market research, colorway development, product quality." },
  { title: "Software & Tools", skills: "Adobe Illustrator, Adobe Photoshop, Adobe InDesign, CLO-3D, Canva, Microsoft Office Suite." },
  { title: "Industry & Business", skills: "Cross-functional collaboration, attention to detail, creative and analytical mindset, proactive problem-solving, visual merchandising, creative direction, client relations." },
];

const About = () => (
  <Layout>
    <section className="pt-8 pb-4 md:pt-10 md:pb-6 bg-background">
      <div className="container-fashion">
        <h1 className="text-xs tracking-[0.3em] uppercase text-primary font-body">About Me</h1>
      </div>
    </section>
    <section className="pb-20 md:pb-32 bg-background">
      <div className="container-fashion">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="relative">
            <img src={designerPortrait} alt="Fashion Designer Portrait" className="w-full h-auto object-contain" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 -z-10" />
          </div>
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl tracking-wide">Ishwari Vora</h2>
              <p className="text-xs tracking-[0.2em] uppercase text-primary font-body">BFA Fashion Design Student</p>
              <p className="body-text-sm text-muted-foreground">Boston, MA · Open to relocate</p>
            </div>
            <div className="space-y-4 body-text text-muted-foreground">
              <p>I am a Fashion Design student pursuing a Bachelor of Fine Arts at Massachusetts College of Art & Design, with a strong foundation in garment construction and product development. My practice brings together creative exploration and technical execution, supporting apparel from concept through production.</p>
              <p>My experience spans trend research, design sketches, technical flats, fit support, and sample management. During my internship at Bondij Clothing, I contributed to seasonal capsule collections and developed sketches and technical flats for more than 15 styles, partnering with cross-functional teams to communicate design intent and address product issues.</p>
              <p>From directing editorial fashion shoots to founding an independent hand-painted textile label, I bring a background in visual storytelling, creative direction, and client collaboration. I am detail-oriented and highly organized, with proficiency in Adobe Illustrator and PLM and a collaborative approach to fast-paced retail environments.</p>
            </div>
            <div className="space-y-4 pt-4">
              <h3 className="text-xs tracking-[0.2em] uppercase text-foreground font-body font-medium">Design Interests</h3>
              <div className="flex flex-wrap gap-3">
                {["Technical Design", "Product Development", "Textile Design", "Fashion Illustration", "Pattern Making", "Draping", "Garment Construction", "Ready-to-wear fashion"].map(interest => (
                  <span key={interest} className="px-4 py-2 text-xs tracking-wider uppercase border border-border text-muted-foreground">{interest}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/portfolio" className="btn-editorial">View Work</Link>
              <Link to="/resume" className="btn-editorial">View Resume</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section-spacing bg-card border-y border-border">
      <div className="container-fashion grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        <div className="space-y-8">
          <h2 className="font-display text-3xl">Education & Awards</h2>
          <div className="space-y-3">
            <h3 className="font-display text-xl">Bachelor of Fine Arts, Fashion Design</h3>
            <p className="body-text-sm text-muted-foreground">Massachusetts College of Art & Design</p>
            <p className="body-text-sm text-muted-foreground">August 2023 – May 2027</p>
            <p className="body-text-sm text-muted-foreground">Coursework: Digital & Technical Design, Textile Design, Fashion Illustration, Product Development, Pattern Making & Garment Construction, Creative Business Strategy, Fibers, Accessory Design.</p>
          </div>
          <div className="divider" />
          <div className="space-y-5 border-l-2 border-primary pl-5">
            <p className="font-display text-xl md:text-2xl font-semibold leading-snug text-foreground">Studio Foundation Award — Academic Excellence</p>
            <p className="font-display text-xl md:text-2xl font-semibold leading-snug text-foreground">2nd Place, “The Cut” Upcycling Competition — Hive & Colony x MassArt (June 2026)</p>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="font-display text-3xl">Experience</h2>
          {experience.map(item => (
            <div key={item.role} className="space-y-3">
              <h3 className="font-display text-xl">{item.role}</h3>
              <p className="body-text-sm text-foreground">{item.organization}</p>
              <p className="body-text-sm text-muted-foreground">{item.dates}</p>
              <p className="body-text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section-spacing bg-background">
      <div className="container-fashion">
        <h2 className="font-display text-3xl mb-10">Core Competencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {competencies.map(group => (
            <div key={group.title} className="space-y-3">
              <h3 className="font-display text-xl">{group.title}</h3>
              <p className="body-text-sm text-muted-foreground">{group.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
