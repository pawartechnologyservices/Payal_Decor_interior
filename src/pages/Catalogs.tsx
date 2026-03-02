import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { FileDown, FileText, Book, ListOrdered } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const catalogs = [
  {
    id: "2024-collection",
    title: "2024 Collection",
    description: "Complete catalog featuring our latest designs and innovations for the modern workspace.",
    icon: Book,
    pages: "120 Pages",
    size: "25 MB",
    featured: true,
  },
  {
    id: "premium-range",
    title: "Premium Range",
    description: "Exclusive executive furniture collection with premium finishes and materials.",
    icon: FileText,
    pages: "48 Pages",
    size: "12 MB",
    featured: true,
  },
  {
    id: "price-list",
    title: "Price List 2024",
    description: "Comprehensive price list with product codes, dimensions, and pricing details.",
    icon: ListOrdered,
    pages: "32 Pages",
    size: "5 MB",
    featured: false,
  },
  {
    id: "workstations",
    title: "Workstations Catalog",
    description: "Detailed catalog of all workstation types with specifications and configurations.",
    icon: FileText,
    pages: "64 Pages",
    size: "18 MB",
    featured: false,
  },
  {
    id: "seating",
    title: "Seating Solutions",
    description: "Ergonomic chairs and seating options for every workspace requirement.",
    icon: FileText,
    pages: "40 Pages",
    size: "10 MB",
    featured: false,
  },
  {
    id: "storage",
    title: "Storage & Filing",
    description: "Complete range of storage solutions, filing cabinets, and organizational furniture.",
    icon: FileText,
    pages: "28 Pages",
    size: "8 MB",
    featured: false,
  },
];

const Catalogs = () => {
  const { toast } = useToast();

  const handleDownload = (catalogTitle: string) => {
    toast({
      title: "Download Started",
      description: `${catalogTitle} is being downloaded...`,
    });
  };

  const featuredCatalogs = catalogs.filter((c) => c.featured);
  const otherCatalogs = catalogs.filter((c) => !c.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-4">
            Download Catalogs
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse and download our product catalogs to explore our complete range of office furniture solutions.
          </p>
        </div>
      </section>

      {/* Featured Catalogs */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground mb-8">
            Featured Catalogs
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredCatalogs.map((catalog) => (
              <div
                key={catalog.id}
                className="bg-card border border-border rounded-2xl p-8 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <catalog.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{catalog.title}</h3>
                    <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                      <span>{catalog.pages}</span>
                      <span>•</span>
                      <span>{catalog.size}</span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 flex-grow">{catalog.description}</p>
                <Button onClick={() => handleDownload(catalog.title)} className="w-full">
                  <FileDown className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Catalogs */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground mb-8">
            All Catalogs
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherCatalogs.map((catalog) => (
              <div
                key={catalog.id}
                className="bg-background border border-border rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <catalog.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{catalog.title}</h3>
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span>{catalog.pages}</span>
                      <span>•</span>
                      <span>{catalog.size}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{catalog.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownload(catalog.title)}
                  className="w-full"
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Custom Catalog */}
      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">
            Need a Custom Catalog?
          </h2>
          <p className="text-muted-foreground mb-8">
            Contact us for customized product presentations tailored to your specific requirements.
          </p>
          <Button size="lg" asChild>
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Catalogs;
