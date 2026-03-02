import { Check } from "lucide-react";
import serviceResidential from "@/assets/service-1.jpg";
import serviceCommercial from "@/assets/Service-2.jpg";
import serviceModular from "@/assets/Service-4.jpg";


const services = [
  {
    title: "Residential Interior Design",
    description:
      "Transform your home into a sanctuary that reflects your personality and lifestyle. Our residential design services cover everything from single rooms to complete home makeovers.",
    image: serviceResidential,
    features: [
      "Living room & bedroom design",
      "Kitchen & bathroom remodeling",
      "Custom furniture solutions",
      "Lighting & color consultation",
    ],
  },
  {
    title: "Commercial Space Design",
    description:
      "Create inspiring workspaces that boost productivity and impress clients. We design offices, retail spaces, restaurants, and hospitality venues.",
    image: serviceCommercial,
    features: [
      "Office space planning",
      "Retail store design",
      "Restaurant & cafe interiors",
      "Corporate branding integration",
    ],
  },
  {
    title: "Modular Kitchen Design",
    description:
      "Modern, functional kitchens designed for the way you cook and live. Our modular solutions maximize space and efficiency without compromising style.",
    image: serviceModular,
    features: [
      "Space optimization",
      "Premium materials & finishes",
      "Smart storage solutions",
      "Appliance integration",
    ],
  },
];

const ServiceDetailSection = () => {
  return (
    <section className="relative py-20 bg-[#fe6221] text-white overflow-hidden">
      
      {/* Luxury Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-yellow-400/10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
         

          <span className="inline-flex items-center justify-center px-6 py-2 rounded-full text-sm tracking-wide 
            bg-white/10 backdrop-blur-md border border-white/20 text-yellow-300 mb-4">
            WHAT WE OFFER
          </span>

          <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4 bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
            Comprehensive Design Solutions
          </h2>

          <p className="text-white/70 max-w-2xl mx-auto">
            From concept to completion, we provide end-to-end interior design
            services crafted with elegance and precision.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-20 md:space-y-28">
          {services.map((service, index) => (
            <div
              key={index}
              className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center"
            >
              
              {/* Image */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full aspect-[4/3] object-cover scale-105 hover:scale-110 transition duration-700"
                  />

                  {/* Index Badge */}
                  <div className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold
                    bg-gradient-to-r from-orange-500 to-yellow-400 text-black shadow-lg">
                    0{index + 1}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold mb-4 text-white">
                  {service.title}
                </h3>

                <p className="text-white/70 mb-6">
                  {service.description}
                </p>

                <ul className="space-y-4">
                  {service.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-center gap-4 text-white/90"
                    >
                      <span className="w-7 h-7 rounded-full flex items-center justify-center 
                        bg-gradient-to-r from-orange-500 to-yellow-400 text-black shadow-md">
                        <Check className="w-4 h-4" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServiceDetailSection;
