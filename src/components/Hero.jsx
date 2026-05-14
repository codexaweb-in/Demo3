import React from "react";
import hero from "../assets/hero.png";

const Hero = () => {

  const scrollToSection = (id) => {
    const section = document.querySelector(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  
  return (
    <section
      id="home"
      className="relative w-full h-[88vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={hero}
        alt="Fresh Litchis"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-yellow-400 uppercase tracking-[5px] mb-4 font-semibold">
          Premium Fresh Litchis
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl">
          From Indian Farms <br />
          <span className="text-red-500">
            To Global Markets
          </span>
        </h1>

        <p className="text-gray-200 mt-6 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Export quality fresh litchis packed with sweetness,
          freshness and naturally farm-grown purity 🍒
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
          
          <button
            onClick={() => scrollToSection("#product")}
            className="bg-red-500 hover:bg-red-400 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-2xl hover:scale-105 transition duration-300"
          >
            Explore Products
          </button>

          <button
            onClick={() => scrollToSection("#contact")}
            className="border border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-full text-lg font-semibold transition duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

export default Hero;