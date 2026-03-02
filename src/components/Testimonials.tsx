import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

// 👉 IMPORT LOCAL IMAGES
import avatar1 from "@/assets/client-1.jpg";
import avatar2 from "@/assets/client-1.jpg";
import avatar3 from "@/assets/client-1.jpg";
import avatar4 from "@/assets/client-1.jpg";

type Testimonial = {
  name: string;
  location: string;
  message: string;
  image: string;
  rating?: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Martin Bailey",
    location: "Georgia, USA",
    message:
      "Their team are easy to work with and helped me make amazing websites in a short amount of time. Thanks guys for all your hard work. Trust us we looked for a very long time.",
    image: avatar1,
    rating: 5,
  },
  {
    name: "Olivia Cruz",
    location: "Georgia, USA",
    message:
      "Their team are easy to work with and helped me make amazing websites in a short amount of time. Thanks guys for all your hard work. Trust us we looked for a very long time.",
    image: avatar2,
  },
  {
    name: "Alex Zender",
    location: "Georgia, USA",
    message:
      "Their team are easy to work with and helped me make amazing websites in a short amount of time. Thanks guys for all your hard work. Trust us we looked for a very long time.",
    image: avatar3,
    rating: 5,
  },
  {
    name: "Martin Bailey",
    location: "Georgia, USA",
    message:
      "Their team are easy to work with and helped me make amazing websites in a short amount of time. Thanks guys for all your hard work. Trust us we looked for a very long time.",
    image: avatar4,
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#faf9f7] py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* LEFT CONTENT (TOP → DOWN) */}
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="text-sm uppercase tracking-widest text-[#c19a6b] font-medium">
            Testimonial
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-[#3a2f25] leading-tight">
            Here’s what our <br /> satisfied clients are saying
          </h2>

          <div className="mt-10 flex items-center gap-4">
            <h3 className="text-5xl font-bold text-[#3a2f25]">4.82</h3>

            <div>
              <div className="flex items-center gap-1 text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-[#c19a6b] mt-1">2,488 Rating</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                y: index % 2 === 0 ? 80 : -80, // 👈 bottom & top
                opacity: 0,
              }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: index * 0.12,
              }}
              viewport={{ once: true }}
              className="relative bg-white rounded-3xl p-8 shadow-sm"
            >
              {item.rating && (
                <div className="flex gap-1 text-[#f59e0b] mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              )}

              <p className="text-sm text-gray-600 leading-relaxed">
                {item.message}
              </p>

              <div className="mt-6">
                <h4 className="font-semibold text-[#c19a6b]">
                  {item.name}
                </h4>
                <p className="text-xs text-gray-400">{item.location}</p>
              </div>

              {/* AVATAR */}
              <img
                src={item.image}
                alt={item.name}
                className="absolute -bottom-6 -right-6 w-14 h-14 rounded-full border-4 border-white object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
