import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Factory, Shield, Award, Leaf, Cog, Users, CheckCircle } from "lucide-react";

const capabilities = [
  {
    icon: Factory,
    title: "State-of-the-Art Facility",
    description: "50,000 sq. ft. manufacturing plant equipped with modern CNC machines and automated production lines.",
  },
  {
    icon: Cog,
    title: "Advanced Technology",
    description: "Computer-aided design and manufacturing (CAD/CAM) for precision engineering and consistent quality.",
  },
  {
    icon: Shield,
    title: "Quality Control",
    description: "Multi-stage quality inspection process ensuring every product meets international standards.",
  },
  {
    icon: Award,
    title: "ISO Certified",
    description: "ISO 9001:2015 certified manufacturing processes with documented quality management systems.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Eco-friendly materials and processes with focus on reducing environmental impact.",
  },
  {
    icon: Users,
    title: "Skilled Workforce",
    description: "200+ trained professionals including engineers, designers, and skilled craftsmen.",
  },
];

const processes = [
  { step: "01", title: "Design & Engineering", desc: "Custom designs using CAD software with client approval" },
  { step: "02", title: "Material Selection", desc: "Premium raw materials sourced from certified suppliers" },
  { step: "03", title: "CNC Machining", desc: "Precision cutting and shaping with computer-controlled machines" },
  { step: "04", title: "Assembly", desc: "Expert assembly by trained craftsmen following SOPs" },
  { step: "05", title: "Finishing", desc: "Premium finishes including laminates, veneers, and powder coating" },
  { step: "06", title: "Quality Check", desc: "Multi-point inspection before packaging and dispatch" },
];

const certifications = [
  "ISO 9001:2015",
  "ISO 14001:2015",
  "BIFMA Certified",
  "Greenguard Certified",
  "FSC Certified Materials",
];

const Manufacturing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6">
              Manufacturing & Quality
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our state-of-the-art manufacturing facility combines traditional craftsmanship with 
              modern technology to deliver furniture that exceeds expectations in quality, durability, 
              and design excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-foreground text-center mb-12">
            Our Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap) => (
              <div key={cap.title} className="bg-card border border-border rounded-xl p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <cap.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{cap.title}</h3>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-foreground text-center mb-4">
            Our Manufacturing Process
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            A systematic approach ensuring quality at every stage
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processes.map((proc) => (
              <div key={proc.step} className="bg-background rounded-xl p-6 border border-border">
                <span className="text-4xl font-serif font-bold text-primary/30">{proc.step}</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">{proc.title}</h3>
                <p className="text-sm text-muted-foreground">{proc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Certifications */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-6">
                Quality Assurance
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Quality is not just a goal—it's our foundation. Every piece of furniture 
                undergoes rigorous testing and inspection to ensure it meets our exacting 
                standards and exceeds customer expectations.
              </p>
              <div className="space-y-3">
                {[
                  "100% inspection at each production stage",
                  "Load testing and durability assessment",
                  "Finish quality and color consistency checks",
                  "Dimensional accuracy verification",
                  "Pre-dispatch quality audit",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">Certifications</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {certifications.map((cert) => (
                  <div key={cert} className="bg-primary/5 rounded-lg p-4 text-center">
                    <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                    <span className="text-sm font-medium text-foreground">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
            Experience Our Quality
          </h2>
          <p className="text-muted-foreground mb-8">
            Schedule a factory visit or request samples to experience our quality firsthand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/quote">Request A Quote</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Schedule A Visit</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Manufacturing;
