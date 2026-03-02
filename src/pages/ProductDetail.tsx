import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, ShoppingBag, Truck, Shield, RotateCcw, Star } from "lucide-react";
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

const productData = {
  id: "1",
  name: "Aria Velvet Armchair",
  price: 24999,
  originalPrice: 29999,
  rating: 4.8,
  reviews: 124,
  description: "The Aria Velvet Armchair combines mid-century elegance with contemporary comfort. Upholstered in premium velvet fabric, this statement piece features clean lines and a sculptural silhouette that adds sophistication to any living space.",
  features: [
    "Premium velvet upholstery in rich terracotta",
    "Solid oak wood frame with walnut finish",
    "High-density foam cushioning for lasting comfort",
    "Handcrafted by skilled artisans",
    "Removable back cushion for easy cleaning",
  ],
  dimensions: {
    width: "78 cm",
    depth: "82 cm",
    height: "76 cm",
    seatHeight: "42 cm",
  },
  materials: ["Velvet (100% Polyester)", "Solid Oak Wood", "High-Density Foam"],
  images: [product1, product2, product1, product2],
  colors: [
    { name: "Terracotta", value: "#c96b4a" },
    { name: "Olive", value: "#6b7c5a" },
    { name: "Navy", value: "#2c3e50" },
    { name: "Cream", value: "#f5f0e8" },
  ],
  category: "Seating",
};

const relatedProducts = [
  {
    id: "5",
    name: "Handwoven Jute Rug",
    price: 12999,
    image: product2,
    hoverImage: product1,
    category: "Rugs",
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
];

const ProductDetail = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(productData.colors[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "dimensions" | "reviews">("description");

  const discount = productData.originalPrice
    ? Math.round(((productData.originalPrice - productData.price) / productData.originalPrice) * 100)
    : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productData.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productData.images.length) % productData.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 lg:pt-24">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
            <span>/</span>
            <span className="text-foreground">{productData.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden group">
                <img
                  src={productData.images[currentImageIndex]}
                  alt={productData.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {productData.originalPrice && discount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium tracking-wider uppercase px-3 py-1 rounded">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {productData.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      currentImageIndex === index ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt={`${productData.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="space-y-6">
                {/* Title & Rating */}
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    {productData.category}
                  </p>
                  <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-3">
                    {productData.name}
                  </h1>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(productData.rating)
                              ? "fill-gold text-gold"
                              : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {productData.rating} ({productData.reviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-medium text-foreground">
                    ₹{productData.price.toLocaleString()}
                  </span>
                  {productData.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{productData.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {productData.description}
                </p>

                {/* Color Selection */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span>
                  </p>
                  <div className="flex gap-3">
                    {productData.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full transition-all ${
                          selectedColor.name === color.name
                            ? "ring-2 ring-offset-2 ring-primary"
                            : "hover:scale-110"
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center border border-border rounded">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 py-2 text-center min-w-[60px] font-medium">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-3 border rounded transition-colors ${
                      isWishlisted
                        ? "bg-primary border-primary text-primary-foreground"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                  </button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div className="text-center">
                    <Truck className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Free Shipping</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">2 Year Warranty</p>
                  </div>
                  <div className="text-center">
                    <RotateCcw className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Easy Returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16 lg:mt-24">
            <div className="border-b border-border">
              <div className="flex gap-8">
                {(["description", "dimensions", "reviews"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-sm font-medium tracking-wide uppercase transition-colors border-b-2 -mb-px ${
                      activeTab === tab
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-8">
              {activeTab === "description" && (
                <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Features</h3>
                    <ul className="space-y-3">
                      {productData.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-4">Materials</h3>
                    <ul className="space-y-3">
                      {productData.materials.map((material, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "dimensions" && (
                <div className="max-w-md animate-fade-in">
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(productData.dimensions).map(([key, value]) => (
                      <div key={key} className="p-4 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground capitalize mb-1">
                          {key.replace(/([A-Z])/g, " $1")}
                        </p>
                        <p className="text-lg font-medium">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="animate-fade-in">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="text-center">
                      <span className="text-5xl font-serif">{productData.rating}</span>
                      <div className="flex items-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(productData.rating)
                                ? "fill-gold text-gold"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {productData.reviews} reviews
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    Customer reviews will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;