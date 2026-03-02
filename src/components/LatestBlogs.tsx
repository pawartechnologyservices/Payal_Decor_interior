import React from "react";
import { ArrowUpRight } from "lucide-react";

import blog1 from "@/assets/post-1.jpg";
import blog2 from "@/assets/post-2.jpg";
import blog3 from "@/assets/post-3.jpg";

type Blog = {
  id: number;
  category: string;
  title: string;
  image: string;
};

const blogs: Blog[] = [
  {
    id: 1,
    category: "Interior Materials",
    title: "How to Choose the Perfect Furniture for Every Room",
    image: blog1,
  },
  {
    id: 2,
    category: "Interior Materials",
    title: "A Complete Guide to Interior Design Styles Explained",
    image: blog2,
  },
  {
    id: 3,
    category: "Architectural Innovation",
    title: "How to Create a Cohesive Interior Design Color Palette",
    image: blog3,
  },
];

const LatestBlogs: React.FC = () => {
  return (
    <section className="bg-[#f7f2ea] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-10">
        {/* HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-14">
          <div>
            <span className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 mb-3">
              ✦ Latest Blogs
            </span>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-light leading-tight text-gray-900 max-w-xl">
              Explore the Latest Trends <br /> and Expert Insights
            </h2>
          </div>

          <div className="flex flex-col lg:items-end gap-6">
            <p className="text-gray-500 max-w-md text-sm md:text-base">
              Dive into curated articles and guides that help you understand
              design possibilities and make informed choices for your spaces.
            </p>

            <button className="inline-flex items-center gap-2 rounded-full bg-[#9b8b63] px-7 py-3 text-sm font-medium text-white hover:bg-[#8a7a55] transition">
              View All Blogs
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group bg-transparent"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* CATEGORY BADGE */}
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-4 py-1 text-xs font-medium text-gray-700 backdrop-blur">
                  {blog.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="mt-6">
                <h3 className="text-lg font-medium leading-snug text-gray-900 mb-4">
                  {blog.title}
                </h3>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-[#9b8b63] transition"
                >
                  Read More
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
