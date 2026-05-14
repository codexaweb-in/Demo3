import React from "react";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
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
    <footer
      id="footer"
      className="w-full bg-black border-t border-white/10 pt-16 pb-8 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-3">

            <div>
              <h1 className="text-2xl font-bold text-white">
                LOGO              </h1>

            </div>
          </div>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Delivering premium quality fresh litchis from Indian farms
            to global markets with trusted export solutions and
            farm-fresh excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6">
            Quick Links
          </h2>

          <ul className="space-y-4 text-gray-400">
            <li>
              <button
                onClick={() => scrollToSection("#home")}
                className="hover:text-red-400 transition"
              >
                Home
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("#about")}
                className="hover:text-red-400 transition"
              >
                About Us
              </button>
            </li>


            <li>
              <button
                onClick={() => scrollToSection("#services")}
                className="hover:text-red-400 transition"
              >
                Services
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("#contact")}
                className="hover:text-red-400 transition"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6">
            Our Products
          </h2>

          <ul className="space-y-4 text-gray-400">
            <li onClick={() => scrollToSection("#product")} className="hover:text-red-400 transition cursor-pointer">
              Premium Fresh Litchi
            </li>

          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6">
            Contact Info
          </h2>

          <div className="space-y-5">

            <div className="flex items-start gap-4">
              <Phone className="text-red-400 mt-1" size={20} />

              <div>
                <p className="text-white font-medium">
                  Phone Number
                </p>

                <p className="text-gray-400">
                  +91 9xxxxxxxxxx
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-red-400 mt-1" size={20} />

              <div>
                <p className="text-white font-medium">
                  Email Address
                </p>

                <p className="text-gray-400 break-all">
                  xxxxxxxxx@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-red-400 mt-1 shrink-0" size={22} />

              <div>
                <p className="text-white font-medium">
                  Location
                </p>

                <p className="text-gray-400 leading-relaxed">
                  India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 mt-14 pt-6 text-center">
        <p className="text-gray-500 text-sm">
          ©2026 Made By <a href=""></a> CodexaWeb. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;