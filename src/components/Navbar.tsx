import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/payal-logo.png";
interface DropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  
  { label: "About", href: "/about" },
  {
    label: "Product Range",
    dropdown: [
      { label: "All Products", href: "/product-range" },
      { label: "Wooden Workstations", href: "/product-range?category=WOODEN WORKSTATIONS" },
      { label: "Metal Base Workstations", href: "/product-range?category=METAL BASE WORKSTATIONS" },
      { label: "Partition-Based Workstations", href: "/product-range?category=PARTITION-BASED WORKSTATIONS" },
      { label: "Office Tables", href: "/product-range?category=OFFICE TABLES" },
      { label: "Conference Tables", href: "/product-range?category=CONFERENCE TABLES" },
    ],
  },
  {
    label: "Product Categories ",
    dropdown: [
      { label: "Furniture", href: "/products?category=furniture" },
      { label: "Lighting", href: "/products?category=lighting" },
      { label: "Decor", href: "/products?category=decor" },
      { label: "Textiles", href: "/products?category=textiles" },
      { label: "Outdoor", href: "/products?category=outdoor" },
    ],
  },
  {
    label: "Industry Solutions",
    dropdown: [
      { label: "Hospitality", href: "/solutions/hospitality" },
      { label: "Corporate Offices", href: "/solutions/corporate" },
      { label: "Residential Projects", href: "/solutions/residential" },
      { label: "Retail Spaces", href: "/solutions/retail" },
    ],
  },
  {
    label: "Manufacturing & Quality",
    href: "/manufacturing",
  },
  {
    label: "Download Catalogs",
    dropdown: [
      { label: "2024 Collection", href: "/catalogs/2024" },
      { label: "Premium Range", href: "/catalogs/premium" },
      { label: "Price List", href: "/catalogs/price-list" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
  },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Payal Decor Logo"
              className="h-12 lg:h-14 w-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.dropdown ? (
                  <>
                    <button className="nav-link flex items-center gap-1 py-2 text-sm font-medium tracking-wide">
                      {item.label}
                      <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                    </button>
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <div className="bg-background border border-border rounded-lg shadow-lg py-2 min-w-[200px]">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.label}
                            to={subItem.href}
                            className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.href || "/"}
                    className="nav-link py-2 text-sm font-medium tracking-wide"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Request A Quote Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button 
              className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6"
              asChild
            >
              <Link to="/quote">Request A Quote</Link>
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-muted rounded-full transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    onClick={() => toggleMobileDropdown(item.label)}
                    className="w-full flex items-center justify-between py-3 text-sm font-medium tracking-wide text-foreground"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeDropdown === item.label ? "max-h-64" : "max-h-0"
                    }`}
                  >
                    <div className="pl-4 py-2 space-y-1 border-l-2 border-primary/20">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.href}
                          className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  to={item.href || "/"}
                  className="block py-3 text-sm font-medium tracking-wide text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          
          {/* Mobile Request A Quote Button */}
          <div className="pt-4 border-t border-border mt-4">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              asChild
            >
              <Link to="/quote" onClick={() => setMobileMenuOpen(false)}>
                Request A Quote
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;