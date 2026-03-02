import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

const products = [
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
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-sm font-medium tracking-widest uppercase text-primary mb-2 block">
            Curated Selection
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-foreground mb-4">
            Bestselling Pieces
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our most loved designs, handpicked for their timeless appeal
            and exceptional craftsmanship.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="btn-outline inline-flex items-center gap-2 group"
          >
            View All Products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;