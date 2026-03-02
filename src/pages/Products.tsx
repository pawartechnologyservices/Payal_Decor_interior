import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, X, Grid3X3, LayoutGrid } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

const allProducts = [
  {
    id: "1",
    name: "Aria Velvet Armchair",
    price: 24999,
    originalPrice: 29999,
    image: product1,
    hoverImage: product2,
    category: "Seating",
    isNew: true,
    isSale: true,
  },
  {
    id: "2",
    name: "Luna Pendant Light",
    price: 8999,
    image: product3,
    hoverImage: product4,
    category: "Lighting",
    isNew: true,
  },
  {
    id: "3",
    name: "Terracotta Floor Vase",
    price: 4500,
    image: product5,
    hoverImage: product6,
    category: "Decor",
  },
  {
    id: "4",
    name: "Walnut Coffee Table",
    price: 32999,
    originalPrice: 39999,
    image: product7,
    hoverImage: product8,
    category: "Tables",
    isSale: true,
  },
  {
    id: "5",
    name: "Handwoven Jute Rug",
    price: 12999,
    image: product2,
    hoverImage: product1,
    category: "Rugs",
  },
  {
    id: "6",
    name: "Brass Table Lamp",
    price: 6999,
    originalPrice: 8999,
    image: product4,
    hoverImage: product3,
    category: "Lighting",
    isSale: true,
  },
  {
    id: "7",
    name: "Linen Throw Pillow Set",
    price: 2999,
    image: product6,
    hoverImage: product5,
    category: "Textiles",
    isNew: true,
  },
  {
    id: "8",
    name: "Marble Side Table",
    price: 18999,
    image: product8,
    hoverImage: product7,
    category: "Tables",
  },
  {
    id: "9",
    name: "Ceramic Planter Set",
    price: 3499,
    image: product5,
    hoverImage: product6,
    category: "Decor",
    isNew: true,
  },
  {
    id: "10",
    name: "Vintage Floor Lamp",
    price: 15999,
    originalPrice: 19999,
    image: product3,
    hoverImage: product4,
    category: "Lighting",
    isSale: true,
  },
  {
    id: "11",
    name: "Modular Sofa",
    price: 89999,
    image: product1,
    hoverImage: product2,
    category: "Seating",
  },
  {
    id: "12",
    name: "Oak Dining Table",
    price: 54999,
    originalPrice: 64999,
    image: product7,
    hoverImage: product8,
    category: "Tables",
    isSale: true,
  },
];

const categories = ["All", "Seating", "Tables", "Lighting", "Decor", "Rugs", "Textiles"];
const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Best Sellers"];

const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const filteredProducts = allProducts.filter((product) => {
    if (activeCategory === "All") return true;
    return product.category === activeCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "Price: Low to High":
        return a.price - b.price;
      case "Price: High to Low":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="pt-24 lg:pt-32 pb-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-foreground mb-4">
              {categoryParam ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1) : "All Products"}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Discover our curated collection of handcrafted furniture and artisanal decor.
            </p>
          </div>
        </div>
      </div>

      {/* Filters & Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          {/* Categories - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors rounded-full ${
                  activeCategory === cat
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-muted rounded text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            {/* Grid Toggle */}
            <div className="hidden md:flex items-center gap-1 bg-muted rounded p-1">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded transition-colors ${
                  gridCols === 3 ? "bg-background text-foreground" : "text-muted-foreground"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded transition-colors ${
                  gridCols === 4 ? "bg-background text-foreground" : "text-muted-foreground"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 bg-muted rounded text-sm font-medium">
                Sort: {sortBy}
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute right-0 top-full mt-1 min-w-[180px] bg-popover border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className={`block w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-muted ${
                      sortBy === option ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Filters Panel */}
        {showFilters && (
          <div className="lg:hidden mb-6 p-4 bg-muted rounded-lg animate-slide-down">
            <div className="flex items-center justify-between mb-4">
              <span className="font-medium">Categories</span>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowFilters(false);
                  }}
                  className={`px-3 py-1.5 text-sm font-medium tracking-wide transition-colors rounded-full ${
                    activeCategory === cat
                      ? "bg-foreground text-background"
                      : "bg-background text-muted-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product Count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing {sortedProducts.length} products
        </p>

        {/* Products Grid */}
        <div className={`grid grid-cols-2 ${gridCols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-4 lg:gap-6`}>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;