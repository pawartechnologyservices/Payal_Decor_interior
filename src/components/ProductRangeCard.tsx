import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ProductRangeCardProps {
  id: string;
  name: string;
  image: string;
  category: string;
  series: string;
}

const ProductRangeCard = ({
  id,
  name,
  image,
  category,
}: ProductRangeCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link to={`/product/${id}`} className="block aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link to={`/product/${id}`}>
          <h3 className="text-base font-medium text-foreground mb-4 hover:text-primary transition-colors line-clamp-2 min-h-[48px]">
            {name}
          </h3>
        </Link>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button
            asChild
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link to={`/product/${id}`}>Know More</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/quote">Request A Quote</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="w-full border-muted-foreground/30 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Link to="/catalogs">Download Catalogs</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductRangeCard;
