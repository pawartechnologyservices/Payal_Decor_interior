import React from "react";
import AboutImg from "@/assets/about1.jpg"; // replace with your image

const AboutUs: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* IMAGE */}
          <div className="relative">
            <div className="relative z-10 overflow-hidden rounded-xl">
              <img
                src={AboutImg}
                alt="Modern Kitchen Design"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Lines */}
            <div className="hidden md:block absolute -left-8 top-12 w-32 h-32 border border-gray-200 z-0" />
          </div>

          {/* CONTENT */}
          <div>
            <span className="text-sm tracking-widest text-orange-500 font-semibold uppercase">
              About Us
            </span>

            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Creative solutions by professional designers
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed max-w-xl">
              Since 1992, Payal Decor has been transforming homes and commercial
              spaces with modern interiors and modular furniture solutions. With
              over 30 years of expertise, we specialize in modular kitchens,
              office interiors, and custom furniture designed to blend elegance
              with functionality.
            </p>

           

            {/* STATS GRID (NEW) */}
            <div className="grid grid-cols-3 gap-6 mt-10 py-6 border-y border-gray-200">
              <div>
                <span className="block text-3xl font-serif text-gray-900 mb-1">
                  50+
                </span>
                <span className="text-sm text-gray-500">
                  Artisan Partners
                </span>
              </div>

              <div>
                <span className="block text-3xl font-serif text-gray-900 mb-1">
                  10K+
                </span>
                <span className="text-sm text-gray-500">
                  Happy Homes
                </span>
              </div>

              <div>
                <span className="block text-3xl font-serif text-gray-900 mb-1">
                  100%
                </span>
                <span className="text-sm text-gray-500">
                  Sustainable
                </span>
              </div>
            </div>
             {/* BUTTON */}
            {/* <button
              className="
                mt-8
                inline-flex items-center gap-3
                rounded-full
                px-8 py-4
                text-sm font-semibold tracking-wide
                text-white
                bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500
                shadow-lg shadow-orange-500/30
                hover:shadow-xl hover:shadow-orange-500/50
                hover:scale-105
                transition-all duration-300
                group
              "
            >
              Continue Reading
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button> */}
          </div>
        </div>

        {/* FEATURES */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
            <div className="text-4xl">📄</div>
            <div>
              <h4 className="font-semibold text-lg">Reasonable Prices</h4>
              <p className="mt-2 text-sm text-gray-600">
                We produce furniture to fulfill needs of all people and offer it
                at affordable and fair prices
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
            <div className="text-4xl">💡</div>
            <div>
              <h4 className="font-semibold text-lg">Exclusive Design</h4>
              <p className="mt-2 text-sm text-gray-600">
                Mixture of imagination, experience and professionalism is the
                secret of our design
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
            <div className="text-4xl">👥</div>
            <div>
              <h4 className="font-semibold text-lg">Professional Team</h4>
              <p className="mt-2 text-sm text-gray-600">
                We are proud of our amicable, professional and always developing
                team
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
