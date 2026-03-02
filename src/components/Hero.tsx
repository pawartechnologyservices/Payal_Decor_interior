import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// ✅ IMAGE IMPORTS
import heroImage1 from "@/assets/hero-living-room.jpg";
import heroImage2 from "@/assets/coworking-space.jpg";
import heroImage3 from "@/assets/hero-office-1.jpg";

// SLIDES DATA
const heroSlides = [
  {
    image: heroImage1,
    tag: "New Collection 2026",
    title: "Commercial Furniture ",
    highlight: "Manufacturing Since 1992 ",
   description:
  "Modular solutions for schools, colleges, offices & large projects."

  },
  {
    image: heroImage2,
    tag: "Workplace Design",
    title: "Commercial Furniture",
    highlight: "Manufacturing Since 1992",
    description:
  "Modular solutions for schools, colleges, offices & large projects."
  },
  {
    image: heroImage3,
    tag: "Office Interior",
    title: "Commercial Furniture",
    highlight: "Manufacturing Since 1992",
   description:
  "Modular solutions for schools, colleges, offices & large projects."
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt="Interior design"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000
              ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          key={current}
          className="max-w-2xl animate-slide-left"
        >
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-primary mb-4">
            {slide.tag}
          </span>

          <h1 className="section-title text-foreground mb-6">
            {slide.title}
            <br />
            <span className="italic text-primary">{slide.highlight}</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg mb-8">
            {slide.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="btn-primary inline-flex items-center justify-center gap-2 group"
            >
              Discuss Your Project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="btn-outline inline-flex items-center justify-center"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
