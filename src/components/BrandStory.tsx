import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import storyImage from "@/assets/brand-story.jpg";

const BrandStory = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src={storyImage}
                alt="Artisan crafting furniture"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-lg -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-primary/20 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-foreground mb-6">
              Crafted with
              <br />
              <span className="italic">Passion & Purpose</span>
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Founded in 2018, Décor was born from a simple belief: every space
                deserves to tell a story. We partner with skilled artisans across
                India who share our commitment to quality and sustainability.
              </p>
              <p>
                Each piece in our collection is thoughtfully designed to blend
                timeless elegance with contemporary functionality. From the raw
                materials we source to the final finishing touches, we ensure every
                detail reflects our dedication to exceptional craftsmanship.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 py-6 border-y border-border">
              <div>
                <span className="block text-3xl font-serif text-foreground mb-1">
                  50+
                </span>
                <span className="text-sm text-muted-foreground">Artisan Partners</span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-foreground mb-1">
                  10K+
                </span>
                <span className="text-sm text-muted-foreground">Happy Homes</span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-foreground mb-1">
                  100%
                </span>
                <span className="text-sm text-muted-foreground">Sustainable</span>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors group"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;