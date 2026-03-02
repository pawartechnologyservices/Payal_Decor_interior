import { Link } from "react-router-dom";
import categoryFurniture from "@/assets/Premium office Table.jpg";
import categoryDecor from "@/assets/Reception Table.jpg";
import categoryLighting from "@/assets/Conference Table Wood.jpg";

const categories = [
  {
    title: "Premium Office Table",
    image: categoryFurniture,
    href: "/products/premium-office-table",
  },
  {
    title: "Reception Table",
    image: categoryDecor,
    href: "/products/reception-table",
  },
  {
    title: "Conference Table Wood",
    image: categoryLighting,
    href: "/products/conference-table",
  },
  {
    title: "Ultimate Office Table",
    image: categoryFurniture,
    href: "/products/ultimate-office-table",
  },
  {
    title: "Workstation Desk",
    image: categoryDecor,
    href: "/products/workstation-desk",
  },
  {
    title: "Executive Office Table",
    image: categoryFurniture,
    href: "/products/executive-office-table",
  },
  {
    title: "Meeting Room Table",
    image: categoryLighting,
    href: "/products/meeting-room-table",
  },
  {
    title: "Modular Office Desk",
    image: categoryDecor,
    href: "/products/modular-office-desk",
  },
];

const FeaturedCategories = () => {
  return (
    <section className="bg-gray-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="mb-12 lg:mb-16 flex justify-center">

        {/* Header */}
    <div className="text-center  mt-4">
  <span className="text-sm font-medium tracking-widest uppercase text-primary mb-2 block">
    Shop by Category
  </span>
  <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-foreground">
    Explore Our World
  </h2>
</div>

</div>
        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              {/* FULL IMAGE */}
              <div className="h-60 w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {item.title}
                </h3>

                <Link
                  to={item.href}
                  className="mt-auto inline-block bg-primary text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition"
                >
                  Request A Quote
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedCategories;
