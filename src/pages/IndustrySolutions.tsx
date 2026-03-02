import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Building2, Briefcase, Home, Store, CheckCircle, ArrowRight } from "lucide-react";

const solutionsData = {
  hospitality: {
    title: "Hospitality Solutions",
    subtitle: "Premium Furniture for Hotels, Restaurants & Resorts",
    icon: Building2,
    description: "Create memorable guest experiences with our premium hospitality furniture designed for comfort, durability, and style.",
    features: [
      "Custom lobby and reception furniture",
      "Restaurant and café seating solutions",
      "Hotel room furniture packages",
      "Conference and banquet hall setups",
      "Outdoor and poolside furniture",
      "Quick turnaround and bulk orders",
    ],
    stats: [
      { value: "500+", label: "Hotels Furnished" },
      { value: "15+", label: "Years Experience" },
      { value: "50+", label: "Cities Covered" },
    ],
  },
  corporate: {
    title: "Corporate Office Solutions",
    subtitle: "Modern Workspaces for Productive Teams",
    icon: Briefcase,
    description: "Transform your corporate environment with ergonomic workstations and executive furniture that enhances productivity and well-being.",
    features: [
      "Open-plan workstation systems",
      "Executive cabin furniture",
      "Conference room solutions",
      "Collaborative workspace setups",
      "Breakout and lounge areas",
      "Storage and filing systems",
    ],
    stats: [
      { value: "1000+", label: "Offices Furnished" },
      { value: "25+", label: "Years Experience" },
      { value: "100+", label: "Corporate Clients" },
    ],
  },
  residential: {
    title: "Residential Projects",
    subtitle: "Elegant Home Office & Living Spaces",
    icon: Home,
    description: "Bring sophistication to residential spaces with our carefully crafted furniture for developers, architects, and interior designers.",
    features: [
      "Builder and developer partnerships",
      "Model apartment furnishing",
      "Home office solutions",
      "Living room furniture packages",
      "Bedroom and storage solutions",
      "Custom design services",
    ],
    stats: [
      { value: "200+", label: "Projects Completed" },
      { value: "50+", label: "Builder Partners" },
      { value: "10K+", label: "Homes Furnished" },
    ],
  },
  retail: {
    title: "Retail Space Solutions",
    subtitle: "Eye-Catching Displays & Store Fixtures",
    icon: Store,
    description: "Maximize your retail space potential with innovative display solutions and store fixtures designed to enhance the shopping experience.",
    features: [
      "Custom display fixtures",
      "Point-of-sale furniture",
      "Store layout design",
      "Checkout counter solutions",
      "Storage and backroom systems",
      "Brand-specific customization",
    ],
    stats: [
      { value: "300+", label: "Stores Designed" },
      { value: "20+", label: "Retail Brands" },
      { value: "Pan-India", label: "Coverage" },
    ],
  },
};

const allSolutions = [
  { key: "hospitality", ...solutionsData.hospitality },
  { key: "corporate", ...solutionsData.corporate },
  { key: "residential", ...solutionsData.residential },
  { key: "retail", ...solutionsData.retail },
];

const IndustrySolutions = () => {
  const { type } = useParams<{ type?: string }>();
  const solution = type ? solutionsData[type as keyof typeof solutionsData] : null;

  // If no specific type, show all solutions overview
  if (!solution) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero */}
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-4">
              Industry Solutions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored furniture solutions for every industry. We understand unique requirements and deliver excellence.
            </p>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {allSolutions.map((sol) => (
                <Link
                  key={sol.key}
                  to={`/solutions/${sol.key}`}
                  className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <sol.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">
                    {sol.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{sol.subtitle}</p>
                  <div className="flex items-center text-primary font-medium">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  const Icon = solution.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-4">
              {solution.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">{solution.subtitle}</p>
            <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
            <Button className="mt-8" size="lg" asChild>
              <Link to="/quote">Request A Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {solution.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-serif font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-foreground mb-12 text-center">
            What We Offer
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solution.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3 bg-card border border-border rounded-xl p-6">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-muted-foreground mb-8">
            Let our experts help you create the perfect environment for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/quote">Get A Quote</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IndustrySolutions;
