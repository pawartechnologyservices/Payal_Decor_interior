import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductRangeSidebar from "@/components/ProductRangeSidebar";
import ProductRangeCard from "@/components/ProductRangeCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export const productRangeCategories = [
  "All",
  "WOODEN WORKSTATIONS",
  "PARTITION-BASED WORKSTATIONS",
  "MANAGERIAL EXCELLENCE CHAIR",
  "OFFICE TABLES",
  "METAL BASE WORKSTATIONS",
  "ELITE LEADERSHIP CHAIR",
  "CONFERENCE TABLES",
  "STORAGE SOLUTIONS",
];

export const productCategories = [
  "All",
  "TITAN SERIES",
  "ELITE SERIES",
  "CLASSIC SERIES",
  "MODERN SERIES",
  "EXECUTIVE SERIES",
];

const allProducts = [
  {
    id: "1",
    name: "Elegant-50 Pro Workstation",
    image: product1,
    category: "METAL BASE WORKSTATIONS",
    series: "TITAN SERIES",
  },
  {
    id: "2",
    name: "Sleek Pro Workstation",
    image: product2,
    category: "METAL BASE WORKSTATIONS",
    series: "ELITE SERIES",
  },
  {
    id: "3",
    name: "Fusion Pro Workstation",
    image: product3,
    category: "WOODEN WORKSTATIONS",
    series: "CLASSIC SERIES",
  },
  {
    id: "4",
    name: "Dynamic-50 Pro Workstation",
    image: product4,
    category: "WOODEN WORKSTATIONS",
    series: "TITAN SERIES",
  },
  {
    id: "5",
    name: "Executive Manager Chair",
    image: product5,
    category: "MANAGERIAL EXCELLENCE CHAIR",
    series: "EXECUTIVE SERIES",
  },
  {
    id: "6",
    name: "Premium Conference Table",
    image: product6,
    category: "CONFERENCE TABLES",
    series: "ELITE SERIES",
  },
  {
    id: "7",
    name: "Elite Leadership Chair",
    image: product7,
    category: "ELITE LEADERSHIP CHAIR",
    series: "MODERN SERIES",
  },
  {
    id: "8",
    name: "Modern Office Table",
    image: product8,
    category: "OFFICE TABLES",
    series: "CLASSIC SERIES",
  },
];

const ProductRange = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [selectedRange, setSelectedRange] = useState<string>(
    categoryParam || "All"
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProducts = allProducts.filter((product) => {
    const matchesRange =
      selectedRange === "All" || product.category === selectedRange;
    const matchesCategory =
      selectedCategory === "All" || product.series === selectedCategory;
    return matchesRange && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="pt-24 lg:pt-32 pb-8 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-foreground">
            Product Range
          </h1>
          <p className="text-muted-foreground mt-2">
            Explore our comprehensive collection of premium office furniture
          </p>
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden sticky top-16 z-40 bg-background border-b border-border px-4 py-3">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium"
        >
          <Filter className="w-4 h-4" />
          Filters
          {(selectedRange !== "All" || selectedCategory !== "All") && (
            <span className="bg-background text-foreground text-xs px-1.5 py-0.5 rounded-full">
              {(selectedRange !== "All" ? 1 : 0) +
                (selectedCategory !== "All" ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-background overflow-y-auto animate-slide-in-left">
            <div className="sticky top-0 bg-background border-b border-border px-4 py-3 flex items-center justify-between">
              <span className="font-medium">Filters</span>
              <button onClick={() => setShowMobileFilters(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <ProductRangeSidebar
                productRangeCategories={productRangeCategories}
                productCategories={productCategories}
                selectedRange={selectedRange}
                setSelectedRange={setSelectedRange}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <ProductRangeSidebar
                productRangeCategories={productRangeCategories}
                productCategories={productCategories}
                selectedRange={selectedRange}
                setSelectedRange={setSelectedRange}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-6">
              Showing {filteredProducts.length} products
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductRangeCard key={product.id} {...product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No products found matching your filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedRange("All");
                    setSelectedCategory("All");
                  }}
                  className="mt-4 text-primary underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductRange;
