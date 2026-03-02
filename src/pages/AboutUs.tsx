import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Users, Factory, Target, CheckCircle } from "lucide-react";

const milestones = [
  { year: "1995", title: "Company Founded", description: "Started with a vision to transform office spaces" },
  { year: "2005", title: "First Manufacturing Unit", description: "Established state-of-the-art production facility" },
  { year: "2012", title: "Pan-India Presence", description: "Expanded operations across all major cities" },
  { year: "2018", title: "ISO Certification", description: "Achieved ISO 9001:2015 quality certification" },
  { year: "2023", title: "Global Exports", description: "Started exporting to 15+ countries worldwide" },
];

const values = [
  { icon: Award, title: "Quality Excellence", description: "Premium materials and craftsmanship in every product" },
  { icon: Users, title: "Customer Focus", description: "Tailored solutions that exceed expectations" },
  { icon: Factory, title: "Innovation", description: "Continuous R&D for modern workspace solutions" },
  { icon: Target, title: "Sustainability", description: "Eco-friendly practices and materials" },
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6">
              About Décor
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over 25 years, we've been crafting premium office furniture that transforms 
              workspaces into productive, inspiring environments. Our commitment to quality, 
              innovation, and customer satisfaction has made us a trusted partner for businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="bg-primary/5 rounded-2xl p-8 lg:p-10">
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To design and manufacture innovative office furniture solutions that enhance 
                productivity, comfort, and well-being in modern workspaces. We strive to deliver 
                exceptional value through superior craftsmanship, sustainable practices, and 
                personalized customer service.
              </p>
            </div>
            <div className="bg-secondary/50 rounded-2xl p-8 lg:p-10">
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the global leader in office furniture solutions, recognized for our 
                commitment to innovation, quality, and sustainability. We envision a future 
                where every workspace reflects the unique identity and aspirations of the 
                organizations we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-foreground text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-foreground text-center mb-12">
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden lg:block" />
            <div className="space-y-8 lg:space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex flex-col lg:flex-row items-center gap-4 lg:gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="bg-card border border-border rounded-xl p-6">
                      <span className="text-primary font-semibold">{milestone.year}</span>
                      <h3 className="text-lg font-semibold text-foreground mt-1">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background z-10 hidden lg:block" />
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-6">
                Why Choose Us?
              </h2>
              <div className="space-y-4">
                {[
                  "25+ years of industry experience",
                  "State-of-the-art manufacturing facilities",
                  "ISO 9001:2015 certified processes",
                  "Custom design and manufacturing capabilities",
                  "Pan-India delivery and installation",
                  "Comprehensive after-sales support",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-8" asChild>
                <Link to="/contact">Get In Touch</Link>
              </Button>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-secondary/40 rounded-2xl aspect-square flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl font-serif font-bold text-primary mb-2">25+</div>
                <div className="text-lg text-foreground font-medium">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
