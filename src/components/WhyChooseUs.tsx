import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Gem,
  Wallet,
  Users,
  Award,
} from "lucide-react";

import CenterImg from "@/assets/ih-single-img-01.png";

const featuresLeft = [
  {
    title: "5 Years Warranty",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: ShieldCheck,
  },
  {
    title: "Latest Technologies",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: Cpu,
  },
  {
    title: "High-Quality Designs",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: Gem,
  },
];

const featuresRight = [
  {
    title: "Transparent Pricing",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: Wallet,
  },
  {
    title: "Professional Team",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: Users,
  },
  {
    title: "Award Winning",
    desc: "We offer competitive and affordable rates for our interior design.",
    icon: Award,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-12">

        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-20 gap-8"
        >
          <div>
            <span className="text-sm tracking-[0.25em] text-[#C29A5C] uppercase">
              Since 1996
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#3B2A1F] mt-3">
              Why choose us
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="max-w-md text-gray-500 leading-relaxed">
              There are many variations of passages of form, by injected humour,
              or randomised words which don’t look even.
            </p>

            <button className="group relative overflow-hidden flex items-center gap-2 rounded-full border border-[#C29A5C] px-7 py-3 text-sm font-medium text-[#C29A5C] transition hover:text-white">
              <span className="absolute inset-0 bg-[#C29A5C] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <span className="relative z-10">Book Consult</span>
              <span className="relative z-10 w-8 h-8 flex items-center justify-center rounded-full bg-[#C29A5C] text-white group-hover:bg-white group-hover:text-[#C29A5C] transition">
                →
              </span>
            </button>
          </div>
        </motion.div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 items-center">

          {/* LEFT FEATURES */}
          <div className="space-y-10">
            {featuresLeft.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group flex gap-5 items-start rounded-2xl p-4 hover:bg-[#FAF7F2] transition"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8965A] shadow-[0_10px_25px_rgba(184,150,90,0.4)] shrink-0 group-hover:scale-110 transition">
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-[#3B2A1F] group-hover:text-[#B8965A] transition">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CENTER FLOATING CIRCLE */}
          <div className="relative flex justify-center">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full 
                         border border-[#E5D5B8] flex items-center justify-center
                         shadow-[0_30px_80px_rgba(0,0,0,0.12)]"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-transparent blur-2xl" />

              <div className="relative w-[240px] h-[240px] md:w-[330px] md:h-[330px] rounded-full bg-[#F6F6F6] flex items-center justify-center overflow-hidden shadow-inner">
                <img
                  src={CenterImg}
                  alt="Interior design"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT FEATURES */}
          <div className="space-y-10">
            {featuresRight.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group flex gap-5 items-start rounded-2xl p-4 hover:bg-[#FAF7F2] transition"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8965A] shadow-[0_10px_25px_rgba(184,150,90,0.4)] shrink-0 group-hover:scale-110 transition">
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-[#3B2A1F] group-hover:text-[#B8965A] transition">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
