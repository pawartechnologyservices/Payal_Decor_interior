import { motion } from "framer-motion";
import {
  ClipboardList,
  FileCheck,
  PenTool,
  Wallet,
  Factory,
  Hammer,
  CheckCircle,
  Truck,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Requirement Intake",
    description:
      "Furniture layouts and BOQs are reviewed to clearly define scope, quantities, and execution requirements.",
    icon: <ClipboardList />,
  },
  {
    step: "02",
    title: "Quotation & Confirmation",
    description:
      "A detailed, transparent quotation is shared and finalized upon client approval.",
    icon: <FileCheck />,
  },
  {
    step: "03",
    title: "Design & Specification Lock",
    description:
      "Drawings, dimensions, materials, and finishes are frozen before production begins.",
    icon: <PenTool />,
  },
  {
    step: "04",
    title: "Production Mobilization",
    description:
      "Advance payment is received and raw material procurement is initiated.",
    icon: <Wallet />,
  },
  {
    step: "05",
    title: "Manufacturing Planning",
    description:
      "Production schedules are created to maintain precision and delivery timelines.",
    icon: <Factory />,
  },
  {
    step: "06",
    title: "Furniture Manufacturing",
    description:
      "Wood and metal furniture is manufactured in-house using cutting, welding, edge banding, and powder coating.",
    icon: <Hammer />,
  },
  {
    step: "07",
    title: "Quality Assurance",
    description:
      "Each unit undergoes strict inspection for finish, durability, and specification compliance.",
    icon: <CheckCircle />,
  },
  {
    step: "08",
    title: "Dispatch & Installation",
    description:
      "Furniture is dispatched, installed as per layout, and handed over after final payment.",
    icon: <Truck />,
  },
];

const WorkProcess = () => {
  return (
    <section className="relative py-28 bg-[#0F1419] overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1F2933]/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-24">
          <p className="uppercase tracking-[0.3em] text-xs text-[#C2A14D]">
            Manufacturing Excellence
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Our End-to-End Work Process
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-gray-400">
            A factory-driven workflow built on planning, precision, and
            accountability — ensuring flawless execution from order to
            installation.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-[#C2A14D] via-[#C2A14D]/40 to-transparent" />

          <div className="space-y-20">
            {steps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                  delay: index * 0.05,
                }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className="md:w-1/2 px-6">
                  <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:border-[#C2A14D]/40 transition">
                    <div className="absolute -top-6 -left-6 text-7xl font-bold text-white/5">
                      {item.step}
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-[#1F2933] text-[#C2A14D] flex items-center justify-center shadow-lg">
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Gold Node */}
                <div className="hidden md:flex relative z-10">
                  <div className="w-14 h-14 rounded-full bg-[#C2A14D] text-[#1F2933] font-bold flex items-center justify-center shadow-[0_0_30px_rgba(194,161,77,0.6)]">
                    {item.step}
                  </div>
                </div>

                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Scroll */}
        <div className="md:hidden mt-16 flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
          {steps.map((item) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="min-w-[300px] snap-start bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#C2A14D] text-[#1F2933] font-bold flex items-center justify-center">
                  {item.step}
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#1F2933] text-[#C2A14D] flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-white font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
