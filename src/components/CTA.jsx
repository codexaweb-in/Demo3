import React from "react";

const CTA = () => {
    return (
        <section className="w-full bg-black py-20 px-6 md:px-16 overflow-hidden">

            <div className="max-w-7xl mx-auto relative">

                {/* Background Box */}
                <div className="relative rounded-[40px] overflow-hidden border border-white/10">

                    {/* Background Image */}
                    <img
                        src="/cta.jpg"
                        alt="Fresh Litchis"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/70"></div>

                    {/* Gradient Glow */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-900/40 via-transparent to-black/40"></div>

                    {/* Content */}
                    <div className="relative z-10 py-24 px-8 md:px-20 text-center">

                        <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-5">
                            Ready For Global Export
                        </p>

                        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight max-w-4xl mx-auto">
                            Bringing India’s Finest <br />
                            <span className="text-red-400">
                                Fresh Litchis To The World
                            </span>
                        </h1>

                        <p className="text-gray-300 text-lg leading-relaxed mt-8 max-w-2xl mx-auto">
                            Partner with us for premium quality export-grade litchis,
                            trusted packaging, and worldwide delivery solutions 🍒
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">

                            <button className="border border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full text-lg font-semibold transition duration-300">
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;