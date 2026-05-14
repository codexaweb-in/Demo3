import React from "react";
import aboutimg from "../assets/img1.jpg"

const About = () => {
  return (
    <section id="about" className="w-full bg-gradient-to-b from-black via-gray-950 to-black py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Image Section */}
        <div className="relative group">
          <div className="absolute -inset-3 bg-red-500/20 blur-3xl rounded-3xl"></div>

          <img
            src={aboutimg}
            alt="Fresh Litchis"
            className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover border border-red-500/20 group-hover:scale-[1.02] transition duration-500"
          />

          {/* Floating Card */}
          <div className="absolute -bottom-18 left-6 bg-white/10 backdrop-blur-lg border border-white/20 px-6 py-4 rounded-2xl shadow-xl">
            <h3 className="text-3xl font-bold text-yellow-400">10+</h3>
            <p className="text-white text-sm">
              Years of Export Excellence
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-4">
            About Us
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Delivering Nature’s <br />
            <span className="text-red-400">Sweetest Harvest</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mt-8">
            We specialize in exporting premium quality fresh litchis directly
            from carefully selected Indian farms to international markets.
            Every fruit is handpicked, hygienically packed, and delivered with
            unmatched freshness.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-5">
            Our mission is to bring the authentic taste of India’s finest
            litchis to customers worldwide while maintaining top export
            standards, quality assurance, and farm-to-market transparency.
          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-5 mt-10">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <h3 className="text-white text-xl font-semibold mb-2">
                Farm Fresh
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Naturally grown and freshly harvested with premium quality care.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <h3 className="text-white text-xl font-semibold mb-2">
                Global Export
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Delivering export-grade litchis to markets around the world.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <h3 className="text-white text-xl font-semibold mb-2">
                Premium Packaging
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Hygienic and secure packaging to preserve freshness and taste.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <h3 className="text-white text-xl font-semibold mb-2">
                Trusted Quality
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Strict quality checks ensuring only the best fruits are shipped.
              </p>
            </div>
          </div>

          {/* Button */}
          <button className="mt-10 bg-red-500 hover:bg-red-400 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:scale-105 transition duration-300">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;