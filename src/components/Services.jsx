import React from "react";
import {
  Globe,
  Truck,
  PackageCheck,
  ShieldCheck,
  Leaf,
  Clock3,
} from "lucide-react";

const servicesData = [
  {
    icon: <Leaf size={38} />,
    title: "Farm Fresh Quality",
    desc: "Carefully harvested premium litchis directly from trusted Indian farms with natural freshness intact.",
  },
  {
    icon: <PackageCheck size={38} />,
    title: "Premium Packaging",
    desc: "Export-grade hygienic packaging designed to preserve taste, texture, and freshness during transit.",
  },
  {
    icon: <Truck size={38} />,
    title: "Fast Logistics",
    desc: "Efficient cold-chain transportation ensuring timely and secure delivery worldwide.",
  },
  {
    icon: <Globe size={38} />,
    title: "Global Export",
    desc: "Supplying fresh Indian litchis to international markets with reliable export operations.",
  },
  {
    icon: <ShieldCheck size={38} />,
    title: "Quality Assurance",
    desc: "Strict quality checks and inspection standards maintained for every shipment.",
  },
  {
    icon: <Clock3 size={38} />,
    title: "24/7 Support",
    desc: "Dedicated customer support for export inquiries, shipment tracking, and assistance.",
  },
];

const Services = () => {
  return (
    <section id="services" className="w-full bg-gradient-to-b from-black via-gray-950 to-black py-20 px-6 md:px-16">
      
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-4">
          Our Services
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Freshness Packed <br />
          <span className="text-red-400">With Global Trust</span>
        </h1>

        <p className="text-gray-400 text-lg mt-6 leading-relaxed">
          We provide complete farm-to-market export solutions with premium
          quality handling, secure packaging, and worldwide delivery services.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="relative group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-red-500/10 hover:border-red-400/30 transition duration-500 overflow-hidden"
          >
            {/* Glow Effect */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-500/10 blur-3xl rounded-full group-hover:bg-red-500/20 transition duration-500"></div>

            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-red-500/15 text-red-400 mb-6 shadow-lg">
              {service.icon}
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-white mb-4">
              {service.title}
            </h2>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed">
              {service.desc}
            </p>

            {/* Hover Line */}
            <div className="w-0 group-hover:w-full h-[2px] bg-red-400 mt-6 transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;