import { useState, useEffect } from "react";
import { Instagram, Linkedin, Mail, Send } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";
const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    toast
  } = useToast();
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. I'll get back to you soon."
    });
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    setIsSubmitting(false);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  return <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-fashion">
          <div className={`max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              Contact
            </p>
            <h1 className="display-heading-lg mb-6">Let's Connect</h1>
            <p className="body-text text-muted-foreground max-w-xl">
              I'm always open to discussing new opportunities, collaborations, 
              or simply connecting with fellow creatives in the fashion industry.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-20 md:pb-32 bg-background">
        <div className="container-fashion">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Form */}
            <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-2">
                    Name
                  </label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="form-input" placeholder="Your name" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-2">
                    Email
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" placeholder="your@email.com" />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-2">
                    Subject
                  </label>
                  <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="form-input" placeholder="What's this about?" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-2">
                    Message
                  </label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required className="form-textarea" placeholder="Tell me about your project or inquiry..." />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-editorial-filled flex items-center gap-3 disabled:opacity-50">
                  {isSubmitting ? "Sending..." : <>
                      Send Message
                      <Send size={14} />
                    </>}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className={`space-y-12 lg:pt-8 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              {/* Direct Contact */}
              <div className="space-y-6">
                <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <a href="mailto:alexandra@atelier.com" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors duration-300 group">
                    <Mail size={20} className="text-muted-foreground group-hover:text-primary" />
                    <span className="body-text">vora.ishwari.11@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-6">
                <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                  Social
                </h3>
                <div className="space-y-4">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors duration-300 group">
                    <Instagram size={20} className="text-muted-foreground group-hover:text-primary" />
                    <span className="body-text">@style_by_ish</span>
                  </a>
                  <a href="https://www.linkedin.com/in/ishwari-vora?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BlWQvL7jASWy6MrC%2FzQH8tQ%3D%3D" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors duration-300 group">
                    <Linkedin size={20} className="text-muted-foreground group-hover:text-primary" />
                    <span className="body-text">Ishwari Vora</span>
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-6">
                <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-body font-medium">
                  Based In
                </h3>
                <p className="body-text text-muted-foreground">Boston Massachusetts
Open to opportunities worldwide<br />
                  Open to opportunities worldwide
                </p>
              </div>

              {/* Availability */}
              <div className="p-6 border border-border space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs tracking-[0.15em] uppercase text-foreground font-body">
                    Currently Available
                  </span>
                </div>
                <p className="body-text-sm text-muted-foreground">Open to internships.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Contact;