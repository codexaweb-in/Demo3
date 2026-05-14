import React, { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.querySelector(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <nav className="w-full h-[10vh] bg-black/90 backdrop-blur-lg text-white border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-6 md:px-10">
        
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer group"
          onClick={() => scrollToSection("#home")}
        >
         <h1 className="font-bold text-3xl">LOGO</h1>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-[15px] font-medium">
          <button
            onClick={() => scrollToSection("#home")}
            className="hover:text-red-400 transition duration-300 relative after:absolute after:w-0 after:h-[2px] after:bg-red-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("#about")}
            className="hover:text-red-400 transition duration-300 relative after:absolute after:w-0 after:h-[2px] after:bg-red-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
          >
            About
          </button>

           <button
            onClick={() => scrollToSection("#services")}
            className="hover:text-red-400 transition duration-300 relative after:absolute after:w-0 after:h-[2px] after:bg-red-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
          >
            Services
          </button>

          <button
            onClick={() => scrollToSection("#product")}
            className="hover:text-red-400 transition duration-300 relative after:absolute after:w-0 after:h-[2px] after:bg-red-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
          >
            Products
          </button>

        
             <button
            onClick={() => scrollToSection("#testimonials")}
            className="hover:text-red-400 transition duration-300 relative after:absolute after:w-0 after:h-[2px] after:bg-red-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
          >
           Testimonials
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          
          {/* Contact Button */}
          <button
            onClick={() => scrollToSection("#contact")}
            className="hidden md:flex bg-red-700 hover:bg-red-500 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:scale-105 transition duration-300"
          >
            Contact Us
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-white"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-5 text-white shadow-2xl">
          
          <button
            onClick={() => scrollToSection("#home")}
            className="block w-full text-left hover:text-red-400 transition"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("#about")}
            className="block w-full text-left hover:text-red-400 transition"
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("#product")}
            className="block w-full text-left hover:text-red-400 transition"
          >
            Products
          </button>

          <button
            onClick={() => scrollToSection("#services")}
            className="block w-full text-left hover:text-red-400 transition"
          >
            Services
          </button>

          <button
            onClick={() => scrollToSection("#contact")}
            className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-semibold transition"
          >
            Contact Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;